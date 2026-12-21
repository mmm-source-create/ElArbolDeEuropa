// 8.5.1 · Person pages in both languages: their verified external identifiers (`identificadores`, from
// src/data/authorityIds851.json) and the latest review of their documented claims (`revision`: the newest
// `reviewedAt` of the person's own claims and its editor). Recomputed on every run, so it can run again.
import fs from 'node:fs/promises';
const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
// V11.1: src/data/authorityIdsV11.json adds the people found by name and both life years (scripts/research/v11/authority-ids.mjs).
const IDS = {...await readJson('src/data/authorityIdsV11.json'), ...await readJson('src/data/authorityIds851.json')};
const files = [
  ...(await fs.readdir('public/personas-meta')).filter(f => f.endsWith('.json') && f !== 'index.json').map(f => `public/personas-meta/${f}`),
  ...(await fs.readdir('public/english-meta')).filter(f => /^person-.+\.json$/.test(f)).map(f => `public/english-meta/${f}`),
];
let withIds = 0, reviewed = 0;
for (const file of files) {
  const person = await readJson(file);
  if (!person?.id) continue;
  const before = JSON.stringify(person);
  if (IDS[person.id]) { person.identificadores = IDS[person.id]; withIds++; } else delete person.identificadores;
  const own = (person.claims || []).filter(claim => claim.subject?.id === person.id && /^\d{4}-\d{2}-\d{2}$/.test(claim.reviewedAt || ''));
  const latest = own.map(claim => claim.reviewedAt).sort().at(-1);
  if (latest) { person.revision = {fecha: latest, editor: own.find(claim => claim.reviewedAt === latest).editor || 'El Árbol de Europa', afirmaciones: own.length}; reviewed++; } else delete person.revision;
  if (JSON.stringify(person) !== before) await fs.writeFile(file, JSON.stringify(person));
}
console.log(`Identificadores externos: ${withIds} fichas; fecha de revisión: ${reviewed} fichas (es + en).`);
