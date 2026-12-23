// V13 · Short texts of the houses that were only an outline: summary, origin, course and legacy, in Spanish and
// English. One file per batch in ./breves/, with entries {casa, es:[4 texts], en:[4 texts]}. Only the generators
// and tests read them; the pages receive them in their own data. Their sources live apart, in
// ./fichas/breves-<batch>.fuentes.json (./fichasFuentes.js), so that the bibliography does not load the texts.
const FILES = import.meta.env
  ? import.meta.glob('./breves/*.json', {eager: true, import: 'default'})
  : readWithNode();

function readWithNode() {
  const fs = globalThis.process.getBuiltinModule('node:fs');
  const root = new URL('./breves/', import.meta.url);
  return Object.fromEntries(fs.readdirSync(root).filter(file => file.endsWith('.json'))
    .map(file => [`./breves/${file}`, JSON.parse(fs.readFileSync(new URL(file, root), 'utf8'))]));
}

export const BREVES = Object.freeze(Object.keys(FILES).sort().flatMap(file => FILES[file]));
if (new Set(BREVES.map(({casa}) => casa)).size !== BREVES.length) throw new Error('Casa repetida en los textos breves');

export const CASAS_BREVES = Object.fromEntries(BREVES.map(({casa, es: [resumen, origen, trayectoria, legado]}) =>
  [casa, {resumen, origen, trayectoria, legado, territorios: [], fuentes: []}]));
export const CASAS_BREVES_EN = Object.fromEntries(BREVES.map(({casa, en: [summary, origin, history, legacy]}) =>
  [casa, {summary, origin, history, legacy}]));
