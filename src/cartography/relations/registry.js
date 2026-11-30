// 6.4.0 · One table of dated relations between existing polities.
// Each family of relations keeps its own data file (dependencies, grants and
// fiefs of the French crown, vassals of the Crown of Aragon, phases named after
// their owner); this registry is the only way the rest of the code reads them,
// and RELATION_TABLE gives every row the same shape:
//   subject · cells · overlord · type · period · sources
// A relation never creates a government record: the subject keeps its rulers.
import {DEPENDENCY_RELATIONS} from './dependencyData.js';
import {FRENCH_CROWN_RELATIONS, FRENCH_CROWN_FIEFS, ENGLISH_FIEFS, ENGLISH_HOMAGE_THROUGH, ENGLISH_HOMAGE_SOURCE, APPANAGE_SOURCE} from './frenchCrownData.js';
import {ARAGON_CROWN_DATA} from './aragonCrownData.js';
import {OWNED_TERRITORY_DATA} from './ownerData.js';

const OWNED_ROWS = Object.freeze(Object.entries(OWNED_TERRITORY_DATA).map(([subject, entry]) => Object.freeze({
  subject, overlord: typeof entry === 'string' ? entry : entry.owner,
  from: typeof entry === 'string' ? 1106 : entry.from, through: 1800, type: 'posesion'})));
const ENGLISH_HOMAGE_ROWS = Object.freeze([...ENGLISH_FIEFS].map(subject => Object.freeze({
  subject, from: 1106, through: ENGLISH_HOMAGE_THROUGH, type: 'feudo', holder: 'Inglaterra', overlord: 'Francia', source: ENGLISH_HOMAGE_SOURCE})));

// Each scheme is read by one consumer, which decides how it is painted.
const SCHEMES = Object.freeze({
  dependency: {rows: DEPENDENCY_RELATIONS, label: 'Dependencia (tributo, feudo o protectorado)'},
  'french-crown-grant': {rows: FRENCH_CROWN_RELATIONS, overlord: 'Francia', sources: [APPANAGE_SOURCE], label: 'Apanage o feudo concedido por el rey de Francia'},
  'french-crown-fief': {rows: FRENCH_CROWN_FIEFS, overlord: 'Francia', label: 'Feudo dentro del reino de Francia'},
  'english-homage': {rows: ENGLISH_HOMAGE_ROWS, overlord: 'Francia', label: 'Tierras francesas del rey de Inglaterra, en homenaje al rey de Francia'},
  'aragon-crown': {rows: ARAGON_CROWN_DATA, label: 'Vasallo, ducado o señorío de la Corona de Aragón'},
  owner: {rows: OWNED_ROWS, label: 'Fase nombrada por el Estado que la poseía'},
});

// The original records of one scheme, unchanged, for its consumer.
export function relationsOf(scheme) {
  const entry = SCHEMES[scheme];
  if (!entry) throw new Error(`Unknown relation scheme: ${scheme}`);
  return entry.rows;
}
// The general source of the French grants, used when a grant has none of its own.
export {APPANAGE_SOURCE};
export const ENGLISH_HOMAGE = Object.freeze({through: ENGLISH_HOMAGE_THROUGH, source: ENGLISH_HOMAGE_SOURCE, subjects: ENGLISH_FIEFS});

const periodsOf = record => record.periods || [[record.from, record.through]];
const sourcesOf = (record, fallback = []) => record.sources || (record.source ? [record.source] : fallback);
export const RELATION_TABLE = Object.freeze(Object.entries(SCHEMES).flatMap(([scheme, {rows, overlord, sources}]) =>
  rows.map(record => Object.freeze({
    id: record.id || `${scheme}:${record.subject}:${periodsOf(record)[0][0]}`,
    scheme, subject: record.subject, ids: record.ids || null,
    overlord: record.overlord ?? overlord ?? null, holder: record.holder || null,
    type: record.type || (scheme === 'dependency' ? 'tributo' : null),
    periods: periodsOf(record), sources: sourcesOf(record, sources), note: record.note || null, record}))));
export const RELATION_SCHEMES = Object.freeze(Object.fromEntries(Object.entries(SCHEMES).map(([key, {label}]) => [key, label])));

// Rows in force in a year, optionally for one subject.
export function relationsAt(year, {scheme = null, subject = null} = {}) {
  return RELATION_TABLE.filter(row => (!scheme || row.scheme === scheme) && (!subject || row.subject === subject)
    && row.periods.some(([from, through]) => from <= year && year <= through));
}
