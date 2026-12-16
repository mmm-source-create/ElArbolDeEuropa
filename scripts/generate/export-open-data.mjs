import {execFileSync} from 'node:child_process';
// Exportación de datos para colaboradores (7.10.x): personas, gobiernos, dinastías,
// territorios y acontecimientos fechados, con IDs estables y slugs en español e inglés.
// Uso: npm run generate && npm run export:data  →  exports/tree-of-europe-data.json
// (desde 9.5 npm run generate lo ejecuta con --public y lo deja también en public/datos/).
// No incluye biografías, notas editoriales, retratos ni escudos.
import fs from 'node:fs/promises';
import path from 'node:path';
import {projectRoot} from '../lib/project-paths.mjs';
import {PERSONAS} from '../../src/data/personas.js';
import {HISTORICAL_EVENTS} from '../../src/data/historicalEvents.js';

const SITE = 'https://treeofeurope.eu';
const catalogue = async name => {
  const file = path.join(projectRoot, 'public/catalogos', `${name}.json`);
  const json = JSON.parse(await fs.readFile(file, 'utf8').catch(() => {
    throw new Error(`Falta ${file}: ejecuta antes npm run generate`);
  }));
  return json.items || json;
};
const lastSegment = p => decodeURIComponent(String(p || '').split('/').filter(Boolean).pop() || '');
const sources = list => (list || []).filter(s => s?.url).map(s => ({title: s.title || null, url: s.url}));
const dateFact = d => d && ({
  value: d.valor ?? null, calendar: d.calendario ?? null, precision: d.precision ?? null,
  certainty: d.certeza ?? null, sources: sources(d.fuentes),
});

const [peopleEs, peopleEn, dynastiesEn, territoriesEn, pkg] = await Promise.all([
  catalogue('personas'), catalogue('people-en'), catalogue('dynasties-en'), catalogue('territories-en'),
  fs.readFile(path.join(projectRoot, 'package.json'), 'utf8').then(JSON.parse),
]);
// 9.5: the public copy is built before the merge workflow tags its version, so it names its commit instead.
const PUBLIC = process.argv.includes('--public');
function commitSha() {
  if (process.env.WORKERS_CI_COMMIT_SHA) return process.env.WORKERS_CI_COMMIT_SHA;
  try { return execFileSync('git', ['rev-parse', 'HEAD'], {cwd: projectRoot, stdio: ['ignore', 'pipe', 'ignore']}).toString().trim(); } catch { return null; }
}
// 9.0.0: versions are git tags (vX.Y.Z) set when a branch is merged. 9.5: null without tags (a shallow
// clone in Cloudflare's build): package.json is frozen at 8.8.0 and would mislead; the commit says which one.
function releaseVersion(fallback) {
  try { return execFileSync('git', ['describe', '--tags', '--match', 'v[0-9]*', '--abbrev=0'], {cwd: projectRoot, stdio: ['ignore', 'pipe', 'ignore']}).toString().trim().replace(/^v/, ''); }
  catch { return fallback; }
}
const esById = new Map(peopleEs.map(p => [p.id, p]));
const enById = new Map(peopleEn.map(p => [p.id, p]));
const dynastyByKey = new Map(dynastiesEn.map(d => [d.key, d]));
const territoryByKey = new Map(territoriesEn.map(t => [t.key, t]));

const links = (esPath, enPath) => ({es: `${SITE}${esPath}`, en: enPath ? `${SITE}${enPath}` : null});

const persons = PERSONAS.map(p => {
  const es = esById.get(p.id), en = enById.get(p.id);
  if (!es) throw new Error(`Persona sin ficha pública: ${p.id}`);
  const fechas = p.documentacion?.fechas || {};
  return {
    id: p.id,
    name: {es: p.nombre, en: en?.nombre ?? null},
    epithet: p.sobrenombre || null,
    slug: {es: es.slug, en: en ? lastSegment(en.path) : null},
    url: links(`/es/persona/${es.slug}`, en?.path),
    dynasty: p.dinastia && p.dinastia !== 'Sin casa identificada' ? p.dinastia : null,
    title: p.titulo || null,
    born: p.nac ?? null, bornApprox: Boolean(p.nacAprox), bornDate: dateFact(fechas.nac) || null,
    died: p.muer ?? null, diedApprox: Boolean(p.muerAprox), diedDate: dateFact(fechas.muer) || null,
    father: p.padre || null, mother: p.madre || null,
    spouses: p.conyuges || [], partners: p.amantes || [],
  };
});

