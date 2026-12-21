// Polish duchies of the fragmentation: Opoczno and Żarnów belong to the Sandomierz land, and
// Dobrzyń land leaves Masovia in 1248 (Casimir I of Kuyavia), passes to the Crown in 1320, to the
// Teutonic Order in 1329 and back to Poland by the treaty of Kalisz (1343).
import fs from 'node:fs';
import {applyRegionalReview} from '../../cartography/apply-regional-review.mjs';

const read = file => JSON.parse(fs.readFileSync(file));
const write = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
const FILE = 'data/cartography/poland-lithuania-medieval-review.json';
const review = read(FILE);
Object.assign(review.sources, {
  zarnow: {title: 'Wikipedia · Żarnów', url: 'https://en.wikipedia.org/wiki/%C5%BBarn%C3%B3w',
    locator: 'Żarnów, una de las castellanías más antiguas de Polonia (bula de 1136), figura entre las doce castellanías del ducado de Sandomierz; su castellán fue senador del voivodato de Sandomierz.'},
  opoczno: {title: 'Wikipedia · Opoczno', url: 'https://en.wikipedia.org/wiki/Opoczno',
    locator: 'Bolesław V el Casto, duque de Sandomierz, concede el fuero urbano a mediados del siglo XIII; hasta la creación del distrito en la década de 1360 depende de la castellanía de Żarnów y, hasta las particiones, del voivodato de Sandomierz.'},
  dobrzyn1248: {title: 'Wikipedia · Casimir I of Kuyavia', url: 'https://en.wikipedia.org/wiki/Casimir_I_of_Kuyavia',
    locator: 'Cuyavia le llega en 1233 sin Dobrzyń; a comienzos de 1248, muerto Bolesław I de Mazovia, Casimiro aprovecha la confusión y se apodera de Dobrzyń; desde entonces se titula duque de Dobrzyń.'},
  dobrzyn1287: {title: 'Wikipedia · Siemowit of Dobrzyń', url: 'https://en.wikipedia.org/wiki/Siemowit_of_Dobrzy%C5%84',
    locator: 'Hacia 1287, en el reparto entre los hijos de Casimiro I de Cuyavia, Siemowit recibe el distrito de Dobrzyń.'},
  dobrzynLand: {title: 'Wikipedia · Dobrzyń Land', url: 'https://en.wikipedia.org/wiki/Dobrzy%C5%84_Land',
    locator: 'Rama cuyava de Dobrzyń hasta la reunión del reino; ocupación de la Orden Teutónica en 1329 y devolución a Polonia por el tratado de Kalisz de 1343.'},
});
const byName = name => { const p = review.assignments.find(x => x.name === name); if (!p) throw Error(name); return p; };
const move = (ids, from, to) => {
  for (const name of from) { const p = byName(name); p.ids = p.ids.filter(id => !ids.includes(id)); }
  for (const name of to) { const p = byName(name); for (const id of ids) if (!p.ids.includes(id)) p.ids.push(id); p.ids.sort();
    for (const key of ['zarnow', 'opoczno']) if (!p.sourceKeys.includes(key)) p.sourceKeys.push(key); }
};
// Opoczno and Żarnów: Sandomierz castellanies, not Łęczyca or Sieradz.
const SANDOMIERZ_LAND = ['Opoczno', 'Zarnow'];
for (const [sieradz, sandomierz] of [['1200–1294 · continuidad oriental 6', '1200–1294 · continuidad oriental 22'],
  ['1295–1296 · continuidad oriental 7', '1295–1296 · continuidad oriental 23'], ['1297–1299 · continuidad oriental 8', '1297–1299 · continuidad oriental 24'],
  ['1306–1319 · continuidad oriental 10', '1306–1319 · continuidad oriental 26']])
  move(SANDOMIERZ_LAND, [`Ducados de Sieradz y Łęczyca · ${sieradz}`], [`Ducado de Sandomierz · ${sandomierz}`]);
