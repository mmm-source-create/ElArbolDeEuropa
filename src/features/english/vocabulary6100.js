// 6.10.0 · English text of the Atlas of 1801–1815: names of the new polities,
// notes of the dated transfers and their source locators.
import {NAPOLEONIC_POLITIES} from '../../cartography/napoleonic/polities1815.js';
import {NAPOLEONIC_TRANSFERS} from '../../cartography/napoleonic/transfers1815.js';
import {NAPOLEONIC_SATELLITES} from '../../cartography/napoleonic/satellites1815.js';
import {CONTINUITY_NOTE, CONTINUITY_NOTE_EN} from '../../cartography/napoleonic/notes.js';
import {TRANSFER_DATES} from '../../cartography/napoleonic/dates1815.js';

export const LABELS_6100 = Object.fromEntries([...Object.values(NAPOLEONIC_POLITIES), ...NAPOLEONIC_SATELLITES]
  .filter(entry => entry.label && entry.labelEn).map(entry => [entry.label, entry.labelEn]));

export const NOTES_6100 = Object.fromEntries([
  [CONTINUITY_NOTE, CONTINUITY_NOTE_EN],
  ...NAPOLEONIC_TRANSFERS.map(transfer => [transfer.note, transfer.noteEn]),
  ...NAPOLEONIC_TRANSFERS.flatMap(transfer => transfer.sources
    .filter(source => source.locator !== source.locatorEn).map(source => [source.locator, source.locatorEn])),
  ...NAPOLEONIC_SATELLITES.map(satellite => [satellite.note, satellite.noteEn]),
  ...NAPOLEONIC_SATELLITES.flatMap(satellite => satellite.sources)
    .filter(source => source.locator && source.locator !== source.locatorEn).map(source => [source.locator, source.locatorEn]),
  // 6.11.0: passages of the transfer dates.
  ...Object.values(TRANSFER_DATES).map(date => date.source)
    .filter(source => source.locator !== source.locatorEn).map(source => [source.locator, source.locatorEn]),
]);
