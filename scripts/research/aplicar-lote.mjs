// 9.4 · Writes a data batch (src/lotes/<carpeta>/) from a spec module: new people, changes to existing
// ones, bilingual cards, English date notes and claim reviews. Idempotent: rerun after editing the spec.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote910/spec.mjs
// The spec exports LOTE {carpeta, titulo, grupoFuentes, revisado}, PEOPLE and LINKS (see lote910/spec.mjs).
// Spec-only person fields, removed from the record: nacFecha / muerFecha (ISO day, sourced by the birth /
// death reviews) and calendario (of those two dates; 'juliano' by default), or calendarioNac / calendarioMuer.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {PERSONAS} from '../../src/data/personas.js';
const {LOTE, PEOPLE, LINKS = []} = await import(pathToFileURL(path.resolve(process.argv[2])).href);
const root = new URL('../../', import.meta.url);
const L = `src/lotes/${LOTE.carpeta}/`;
fs.mkdirSync(new URL(L, root), {recursive: true});
const write = (name, value) => fs.writeFileSync(new URL(L + name, root), JSON.stringify(value, null, 1) + '\n');
const plain = list => list.map(({title, url, locator, locatorEn}) => ({title, url, locator, locatorEn}));

// Day-precise births and deaths carry the dated model (AGENTS.md, 6.4.2).
const exact = (iso, calendario, reviewList) => iso && reviewList?.length ? {tipo: 'precisa', valor: iso, calendario, precision: 'dia',
  certeza: 'documentada', nota: 'Fecha conservada en el calendario de la fuente citada.', fuentes: plain(reviewList)} : null;
/** Record without the spec-only dates, which move to documentacion.fechas. */
const dated = (persona, reviews = {}) => {
  const {nacFecha, muerFecha, calendario = 'juliano', calendarioNac = calendario, calendarioMuer = calendario, ...rest} = persona;
  const p = {...rest};
  const fechas = {};
  const nac = exact(nacFecha, calendarioNac, reviews.birth), muer = exact(muerFecha, calendarioMuer, reviews.death);
  if (nac) fechas.nac = nac;
  if (muer) fechas.muer = muer;
  if (Object.keys(fechas).length) p.documentacion = {...p.documentacion, fechas: {...p.documentacion?.fechas, ...fechas}};
  return p;
};
const newPeople = PEOPLE.map(({id, persona, reviews}) => ({id, ...dated(persona, reviews)}));
fs.writeFileSync(new URL(L + 'personas.json', root), '[\n' + newPeople.map(p => JSON.stringify(p)).join(',\n') + '\n]\n');

// cambios.json replaces whole fields: list additions (`add`) are merged with the current value.
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const cambios = {};
for (const link of LINKS) {
  const base = byId.get(link.id);
  if (!base) throw new Error(`Falta ${link.id}`);
  const fields = link.set ? dated({...(link.set.nacFecha || link.set.muerFecha ? {documentacion: base.documentacion} : {}), ...link.set}, link.reviews) : {};
  for (const [k, extra] of Object.entries(link.add || {})) fields[k] = [...new Map([...(base[k] || []), ...extra]
    .map(value => [value && typeof value === 'object' ? JSON.stringify(Object.fromEntries(Object.entries(value).sort(([a],[b])=>a.localeCompare(b)))) : value, value])).values()];
  // A link with reviews only (its person is edited in a later batch's own files) adds no change.
  if (Object.keys(fields).length) cambios[link.id] = fields;
}
write('cambios.json', cambios);
write('lote.json', {titulo: LOTE.titulo, grupoFuentes: LOTE.grupoFuentes});

const people = {}, notes = {};
for (const r of PEOPLE) {
  const refs = (r.refs || []).map(({titulo,title,url})=>({titulo:titulo || title,url}));
  for (const s of Object.values(r.reviews).flat()) if (!refs.some(x => x.url === s.url)) refs.push({titulo: s.title, url: s.url});
  people[r.id] = {name: r.en.name, role: r.en.role, ...(r.en.nickname ? {nickname:r.en.nickname} : {}), aliases: r.persona.aliases || [], resumen: r.resumen, summary: r.summary, refs, parts: r.parts || [r.part]};
  Object.assign(notes, r.notesEn);
}
// A LINKS entry may also carry `ficha` ({en, aliases, resumen, summary, parts, refs}): a full bilingual card for an
// existing person, which replaces the shorter text it had elsewhere.
for (const l of LINKS) {
  Object.assign(notes, l.notesEn);
  if (!l.ficha) continue;
  const f = l.ficha, refs = [...(f.refs || [])];
  for (const s of Object.values(l.reviews || {}).flat()) if (!refs.some(x => x.url === s.url)) refs.push({titulo: s.title, url: s.url});
  people[l.id] = {name: f.en.name, role: f.en.role, ...(f.en.nickname ? {nickname: f.en.nickname} : {}), aliases: f.aliases || l.set?.aliases || byId.get(l.id).aliases || [], resumen: f.resumen, summary: f.summary, refs, parts: f.parts};
}
write('fichas.json', people);
write('notas-fechas.json', notes);

const reviews = {};
const add = (id, rev, govs = []) => { for (const [k, sources] of Object.entries(rev || {})) {
  const g = govs.find(g => k === `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`);
  const dateSources = g && Object.fromEntries(['desdeFecha', 'hastaFecha'].filter(f => g[f]).map(f => [f, sources]));
  reviews[`person:${id}:${k}`] = {reviewedAt: LOTE.revisado, editor: 'El Árbol de Europa', certainty: 'documented', sources,
    ...(dateSources && Object.keys(dateSources).length ? {dateSources} : {})};
} };
for (const r of PEOPLE) add(r.id, r.reviews, r.persona.gobiernos);
for (const l of LINKS) add(l.id, l.reviews, l.set?.gobiernos);
write('revisiones.json', reviews);
console.log(LOTE.carpeta, 'people', PEOPLE.length, 'changes', Object.keys(cambios).length, 'reviews', Object.keys(reviews).length);
