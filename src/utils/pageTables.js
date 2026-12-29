// 16.1.0 · The tables that a page needs only in part: portraits, coats of arms, addresses in the other language…
// Each one covers the whole Atlas (up to 270 KB compressed), and a page shows a handful of its entries.
//
// - The generator renders a page with the complete tables and notes which entries it read; the page carries those
//   (`page.tables`), so the browser draws the same page without downloading any table.
// - A data file can also bring the entries of its items (`tables`), and seedTables() adds them.
// - When the reader reaches something else (another filter, another chapter), the complete table is downloaded once
//   and the components that call useTables() are drawn again.
//
// useTables() is in useTables.js, because the generators read these tables without React.
// The complete tables are in src/features/public/tables/. Node (generators and tests) provides them all with all.js.

import {loadJsonAsset} from './loadAsset.js';

const LOADERS = {
  // A list of its own, a third of what the Atlas keeps about each portrait (scripts/generate/generate-home.mjs).
  portraits: () => loadJsonAsset('/catalogos/retratos.json').then(portraits => ({default: id => portraits[id]})),
  arms: () => import('../features/public/tables/arms.js'),
  equivalents: () => import('../features/public/tables/equivalents.js'),
  labels: () => import('../features/public/tables/labels.js'),
};
const tables = Object.fromEntries(Object.keys(LOADERS).map(name => [name, {known: new Map(), full: null, request: null}]));
const listeners = new Set();
let version = 0, recording = null;

function changed() { version += 1; for (const listener of listeners) listener(); }

function request(name) {
  const table = tables[name];
  if (table.full || table.request) return;
  if (typeof window === 'undefined') throw new Error(`La tabla «${name}» no está cargada: importar src/features/public/tables/all.js`);
  table.request = LOADERS[name]().then(module => { provideTable(name, module.default); changed(); })
    // Without the table the page keeps its placeholder; the next reading tries again.
    .catch(() => { table.request = null; });
}

// `read` returns the entry of a key, or null. It must be plain JSON.
export function provideTable(name, read) { tables[name].full = read; }

export function readTable(name, key) {
  const table = tables[name];
  if (table.full) {
    const value = table.full(key) ?? null;
    if (recording) (recording[name] ||= {})[key] = value;
    return value;
  }
  if (table.known.has(key)) return table.known.get(key);
  request(name);
  return null;
}

export function seedTables(entries) {
  for (const [name, values] of Object.entries(entries || {})) {
    if (!tables[name]) continue;
    for (const [key, value] of Object.entries(values)) tables[name].known.set(key, value);
  }
}

// Runs a synchronous rendering and returns its result with the entries it read.
export function recordTables(render) {
  const previous = recording;
  recording = {};
  try { const result = render(); return {result, tables: recording}; } finally { recording = previous; }
}

export const subscribeTables = listener => { listeners.add(listener); return () => listeners.delete(listener); };
export const tablesVersion = () => version;
