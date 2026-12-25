import {MATRIMONIOS} from './matrimonios.js';
// 8.1.0 · Every event page, in order of publication. Each batch keeps its own file.
import {EVENTOS_810} from './eventos810.js';
import {EVENTOS_831} from './eventos831.js';
import {EVENTOS_841} from './eventos841.js';
import {TRATADOS} from './tratados.js';
import {EVENTOS_V13} from './eventosV13.js';
import {EVENTOS_V14} from './eventosV14.js';
export const EVENTOS = Object.freeze([...EVENTOS_810, ...EVENTOS_831, ...EVENTOS_841, ...MATRIMONIOS, ...TRATADOS, ...EVENTOS_V13, ...EVENTOS_V14]);
