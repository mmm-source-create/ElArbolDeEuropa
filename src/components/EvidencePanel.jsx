import {uniqueSources} from '../content/uniqueSources.js';
import {ClaimLink,reviewScope} from './ClaimLink.jsx';
import {englishSourceTitle} from '../features/english/v535Vocabulary.js';
import {useState} from 'react';
import {CERTAINTY,citationText,formatClaimDate} from '../evidence/claimFormat.js';
import './evidence.css';
import {profileClaims,profileLabel} from '../features/english/profilePresentation.js';
import {governmentDateRange, governmentCalendarLabel} from '../domain/time/governmentDates.js';

function claimValue(claim,locale,nameById,person) {
  if (claim.field === 'Padre' || claim.field === 'Madre' || claim.field === 'Matrimonio o vínculo conyugal') return nameById(claim.value) || claim.value;
  if (claim.field === 'Gobierno') return `${profileLabel(person,claim.value.titulo)} · ${profileLabel(person,claim.value.territorio)} · ${governmentDateRange(claim.value,locale)}${governmentCalendarLabel(claim.value,locale) ? ` · ${governmentCalendarLabel(claim.value,locale)}` : ''}`;
  if (claim.field === 'Sucesión') {
    const en=locale==='en';
    return `${profileLabel(person,claim.value.territorio)} · ${claim.value.predecesor ? `${nameById(claim.value.predecesor.persona) || (en?'Unrecorded predecessor':'Predecesor no registrado')} → ` : ''}${nameById(claim.value.sucesor?.persona) || (en?'Unrecorded successor':'Sucesor no registrado')} · ${claim.interval.from ?? '?'}`;
  }
  return formatClaimDate(claim,locale);
}

export function EvidenceMark({claim,locale='es'}) {
  if (!claim) return null;
  const en=locale==='en';
  const label=en?{documented:'Documented',approximate:'Approximate',disputed:'Disputed',inferred:'Inferred',pending:'Pending review'}[claim.certainty]:CERTAINTY[claim.certainty];
  return <span className={`evidence-status evidence-${claim.certainty}`} title={claim.sources.length ? `${label} · ${claim.sources[0].title}` : label}>{label}</span>;
}

