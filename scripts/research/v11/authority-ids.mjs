// V11.1 · Fichas de autoridad para las personas que la 8.5.1 no pudo identificar porque sus
// fuentes no citaban un identificador (GND, DB~e, BnF). Se busca la persona por su nombre inglés y
// español en Wikidata y se acepta un elemento solo si: es un ser humano, su año de nacimiento Y su
// año de muerte coinciden con los del árbol (±1 año; ±2 si el árbol los marca como aproximados) y es
// el único candidato que cumple. Wikidata no se cita como fuente: solo sirve para el `sameAs` y para
// enlazar las fichas de autoridad (GND, VIAF, BnF, DB~e).
// Uso: node scripts/research/v11/authority-ids.mjs → src/data/authorityIdsV11.json (caché en .cache/authority-v11)
import fs from 'node:fs';

const CACHE = '.cache/authority-v11';
fs.mkdirSync(CACHE, {recursive: true});
const UA = 'TreeOfEurope/11 (https://treeofeurope.eu/; authority identifiers for an open historical atlas)';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function api(params) {
  const key = `${CACHE}/${Buffer.from(JSON.stringify(params)).toString('base64url').slice(0, 180)}.json`;
  if (fs.existsSync(key)) return JSON.parse(fs.readFileSync(key, 'utf8'));
  for (let attempt = 0; attempt < 5; attempt++) {
    await sleep(250 + attempt * 4000);
    const response = await fetch(`https://www.wikidata.org/w/api.php?${new URLSearchParams({format: 'json', ...params})}`, {headers: {'User-Agent': UA}});
    if (response.status === 429 || response.status >= 500) continue;
    const text = await response.text();
    if (!text.startsWith('{')) continue;
    fs.writeFileSync(key, text);
    return JSON.parse(text);
  }
  throw new Error(`Wikidata no responde: ${JSON.stringify(params)}`);
}

const known = JSON.parse(fs.readFileSync('src/data/authorityIds851.json', 'utf8'));
const english = new Map();
for (const file of fs.readdirSync('public/english-meta').filter(f => f.startsWith('person-'))) {
  const p = JSON.parse(fs.readFileSync(`public/english-meta/${file}`, 'utf8'));
  english.set(p.id, p.name || p.nombre);
}
const people = [];
for (const file of fs.readdirSync('public/personas-meta')) {
  if (file === 'index.json') continue;
  const p = JSON.parse(fs.readFileSync(`public/personas-meta/${file}`, 'utf8'));
  if (known[p.id] || !Number.isInteger(p.nac) || !Number.isInteger(p.muer)) continue;
  people.push({id: p.id, nac: p.nac, muer: p.muer, nacAprox: p.nacAprox, muerAprox: p.muerAprox,
    searches: [[english.get(p.id), 'en'], [p.nombre, 'es']].filter(([name]) => name)});
}
console.log(`${people.length} personas sin ficha de autoridad y con los dos años`);

const values = (entity, property) => (entity?.claims?.[property] || []).filter(c => c.rank !== 'deprecated').map(c => c.mainsnak?.datavalue?.value).filter(v => v != null);
const years = (entity, property) => values(entity, property).filter(v => v.precision >= 9).map(v => Number(v.time.slice(0, 5)));
const entities = new Map();
async function load(qids) {
  const missing = qids.filter(q => !entities.has(q));
  for (let i = 0; i < missing.length; i += 50) {
    const result = await api({action: 'wbgetentities', ids: missing.slice(i, i + 50).join('|'), props: 'claims'});
    for (const [qid, entity] of Object.entries(result.entities || {})) entities.set(qid, entity);
  }
}

const out = {}, rejected = {notFound: 0, ambiguous: 0};
let n = 0;
for (const person of people) {
  if (++n % 100 === 0) console.log(`${n}/${people.length} · ${Object.keys(out).length} identificadas`);
  const candidates = new Set();
  for (const [name, language] of person.searches) {
    const result = await api({action: 'wbsearchentities', search: name, language, uselang: language, type: 'item', limit: '10'});
    for (const hit of result.search || []) candidates.add(hit.id);
  }
  // Si la búsqueda por etiqueta no da con nadie, búsqueda de texto completo entre seres humanos.
  if (!candidates.size || !(await acceptedOf(person, candidates)).length) {
    for (const [name] of person.searches) {
      const result = await api({action: 'query', list: 'search', srsearch: `${name} haswbstatement:P31=Q5`, srlimit: '8', srprop: ''});
      for (const hit of result.query?.search || []) candidates.add(hit.title);
    }
  }
  const accepted = await acceptedOf(person, candidates);
  if (accepted.length !== 1) { rejected[accepted.length ? 'ambiguous' : 'notFound']++; continue; }
  const entity = entities.get(accepted[0]);
  const first = property => values(entity, property)[0];
  out[person.id] = Object.fromEntries(Object.entries({wikidata: accepted[0], gnd: first('P227'), viaf: first('P214'), bnf: first('P268'), dbe: first('P4459')}).filter(([, v]) => v));
}
async function acceptedOf(person, candidates) {
  await load([...candidates]);
  return [...candidates].filter(qid => {
    const entity = entities.get(qid);
    if (!values(entity, 'P31').some(v => v.id === 'Q5')) return false;
    const b = years(entity, 'P569'), d = years(entity, 'P570');
    if (!b.length || !d.length) return false;
    return b.some(y => Math.abs(y - person.nac) <= (person.nacAprox ? 2 : 1)) && d.some(y => Math.abs(y - person.muer) <= (person.muerAprox ? 2 : 1));
  });
}
// Un mismo elemento no puede quedar asignado a dos fichas (ni a una ya identificada en la 8.5.1).
const taken = new Map(Object.entries(known).map(([id, v]) => [v.wikidata, id]));
const counts = {};
for (const v of Object.values(out)) counts[v.wikidata] = (counts[v.wikidata] || 0) + 1;
for (const [id, v] of Object.entries(out)) if (counts[v.wikidata] > 1 || taken.has(v.wikidata)) { delete out[id]; rejected.ambiguous++; }
const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync('src/data/authorityIdsV11.json', `${JSON.stringify(sorted, null, 0).replace(/\},"/g, '},\n"')}\n`);
console.log(`Identificadores verificados: ${Object.keys(sorted).length} personas`, rejected);
