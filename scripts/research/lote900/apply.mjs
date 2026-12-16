// 9.4 · Writes the batch of the counts of Guelders (src/lotes/900-condes-gueldres/): new
// people, changes to existing ones, bilingual cards, English date notes and claim reviews.
// Idempotent: rerun after editing spec.mjs. Same shape as scripts/research/release880/apply.mjs.
import fs from 'node:fs';
import {LOTE, PEOPLE, LINKS} from './spec.mjs';
import {PERSONAS} from '../../../src/data/personas.js';
const root = new URL('../../../', import.meta.url);
const L = `src/lotes/${LOTE.carpeta}/`;
fs.mkdirSync(new URL(L, root), {recursive: true});
const write = (name, value) => fs.writeFileSync(new URL(L + name, root), JSON.stringify(value, null, 1) + '\n');
const plain = list => list.map(({title, url, locator, locatorEn}) => ({title, url, locator, locatorEn}));

// Day-precise deaths carry the dated model (AGENTS.md, 6.4.2): an explicit muerFecha in the
// spec, or the end date of a government that ends in the year of death.
const exactDeath = (person, iso, reviewList) => {
  iso ||= person.gobiernos?.find(g => g.hastaFecha && +g.hastaFecha.slice(0, 4) === person.muer)?.hastaFecha;
  if (!iso || !reviewList?.length) return null;
  return {tipo: 'precisa', valor: iso, calendario: 'juliano', precision: 'dia', certeza: 'documentada',
    nota: 'Fecha conservada en el calendario de la fuente citada.', fuentes: plain(reviewList)};
};
const newPeople = PEOPLE.map(({id, persona, reviews}) => {
  const {muerFecha, ...rest} = persona;
  const p = {id, ...rest};
  const muer = exactDeath(p, muerFecha, reviews.death);
  if (muer) p.documentacion = {fechas: {muer}};
  return p;
});
fs.writeFileSync(new URL(L + 'personas.json', root), '[\n' + newPeople.map(p => JSON.stringify(p)).join(',\n') + '\n]\n');

// cambios.json replaces whole fields: list additions are merged with the current value.
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const cambios = {};
for (const link of LINKS) {
  const base = byId.get(link.id);
  if (!base) throw new Error(`Falta ${link.id} en personas.js`);
  const fields = {...(link.set || {})};
  for (const [k, extra] of Object.entries(link.add || {})) fields[k] = [...new Set([...(base[k] || []), ...extra])];
  cambios[link.id] = fields;
}
write('cambios.json', cambios);
write('lote.json', {titulo: LOTE.titulo, grupoFuentes: LOTE.grupoFuentes});

const people = {}, notes = {};
for (const r of PEOPLE) {
  const refs = [];
  for (const s of Object.values(r.reviews).flat()) if (!refs.some(x => x.url === s.url)) refs.push({titulo: s.title, url: s.url});
  people[r.id] = {name: r.en.name, role: r.en.role, aliases: r.persona.aliases || [], resumen: r.resumen, summary: r.summary, refs, parts: [r.part]};
  Object.assign(notes, r.notesEn);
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
for (const l of LINKS) add(l.id, l.reviews);
write('revisiones.json', reviews);
console.log('people', PEOPLE.length, 'changes', Object.keys(cambios).length, 'reviews', Object.keys(reviews).length);
