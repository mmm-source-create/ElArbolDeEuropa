// 9.0.0 · Regresión contra main.
// Hasta la 8.8 la regresión comparaba con una foto del sitio guardada en git
// (tests/baselines/v5-regression.json y common-map.json). Cada PR de datos la
// reescribía y dos PR en paralelo chocaban siempre. Ahora la referencia es main:
// se calcula la misma foto del commit base y del commit propuesto y se informa
// de cada diferencia. Una PR con diferencias tiene que traer su nota de cambios
// (docs/cambios/<nombre>.md), que es la explicación que antes daba --reason.
//
//   node --import ./tests/jsx-loader.mjs scripts/audits/regresion.mjs --foto <archivo>
//       guarda la foto del árbol de trabajo (requiere un build completo en dist/)
//   node --import ./tests/jsx-loader.mjs scripts/audits/regresion.mjs --base <archivo|ref> [--actual <archivo>]
//       compara con la foto base; con una ref (origin/main) la construye en un worktree
//   … --construir-base <ref> --salida <archivo>   solo construye la foto de esa ref
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {projectRoot} from '../lib/project-paths.mjs';
import {resolveHostingRoute} from '../../cloudflare/routing.js';

const args = process.argv.slice(2);
const option = name => args.includes(name) ? args[args.indexOf(name) + 1] : null;
const git = (...rest) => execFileSync('git', rest, {cwd: projectRoot, maxBuffer: 1 << 28}).toString().trim();
export const RECORD_URL = /^\/(?:es|en)\/(?:persona|person|dinastia|dynasty|territorio|territory|historia|story)\/[a-z0-9-]+(?:\/(?:capitulo|chapter)\/\d+)?$/;

export async function takeSnapshot(root = projectRoot) {
  const [{PERSONAS}, {TERRITORIOS}, {dataSnapshot, publicSnapshot}, {currentCommonMapTimeline}] = await Promise.all([
    import('../../src/data/personas.js'), import('../../src/data/territorios.js'),
    import('../schema/regression-snapshot.mjs'), import('../lib/common-map.mjs')]);
  const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  const report = read('dist/ssg-report.json');
  if (report.mode !== 'full') throw new Error('La foto de regresión requiere un build completo (npm run build:artifacts)');
  const routes = read('routes.json');
  const {timeline} = await currentCommonMapTimeline();
  const {inputHash, ...commonMap} = timeline;
  return {
    schema: 2,
    commit: (() => { try { return git('rev-parse', 'HEAD'); } catch { return null; } })(),
    data: await dataSnapshot({people: PERSONAS, territories: TERRITORIOS,
      mapData: read('data/cartography/corridor-locations.json'), root,
      onProgress: year => console.log(`Foto de regresión: ${year}`)}),
    public: await publicSnapshot(root),
    commonMap,
    live: report.pages.map(page => page.path).filter(url => RECORD_URL.test(url)).sort(),
    redirects: (routes.redirects || []).map(rule => rule.source).filter(source => !source.includes(':')).sort(),
    names: Object.fromEntries(PERSONAS.map(person => [person.id, person.nombre])),
  };
}

const ranges = years => years.reduce((list, year) => {
  const last = list.at(-1);
  if (last && year === last[1] + 1) last[1] = year; else list.push([year, year]);
  return list;
}, []).map(([a, b]) => a === b ? String(a) : `${a}–${b}`).join(', ');

const keyDiff = (before = {}, after = {}) => {
  const added = [], removed = [], changed = [];
  for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
    if (!(key in before)) added.push(key);
    else if (!(key in after)) removed.push(key);
    else if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) changed.push(key);
  }
  return {added: added.sort(), removed: removed.sort(), changed: changed.sort()};
};

