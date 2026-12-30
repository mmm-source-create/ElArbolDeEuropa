// 16.0.0 · Load budget of every public page, in each language.
// Adds up the JavaScript and the stylesheets that the browser downloads to open a page: the shell (index.html), what
// main.jsx asks for next (page data, page tables) and the module of the page with everything it imports statically
// (not what the page asks for later with import()). It fails when a page goes over its budget or reaches a module that
// belongs to the Atlas or to the generator.
// It reads dist/.vite/manifest.json: run it after `npm run build`.
// Usage: node scripts/audits/peso-paginas.mjs [--json]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {PAGES} from '../../src/app/pages.js';

// Kilobytes in gzip. Raising one is a decision: the note of the branch (docs/cambios/) must explain it.
// 16.3.0: the pages in English and the indexes weighed up to 1,924 kB (docs/audits/v16-rendimiento.md).
export const BUDGETS_KB = {
  person: 220, story: 170, dynasty: 190, territory: 175, home: 175, info: 130,
  englishPerson: 220, englishStory: 170, englishDynasty: 190, englishTerritory: 175, englishHome: 175, englishInfo: 130, englishChallenge: 150,
  people: 160, dynasties: 160, territories: 160, stories: 160, peopleIndex: 130, statistics: 140, dhAwards: 140,
  day: 140, event: 150, events: 150, year: 150, years: 150, question: 150, questions: 150, disputes: 150,
};
// The large databases, complete lists and evidence: a page brings its part in its own data.
const FORBIDDEN = [
  'src/data/personas.js', 'src/data/imagenesPersonas.js', 'src/data/imageVariants.js', 'src/data/territorios.js', 'src/content/sources.js',
  'src/content/dinastias/escudos.js', 'src/evidence/claims.js', 'src/evidence/atlasEvidence.js', 'src/features/atlas/Explorer.jsx',
  'src/generated/englishRoutes.json', 'src/generated/englishLabelsRuntime.json', 'src/generated/englishV6Runtime.json', 'src/features/english/v6/atlasPresentation.js',
];
const COMMON = ['index.html', 'src/features/public/staticData.js', 'src/app/pages.js', 'src/utils/pageTables.js'];

const root = path.resolve(import.meta.dirname, '../..');

// The key of a source in the manifest: its own entry, or the chunk that Rolldown named after it.
function chunkOf(manifest, source) {
  if (manifest[source]) return source;
  const name = source.split('/').at(-1).replace(/\.\w+$/, '');
  return Object.keys(manifest).find(key => manifest[key].name === name && manifest[key].file.endsWith('.js'));
}

export function pageWeights(dir = path.join(root, 'dist')) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, '.vite/manifest.json'), 'utf8'));
  const sizes = new Map();
  const size = file => {
    if (!sizes.has(file)) sizes.set(file, zlib.gzipSync(fs.readFileSync(path.join(dir, file)), {level: 9}).length);
    return sizes.get(file);
  };
  return Object.fromEntries(Object.entries(PAGES).map(([key, {source}]) => {
    const page = chunkOf(manifest, source);
    if (!page) throw new Error(`El manifiesto no tiene ${source}`);
    const chunks = new Set(), files = new Set(), queue = [...COMMON.map(item => chunkOf(manifest, item)).filter(Boolean), page];
    while (queue.length) {
      const chunk = queue.pop();
      if (chunks.has(chunk)) continue;
      chunks.add(chunk);
      files.add(manifest[chunk].file);
      for (const css of manifest[chunk].css || []) files.add(css);
      queue.push(...manifest[chunk].imports || []);
    }
    const detail = [...files].map(file => ({file, gzip: size(file)})).sort((a, b) => b.gzip - a.gzip);
    return [key, {source, gzip: detail.reduce((sum, item) => sum + item.gzip, 0), files: detail}];
  }));
}

// The static imports of a module in the source, for what the bundler could hide inside a shared chunk.
const IMPORT = /(?:^|[\n;])\s*(?:import|export)\s*(?:[^'"`;()]*?\bfrom\s*)?['"](\.{1,2}\/[^'"?]+)/g;
export function staticImports(entry) {
  const from = new Map([[entry, null]]), queue = [entry];
  while (queue.length) {
    const file = queue.shift();
    if (!/\.m?jsx?$/.test(file)) continue;
    for (const [, target] of fs.readFileSync(path.join(root, file), 'utf8').matchAll(IMPORT)) {
      const next = path.posix.join(path.posix.dirname(file), target);
      if (from.has(next) || !fs.existsSync(path.join(root, next))) continue;
      from.set(next, file); queue.push(next);
    }
  }
  return from;
}

// The forbidden modules that a page reaches, each with the chain of imports that leads to it.
export function forbiddenImports(source) {
  const from = staticImports(source);
  return FORBIDDEN.filter(file => from.has(file)).map(file => {
    const chain = [];
    for (let step = file; step; step = from.get(step)) chain.unshift(step.split('/').at(-1));
    return chain.join(' → ');
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const weights = pageWeights(), kb = bytes => Math.round(bytes / 1e3), errors = [];
  if (process.argv.includes('--json')) console.log(JSON.stringify(weights, null, 1));
  const rows = Object.entries(weights).map(([key, {source, gzip, files}]) => {
    const budget = BUDGETS_KB[key];
    if (!budget) errors.push(`${key} no tiene presupuesto en scripts/audits/peso-paginas.mjs.`);
    else if (gzip / 1e3 > budget) errors.push(`${key} pesa ${kb(gzip)} kB en gzip, más que su presupuesto de ${budget} kB. Lo más grande: ${files.slice(0, 4).map(f => `${f.file} (${kb(f.gzip)} kB)`).join(', ')}.`);
    for (const chain of forbiddenImports(source)) errors.push(`${key} descarga una base completa: ${chain}.`);
    return [key, kb(gzip), budget];
  });
  if (!process.argv.includes('--json')) for (const [key, gzip, budget] of rows) console.log(`${key.padEnd(18)} ${String(gzip).padStart(4)} kB de ${budget}`);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,
    `\n### Peso de las páginas (JavaScript y estilos, gzip)\n\n| Página | kB | Presupuesto |\n| --- | ---: | ---: |\n${rows.map(row => `| ${row.join(' | ')} |`).join('\n')}\n${errors.map(e => `\n- ${e}`).join('')}\n`);
  if (errors.length) { for (const error of errors) console.error(error); process.exit(1); }
}
