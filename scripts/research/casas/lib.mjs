// Shared builder for the house batches 971–978 (Barcelona, Savoy, Oldenburg, Wettin, Hohenzollern).
// A spec declares PAGES (source pages), Q (literal passages, checked against .cache/casas/<page>.txt when the
// copy is there) and people; this module turns them into the PEOPLE and LINKS of aplicar-lote.mjs.
import fs from 'node:fs';
const fold = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const medlands = (file, title) => ({title: `Foundation for Medieval Genealogy · MedLands, ${title}`, url: `https://fmg.ac/Projects/MedLands/${file}.htm`});
export const rah = (nid, title) => ({title: `Real Academia de la Historia · Historia Hispánica, «${title}»`, url: `https://historia-hispanica.rah.es/biografias/${nid}-${fold(title)}`});
export const ndb = (gnd, title, work, part = 'ndbcontent') => ({title: `${work} — «${title}»`, titleEn: `${work} — “${title}”`, url: `https://www.deutsche-biographie.de/gnd${gnd}.html#${part}`});
const norm = t => t.normalize('NFC').replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
const CACHE = new URL('../../../.cache/casas/', import.meta.url);

/** Passages that do not appear literally in the cached copy of their page. */
export function missingPassages(Q) {
  const pages = new Map(), out = [];
  for (const [key, [page, ...quotes]] of Object.entries(Q)) {
    if (!pages.has(page)) { const f = new URL(`${page}.txt`, CACHE); pages.set(page, fs.existsSync(f) ? norm(fs.readFileSync(f, 'utf8')) : null); }
    const text = pages.get(page);
    if (text !== null) for (const q of quotes) if (!text.includes(norm(q))) out.push(`${key}: ${q}`);
  }
  return out;
}

/**
 * Date fields of a profile: a full date ('1570-05-22'), a year, or [year] when the source gives it in brackets.
 * Dates from March 1700, when Protestant Germany changed calendar, are Gregorian.
 */
export const fecha = (campo, v) => typeof v === 'string' ? {[campo]: +v.slice(0, 4), [`${campo}Fecha`]: v, ...(v >= '1700-03' ? {[campo === 'nac' ? 'calendarioNac' : 'calendarioMuer']: 'gregoriano'} : {})} : Array.isArray(v) ? {[campo]: v[0], [`${campo}Aprox`]: true} : v ? {[campo]: v} : {};
/** Compact `person`: [Spanish name, English name, English role, nickname?], data (n, m = birth, death), reviews, [resumen, summary], sections, links. */
export const fichas = (person, dinastia) => (id, [nombre, ...en], {n, m, ...datos}, rev, [resumen, summary], parts, rel) =>
  person(id, {nombre, dinastia, ...fecha('nac', n), ...fecha('muer', m), ...datos}, en, rev, resumen, summary, parts, rel);

export function casa({PAGES, Q}) {
  const people = [], links = [], notes = {};
  const missing = missingPassages(Q);
  if (missing.length) throw new Error('Pasajes que no están en la fuente:\n' + missing.join('\n'));
  const S = keys => keys.split(' ').map(k => {
    if (!Q[k]) throw new Error(`Falta el pasaje ${k}`);
    const [page, ...quotes] = Q[k];
    return {...PAGES[page], locator: quotes.map(q => `«${q}»`).join(' '), locatorEn: quotes.map(q => `“${q}”`).join(' ')};
  });
  const govKey = g => `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`;
  const expand = (rev, govs = []) => {
    const out = {};
    for (const [names, keys] of Object.entries(rev)) for (const name of names.split(' '))
      if (name === 'gov') for (const g of govs) out[govKey(g)] ??= S(keys); else out[name.startsWith('gov:') ? govKey(govs[+name.slice(4)]) : name] = S(keys);
    return out;
  };
  /** Government with its note in both languages. */
  const gov = (territorio, desde, hasta, titulo, clase, es, en, extra = {}) => {
    if (es) notes[es] = en;
    return {territorio, desde, hasta, titulo, clase, condicion: 'efectivo', ...(es ? {nota: es} : {}), ...extra};
  };
  /**
   * New person. `rev` maps claims to passage keys ('birth death': 'K1 K2'; 'gov' = every government).
   * `hijos` {ID: 'KEY'} and `esposos` {ID: 'KEY'} link existing people back, as `como` ('padre' or 'madre').
   */
  const person = (id, persona, [name, role, nickname], rev, resumen, summary, parts, {como, hijos = {}, esposos = {}} = {}) => {
    const reviews = expand(rev, persona.gobiernos);
    for (const [spouse, keys] of Object.entries(esposos)) { reviews[`spouse:${spouse}`] = S(keys); links.push({id: spouse, add: {conyuges: [id]}, reviews: {[`spouse:${id}`]: S(keys)}}); }
    for (const [child, keys] of Object.entries(hijos)) links.push({id: child, set: {[como]: id}, reviews: {[como === 'padre' ? 'father' : 'mother']: S(keys)}});
    const conyuges = [...new Set([...(persona.conyuges || []), ...Object.keys(esposos)])];
    const used = Object.fromEntries((persona.gobiernos || []).filter(g => notes[g.nota]).map(g => [g.nota, notes[g.nota]]));
    people.push({id, persona: {reinos: [], ...persona, ...(conyuges.length ? {conyuges} : {}), gobiernos: persona.gobiernos || []},
      en: {name, role, ...(nickname ? {nickname} : {})}, notesEn: used, refs: [], resumen, summary, parts, reviews});
  };
  /** Change to an existing person. */
  const change = (id, set, rev, extra = {}) => links.push({id, set, reviews: expand(rev, set?.gobiernos),
    notesEn: Object.fromEntries((set?.gobiernos || []).filter(g => notes[g.nota]).map(g => [g.nota, notes[g.nota]])), ...extra});
  /** Reviews of some governments of an existing person, without touching those it already had. */
  const anotar = (id, govs, keys) => links.push({id, reviews: expand({gov: keys}, govs)});
  const result = () => ({PEOPLE: people, LINKS: [...links.reduce((m, l) => {
    const o = m.get(l.id) || {id: l.id}, add = {};
    for (const src of [o.add, l.add]) for (const [k, v] of Object.entries(src || {})) add[k] = [...(add[k] || []), ...v];
    const set = {...o.set, ...l.set};
    return m.set(l.id, {...o, ...l, reviews: {...o.reviews, ...l.reviews}, notesEn: {...o.notesEn, ...l.notesEn},
      ...(Object.keys(set).length ? {set} : {}), ...(Object.keys(add).length ? {add} : {})});
  }, new Map()).values()]});
  return {gov, person, change, anotar, result};
}
