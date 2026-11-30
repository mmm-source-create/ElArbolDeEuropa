import {conyugesDe, gobiernosDe} from '../domain/genealogy/personAccessors.js';
// A source attached to a biography is contextual. It does not verify every fact
// on that biography; claim-level sources must be entered explicitly below.
import {RELEVOS} from '../content/sucesiones/index.js';
import {ACCESOS_CORONAS} from '../content/coronas/index.js';
import {CLAIM_REVIEWS, EDITORIAL_HISTORY, PILOT_PERSON_IDS} from './reviewRecords.js';
import {authorityParentReview} from './authorityReviews.js';
import {SOURCES} from '../content/sources.js';
import {CERTAINTY, citationText, formatClaimDate} from './claimFormat.js';
export {CERTAINTY, citationText, formatClaimDate};
const SOURCE_TITLES = new Map(SOURCES.map(source => [source.url, source.titulo]));
const GENERAL_URLS = new Set(SOURCES.filter(source => source.general).map(source => source.url));
export {CLAIM_REVIEWS, EDITORIAL_HISTORY, PILOT_PERSON_IDS};



const year = value => Number.isInteger(value) ? value : null;
const interval = (from, to = from) => ({from: year(from), to: year(to)});

// An explained succession cites the article it was written from. A site's front page or a
// general repertory is only orientation, so it does not make the succession documented.
function successionReview(record) {
  const specific = (record.fuentes || []).filter(url => { try { return new URL(url).pathname.length > 1 && !GENERAL_URLS.has(url); } catch { return false; } });
  return specific.length ? {certainty: 'documented', note: record.explicacion,
    sources: specific.map(url => ({title: SOURCE_TITLES.get(url) || new URL(url).hostname.replace(/^www\./, ''), url, locator: 'Fuente citada en la explicación de la sucesión'}))} : null;
}

