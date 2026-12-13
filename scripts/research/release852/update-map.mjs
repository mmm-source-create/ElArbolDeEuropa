// 8.5.2: sources found for what 8.3.2 left open on the English king's French lands
// (Norman Vexin, Châteauroux and Issoudun, the Channel Islands, Arthur's Brittany).
import fs from 'node:fs';
import {applyRegionalReview} from '../../cartography/apply-regional-review.mjs';

const read = file => JSON.parse(fs.readFileSync(file));
const write = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
const EARLY = 'data/cartography/early-medieval-review.json', FRANCE = 'data/cartography/france-low-countries-full-review.json';
const early = read(EARLY), france = read(FRANCE);

const sources = {
  vexin1160: {title: 'Wikipedia · Henry II of England', url: 'https://en.wikipedia.org/wiki/Henry_II_of_England',
    locator: 'Godofredo de Anjou cede el Vexin normando a Luis VII en 1144 por su reconocimiento como duque; dote de Margarita (tratado de 1158) y matrimonio de noviembre de 1160, tras el cual Enrique II se apodera del Vexin.'},
  gisors1193: {title: 'Wikipedia · Château de Gisors', url: 'https://en.wikipedia.org/wiki/Ch%C3%A2teau_de_Gisors',
    locator: 'En 1193, con Ricardo I cautivo en Alemania, Gilbert de Vascœuil entrega el castillo de Gisors a Felipe II.'},
  gaillon1196: {title: 'Archives nationales · AE/III/1, charte du 15 janvier 1196 (paix de Gaillon-Louviers)',
    url: 'https://www.siv.archives-nationales.culture.gouv.fr/siv/rechercheconsultation/consultation/ir/pdfIR.action?irId=FRAN_IR_055193',
    locator: 'Ricardo cede a Felipe Augusto Gisors, Neaufles y el Vexin normando, Vernon, Gaillon y Pacy; Felipe devuelve Issoudun, Graçay y sus feudos, La Châtre, Saint-Chartier y Châtillon-sur-Cher. Confirma lo pactado entre Issoudun y Chârost en diciembre de 1195. Edición crítica: «Le Traité de Gaillon (1196)», Theatrum Belli, 2013.'},
  issoudun1187: {title: 'Wikipedia · Philip II of France', url: 'https://en.wikipedia.org/wiki/Philip_II_of_France',
    locator: 'Tregua de junio de 1187 que deja Issoudun en manos de Felipe; toma de Châteauroux en 1188; tratado de Azay-le-Rideau (4 de julio de 1189), que confirma la cesión de Issoudun y Graçay; campaña de Berry de 1195.'},
  issoudun1195: {title: 'Wikipedia · Issoudun', url: 'https://en.wikipedia.org/wiki/Issoudun',
    locator: 'En 1195 los partidarios de Ricardo I defienden la ciudad frente a Felipe II; acuerdo de Issoudun entre los dos reyes en diciembre de 1195; desde Le Goulet (1200), los señores de Issoudun vuelven a la soberanía de la Corona francesa.'},
  chateauroux1177: {title: 'Wikipedia · Déols', url: 'https://en.wikipedia.org/wiki/D%C3%A9ols',
    locator: 'Muerte de Raúl de Déols (1176/1177), que deja una heredera de tres años, Denise; Enrique II toma su tutela y con ella el señorío de Châteauroux.'},
  chauvigny1189: {title: 'Wikipedia · André de Chauvigny', url: 'https://en.wikipedia.org/wiki/Andr%C3%A9_de_Chauvigny',
    locator: 'Tras la muerte de Enrique II (1189), Ricardo I casa a Denise de Déols con su caballero André de Chauvigny, que recibe la baronía de Châteauroux (Châteauroux, Déols, Le Châtelet, La Châtre, Saint-Chartier).'},
  channel933: {title: 'Wikipedia · Channel Islands', url: 'https://en.wikipedia.org/wiki/Channel_Islands',
    locator: 'Las islas se unen al ducado de Normandía en 933, con Guillermo Larga Espada; siguen con la Corona inglesa tras la pérdida del ducado continental en 1204.'},
  brittany1196: {title: 'Wikipedia · Constance, Duchess of Brittany', url: 'https://en.wikipedia.org/wiki/Constance,_Duchess_of_Brittany',
    locator: '1196: Constanza asocia a Arturo al gobierno; Ricardo la hace prender y Bretaña se subleva; Arturo pasa a la corte de Felipe II. Liberación en 1198 y cogobierno con Arturo inclinado a la alianza francesa; en 1199 Arturo se declara vasallo directo de Felipe.'},
};
Object.assign(early.sources, sources);
for (const key of ['legoulet1200', 'jersey']) early.sources[key] = structuredClone(france.sources[key]);
france.sources.gisors1193 = sources.gisors1193;

