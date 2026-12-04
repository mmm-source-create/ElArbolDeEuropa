// 6.8.0 · Labels of the governments of 1801–1815: the new kingdoms and the office of president.
import {TERRITORIES_680} from '../../evidence/governments680.js';
export const LABELS_680 = {
  ...Object.fromEntries(Object.entries(TERRITORIES_680).map(([name, t]) => [name, t.en])),
  'Presidente': 'President',
};
