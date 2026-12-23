// Lote v13-80 · Títulos que faltaban a Felipe II. Idempotente:
//   node scripts/research/v13-80/apply.mjs
import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';

const DIR = new URL('../../../src/lotes/v13-80-titulos-felipe-ii/', import.meta.url);
fs.mkdirSync(DIR, {recursive: true});
const write = (name, value) => fs.writeFileSync(new URL(name, DIR), JSON.stringify(value, null, 1) + '\n');

const source = (title, url, locator, locatorEn) => ({title, url, locator, locatorEn});
const ARCH = 'https://archontology.org/nations/uk/england/king_england/';
const term = source('Archontology · Philip of Spain (King of England)', ARCH + 'philip.php',
  'Mandato: «25 Jul 1554 - 17 Nov 1558». Cronología: «17 Nov 1558, forfeited the titles of King of England, France, and Ireland upon the death of Mary I».',
  'Term: “25 Jul 1554 - 17 Nov 1558”. Chronology: “17 Nov 1558, forfeited the titles of King of England, France, and Ireland upon the death of Mary I”.');
const style = source('Archontology · England: Royal Styles, 1553–1558', ARCH + '01_kingstyle_1553.php',
  'Estilo conjunto proclamado en Winchester el 25 de julio de 1554: «King and Queen of England, France, Naples, Jerusalem, and Ireland».',
  'Joint style proclaimed at Winchester on 25 July 1554: “King and Queen of England, France, Naples, Jerusalem, and Ireland”.');
const act = source('Archontology · Royal Styles: Philip of Spain, 1540–1598', ARCH + '01_philip_titles.php',
  'Ley del matrimonio (abril-mayo de 1554): Felipe tendría «for so long as the matrimony endureth» el título real junto a la reina; María «continued to be the sole sovereign».',
  'Marriage act (April–May 1554): Philip would hold the royal style with the queen “for so long as the matrimony endureth”; Mary “continued to be the sole sovereign”.');
const jerusalem = source('Archontology · Royal Styles: Philip of Spain, 1540–1598', ARCH + '01_philip_titles.php',
  'Lista de títulos: «King of Jerusalem (24 Jul 1554 - 13 Sep 1598)», unido primero al de Nápoles y desde 1556 al de las Dos Sicilias.',
  'List of titles: “King of Jerusalem (24 Jul 1554 - 13 Sep 1598)”, joined first to Naples and from 1556 to the Two Sicilies.');
const siena = source('Treccani · Enciclopedia Italiana · Siena', 'https://www.treccani.it/enciclopedia/siena_(Enciclopedia-Italiana)/',
  'Tras la rendición del 17 de abril de 1555: «fu investito del dominio senese il principe Filippo di Spagna, che succedendo al padre la cedette a Cosimo I».',
  'After the surrender of 17 April 1555: “fu investito del dominio senese il principe Filippo di Spagna, che succedendo al padre la cedette a Cosimo I”.');
const presidi = source('Treccani · Dizionario di Storia · Presidi, Stato dei', 'https://www.treccani.it/enciclopedia/stato-dei-presidi_(Dizionario-di-Storia)/',
  '«Possedimento spagnolo dal 1557 […] Fu creato da Filippo II che si riservò questo territorio costiero investendo Cosimo I».',
  '“Possedimento spagnolo dal 1557 […] Fu creato da Filippo II che si riservò questo territorio costiero investendo Cosimo I”.');

const N = {
  corona: ['Rey junto a María I mientras durase el matrimonio; la soberanía siguió siendo solo de la reina.', 'King alongside Mary I for as long as the marriage lasted; sovereignty remained the queen’s alone.'],
  jerusalen: ['Título unido al reino de Nápoles, sin dominio en Tierra Santa.', 'A title joined to the kingdom of Naples, without rule in the Holy Land.'],
  siena: ['Investido del dominio sienés tras la rendición de la ciudad en 1555, con el territorio aún bajo ocupación imperial; en 1557 lo cedió en feudo a Cosme I de Médici.', 'Invested with the Sienese dominion after the city surrendered in 1555, while the territory was still under imperial occupation; in 1557 he granted it in fief to Cosimo I de’ Medici.'],
  presidios: ['Plazas de la costa toscana que se reservó al ceder Siena en 1557.', 'Strongholds on the Tuscan coast that he kept for himself when he granted Siena in 1557.'],
};
const wedding = {desdeFecha: '1554-07-25', hastaFecha: '1558-11-17', calendarioFechas: 'juliano', nota: N.corona[0]};
const NEW = [
  {territorio: 'Irlanda', desde: 1554, hasta: 1558, titulo: 'Rey', clase: 'reinado', condicion: 'jure uxoris', ...wedding},
  {territorio: 'Siena', desde: 1555, hasta: 1557, titulo: 'Soberano', clase: 'gobierno', condicion: 'titular', nota: N.siena[0]},
  {territorio: 'Estado de los Presidios', desde: 1557, hasta: 1598, titulo: 'Soberano', clase: 'gobierno', condicion: 'efectivo', nota: N.presidios[0]},
  {territorio: 'Jerusalén', desde: 1554, hasta: 1598, titulo: 'Rey', clase: 'reinado', condicion: 'titular', nota: N.jerusalen[0]},
];
const added = new Set(NEW.map(g => g.territorio));
const felipe = PERSONAS.find(p => p.id === 'FEL2ESP');
const gobiernos = felipe.gobiernos.filter(g => !added.has(g.territorio))
  .flatMap(g => g.territorio === 'Inglaterra' ? [{...g, ...wedding}, NEW[0]] : [g]);
write('cambios.json', {FEL2ESP: {reinos: [...new Set([...felipe.reinos, ...added])], gobiernos: [...gobiernos, ...NEW.slice(1)]}});
write('lote.json', {titulo: 'V13 · Títulos de Felipe II'});
write('notas-fechas.json', Object.fromEntries(Object.values(N)));

const review = (certainty, sources, [note, noteEn], extra = {}) => ({reviewedAt: '2026-12-23', editor: 'El Árbol de Europa', certainty, sources, note, noteEn, ...extra});
const dateSources = {desdeFecha: [term, style], hastaFecha: [term]};
const key = (territory, from, through, title) => `person:FEL2ESP:government:${territory}:${from}:${through}:${title}`;
write('revisiones.json', {
  [key('Inglaterra', 1554, 1558, 'Rey')]: review('documented', [term, act], N.corona, {amplia: true, dateSources}),
  [key('Irlanda', 1554, 1558, 'Rey')]: review('documented', [term, style, act], N.corona, {dateSources}),
  [key('Jerusalén', 1554, 1598, 'Rey')]: review('documented', [jerusalem, style], N.jerusalen),
  [key('Siena', 1555, 1557, 'Soberano')]: review('approximate', [siena, presidi], N.siena),
  [key('Estado de los Presidios', 1557, 1598, 'Soberano')]: review('documented', [presidi], N.presidios),
});