export function personClaims(person, reviews = CLAIM_REVIEWS) {
  if (!person?.id) return [];
  const claims = [];
  const notes = person.documentacion?.notas || [];
  const add = (suffix, field, value, time = interval(null), fallbackNote = '', fallbackReview = null) => {
    const id = `person:${person.id}:${suffix}`;
    const review = reviews[id] || (reviews === CLAIM_REVIEWS && (suffix === 'father' || suffix === 'mother') && authorityParentReview(person, suffix)) || fallbackReview || {};
    const documentaryNote = notes.find(note => note.campo?.toLowerCase() === field.toLowerCase() || field === 'Gobierno' && note.campo?.toLowerCase() === 'gobiernos');
    const certainty = review.certainty && CERTAINTY[review.certainty]
      ? review.certainty : documentaryNote?.estado === 'discutida' ? 'disputed'
      : field === 'Nacimiento' && (person.nacAprox || person.documentacion?.fechas?.nac?.tipo === 'aproximada') ? 'approximate'
      : field === 'Fallecimiento' && (person.muerAprox || person.documentacion?.fechas?.muer?.tipo === 'aproximada') ? 'approximate'
      : 'pending';
    claims.push({id, subject:{kind:'person', id:person.id}, field, value,
      interval:{...time,precision:review.precision || 'year'}, certainty, sources:review.sources || [],
      ...(['Nacimiento','Fallecimiento'].includes(field)&&person.documentacion?.fechas?.[field==='Nacimiento'?'nac':'muer']?.tipo==='precisa'?{historicalDate:person.documentacion.fechas[field==='Nacimiento'?'nac':'muer']}:{}),
      ...(['Nacimiento','Fallecimiento'].includes(field)&&person.documentacion?.fechas?.[field==='Nacimiento'?'nac':'muer']?.tipo==='intervalo'&&person.documentacion.fechas[field==='Nacimiento'?'nac':'muer'].calendario?{documentaryInterval:person.documentacion.fechas[field==='Nacimiento'?'nac':'muer']}:{}),
      exactDate:review.exactDate || null,timeLabel:review.timeLabel || null,
      alternatives:review.alternatives || [],
      note:review.note || fallbackNote || documentaryNote?.texto || '',
      ...(review.noteEn ? {noteEn:review.noteEn} : {}),
      reviewedAt:review.reviewedAt || null, editor:review.editor || null});
  };
  if (year(person.nac) !== null) add('birth','Nacimiento',person.nac,interval(person.nac),person.documentacion?.fechas?.nac?.nota);
  if (year(person.muer) !== null) add('death','Fallecimiento',person.muer,interval(person.muer),person.documentacion?.fechas?.muer?.nota);
  if (person.padre || person.padres?.[0]?.id) add('father','Padre',person.padre || person.padres[0].id);
  if (person.madre || person.padres?.[1]?.id) add('mother','Madre',person.madre || person.padres[1].id);
  for (const id of conyugesDe(person)) add(`spouse:${id}`,'Matrimonio o vínculo conyugal',id);
  for (const government of gobiernosDe(person)) {
    const key = [government.territorio, government.desde, government.hasta, government.titulo].join(':');
    add(`government:${key}`,'Gobierno',government,{
      ...interval(government.desde,government.hasta),
      ...(government.desdeFecha ? {fromDate:government.desdeFecha} : {}),
      ...(government.hastaFecha ? {toDate:government.hastaFecha} : {}),
      ...(government.calendarioFechas ? {calendar:government.calendarioFechas} : {}),
      ...(government.calendarioDesde ? {fromCalendar:government.calendarioDesde,toCalendar:government.calendarioHasta} : {}),
    });
  }
  for (const succession of RELEVOS.filter(item => item.sucesor?.persona === person.id)) {
    add(`succession:${succession.id}`,'Sucesión',succession,interval(succession.sucesor.desde),succession.explicacion,successionReview(succession));
  }
  for (const accession of ACCESOS_CORONAS.filter(item => item.persona === person.id && !claims.some(claim => claim.field === 'Sucesión' && claim.value.territorio === item.territorio && claim.interval.from === item.desde))) {
    add(`accession:${accession.territorio}:${accession.desde}`,'Sucesión',{
      territorio:accession.territorio,sucesor:{persona:person.id,desde:accession.desde},
      explicacion:accession.explicacion,motivos:accession.motivos,
    },interval(accession.desde),accession.explicacion,successionReview(accession));
  }
  return claims;
}

// This filter describes people with at least one individually sourced,
// documented claim. It does not certify their entire biography.
export function hasDocumentedClaim(person) {
  return personClaims(person).some(claim => claim.certainty === 'documented' && claim.sources.length > 0);
}

export function coverageReport(people, territories = {}, stories = []) {
  const claims = people.flatMap(person => personClaims(person));
  const byId = new Map(people.map(person => [person.id,person]));
  const totals = Object.fromEntries(Object.keys(CERTAINTY).map(key => [key,0]));
  const byField = {};
  for (const claim of claims) {
    totals[claim.certainty] += 1;
    const group = byField[claim.field] ||= {total:0,sourced:0,pending:0};
    group.total += 1;
    if (claim.sources.length) group.sourced += 1;
    if (claim.certainty === 'pending') group.pending += 1;
  }
  const possibleContradictions = people.filter(person =>
    year(person.nac) !== null && year(person.muer) !== null && person.nac > person.muer ||
    ['padre','madre'].some(field => {
      const parent = byId.get(person[field]);
      return parent && year(person.nac) !== null && year(parent.nac) !== null && person.nac - parent.nac < 12;
    })
  ).length;
  const byTerritory = new Map();
  for (const person of people) for (const government of gobiernosDe(person)) {
    if (Number.isInteger(government.desde) && Number.isInteger(government.hasta)) {
      const list=byTerritory.get(government.territorio) || [];
      list.push(government);byTerritory.set(government.territorio,list);
    }
  }
  let territoryGaps = 0;
  for (const [name,governments] of byTerritory) {
    if (!territories[name] || territories[name].naturaleza === 'agrupacion') continue;
    const sorted = governments.sort((a,b)=>a.desde-b.desde);
    let end = sorted[0]?.hasta;
    for (const government of sorted.slice(1)) {
      if (government.desde - end > 50) territoryGaps++;
      end = Math.max(end,government.hasta);
    }
  }
  const storiesToReview = stories.filter(story => story.disponible && story.pasos?.some(step =>
    (step.personas || [step.persona]).some(id => byId.has(id) && personClaims(byId.get(id)).some(claim => claim.certainty === 'pending'))
  )).length;
  return {total:claims.length,sourced:claims.filter(claim => claim.sources.length).length,totals,byField,
    withoutParents:people.filter(person => !person.padre && !person.madre).length,
    incompleteDates:people.filter(person => !year(person.nac) || !year(person.muer)).length,
    governmentsWithoutSource:claims.filter(claim => claim.field === 'Gobierno' && !claim.sources.length).length,
    possibleContradictions,territoryGaps,storiesToReview};
}

