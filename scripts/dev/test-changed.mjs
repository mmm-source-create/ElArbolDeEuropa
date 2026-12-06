// 7.0.2 · Runs only the tests that can see a changed file.
//
//   npm run test:changed                 changes against origin/main, plus uncommitted ones
//   npm run test:changed -- --base HEAD  only uncommitted changes
//   npm run test:changed -- --list       print the selected files without running them
//
// A test is selected when a changed file is in its import graph (static and dynamic
// imports, `new URL('…', import.meta.url)` and `readFileSync('…')` paths, followed
// recursively through src/, scripts/ and tests/). Changes to the toolchain
// (package.json, the JSX loader, test helpers without imports) select every test.
// The full suite (`npm test`) still runs in CI on every pull request.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';

const root = path.resolve(new URL('../..', import.meta.url).pathname);
const args = process.argv.slice(2);
const option = name => {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : null;
};
const base = option('--base') || 'origin/main';
const git = (...rest) => execFileSync('git', rest, {cwd: root, encoding: 'utf8'}).split('\n').filter(Boolean);

const mergeBase = base === 'HEAD' ? 'HEAD' : git('merge-base', base, 'HEAD')[0];
const changed = new Set([
  ...git('diff', '--name-only', mergeBase),
  ...git('ls-files', '--others', '--exclude-standard'),
].map(file => path.join(root, file)));

const EVERYTHING = ['package.json', 'package-lock.json', 'tests/jsx-loader.mjs', '.nvmrc'].map(file => path.join(root, file));
const testFiles = fs.readdirSync(path.join(root, 'tests')).filter(file => file.endsWith('.test.mjs')).map(file => path.join(root, 'tests', file));

const SPECIFIERS = [
  /\bimport\s[^'"]*?from\s*['"]([^'"]+)['"]/g,
  /\bimport\s*['"]([^'"]+)['"]/g,
  /\bimport\(\s*['"`]([^'"`]+)['"`]\s*\)/g,
  /\bexport\s[^'"]*?from\s*['"]([^'"]+)['"]/g,
  /new URL\(\s*['"`]([^'"`$]+)['"`]\s*,\s*import\.meta\.url\s*\)/g,
];
const graph = new Map();
function dependencies(file) {
  if (graph.has(file)) return graph.get(file);
  const found = new Set();
  graph.set(file, found);
  let source = '';
  try { source = fs.readFileSync(file, 'utf8'); } catch { return found; }
  if (!/\.(m?js|jsx)$/.test(file)) return found;
  for (const pattern of SPECIFIERS) for (const match of source.matchAll(pattern)) {
    const specifier = match[1];
    if (!specifier.startsWith('.')) continue;
    const target = path.resolve(path.dirname(file), specifier);
    const candidates = [target, `${target}.js`, `${target}.mjs`, `${target}.jsx`, path.join(target, 'index.js')];
    const resolved = candidates.find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
    if (resolved) found.add(resolved);
    else if (fs.existsSync(target) && fs.statSync(target).isDirectory()) found.add(`${target}${path.sep}`);
  }
  return found;
}
function closure(file) {
  const seen = new Set([file]), queue = [file];
  while (queue.length) for (const next of dependencies(queue.pop())) if (!seen.has(next)) { seen.add(next); queue.push(next); }
  return seen;
}
const touches = (files, changedFile) => files.has(changedFile)
  || [...files].some(file => file.endsWith(path.sep) && changedFile.startsWith(file));

const everything = [...changed].some(file => EVERYTHING.includes(file));
const selected = everything ? testFiles : testFiles.filter(test => {
  const files = closure(test);
  return [...changed].some(file => touches(files, file));
});

const relative = file => path.relative(root, file);
console.log(`test:changed · ${changed.size} archivos cambiados desde ${base === 'HEAD' ? 'HEAD' : `${base} (${mergeBase.slice(0, 7)})`}`
  + ` · ${selected.length} de ${testFiles.length} tests${everything ? ' (cambio de herramientas: todos)' : ''}`);
if (args.includes('--list')) { for (const file of selected) console.log(`  ${relative(file)}`); process.exit(0); }
if (!selected.length) process.exit(0);
const result = spawnSync(process.execPath, ['--import', './tests/jsx-loader.mjs', '--test', ...selected.map(relative)], {cwd: root, stdio: 'inherit'});
process.exit(result.status ?? 1);
