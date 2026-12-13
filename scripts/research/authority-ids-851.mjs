// 8.5.1 · External identifiers (Wikidata, GND, VIAF, BnF, DB~e) for the people of the tree, for `sameAs`.
// Only identifiers that the person's own sources already cite are looked up: the GND record (d-nb.info,
// deutsche-biographie.de), the Diccionario Biográfico Español (dbe.rah.es, historia-hispanica.rah.es) and the
// BnF catalogue. Each is resolved to its Wikidata item (haswbstatement), and the item is accepted only if it is a
// human whose birth and death years agree with the person's (±1 year, ±2 when the tree marks the date as
// approximate) and no other cited identifier points to a different item. VIAF and the other identifiers come
// from that item. Needs network access to www.wikidata.org; the cache lives in .cache/authority-851.
// Usage: node scripts/research/authority-ids-851.mjs  → src/data/authorityIds851.json
import fs from 'node:fs';

const CACHE = '.cache/authority-851';
fs.mkdirSync(CACHE, {recursive: true});
const UA = 'TreeOfEurope/8.5 (https://treeofeurope.eu/; authority identifiers for an open historical atlas)';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function api(params) {
  const key = `${CACHE}/${Buffer.from(JSON.stringify(params)).toString('base64url').slice(0, 180)}.json`;
  if (fs.existsSync(key)) return JSON.parse(fs.readFileSync(key, 'utf8'));
  for (let attempt = 0; attempt < 5; attempt++) {
    await sleep(1100 + attempt * 4000);
    const response = await fetch(`https://www.wikidata.org/w/api.php?${new URLSearchParams({format: 'json', ...params})}`, {headers: {'User-Agent': UA}});
    if (response.status === 429 || response.status >= 500) continue;
    const text = await response.text();
    if (!text.startsWith('{')) continue;
    fs.writeFileSync(key, text);
    return JSON.parse(text);
  }
  throw new Error(`Wikidata no responde: ${JSON.stringify(params)}`);
}

// The identifiers each person's own sources cite.
const PATTERNS = [
  ['P227', /d-nb\.info\/gnd\/(\d{7,10}[\dX]|\d{1,8}-[\dX])/g],
  ['P227', /deutsche-biographie\.de\/(?:pnd)?(\d{8,9}[\dX])\.html/g],
  ['P4459', /(?:dbe|historia-hispanica)\.rah\.es\/biografias\/(\d+)/g],
  ['P268', /catalogue\.bnf\.fr\/ark:\/12148\/cb(\d{8}[\dbcdfghjkmnpqrstvwxz])/g],
];
const dir = 'public/personas-meta/';
const people = [];
for (const file of fs.readdirSync(dir)) {
  if (file === 'index.json') continue;
  const p = JSON.parse(fs.readFileSync(dir + file, 'utf8'));
  const text = JSON.stringify([p.fuentes, (p.claims || []).filter(c => c.subject?.id === p.id).map(c => c.sources)]);
  const ids = [];
  for (const [property, pattern] of PATTERNS) for (const match of text.matchAll(pattern)) ids.push(`${property}=${match[1]}`);
  if (ids.length) people.push({id: p.id, nac: p.nac, muer: p.muer, nacAprox: p.nacAprox, muerAprox: p.muerAprox, ids: [...new Set(ids)]});
}
const allIds = [...new Set(people.flatMap(p => p.ids))];
console.log(`${people.length} personas citan ${allIds.length} identificadores`);

// Identifier → Wikidata item, in batches (haswbstatement accepts alternatives with |).
const itemOf = new Map();
for (let i = 0; i < allIds.length; i += 12) {
  const batch = allIds.slice(i, i + 12);
  const result = await api({action: 'query', list: 'search', srsearch: `haswbstatement:${batch.join('|')}`, srlimit: '50', srprop: ''});
  for (const hit of result.query?.search || []) itemOf.set(hit.title, null);
  if (i % 240 === 0) console.log(`búsqueda ${i}/${allIds.length}`);
}
const entities = new Map();
const qids = [...itemOf.keys()];
for (let i = 0; i < qids.length; i += 50) {
  const result = await api({action: 'wbgetentities', ids: qids.slice(i, i + 50).join('|'), props: 'claims|labels', languages: 'es|en'});
  for (const [qid, entity] of Object.entries(result.entities || {})) entities.set(qid, entity);
}
const values = (entity, property) => (entity.claims?.[property] || []).filter(c => c.rank !== 'deprecated').map(c => c.mainsnak?.datavalue?.value).filter(v => v != null);
const yearOf = (entity, property) => {
  const times = values(entity, property).filter(v => v.precision >= 9).map(v => Number(v.time.slice(0, 5)));
  return times.length ? times : null;
};
const byId = new Map();
for (const [qid, entity] of entities) for (const property of ['P227', 'P4459', 'P268']) for (const value of values(entity, property)) {
  const key = `${property}=${value}`;
  if (!byId.has(key)) byId.set(key, new Set());
  byId.get(key).add(qid);
}

const out = {}, rejected = {mismatch: 0, ambiguous: 0, notHuman: 0, noDates: 0, notFound: 0};
for (const person of people) {
  const candidates = new Set(person.ids.flatMap(id => [...(byId.get(id) || [])]));
  if (!candidates.size) { rejected.notFound++; continue; }
  const accepted = [];
  for (const qid of candidates) {
    const entity = entities.get(qid);
    if (!values(entity, 'P31').some(v => v.id === 'Q5')) { rejected.notHuman++; continue; }
    const checks = [[person.nac, person.nacAprox, yearOf(entity, 'P569')], [person.muer, person.muerAprox, yearOf(entity, 'P570')]]
      .filter(([mine, , theirs]) => Number.isFinite(mine) && theirs);
    if (!checks.length) { rejected.noDates++; continue; }
    if (checks.every(([mine, approx, theirs]) => theirs.some(y => Math.abs(y - mine) <= (approx ? 2 : 1)))) accepted.push(qid);
    else rejected.mismatch++;
  }
  if (accepted.length !== 1) { if (accepted.length > 1) rejected.ambiguous++; continue; }
  const entity = entities.get(accepted[0]);
  const first = property => values(entity, property)[0];
  out[person.id] = Object.fromEntries(Object.entries({wikidata: accepted[0], gnd: first('P227'), viaf: first('P214'), bnf: first('P268'), dbe: first('P4459')}).filter(([, v]) => v));
}
const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync('src/data/authorityIds851.json', `${JSON.stringify(sorted, null, 0).replace(/\},"/g, '},\n"')}\n`);
console.log(`Identificadores verificados: ${Object.keys(sorted).length} personas`, rejected);