// Early file: the new cells join its scope (they had no layer before 1200).
for (const id of ['Jersey', 'Issoudun', 'Chateauroux']) if (!early.scope.ids.includes(id)) early.scope.ids.push(id);
const byName = name => { const p = early.assignments.find(x => x.name === name); if (!p) throw Error(name); return p; };
for (const name of ['Normandía · 1144–1153 · atlas medieval 71', 'Normandía · 1154–1199 · atlas medieval 72']) {
  const p = byName(name);
  p.ids = p.ids.filter(id => id !== 'Gisors');
  if (!p.ids.includes('Jersey')) p.ids.push('Jersey');
  p.sourceKeys = [...new Set([...p.sourceKeys, 'channel933', 'jersey'])];
  p.note = p.note.replace(/ Escala comarcal/, ' Incluye las islas del Canal, normandas desde 933. El Vexin normando (Gisors) va en capas propias. Escala comarcal');
}
const AQ = byName('Aquitania · 1154–1199 · atlas medieval 70');
const phase = (name, from, through, identity, governmentTerritories, ids, sourceKeys, note) =>
  ({name, identity, from, through, ids, governmentTerritories, sourceKeys, precision: 'documented_regional_approximation', limitedCore: true, note});
early.assignments = early.assignments.filter(p => !/· 8\.5\.2$/.test(p.name));
early.assignments.push(
  phase('Vexin normando · 1144–1159 · 8.5.2', 1144, 1159, 'Francia', ['Francia'], ['Gisors'], ['vexin1160', 'france'],
    'Vexin normando cedido a Luis VII en 1144 por Godofredo de Anjou a cambio de su reconocimiento como duque de Normandía; vuelve a Enrique II en 1160 como dote de Margarita de Francia. Escala comarcal aproximada.'),
  phase('Vexin normando · 1160–1192 · 8.5.2', 1160, 1192, 'Normandía', ['Normandía', 'Inglaterra'], ['Gisors'], ['vexin1160', 'angevin'],
    'Gisors y el Vexin normando, en manos de Enrique II desde el matrimonio de su hijo con Margarita de Francia (noviembre de 1160). Escala comarcal aproximada.'),
  phase('Vexin normando · 1193–1199 · 8.5.2', 1193, 1199, 'Francia', ['Francia'], ['Gisors'], ['gisors1193', 'gaillon1196'],
    'Gisors se rinde a Felipe Augusto en 1193, durante el cautiverio de Ricardo; la paz de Gaillon-Louviers (enero de 1196) le reconoce el Vexin normando. Escala comarcal aproximada.'),
  phase('Châteauroux · tutela de Enrique II · 1177–1187 · 8.5.2', 1177, 1187, 'Inglaterra', ['Inglaterra'], ['Chateauroux'], ['chateauroux1177', 'angevin'],
    'Enrique II toma la tutela de Denise, heredera de Déols, y con ella el señorío de Châteauroux. Escala comarcal aproximada.'),
  phase('Châteauroux · 1188 · 8.5.2', 1188, 1188, 'Francia', ['Francia'], ['Chateauroux'], ['issoudun1187'],
    'Felipe Augusto toma Châteauroux en 1188. Escala comarcal aproximada.'),
  phase('Bajo Berry aquitano · Châteauroux · 1189–1199 · 8.5.2', 1189, 1199, 'Aquitania', AQ.governmentTerritories, ['Chateauroux'], ['chauvigny1189', 'gaillon1196', 'legoulet1200'],
    'Ricardo I concede Châteauroux a André de Chauvigny con la mano de Denise de Déols (1189); la baronía sigue en la órbita aquitana hasta la paz de Le Goulet (1200), cuando Juan renuncia a la soberanía sobre el Berry. Escala comarcal aproximada.'),
  phase('Issoudun · 1187–1194 · 8.5.2', 1187, 1194, 'Francia', ['Francia'], ['Issoudun'], ['issoudun1187'],
    'Felipe Augusto toma Issoudun y Graçay en 1187; Enrique II confirma la cesión en Azay-le-Rideau (1189). Escala comarcal aproximada.'),
  phase('Bajo Berry aquitano · Issoudun · 1195–1199 · 8.5.2', 1195, 1199, 'Aquitania', AQ.governmentTerritories, ['Issoudun'], ['issoudun1195', 'gaillon1196', 'legoulet1200'],
    'Issoudun, en manos de los partidarios de Ricardo en 1195; la paz de Gaillon-Louviers (enero de 1196) le devuelve Issoudun y Graçay, que Juan cede a Felipe en Le Goulet (1200). Escala comarcal aproximada.'),
);
early.limitations = early.limitations.filter(x => !x.startsWith('Revisión 8.5.2'));
early.limitations.push('Revisión 8.5.2: Vexin normando francés en 1144–1159 y desde 1193; Châteauroux (1177) e Issoudun (1187) con fechas documentadas; islas del Canal con Normandía. Bretaña sigue fuera del vasallaje angevino en 1196–1199: Constanza, presa de Ricardo, y Arturo, en la corte de Felipe II, se apoyan en Francia (fuente: brittany1196). Issoudun antes de 1187 y Châteauroux antes de 1177 quedan sin colorear.');
const brittany = byName('Bretaña · 1166–1199 · atlas medieval 77');
brittany.sourceKeys = [...new Set([...brittany.sourceKeys, 'brittany1196'])];

