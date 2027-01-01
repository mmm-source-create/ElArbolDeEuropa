// Notas de fechas de los lotes (src/lotes/<nombre>/notas-fechas.json), español → inglés.
// Van aparte de src/lotes/index.js, como las revisiones: solo las usa la edición
// inglesa (profileVocabulary.js) y no deben pesar en el arranque del Atlas.
import {readWithNode} from './index.js';

const FILES = import.meta.env
  ? import.meta.glob('./*/notas-fechas.json', {eager: true, import: 'default'})
  : Object.fromEntries(Object.entries(readWithNode()).filter(([key]) => key.endsWith('/notas-fechas.json')));

export const LOTE_NOTAS_FECHAS = Object.freeze(Object.assign({}, ...Object.keys(FILES).sort().map(key => FILES[key])));