// 1300–1305: both follow Wenceslas II and III; the Sandomierz land keeps its own phase.
{ const p = byName('Ducados de Sieradz y Łęczyca · 1300–1305 · continuidad oriental 9');
  const target = review.assignments.find(x => x.identity === 'Polonia' && x.from === 1300 && x.ids.includes('Sandomierz'));
  if (!target) throw Error('Sandomierz 1300–1305');
  p.ids = p.ids.filter(id => !SANDOMIERZ_LAND.includes(id));
  for (const id of SANDOMIERZ_LAND) if (!target.ids.includes(id)) target.ids.push(id); target.ids.sort(); }

// Dobrzyń land leaves the Masovian layer in 1248.
const DOBRZYN = ['Dobrzyn', 'Lipno', 'Rypin'];
const masovia = byName('Ducado de Mazovia · 1200–1399 · continuidad oriental 49');
masovia.ids = masovia.ids.filter(id => !DOBRZYN.includes(id));
const base = {sourceKeys: [], precision: 'regional_reconstruction', limitedCore: true};
const at = review.assignments.indexOf(masovia) + 1;
review.assignments.splice(at, 0,
  {...base, name: 'Ducado de Mazovia · 1200–1247 · tierra de Dobrzyń', identity: 'Ducado de Mazovia', from: 1200, through: 1247,
    ids: DOBRZYN, governmentTerritories: ['Mazovia'], sourceKeys: ['piast', 'dobrzyn1248'],
    note: 'Tierra de Dobrzyń dentro de Mazovia hasta la muerte de Bolesław I (1248).'},
  {...base, name: 'Ducado de Cuyavia · 1248–1319 · tierra de Dobrzyń', identity: 'Ducado de Cuyavia', from: 1248, through: 1319,
    ids: DOBRZYN, governmentTerritories: ['Ducado de Cuyavia'], sourceKeys: ['dobrzyn1248', 'dobrzyn1287'],
    note: 'Tierra de Dobrzyń en manos de Casimiro I de Cuyavia desde 1248 y de su rama (Siemowit de Dobrzyń desde c. 1287) hasta la reunión del reino.'},
  {...base, name: 'Polonia · 1320–1328 · tierra de Dobrzyń', identity: 'Polonia', from: 1320, through: 1328,
    ids: DOBRZYN, governmentTerritories: ['Polonia'], sourceKeys: ['dobrzynLand'],
    note: 'Tierra de Dobrzyń dentro del reino reunificado, con duques cuyavos hasta la ocupación teutónica.'},
  {...base, name: 'Prusia de la Orden · 1329–1342 · tierra de Dobrzyń', identity: 'Prusia de la Orden', from: 1329, through: 1342,
    ids: DOBRZYN, governmentTerritories: ['Prusia de la Orden'], sourceKeys: ['dobrzynLand'],
    note: 'Ocupación de la Orden Teutónica (1329) hasta la devolución pactada en Kalisz en 1343.'},
  {...base, name: 'Polonia · 1343–1399 · tierra de Dobrzyń', identity: 'Polonia', from: 1343, through: 1399,
    ids: DOBRZYN, governmentTerritories: ['Polonia'], sourceKeys: ['dobrzynLand'],
    note: 'Tierra de Dobrzyń devuelta a Polonia por el tratado de Kalisz (1343); los feudos posteriores no se dibujan aparte.'});
// The genealogical base records the Samborid dukes under «Pomerelia» (lot 986): the eastern
// layers name that territory, as the generated routes already did.
for (const p of review.assignments) if (p.identity === 'Ducado de Pomerelia') p.governmentTerritories = ['Pomerelia'];
write(FILE, review);

// Rebuild the layer set in place in the common map data.
const rootFile = 'data/cartography/corridor-locations.json', data = read(rootFile), key = 'polandLithuaniaMedievalReview';
const corridor = 'Polonia-Lituania · principados y continuidad de las regiones orientales';
const before = data.additionalTerritories, oldNames = new Set(data[key].layerNames);
const index = before.findIndex(l => oldNames.has(l.name));
applyRegionalReview(data, review, key, corridor);
const newNames = new Set(data[key].layerNames), layers = data.additionalTerritories.filter(l => newNames.has(l.name));
const remaining = before.filter(l => !oldNames.has(l.name)); remaining.splice(index, 0, ...layers);
data.additionalTerritories = remaining;
write(rootFile, data);
