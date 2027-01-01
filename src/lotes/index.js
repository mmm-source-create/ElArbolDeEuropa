// 9.1.0 · Lotes de datos.
// Cada lote (gobernantes de un territorio, una casa, una serie de biografías)
// vive en su propia carpeta src/lotes/<nombre>/ y se descubre solo: añadir un
// lote no toca ningún archivo compartido (personas.js, sources.js,
// reviewRecords.js, v607People.js, profileVocabulary.js), así que dos ramas que
// añaden lotes distintos no chocan. Formato en src/lotes/README.md.
//
// Archivos de un lote (todos opcionales):
//   lote.json          {"titulo": "...", "grupoFuentes": "..."}
//   personas.json      fichas nuevas, en el formato de PERSONAS
//   cambios.json       {"ID": {campo: valor}} sobre fichas existentes
//   fichas.json        textos bilingües por ID (formato de src/content/v880/people.json)
//   revisiones.json    revisiones de afirmaciones por clave (src/evidence)
//   notas-fechas.json  notas de fechas, español → inglés
//
// Los lotes se aplican en orden alfabético de carpeta, después de los datos base.

// Vite (navegador y SSR) define import.meta.env y resuelve import.meta.glob al
// compilar; Node sin Vite (tests, generadores, auditorías) lee la carpeta.
// Las revisiones (revisiones.json) no entran aquí con Vite: las carga
// src/lotes/revisiones.js, que solo importa src/evidence/reviewRecords.js, para
// que no pesen en el arranque del Atlas (V11.2). Tampoco las notas de fechas
// (notas-fechas.json), que solo importa la edición inglesa por src/lotes/notasFechas.js.
const FILES = import.meta.env
  ? import.meta.glob(['./*/*.json', '!./*/revisiones.json', '!./*/notas-fechas.json'], {eager: true, import: 'default'})
  : readWithNode();

export function readWithNode() {
  const fs = globalThis.process.getBuiltinModule('node:fs');
  const root = new URL('./', import.meta.url);
  const files = {};
  for (const entry of fs.readdirSync(root, {withFileTypes: true})) {
    if (!entry.isDirectory()) continue;
    for (const file of fs.readdirSync(new URL(`./${entry.name}/`, root))) {
      if (file.endsWith('.json')) files[`./${entry.name}/${file}`] = JSON.parse(fs.readFileSync(new URL(`./${entry.name}/${file}`, root), 'utf8'));
    }
  }
  return files;
}

const KINDS = {'lote.json': 'meta', 'personas.json': 'personas', 'cambios.json': 'cambios', 'fichas.json': 'fichas',
  'revisiones.json': 'revisiones', 'notas-fechas.json': 'notasFechas'};

function group(files) {
  const lotes = new Map();
  for (const key of Object.keys(files).sort()) {
    const [, nombre, file] = /^\.\/([^/]+)\/([^/]+)$/.exec(key) || [];
    const kind = KINDS[file];
    if (!kind) throw new Error(`Archivo de lote desconocido: src/lotes/${nombre}/${file}`);
    if (!lotes.has(nombre)) lotes.set(nombre, {nombre, meta: {}, personas: [], cambios: {}, fichas: {}, revisiones: {}, notasFechas: {}});
    lotes.get(nombre)[kind] = files[key];
  }
  return [...lotes.values()];
}

export const LOTES = Object.freeze(group(FILES));

// Adds each batch's new people and changes to a PERSONAS-shaped array, in place.
export function aplicarLotes(people, lotes = LOTES) {
  const byId = new Map(people.map(person => [person.id, person]));
  for (const lote of lotes) {
    for (const person of lote.personas) {
      if (byId.has(person.id)) throw new Error(`Lote ${lote.nombre}: la ficha ${person.id} ya existe`);
      people.push(person);
      byId.set(person.id, person);
    }
    for (const [id, fields] of Object.entries(lote.cambios)) {
      if (!byId.has(id)) throw new Error(`Lote ${lote.nombre}: cambio sobre ${id}, que no existe`);
      Object.assign(byId.get(id), fields);
    }
  }
  return people;
}

export const LOTE_FICHAS = Object.freeze(Object.assign({}, ...LOTES.map(lote => lote.fichas)));

// Bibliography entries from the references of each batch's bilingual cards.
export const LOTE_FUENTES = LOTES.flatMap(lote => {
  const sources = new Map();
  for (const [id, record] of Object.entries(lote.fichas)) for (const ref of record.refs || []) {
    const entry = sources.get(ref.url) || {titulo: ref.titulo, url: ref.url, grupo: lote.meta.grupoFuentes || lote.meta.titulo || lote.nombre, personas: [], territorios: []};
    if (!entry.personas.includes(id)) entry.personas.push(id);
    sources.set(ref.url, entry);
  }
  return [...sources.values()];
});
