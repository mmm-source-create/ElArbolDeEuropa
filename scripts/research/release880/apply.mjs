// 8.8.0 · Writes the bishops of Utrecht and their links into personas.js, the bilingual cards
// (src/content/v880), the English notes and the claim reviews. Idempotent: rerun after editing spec.mjs.
import fs from 'node:fs';
import {PEOPLE_880, LINKS_880} from './spec.mjs';
const root = new URL('../../../', import.meta.url);
const file = new URL('src/data/personas.js', root);
let lines = fs.readFileSync(file, 'utf8').split('\n');
const ids = new Set(PEOPLE_880.map(p => p.id));
lines = lines.filter(l => !ids.has((l.match(/^  \{"id":"([^"]+)"/) || [])[1]));

// Day-precise deaths and births carry the dated model (AGENTS.md, 6.4.2).
const exact = (person, field, reviewList) => {
  const year = person[field];
  const iso = {muer: person.gobiernos?.find(g => g.hastaFecha && +g.hastaFecha.slice(0, 4) === year)?.hastaFecha}[field];
  if (!iso) return null;
  return {tipo: 'precisa', valor: iso, calendario: 'juliano', precision: 'dia', certeza: 'documentada',
    nota: 'Fecha conservada en el calendario de la fuente citada.', fuentes: reviewList.map(({title, url, locator, locatorEn}) => ({title, url, locator, locatorEn}))};
};
const newLines = PEOPLE_880.map(({id, persona, reviews}) => {
  const p = {id, ...persona};
  const muer = exact(p, 'muer', reviews.death);
  if (muer) p.documentacion = {fechas: {muer}};
  return '  ' + JSON.stringify(p) + ',';
});
const end = lines.lastIndexOf('];');
lines.splice(end, 0, ...newLines);
// The line before '];' must not end with a dangling comma problem: JS arrays allow it.
for (const link of LINKS_880) {
  const i = lines.findIndex(l => l.startsWith(`  {"id":"${link.id}",`));
  if (i < 0) throw Error('missing ' + link.id);
  const trail = lines[i].endsWith(',') ? ',' : '';
  const p = JSON.parse(lines[i].trim().replace(/,$/, ''));
  Object.assign(p, link.set);
  lines[i] = '  ' + JSON.stringify(p) + trail;
}
fs.writeFileSync(file, lines.join('\n'));

const S = 'src/content/v880/';
fs.mkdirSync(new URL(S, root), {recursive: true});
const people = {}, notes = {};
for (const r of PEOPLE_880) {
  const allSources = Object.values(r.reviews).flat();
  const refs = [];
  for (const s of allSources) if (!refs.some(x => x.url === s.url)) refs.push({titulo: s.title, url: s.url});
  people[r.id] = {name: r.en.name, role: r.en.role, aliases: r.persona.aliases || [], resumen: r.resumen, summary: r.summary, refs, parts: [r.part]};
  Object.assign(notes, r.notesEn);
}
fs.writeFileSync(new URL(S + 'people.json', root), JSON.stringify(people, null, 1) + '\n');
fs.writeFileSync(new URL(S + 'dateNotes.json', root), JSON.stringify(notes, null, 1) + '\n');
fs.writeFileSync(new URL(S + 'index.js', root), "// 8.8.0 · Bishops of Utrecht (1198–1528) and the people who tie them to the tree.\nimport PEOPLE from './people.json' with {type:'json'};\nexport const V880_RECORDS=PEOPLE;\n");

const reviews = {};
const add = (id, rev, govs = []) => { for (const [k, sources] of Object.entries(rev || {})) {
  const g = govs.find(g => k === `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`);
  const dateSources = g && Object.fromEntries(['desdeFecha', 'hastaFecha'].filter(f => g[f]).map(f => [f, sources]));
  reviews[`person:${id}:${k}`] = {reviewedAt: '2026-12-14', editor: 'El Árbol de Europa', certainty: 'documented', sources, ...(dateSources && Object.keys(dateSources).length ? {dateSources} : {})};
} };
for (const r of PEOPLE_880) add(r.id, r.reviews, r.persona.gobiernos);
for (const l of LINKS_880) add(l.id, l.reviews);
fs.writeFileSync(new URL('src/evidence/release880Reviews.js', root),
  '// 8.8.0: bishops of Utrecht (1198–1528), William I of Holland, Charles I of Baden and their families.\nexport const RELEASE_880_REVIEWS=' + JSON.stringify(reviews, null, 1) + ';\n');
console.log('people', PEOPLE_880.length, 'reviews', Object.keys(reviews).length);