// 6.3.2: a public record brings its claims (`claims`) and context references
// (`fuentes`) in its page data. The Atlas computes them and passes them in.
// V10 · `embedded`: inside a profile's «Fuentes y evidencia» card, which already lists every source once.
export default function EvidencePanel({person,personId=person?.id,personNameById,compact=false,embedded=false,locale='es',claims:givenClaims,contextual:givenContextual}) {
  const [copyStatus,setCopyStatus]=useState('');
  if (!person) return null;
  const en=locale==='en';
  const label=(es,english)=>en?english:es;
  const fieldEn={'Nacimiento':'Birth','Fallecimiento':'Death','Padre':'Father','Madre':'Mother','Matrimonio o vínculo conyugal':'Marriage or partnership','Gobierno':'Government','Sucesión':'Succession'};
  const certaintyEn={documented:'Documented',approximate:'Approximate',disputed:'Disputed',inferred:'Inferred',pending:'Pending review'};
  const claims=givenClaims||profileClaims(person);
  const relatedNames=new Map([...(person.padres||[]),...(person.conyuges||[]),...(person.hijos||[])].filter(p=>p?.id&&p?.nombre).map(p=>[p.id,p.nombre]));
  const nameById=id=>personNameById?.(id)||person.evidenceNames?.[id]||relatedNames.get(id)||null;
  const contextual=embedded?[]:(givenContextual||person.fuentes||[]);
  const unsourced=claims.filter(claim=>!claim.sources.length).length;
  const copy=async(claim)=>{
    const translated=en&&claim.field==='Gobierno'?{...claim,value:{...claim.value,titulo:profileLabel(person,claim.value.titulo),territorio:profileLabel(person,claim.value.territorio)}}:claim;
    try { await navigator.clipboard.writeText(citationText(translated,person.nombre,locale,nameById)); setCopyStatus(label(`Cita copiada: ${claim.field}.`,`Citation copied: ${fieldEn[claim.field]}.`)); }
    catch { setCopyStatus(label('No se pudo copiar. Selecciona el texto de la ficha.','Could not copy. Select the text on the profile.')); }
  };
  const groups=[
    {key:'dates',es:'Fechas',english:'Dates',claims:claims.filter(c=>['Nacimiento','Fallecimiento'].includes(c.field))},
    {key:'family',es:'Familia y vínculos',english:'Family and relationships',claims:claims.filter(c=>['Padre','Madre','Matrimonio o vínculo conyugal'].includes(c.field))},
    {key:'governments',es:'Gobiernos',english:'Governments',claims:claims.filter(c=>c.field==='Gobierno')},
    {key:'successions',es:'Sucesiones',english:'Successions',claims:claims.filter(c=>c.field==='Sucesión')},
  ].filter(group=>group.claims.length);
  return <section id="historical-evidence" className={`evidence-panel${compact?' evidence-panel-compact':''}${embedded?' evidence-panel-embedded':''}`} aria-label={label(`Evidencia histórica de ${person.nombre}`,`Historical evidence for ${person.nombre}`)}>
    <h3>{embedded?label('Dato por dato','Claim by claim'):label('Evidencia de esta ficha','Evidence for this profile')}</h3>
    <p className="evidence-intro">{({pending:label('Revisión pendiente','Review pending'),partial:label('Revisión parcial','Partial review'),complete:label('Revisión integral de los datos registrados','All recorded claims reviewed')})[reviewScope(claims)]}</p>
    <p className="evidence-intro">{label(`${claims.length} afirmaciones registradas · ${unsourced} sin fuente específica. Las referencias de contexto no verifican por sí solas cada dato.`,`${claims.length} recorded claims · ${unsourced} without a claim-specific source. Context references do not by themselves verify every fact.`)}</p>
    {groups.map(group=><details key={group.key} suppressHydrationWarning>
      <summary>{label(group.es,group.english)} <small>({group.claims.filter(c=>c.sources.length).length}/{group.claims.length} {label('con fuente precisa','with a precise source')})</small></summary>
      <ul className="evidence-claim-list">{group.claims.map(claim=><li key={claim.id} id={`evidence-${claim.id}`}>
        <div><strong>{en?fieldEn[claim.field]:claim.field}</strong><span className={`evidence-status evidence-${claim.certainty}`}>{en?certaintyEn[claim.certainty]:CERTAINTY[claim.certainty]}</span></div>
        <p>{claimValue(claim,locale,nameById,person)}</p>
        {claim.note&&<small lang={locale}>{claim.note}</small>}
        {claim.alternatives.length>0&&<small>{label('Alternativas registradas:','Recorded alternatives:')} {claim.alternatives.join(' · ')}</small>}
        {claim.sources.length ? <div className="evidence-sources">{uniqueSources(claim.sources).map(source=><a key={`${source.url}-${source.locator}`} href={source.url} target="_blank" rel="noreferrer">{source.title}{source.locator&&` · ${source.locator}`}</a>)}</div> : <small>{label('Fuente precisa pendiente de añadir.','A precise source has not yet been added.')}</small>}
        {!compact && <ClaimLink anchor={`evidence-${claim.id}`} en={en}/>}
        <div className="evidence-meta">{claim.reviewedAt ? label(`Revisado el ${claim.reviewedAt}${claim.editor ? ` por ${claim.editor}` : ''}`,`Reviewed on ${claim.reviewedAt}${claim.editor ? ` by ${claim.editor}` : ''}`) : label('Sin revisión individual registrada','No individual review recorded')} · <button type="button" onClick={()=>copy(claim)}>{label('Copiar cita','Copy citation')}</button></div>
      </li>)}</ul>
    </details>)}
    {!claims.length&&<p>{label('No hay afirmaciones estructuradas para esta ficha.','No structured claims are available for this profile.')}</p>}
    {contextual.length>0&&<details><summary>{label('Referencias biográficas y de contexto','Biographical and contextual references')} ({contextual.length})</summary><ul className="evidence-context-links">{contextual.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{en?(person.englishSourceTitles?.[source.titulo]||englishSourceTitle(source.titulo)):source.titulo}</a></li>)}</ul></details>}
    <p className="evidence-copy-status" role="status">{copyStatus}</p>
  </section>;
}
