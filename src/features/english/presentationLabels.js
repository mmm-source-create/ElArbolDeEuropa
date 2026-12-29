import {readTable} from '../../utils/pageTables.js';
export const englishLabel=value=>value==null?value:readTable('labels',value)||value;