// Every address that answered in main (and every fixed redirect it kept) must
// still answer: with its page or a permanent redirect to a published page.
export function addressIssues(base, actual, history = []) {
  const live = new Set(actual.live), wasLive = new Set(base.live);
  const fixed = new Set(base.redirects.filter(url => !history.includes(url) && !wasLive.has(url)));
  const issues = [];
  for (const url of new Set([...history, ...base.live, ...base.redirects])) {
    if (live.has(url)) continue;
    const route = resolveHostingRoute(new URL(url, 'https://www.treeofeurope.eu'));
    if (!route.redirect) { if (RECORD_URL.test(url)) issues.push(`${url}: sin página ni redirección`); }
    else if (![301, 308].includes(route.status)) issues.push(`${url}: redirección no permanente`);
    else {
      const target = new URL(route.redirect, 'https://www.treeofeurope.eu').pathname;
      // A fixed redirect is only held to account if its target was a page in main.
      const checked = RECORD_URL.test(target) && (!fixed.has(url) || wasLive.has(target));
      if (checked && !live.has(target)) issues.push(`${url}: redirige a ${route.redirect}, que no está publicada`);
    }
  }
  return issues.sort();
}

export async function compareSnapshots(base, actual, {history = []} = {}) {
  const {describeTimelineChanges} = await import('../../src/cartography/commonMapTimeline.js');
  const name = id => actual.names?.[id] || base.names?.[id] || id;
  const people = keyDiff(base.data.people, actual.data.people);
  const territories = keyDiff(base.data.territories, actual.data.territories);
  const years = {mosaic: [], personal: []};
  for (let year = 1200; year <= 1800; year++) {
    if (base.data.years[year]?.mosaic !== actual.data.years[year]?.mosaic) years.mosaic.push(year);
    if (base.data.years[year]?.personal !== actual.data.years[year]?.personal) years.personal.push(year);
  }
  const geometry = JSON.stringify(base.data.geometry) !== JSON.stringify(actual.data.geometry);
  const pages = keyDiff(base.public.pages, actual.public.pages);
  const tree = base.public.tree !== actual.public.tree;
  const map = describeTimelineChanges(base.commonMap, actual.commonMap);
  const addresses = addressIssues(base, actual, history);
  const lines = [];
  const list = (title, items, format = x => x, limit = 40) => {
    if (!items.length) return;
    lines.push(`**${title}** (${items.length}): ${items.slice(0, limit).map(format).join(' · ')}${items.length > limit ? ' · …' : ''}`, '');
  };
  list('Personas nuevas', people.added, id => `${name(id)} (${id})`);
  list('Personas retiradas', people.removed, id => `${name(id)} (${id})`);
  list('Personas con datos, gobiernos o fuentes cambiados', people.changed, id => `${name(id)} (${id})`);
  list('Territorios nuevos', territories.added);
  list('Territorios retirados', territories.removed);
  list('Territorios cambiados', territories.changed);
  if (years.mosaic.length) lines.push(`**Mosaico del Atlas cambiado en** ${ranges(years.mosaic)}`, '');
  if (years.personal.length) lines.push(`**Mapas personales cambiados en** ${ranges(years.personal)}`, '');
  if (geometry) lines.push('**Geometría base cambiada** (SVG, inventario o rango)', '');
  list('Mapa común', map.map(change => change.text), x => `\n- ${x}`, 60);
  list('Páginas nuevas', pages.added);
  list('Páginas retiradas', pages.removed);
  if (pages.changed.length) lines.push(`**Páginas con contenido cambiado:** ${pages.changed.length}`, '');
  if (tree) lines.push('**Disposición del árbol cambiada**', '');
  const counts = keyDiff(base.public.counts, actual.public.counts);
  for (const key of counts.changed) lines.push(`- Recuento de ${key}: ${base.public.counts[key]} → ${actual.public.counts[key]}`);
  const changes = people.added.length + people.removed.length + people.changed.length
    + territories.added.length + territories.removed.length + territories.changed.length
    + years.mosaic.length + years.personal.length + Number(geometry) + map.length
    + pages.added.length + pages.removed.length + pages.changed.length + Number(tree);
  return {changes, addresses, lines};
}

// Release notes added by this branch since the base commit.
export function addedNotes(baseCommit) {
  if (!baseCommit) return [];
  try {
    return git('diff', '--name-only', '--diff-filter=A', `${baseCommit}`, 'HEAD', '--', 'docs/cambios')
      .split('\n').filter(file => /\.md$/.test(file) && !/README\.md$/.test(file));
  } catch { return []; }
}

