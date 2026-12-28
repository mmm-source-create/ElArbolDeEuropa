const map = (slug, rest) => ({author: 'chrisjager', slug, ...rest});
export const HABSBURG_MAP = map('the-habsburgs-1273-1918-tu-felix-austria-nube', {slugEs: 'los-habsburgo-1273-1918-tu-felix-austria-nube'});
// One embed address serves every language; the page of the full map in Spanish has its own, `slugEs`.
// A map that has no Spanish version yet carries `onlyEnglish`, and the page in Spanish says so.
const NASSAU = map('the-house-of-nassau-1160-2026-orange-and-luxembourg', {slugEs: 'la-casa-de-nassau-1160-2026-orange-y-luxemburgo'});
const ROMANOV = map('the-romanovs-russias-expansion-1613-1918', {slugEs: 'los-románov-la-expansión-de-rusia-1613-1918', title: {es: 'La expansión de Rusia', en: 'The expansion of Russia'}});
const BURGUNDY = map('burgundian-state-revolt-republic', {slugEs: 'el-estado-borgoñón-1363-1648-ducado-de-borgoña-y-países-bajos-borgoñones', title: {es: 'El Estado borgoñón', en: 'The Burgundian State'}});
const SWEDEN = map('swedish-empire-dynasties-territories', {slugEs: 'imperio-sueco-dinastías-y-territorios', title: {es: 'El Imperio sueco', en: 'The Swedish Empire'}});
const ROSES = map('the-wars-of-the-roses-14551487', {slugEs: 'la-guerra-de-las-dos-rosas-1455-1487', title: {es: 'La guerra de las Dos Rosas', en: 'The Wars of the Roses'}});
const ENGLAND = map('england-on-the-continent-10661558', {slugEs: 'inglaterra-en-el-continente-1066-1558', title: {es: 'Inglaterra en el continente', en: 'England on the Continent'}});
const BOURBON = map('the-house-of-bourbon-1327-2026-kings-of-france-spain-and-naples', {slugEs: 'la-casa-de-borbón-1327-2026-reyes-de-francia-españa-y-nápoles', title: {es: 'La casa de Borbón', en: 'The House of Bourbon'}});

// `to` is the last year of our rulers: playback stops there, though the map of Nassau goes on to 2026.
// A house with a full profile takes its years from it; the others bring theirs in `years`.
export const HOUSE_MAPS = {
  Habsburgo: {...HABSBURG_MAP, from: 1273, to: 1918, start: 1550},
  Nassau: {...NASSAU, from: 1160, to: 1905, start: 1590},
  Romanov: {...ROMANOV, from: 1613, to: 1855, start: 1722},
  'Borbón': {...BOURBON, from: 1327, to: 1833, start: 1700},
  'Valois-Borgoña': {...BURGUNDY, from: 1363, to: 1482, start: 1473, years: [1363, 1384, 1404, 1419, 1430, 1435, 1443, 1467, 1473, 1477, 1482]},
  Vasa: {...SWEDEN, from: 1523, to: 1654, start: 1632, years: [1523, 1561, 1581, 1595, 1611, 1617, 1629, 1632, 1645, 1648, 1654]},
  'Plantagenet-York': {...ROSES, from: 1455, to: 1485, start: 1461, years: [1455, 1459, 1460, 1461, 1464, 1469, 1470, 1471, 1483, 1485]},
  'Plantagenet-Lancaster': {...ROSES, from: 1455, to: 1471, start: 1460, years: [1455, 1459, 1460, 1461, 1464, 1469, 1470, 1471]},
};

// The maps on the first page of a story, by its id. Their years are those of the chapters.
export const STORY_MAPS = {
  'borgona': {...BURGUNDY, from: 1363, to: 1648},
  'habsburgo-capetos': {...BURGUNDY, from: 1363, to: 1648},
  'ochenta-anos': {...BURGUNDY, from: 1363, to: 1648},
  'dos-rosas': {...ROSES, from: 1455, to: 1487},
  'cien-anos': {...ENGLAND, from: 1066, to: 1558},
  'leonor-aquitania': {...ENGLAND, from: 1066, to: 1558},
  'romanov-rusia': {...ROMANOV, from: 1613, to: 1918},
  'vasa-corona-baltico': {...SWEDEN, from: 1523, to: 1905},
  'gustavo-adolfo': {...SWEDEN, from: 1523, to: 1905},
  'corona-dos-credos': {...BOURBON, from: 1327, to: 1833},
  'ultimo-austria': {...BOURBON, from: 1327, to: 1833},
  'baltico-disputa': {...SWEDEN, from: 1523, to: 1905},
};
