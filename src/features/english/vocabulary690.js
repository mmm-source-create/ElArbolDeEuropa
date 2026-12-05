// 6.9.0 · Labels of the rulers of 1801–1815 new to the tree: the new territories, their titles and date notes.
import {TERRITORIES_690} from '../../evidence/governments690.js';
import {TERRITORIES_701} from '../../evidence/governments701.js';
import DATE_NOTES from '../../content/v690/dateNotes.json' with {type: 'json'};
export const LABELS_690 = {
  ...Object.fromEntries(Object.entries(TERRITORIES_690).map(([name, t]) => [name, t.en])),
  ...Object.fromEntries(Object.entries(TERRITORIES_701).map(([name, t]) => [name, t.en])),
  'Reina consorte / Regente': 'Queen consort / Regent',
  'Rey de Etruria / Duque': 'King of Etruria / Duke',
};
export const DATE_NOTES_690 = DATE_NOTES;
