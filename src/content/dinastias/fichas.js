// V13 · Full house profiles, in both languages: one file per house in ./fichas/. A profile adds to the short
// texts of the house (summary, origin, course, legacy) its chapters, its branches with the people who start
// them, the marriages that changed it, the years for which the page lists its lands and a timeline.
// `linaje` names the houses of the database that form one lineage. `conEnlace` and `sinEnlace` work as in the
// territory cards. Only the generators and tests read these files; the pages receive them in their own data.
// The sources of each house live in <house>.fuentes.json (./fichasFuentes.js).
const FILES = import.meta.env
  ? import.meta.glob(['./fichas/*.json', '!./fichas/*.fuentes.json'], {eager: true, import: 'default'})
  : readWithNode();

function readWithNode() {
  const fs = globalThis.process.getBuiltinModule('node:fs');
  const root = new URL('./fichas/', import.meta.url);
  return Object.fromEntries(fs.readdirSync(root).filter(file => file.endsWith('.json') && !file.endsWith('.fuentes.json'))
    .map(file => [`./fichas/${file}`, JSON.parse(fs.readFileSync(new URL(file, root), 'utf8'))]));
}

const profiles = {};
for (const file of Object.keys(FILES).sort()) {
  const profile = FILES[file];
  if (profiles[profile.casa]) throw new Error(`Ficha dinástica repetida: ${profile.casa} (${file})`);
  profiles[profile.casa] = profile;
}
export const FICHAS_DINASTIAS = Object.freeze(profiles);
