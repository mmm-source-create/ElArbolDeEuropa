// V12 · Reviewed territory cards, in both languages. Each file of ./fichas/ is
// a batch: {"Polonia": {resumen, summary, historia: {origen, gobierno,
// desenlace}, history: {…}, evolucion: [{anio, texto, text}]}}. `sinEnlace`
// lists names that must stay plain text: a person the database lacks but whose
// name another one carries (Ramón Berenguer IV of Barcelona). `conEnlace` lists
// the ids of people whose name several share and that the card means (Carlos V
// in the Low Countries). Only the
// generators and tests read them; the pages receive them in their own data.
// The sources of each batch live in <batch>.fuentes.json (./fichasFuentes.js).
const FILES = import.meta.env
  ? import.meta.glob(['./fichas/*.json', '!./fichas/*.fuentes.json'], {eager: true, import: 'default'})
  : readWithNode();

function readWithNode() {
  const fs = globalThis.process.getBuiltinModule('node:fs');
  const root = new URL('./fichas/', import.meta.url);
  return Object.fromEntries(fs.readdirSync(root).filter(file => file.endsWith('.json') && !file.endsWith('.fuentes.json'))
    .map(file => [`./fichas/${file}`, JSON.parse(fs.readFileSync(new URL(file, root), 'utf8'))]));
}

const cards = {};
for (const file of Object.keys(FILES).sort()) for (const [name, card] of Object.entries(FILES[file])) {
  if (cards[name]) throw new Error(`Ficha territorial repetida: ${name} (${file})`);
  cards[name] = card;
}
export const FICHAS_TERRITORIOS = Object.freeze(cards);
