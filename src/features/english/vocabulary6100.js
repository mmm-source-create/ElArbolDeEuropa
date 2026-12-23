// 6.10.0 · English text of the Atlas of 1801–1815: names of the new polities,
// notes of the dated transfers and their source locators.
import {NAPOLEONIC_POLITIES} from '../../cartography/napoleonic/polities1815.js';
import {NAPOLEONIC_TRANSFERS} from '../../cartography/napoleonic/transfers1815.js';
import {NAPOLEONIC_SATELLITES} from '../../cartography/napoleonic/satellites1815.js';
import {CONTINUITY_NOTE, CONTINUITY_NOTE_EN} from '../../cartography/napoleonic/notes.js';
import {SPHERES} from '../../cartography/sphereRelations.js';
import {TRANSFER_DATES} from '../../cartography/napoleonic/dates1815.js';

const SPHERE_RELATIONS = Object.values(SPHERES).flatMap(sphere => sphere.relations);

// The kinds of authority of the region panel (AUTHORITY_LABELS).
const AUTHORITY_KINDS_EN = {
  'Autoridad territorial': 'Territorial authority', 'Título o pretensión sin control acreditado': 'Title or claim without documented control',
  'Control disputado u ocupación': 'Disputed control or occupation', 'Apanage de la Corona francesa': 'Appanage of the French Crown',
  'Feudo de la Corona francesa': 'Fief of the French Crown', 'Dependencia de la Corona de Aragón': 'Dependency of the Crown of Aragon',
  'Autoridad colectiva': 'Collective authority', 'Estado tributario · gobierno propio': 'Tributary state · own government',
  'Feudo vasallo · gobierno propio': 'Vassal fief · own government', 'Estado aliado · independiente': 'Allied state · independent',
  'Celda con varias jurisdicciones': 'Cell with several jurisdictions', 'Jurisdicción territorial documentada': 'Documented territorial jurisdiction',
  'Sin autoridad política documentada': 'No documented political authority',
};

export const LABELS_6100 = {...AUTHORITY_KINDS_EN, ...Object.fromEntries([...Object.values(NAPOLEONIC_POLITIES), ...NAPOLEONIC_SATELLITES, ...SPHERE_RELATIONS]
  .filter(entry => entry.label && entry.labelEn).map(entry => [entry.label, entry.labelEn]))};

export const NOTES_6100 = Object.fromEntries([
  ['El mapa detallado usa celdas cartográficas como aproximaciones regionales; no reconstruye por sí solo la frontera exacta del feudo en este año.',
    'The detailed map uses cells as regional approximations; it does not by itself reconstruct the exact border of the fief in this year.'],
  [CONTINUITY_NOTE, CONTINUITY_NOTE_EN],
  ...NAPOLEONIC_TRANSFERS.map(transfer => [transfer.note, transfer.noteEn]),
  ...NAPOLEONIC_TRANSFERS.flatMap(transfer => transfer.sources
    .filter(source => source.locator !== source.locatorEn).map(source => [source.locator, source.locatorEn])),
  ...NAPOLEONIC_SATELLITES.map(satellite => [satellite.note, satellite.noteEn]),
  ...NAPOLEONIC_SATELLITES.flatMap(satellite => satellite.sources)
    .filter(source => source.locator && source.locator !== source.locatorEn).map(source => [source.locator, source.locatorEn]),
  // V13: occupations, tutelages and alliances of Louis XIV, Peter I and Catherine II.
  ...SPHERE_RELATIONS.map(relation => [relation.note, relation.noteEn]),
  ...SPHERE_RELATIONS.flatMap(relation => relation.sources).filter(source => source.locator && source.locator !== source.locatorEn).map(source => [source.locator, source.locatorEn]),
  // 6.11.0: passages of the transfer dates.
  ...Object.values(TRANSFER_DATES).map(date => date.source)
    .filter(source => source.locator !== source.locatorEn).map(source => [source.locator, source.locatorEn]),
]);
