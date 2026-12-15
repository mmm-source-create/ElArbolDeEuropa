// 8.8.0 · Writes the batch of the bishops of Utrecht (9.1.0: src/lotes/880-obispos-utrecht/):
// new people, changes to existing ones, bilingual cards, English date notes and claim
// reviews. Idempotent: rerun after editing spec.mjs.
import fs from 'node:fs';
import {PEOPLE_880, LINKS_880} from './spec.mjs';
const root = new URL('../../../', import.meta.url);
const L = 'src/lotes/880-obispos-utrecht/';
fs.mkdirSync(new URL(L, root), {recursive: true});
const write = (name, value) => fs.writeFileSync(new URL(L + name, root), JSON.stringify(value, null, 1) + '\n');

// Day-precise deaths and births carry the dated model (AGENTS.md, 6.4.2).
const exact = (person, field, reviewList) => {
  const year = person[field];
  const iso = {muer: person.gobiernos?.find(g => g.hastaFecha && +g.hastaFecha.slice(0, 4) === year)?.hastaFecha}[field];
  if (!iso) return null;
  return {tipo: 'precisa', valor: iso, calendario: 'juliano', precision: 'dia', certeza: 'documentada',
    nota: 'Fecha conservada en el calendario de la fuente citada.', fuentes: reviewList.map(({title, url, locator, locatorEn}) => ({title, url, locator, locatorEn}))};
};
const newPeople = PEOPLE_880.map(({id, persona, reviews}) => {
  const p = {id, ...persona};
  const muer = exact(p, 'muer', reviews.death);
  if (muer) p.documentacion = {fechas: {muer}};
  return p;
});
fs.writeFileSync(new URL(L + 'personas.json', root), '[\n' + newPeople.map(p => JSON.stringify(p)).join(',\n') + '\n]\n');
write('cambios.json', Object.fromEntries(LINKS_880.map(link => [link.id, link.set])));
write('lote.json', {titulo: 'Obispos de Utrecht (1198–1528), 8.8.0', grupoFuentes: 'Obispos de Utrecht'});

const people = {}, notes = {};
for (const r of PEOPLE_880) {
  const allSources = Object.values(r.reviews).flat();
  const refs = [];
  for (const s of allSources) if (!refs.some(x => x.url === s.url)) refs.push({titulo: s.title, url: s.url});
  people[r.id] = {name: r.en.name, role: r.en.role, aliases: r.persona.aliases || [], resumen: r.resumen, summary: r.summary, refs, parts: [r.part]};
  Object.assign(notes, r.notesEn);
}
write('fichas.json', people);
write('notas-fechas.json', notes);

const reviews = {};
const add = (id, rev, govs = []) => { for (const [k, sources] of Object.entries(rev || {})) {
  const g = govs.find(g => k === `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`);
  const dateSources = g && Object.fromEntries(['desdeFecha', 'hastaFecha'].filter(f => g[f]).map(f => [f, sources]));
  reviews[`person:${id}:${k}`] = {reviewedAt: '2026-12-14', editor: 'El Árbol de Europa', certainty: 'documented', sources, ...(dateSources && Object.keys(dateSources).length ? {dateSources} : {})};
} };
for (const r of PEOPLE_880) add(r.id, r.reviews, r.persona.gobiernos);
for (const l of LINKS_880) add(l.id, l.reviews);
write('revisiones.json', reviews);
console.log('people', PEOPLE_880.length, 'reviews', Object.keys(reviews).length);