// These are triage leads, not automatically diagnosed historical mistakes.
export function coverageTasks(people, limit = 60, territories = {}) {
  const byId = new Map(people.map(person => [person.id,person]));
  const tasks = [];
  const pilot = new Set(PILOT_PERSON_IDS);
  for (const person of people) {
    const priority = pilot.has(person.id) ? 0 : 1;
    if (!person.padre && !person.madre) tasks.push({id:`parents:${person.id}`,personId:person.id,personName:person.nombre,kind:'parents',status:person.documentacion?.ausencias?.padres==='unknown'?'unknown':'not_researched',priority});
    if (!year(person.nac) || !year(person.muer)) tasks.push({id:`dates:${person.id}`,personId:person.id,personName:person.nombre,kind:'dates',status:person.documentacion?.ausencias?.fechas==='unknown'?'unknown':'not_researched',priority});
    for (const claim of personClaims(person)) {
      if (claim.certainty==='disputed') tasks.push({id:`conflict:${claim.id}`,personId:person.id,personName:person.nombre,kind:'conflict',status:'possible_error',priority:-2,detail:`${claim.field}: ${claim.alternatives.join(' · ') || claim.note}`});
      if (claim.field === 'Gobierno' && !claim.sources.length)
        tasks.push({id:claim.id,personId:person.id,personName:person.nombre,kind:'government',status:'not_researched',priority,detail:`${claim.value.titulo} · ${claim.value.territorio} (${claim.interval.from ?? '?'}–${claim.interval.to ?? '?'})`});
    }
    if (year(person.nac) !== null && year(person.muer) !== null && person.nac > person.muer ||
        ['padre','madre'].some(field => {const parent=byId.get(person[field]);return parent && year(person.nac)!==null && year(parent.nac)!==null && person.nac-parent.nac<12;}))
      tasks.push({id:`chronology:${person.id}`,personId:person.id,personName:person.nombre,kind:'chronology',status:'possible_error',priority:-1});
  }
  const byTerritory=new Map();
  for (const person of people) for (const government of gobiernosDe(person)) {
    if (!Number.isInteger(government.desde)||!Number.isInteger(government.hasta)) continue;
    const list=byTerritory.get(government.territorio)||[];
    list.push(government);byTerritory.set(government.territorio,list);
  }
  for (const [territory,list] of byTerritory) {
    if (!territories[territory]||territories[territory].naturaleza==='agrupacion') continue;
    const ordered=list.sort((a,b)=>a.desde-b.desde);
    let end=ordered[0]?.hasta;
    for (const government of ordered.slice(1)) {
      if (government.desde-end>50) tasks.push({id:`gap:${territory}:${end}:${government.desde}`,territory,personName:territory,kind:'territory_gap',status:'not_researched',priority:2,detail:`${end}–${government.desde}`});
      end=Math.max(end,government.hasta);
    }
  }
  return tasks.sort((a,b)=>a.priority-b.priority || a.personName.localeCompare(b.personName,'es') || a.id.localeCompare(b.id)).slice(0,limit);
}