// Builds the base commit in a throwaway worktree and returns its snapshot file.
export function buildBase(ref) {
  const sha = git('rev-parse', ref);
  const cache = path.join(projectRoot, '.cache/regresion');
  const file = path.join(cache, `${sha}.json`);
  if (fs.existsSync(file)) return file;
  const tree = path.join(cache, `arbol-${sha.slice(0, 12)}`);
  fs.mkdirSync(cache, {recursive: true});
  if (!fs.existsSync(tree)) git('worktree', 'add', '--detach', tree, sha);
  if (!fs.existsSync(path.join(tree, 'node_modules'))) fs.symlinkSync(path.join(projectRoot, 'node_modules'), path.join(tree, 'node_modules'), 'dir');
  const run = (command, rest) => execFileSync(command, rest, {cwd: tree, stdio: 'inherit', env: {...process.env, SITEMAP_DATE: process.env.SITEMAP_DATE || '2000-01-01'}});
  console.log(`Regresión: construyendo la base ${sha.slice(0, 12)} en ${path.relative(projectRoot, tree)}`);
  run('npm', ['run', 'generate']);
  run('npm', ['run', 'build:artifacts']);
  // The base may predate this script: copy it so that its imports read the base's own data.
  fs.copyFileSync(path.join(projectRoot, 'scripts/audits/regresion.mjs'), path.join(tree, 'scripts/audits/regresion.mjs'));
  run(process.execPath, ['--import', './tests/jsx-loader.mjs', 'scripts/audits/regresion.mjs', '--foto', file]);
  return file;
}

const readHistory = () => {
  const file = path.join(projectRoot, 'tests/baselines/published-urls.txt');
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n').filter(Boolean) : [];
};

async function main() {
  const out = option('--foto');
  if (out) {
    const snapshot = await takeSnapshot();
    fs.mkdirSync(path.dirname(path.resolve(out)), {recursive: true});
    fs.writeFileSync(out, JSON.stringify(snapshot));
    console.log(`Foto de regresión guardada en ${out} (${snapshot.public.paths.length} rutas, ${Object.keys(snapshot.data.people).length} personas).`);
    return;
  }
  const build = option('--construir-base');
  if (build) {
    fs.copyFileSync(buildBase(build), option('--salida') || '.cache/regresion/base.json');
    return;
  }
  const baseArg = option('--base');
  if (!baseArg) throw new Error('Uso: --foto <archivo> | --base <archivo|ref> [--actual <archivo>]');
  const baseFile = fs.existsSync(baseArg) ? baseArg : buildBase(baseArg);
  const base = JSON.parse(fs.readFileSync(baseFile, 'utf8'));
  if (base.schema !== 2) throw new Error(`Foto base con esquema ${base.schema}; se esperaba 2`);
  const actualArg = option('--actual');
  const actual = actualArg ? JSON.parse(fs.readFileSync(actualArg, 'utf8')) : await takeSnapshot();
  const {changes, addresses, lines} = await compareSnapshots(base, actual, {history: readHistory()});
  const notes = addedNotes(base.commit);
  const title = `Regresión frente a main (${base.commit?.slice(0, 12) || 'base'})`;
  const body = [`## ${title}`, '',
    changes ? `${changes} diferencias de datos, mapas o páginas.` : 'Sin diferencias de datos, mapas ni páginas.', '',
    ...lines,
    addresses.length ? `**Direcciones publicadas que dejarían de responder** (${addresses.length}):\n${addresses.slice(0, 40).map(x => `- ${x}`).join('\n')}` : '',
    notes.length ? `Notas de cambios de esta rama: ${notes.join(', ')}` : ''].filter(line => line !== undefined).join('\n');
  const report = path.join(projectRoot, '.cache/audits/regresion.md');
  fs.mkdirSync(path.dirname(report), {recursive: true});
  fs.writeFileSync(report, body + '\n');
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, body + '\n');
  console.log(body);
  if (addresses.length) { console.error('Hay direcciones publicadas sin página ni redirección permanente.'); process.exitCode = 1; }
  if (changes && !notes.length && !args.includes('--sin-nota')) {
    console.error('Esta rama cambia datos, mapas o páginas y no añade ninguna nota en docs/cambios/. '
      + 'Escribe la nota (qué cambia y por qué) y vuelve a ejecutar la comprobación.');
    process.exitCode = 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(projectRoot, 'scripts/audits/regresion.mjs')) await main();
