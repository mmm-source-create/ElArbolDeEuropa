// V13 · Sources of the full house profiles: one list per house, ./fichas/<house>.fuentes.json, with
// {titulo, url, casas}. Kept apart from the texts so that the bibliography does not load them.
const FILES = import.meta.env
  ? import.meta.glob('./fichas/*.fuentes.json', {eager: true, import: 'default'})
  : readWithNode();

function readWithNode() {
  const fs = globalThis.process.getBuiltinModule('node:fs');
  const root = new URL('./fichas/', import.meta.url);
  return Object.fromEntries(fs.readdirSync(root).filter(file => file.endsWith('.fuentes.json'))
    .map(file => [`./fichas/${file}`, JSON.parse(fs.readFileSync(new URL(file, root), 'utf8'))]));
}

export const FUENTES_FICHAS_DINASTIAS = Object.freeze(Object.keys(FILES).sort().flatMap(file => FILES[file])
  .map(source => ({...source, grupo: 'Historia de las casas', territorios: [], personas: []})));
