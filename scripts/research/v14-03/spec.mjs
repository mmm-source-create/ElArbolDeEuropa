// The other lines of the house of Nassau and the last sovereigns of Nassau and Austria (1343–1918).
// Chris (Moving Polygons) found no rulers in the export for Saarbrücken, Idstein, Usingen, Beilstein, the dukes
// of Nassau or Orange after 1650, and no year after 1830 on the scale of his two maps (December 2026).
// MedLands gives two dates («9/19 Jun») or an unstated calendar for 1583–1699: those keep only the year.
//   node scripts/research/aplicar-lote.mjs scripts/research/v14-03/spec.mjs
import {wiesbadenIdstein} from './idstein.mjs';
import {saarbruecken} from './saarbruecken.mjs';
import {usingenBeilstein} from './usingen-beilstein.mjs';
import {sovereigns, LINKS} from './sovereigns.mjs';

export const LOTE = {carpeta: 'v14-03-casa-nassau-y-austria', titulo: 'Las otras líneas de Nassau y los últimos soberanos de Nassau y Austria', grupoFuentes: 'Casa de Nassau y casa de Austria: 1343–1918', revisado: '2026-12-26'};
export const PEOPLE = [...wiesbadenIdstein, ...saarbruecken, ...usingenBeilstein, ...sovereigns];
export {LINKS};
