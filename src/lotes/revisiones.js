// V11.2 · Revisiones de afirmaciones de los lotes (src/lotes/<nombre>/revisiones.json).
// Van aparte de src/lotes/index.js para que Vite las deje en el bloque de
// evidencias y no en el arranque del Atlas. Se aplican en orden alfabético de
// carpeta, como el resto de cada lote.
import {readWithNode} from './index.js';

const FILES = import.meta.env
  ? import.meta.glob('./*/revisiones.json', {eager: true, import: 'default'})
  : Object.fromEntries(Object.entries(readWithNode()).filter(([key]) => key.endsWith('/revisiones.json')));

export const LOTE_REVISIONES = Object.freeze(Object.assign({}, ...Object.keys(FILES).sort().map(key => FILES[key])));
