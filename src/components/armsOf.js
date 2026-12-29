// The arms of a house, from the entries that the page carries or from the complete table (utils/pageTables.js).
import {readTable} from '../utils/pageTables.js';
export const armsOf = house => house ? readTable('arms', house) : null;