// France file: Le Goulet (1200) gives Philip the Norman Vexin, so Gisors leaves John's Normandy in 1200.
const n1200 = france.assignments.find(p => p.name === 'Normandía · 1200–1203 · revisión Francia 10');
n1200.ids = n1200.ids.filter(id => id !== 'Gisors');
france.assignments = france.assignments.filter(p => p.name !== 'Vexin normando · 1200–1203 · 8.5.2');
const n1204 = france.assignments.find(p => p.name === 'Normandía · 1204–1416 · revisión Francia 11');
france.assignments.splice(france.assignments.indexOf(n1200) + 1, 0, {...structuredClone(n1204),
  name: 'Vexin normando · 1200–1203 · 8.5.2', scopeLabel: undefined, from: 1200, through: 1203, ids: ['Gisors'],
  sourceKeys: ['legoulet1200', 'gisors1193'],
  note: 'Vexin normando, francés desde 1193 y cedido por Juan en la paz de Le Goulet (mayo de 1200); el resto de Normandía cae en 1204.'});
for (const p of france.assignments) if (p.scopeLabel === undefined) delete p.scopeLabel;

write(EARLY, early); write(FRANCE, france);

// Rebuild both regional layer sets in place in the common map data.
const rootFile = 'data/cartography/corridor-locations.json', data = read(rootFile);
for (const [review, key, corridor] of [[early, 'earlyMedievalReview', 'Atlas medieval · gobiernos anteriores a 1200'],
  [france, 'franceLowCountriesReview', 'Francia y Países Bajos · continuidad geográfica completa']]) {
  const before = data.additionalTerritories, oldNames = new Set(data[key].layerNames);
  const index = before.findIndex(l => oldNames.has(l.name));
  applyRegionalReview(data, review, key, corridor);
  const newNames = new Set(data[key].layerNames), layers = data.additionalTerritories.filter(l => newNames.has(l.name));
  const remaining = before.filter(l => !oldNames.has(l.name)); remaining.splice(index, 0, ...layers);
  data.additionalTerritories = remaining;
}
write(rootFile, data);