const reigns = PERSONAS.flatMap(p => (p.gobiernos || []).map(g => ({
  person: p.id,
  territory: g.territorio,
  from: g.desde ?? null, to: g.hasta ?? null,
  fromDate: g.desdeFecha ?? null, toDate: g.hastaFecha ?? null,
  calendar: g.calendarioFechas ?? null,
  title: g.titulo || null, class: g.clase || null,
  // efectivo, jure uxoris, corregente, regencia, pretensión, titular, rival, disputado, rama…
  condition: g.condicion || null,
  disputedControl: g.controlDisputado || [],
  scope: g.ambito || null, overlord: g.soberano || null,
})));

const dynasties = dynastiesEn.map(d => ({
  key: d.key, name: {es: d.key, en: d.nombre},
  slug: {es: d.slug, en: lastSegment(d.path)},
  url: links(`/es/dinastia/${d.slug}`, d.path),
  members: d.total ?? null,
}));

const territories = territoriesEn.map(t => ({
  key: t.key, name: {es: t.key, en: t.nombre},
  slug: {es: t.slug, en: lastSegment(t.path)},
  url: links(`/es/territorio/${t.slug}`, t.path),
  class: t.clase || null, nature: t.naturaleza || null, regions: t.regiones || [],
  intervals: t.intervalos || [],
}));

const events = HISTORICAL_EVENTS.map(e => ({
  id: e.id, type: e.tipo, title: e.titulo || null, persons: e.personas || [],
  start: dateFact(e.inicio) || null, end: dateFact(e.fin) || null, sources: sources(e.fuentes),
}));

// Comprobaciones mínimas: cada referencia apunta a algo exportado.
const personIds = new Set(persons.map(p => p.id));
const missing = [];
for (const r of reigns) if (!territoryByKey.has(r.territory)) missing.push(`territorio ${r.territory}`);
for (const p of persons) if (p.dynasty && !dynastyByKey.has(p.dynasty)) missing.push(`dinastía ${p.dynasty}`);
for (const p of persons) for (const id of [p.father, p.mother, ...p.spouses]) if (id && !personIds.has(id)) missing.push(`persona ${id}`);
const missingSet = [...new Set(missing)];

const out = {
  meta: {
    project: 'Tree of Europe', site: SITE, version: PUBLIC ? null : releaseVersion(null), commit: PUBLIC ? commitSha() : null, generated: new Date().toISOString(),
    terms: 'Shared for use in Moving Polygons maps. Credit "Data: Tree of Europe" with a link to treeofeurope.eu. Not for redistribution as a dataset or for building a separate genealogy product. Biographies, notes, portraits and coats of arms are not included.',
    ids: 'person.id, dynasty.key and territory.key are the stable identifiers. Slugs are derived from names and may change when a name is corrected; always map through this file. https://treeofeurope.eu/?persona=<id> resolves a person by id.',
    certainty: 'Dates carry certainty (documentada / inferida / aproximada…) and sources only where they have been reviewed; elsewhere they are null. Reign condition distinguishes effective rule from claims, regencies and disputes.',
    counts: {persons: persons.length, reigns: reigns.length, dynasties: dynasties.length, territories: territories.length, events: events.length},
    unresolvedReferences: missingSet,
  },
  persons, reigns, dynasties, territories, events,
};

// 9.5: `--public` also writes the fixed address served by the site, /datos/tree-of-europe-data.json,
// with /datos/version.json beside it (commit, date, counts, size and SHA-256) so a reader can tell
// whether the export changed without downloading it. Unlisted: noindex, out of the sitemaps and
// robots.txt, and readable cross-origin only from movingpolygons.com (cloudflare/routing.js).
const body = JSON.stringify(out);
const targets = [path.join(projectRoot, 'exports')];
if (PUBLIC) targets.push(path.join(projectRoot, 'public/datos'));
for (const dir of targets) {
  await fs.mkdir(dir, {recursive: true});
  await fs.writeFile(path.join(dir, 'tree-of-europe-data.json'), body);
}
if (PUBLIC) {
  const {createHash} = await import('node:crypto');
  await fs.writeFile(path.join(projectRoot, 'public/datos/version.json'), JSON.stringify({
    commit: out.meta.commit, generated: out.meta.generated, counts: out.meta.counts,
    bytes: Buffer.byteLength(body), sha256: createHash('sha256').update(body).digest('hex'),
    url: `${SITE}/datos/tree-of-europe-data.json`,
  }, null, 1) + '\n');
}
console.log(`Exportación: ${targets.map(d => path.join(d, 'tree-of-europe-data.json')).join(', ')} (${(Buffer.byteLength(body) / 1048576).toFixed(1)} MB)`, out.meta.counts,
  missingSet.length ? `referencias sin resolver: ${missingSet.length}` : 'sin referencias rotas');
