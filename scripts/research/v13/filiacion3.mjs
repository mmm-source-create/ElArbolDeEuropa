// V13 (phase 13.8) · Parents with a source for important people who lacked only that. Same method as
// scripts/research/v11/filiacion2-build.mjs: every quoted passage is checked, letter by letter, against
// the copy of the source kept in .cache/v13-fil (when present).
//   node scripts/research/v13/filiacion3.mjs   → src/lotes/v13-61-filiacion-con-fuente/
import fs from 'node:fs';
const fmg = (page, name) => ({pre: 'MedLands', titulo: `Foundation for Medieval Genealogy · MedLands, ${name}`, url: `https://fmg.ac/Projects/MedLands/${page}.htm`});
const dbi = (slug, name) => ({pre: 'Treccani', titulo: `Dizionario Biografico degli Italiani · ${name}`, url: `https://www.treccani.it/enciclopedia/${slug}_(Dizionario-Biografico)/`});
const enc = (slug, name) => ({pre: 'Treccani', titulo: `Enciclopedia Italiana · ${name}`, url: `https://www.treccani.it/enciclopedia/${slug}_(Enciclopedia-Italiana)/`});
const ndb = (gnd, name) => ({pre: 'Deutsche Biographie', titulo: `Deutsche Biographie (NDB/ADB) · ${name}`, url: `https://www.deutsche-biographie.de/pnd${gnd}.html`});
const rah = (slug, name) => ({pre: 'RAH', titulo: `Real Academia de la Historia · Historia Hispánica · ${name}`, url: `https://historia-hispanica.rah.es/biografias/${slug}`});
const FUENTES = {
  HOLLAND: fmg('HOLLAND', 'Holland'), ENGLAND: fmg('ENGLAND,%20Kings%201066-1603', 'England, Kings 1066-1603'), EN: fmg('ENGLISH%20NOBILITY%20MEDIEVAL', 'English nobility'),
  BOHEMIA: fmg('BOHEMIA', 'Bohemia'), BYZ: fmg('BYZANTIUM%2012611453', 'Byzantium 1261-1453'), JERUSALEM: fmg('JERUSALEM', 'Jerusalem'), CAPET: fmg('CAPET', 'France, Capetian kings'),
  TREBIZOND: fmg('TREBIZOND', 'Trebizond'), SCOTLAND: fmg('SCOTLAND', 'Scotland'), SWEDEN: fmg('SWEDEN', 'Sweden'), MILAN: fmg('MILAN', 'Milan'), BAVARIA: fmg('BAVARIA', 'Bavaria'), AUSTRIA: fmg('AUSTRIA', 'Austria'),
  napo: enc('napoleone-i-imperatore', 'Napoleone I'), peter2: enc('pietro-ii-alekseevic-imperatore-di-russia', 'Pietro II Alekseevič'),
  cem3: dbi('carlo-emanuele-iii-di-savoia-re-di-sardegna', 'Carlo Emanuele III'), va1: dbi('vittorio-amedeo-i-di-savoia', 'Vittorio Amedeo I'), ve1: dbi('vittorio-emanuele-i-di-savoia-re-di-sardegna', 'Vittorio Emanuele I'),
  leonor: dbi('eleonora-gonzaga-duchessa-di-urbino', 'Eleonora Gonzaga'), bona: dbi('bona-sforza-regina-di-polonia', 'Bona Sforza'), fs1: dbi('francesco-i-sforza-duca-di-milano', 'Francesco I Sforza'), bmv: dbi('bianca-maria-visconti-duchessa-di-milano', 'Bianca Maria Visconti'),
  inno11: dbi('papa-innocenzo-xi', 'Innocenzo XI'), pablo5: dbi('papa-paolo-v', 'Paolo V'), alej7: dbi('papa-alessandro-vii', 'Alessandro VII'), cal3: dbi('papa-callisto-iii', 'Callisto III'), clem7: dbi('papa-clemente-vii', 'Clemente VII'), clem8: dbi('papa-clemente-viii', 'Clemente VIII'),
  inno10: dbi('papa-innocenzo-x', 'Innocenzo X'), jul2: dbi('papa-giulio-ii', 'Giulio II'), pio4: dbi('papa-pio-iv', 'Pio IV'), sixto4: dbi('papa-sisto-iv', 'Sisto IV'),
  nLG: ndb('118727664', 'Leopold Wilhelm'), nER: ndb('120580497', 'Ernst'), MAX2EMANBAV: ndb('11857941X', 'Maximilian II. Emanuel'), JOHANNGEORG2SAX: ndb('119100320', 'Johann Georg II.'), nW1: ndb('119312700', 'Wilhelm I. der Niederlande'),
  annaq: {pre: 'Royal Household', titulo: 'The Royal Household · Anne (r. 1702-1714)', url: 'https://www.royal.uk/anne-r1702-1714'},
  k11: {pre: 'Svenskt biografiskt lexikon', titulo: 'Svenskt biografiskt lexikon · Karl XI', url: 'https://sok.riksarkivet.se/SBL/Presentation.aspx?id=12356'},
  'rah-25035-juan-iv-de-portugal': rah('25035-juan-iv-de-portugal', 'Juan IV de Portugal'), 'rah-19721-francisco-gomez-de-sandoval-y-rojas': rah('19721-francisco-gomez-de-sandoval-y-rojas', 'Francisco Gómez de Sandoval y Rojas'),
};
const NEVILLES = ['A mid-15th century manuscript names "Johannam minorissam, Ricardum, Katherinam ducissam Norfolchie', 'as the children of "Radulphus dominus de Neuill et comes Westmorlandie" and his wife "Johanna filia Johannis ducis Lancastrie uxor secunda"'];
// id, claims (P father, M mother), source, passages, {c, nota, notaEn, solo: note only for the mother}
const ROWS = [
  ['NAPOLEON1', 'PM', 'napo', 'Nacque ad Aiaccio il 15 agosto 1769, da Carlo Buonaparte e da Letizia Ramolino'],
  ['ANNEQUEEN', 'M', 'annaq', 'Born in 1665, the younger daughter of James VII and II by his first wife, Anne Hyde'],
  ['GUILLERMOHOLANDA', 'M', 'HOLLAND', ['MATHILDE de Brabant, widow of HEINRICH II Pfalzgraf bei Rhein, daughter of HENRI I Duke of Brabant', 'Count Floris IV & his wife had [five] children: a) WILLEM (1227-killed in battle near Hoogwoude 28 Jan 1256']],
  ['JOSEFERNANDOBAV', 'P', 'MAX2EMANBAV', ['⚭ 1) Wien 1685 Maria Antonia', '3 S aus 1) (früh †), u. a. Joseph Ferdinand (1692–99) , Thronfolger v. Spanien (1698)']],
  ['CRISTOBALSANDOVALUCEDA', 'P', 'rah-19721-francisco-gomez-de-sandoval-y-rojas', 'el hijo del propio Lerma, Cristóbal de Sandoval y Rojas, duque de Uceda'],
  ['EDUARDO2ING', 'M', 'ENGLAND', 'EDWARD "of Caernarvon", son of EDWARD I King of England & his first wife Infanta doña Leonor de Castilla'],
  ['WEN1', 'M', 'BOHEMIA', 'son of PŘEMYSL OTAKAR I King of Bohemia & his second wife Konstancia of Hungary (1205-Počáply 23 Sep 1253'],
  ['CARLOSEMANUEL3SAB', 'M', 'cem3', 'Nacque a Torino il 27 apr. 1701, figlio minore di Vittorio Amedeo II e di Anna di Francia', {nota: 'Ana María de Orleans, sobrina de Luis XIV', notaEn: 'Anne Marie of Orléans, a niece of Louis XIV'}],
  ['ERNESTOAUST', 'M', 'AUSTRIA', ['Maximilian II & his wife had sixteen children', '4. ERNST Archduke of Austria (Vienna 15 Jun 1553-Brussels 20 Feb 1595'], {nota: 'la esposa es la infanta María', notaEn: 'the wife is the Infanta Maria'}],
  ['LEOPGUILLERMO', 'P', 'nLG', 'V Kaiser Ferdinand II. ( † 1637 , s. NDB V); M Maria Anna (1574–1616), T d. Hzg. Wilhelm V. v. Bayern'],
  ['VICTORAMADEO1SAB', 'M', 'va1', 'Secondogenito del duca Carlo Emanuele I e di Caterina d’Asburgo'],
  ['ANDRO3PALA', 'P', 'BYZ', 'ANDRONIKOS Palaiologos, son of co-Emperor MIKHAEL IX & his wife Rita [Maria] of Armenia'],
  ['LEONORGONZAGAURBINO', 'P', 'leonor', 'Nacque a Mantova il 31 dic. 1493, primogenita del marchese Francesco e di Isabella d\'Este'],
  ['PAPA_INOCENCIO11', 'P', 'inno11', 'nacque in Como il 19 maggio 1611 da Livio e da Livia Castelli di Gandino'],
  ['PAPA_PAULO5', 'P', 'pablo5', 'nacque a Roma il 17 settembre 1552, primo figlio di Marcantonio e di Flaminia Astalli, sua seconda moglie'],
  ['PETER2RUS', 'M', 'peter2', 'figlio dello zarevič Alessio e di Carlotta di Brunswick'],
  ['VICTOREMANUEL1SAB', 'M', 've1', 'secondogenito di Vittorio Amedeo III e di Maria Antonia Fedinanda di Borbone, figlia di Filippo V re di Spagna'],
  ['PAPA_ALEJANDRO7', 'P', 'alej7', 'Nacque Fabio Chigi a Siena il 13 febbr. 1599, da Flavio, discendente del "magnifico" Agostino, e da Laura Marsili'],
  ['BALDWIN4JER', 'M', 'JERUSALEM', ['King Amaury & his first wife had two children', '2. BAUDOUIN of Jerusalem (1161-Mar 1185', 'as her second husband, AGNES de Courtenay']],
  ['ALFONSOBORJA', 'M', 'cal3', 'Sua madre, Francina Marti, proveniva da una famiglia valenciana stabilitasi a Játiva', {c: 'disputed', nota: 'coincide el nombre, no el apellido Cavanilles de esta ficha', notaEn: 'the given name agrees, but not the surname Cavanilles used in this profile'}],
  ['CARLOS11SUE', 'M', 'k11', 'Föräldrar: konung Karl X Gustav o Hedvig Eleonora av Holstein-Gottorp'],
  ['PAPA_CLEMENTE7', 'PM', 'clem7', 'Giulio de\' Medici, figlio naturale di Giuliano de\' Medici e di una certa Fioretta, del cui casato non si ha notizia sicura (di Antonio dei Gorini, oppure dei Cittadini)'],
  ['PAPA_CLEMENTE8', 'P', 'clem8', 'febbraio del 1536 da Silvestro e Lisa Deti'],
  ['ERIK14SUE', 'M', 'SWEDEN', ['KATHARINA von Sachsen-Lauenburg, daughter of MAGNUS II Herzog von Sachsen-Lauenburg', 'Gustaf I & his first wife had one child: 1. ERIK Prince of Sweden']],
  ['FRAN1SFOR', 'M', 'fs1', 'dalla relazione tra il condottiero Muzio Attendolo, più noto come Sforza, e Lucia di Torsciano'],
  ['PAPA_INOCENCIO10', 'P', 'inno10', 'nacque a Roma il 7 maggio 1574 da Camillo e da Flaminia Del Bufalo'],
  ['PAPA_INOCENCIO10', 'M', 'inno10', 'nacque a Roma il 7 maggio 1574 da Camillo e da Flaminia Del Bufalo', {c: 'disputed', nota: 'coincide el apellido Del Bufalo; la fuente la llama Flaminia, no Maria', notaEn: 'the surname Del Bufalo agrees; the source calls her Flaminia, not Maria'}],
  ['JUAN1BERRY', 'M', 'CAPET', ['King Jean II & his first wife had eleven children', '5. JEAN de France (Château du Bois de Vincennes 30 Nov 1340']],
  ['JOHANNGEORG3SAX', 'M', 'JOHANNGEORG2SAX', '⚭ Dresden 1638 Magdalena Sibylla (1612–87), T d. Mgf. Christian Friedrich v. Brandenburg-Bayreuth ( † 1687 ); 1 S , 2 T , u. a. Kf. Johann Georg III. v. S.'],
  ['PAPA_JULIO2', 'PM', 'jul2', 'dalla modesta famiglia di Raffaello e di Teodora di Giovanni Manirola'],
  ['PAPA_PIO4', 'P', 'pio4', 'nacque a Milano il 31 marzo 1499, da Bernardino, notaio, e da Cecilia Serbelloni'],
  ['PAPA_SIXTO4', 'PM', 'sixto4', ['nacque a Celle in Liguria, in località Richetti, il 21 luglio 1414, da Leonardo «accimator panni»', 'e da Luchina Monleone, appartenente a una famiglia nobile genovese']],
  ['ALEXIOS2TREB', 'M', 'TREBIZOND', ['EVDOKIA Palaiologina, daughter of Emperor MIKHAEL VIII', 'Emperor Ioannes II & his wife had two children: 1. ALEXIOS Palaiologos Megas Komnenos']],
  ['BONASFORZA', 'M', 'bona', 'Figlia di Gian Galeazzo Sforza, duca di Milano, e di Isabella d\'Aragona, figlia del re di Napoli Alfonso II'],
  ['WILLIAM1NETHERLANDS', 'M', 'nW1', 'der älteste Sohn des Prinzen Wilhelm V. von Oranien und der Prinzessin Wilhelmine von Preußen'],
  ['JUAN4PORT', 'PM', 'rah-25035-juan-iv-de-portugal', 'Nació hijo de Teodosio de Braganza, VII duque de Braganza, y de la castellana Ana de Velasco, hija del condestable de Castilla'],
  ['JACOBO4ESCOCIA', 'M', 'SCOTLAND', 'son of JAMES III King of Scotland & his wife Margarethe of Denmark (17 Mar 1473-killed in battle Flodden 9 Sep 1513)'],
  ['MAX1BAV', 'M', 'BAVARIA', 'MAXIMILIAN Herzog von Bayern, son of WILHELM V Duke of Bavaria & his wife Renée de Lorraine'],
  ['ALB5BAV', 'M', 'BAVARIA', 'son of WILHELM IV Duke of Bavaria & his wife Maria Jakobäa von Baden-Sponheim (Munich 29 Feb 1528'],
  ['BLANMARVISC', 'M', 'bmv', 'Figlia naturale di Filippo Maria Visconti e di Agnese Del Maino'],
  ['ISABELNEVILLE', 'M', 'ENGLAND', 'ISABEL Neville, daughter and co-heiress of RICHARD Neville Earl of Warwick and Salisbury & his wife Anne Beauchamp'],
  ['GEORGECLARENCE', 'PM', 'ENGLAND', ['The Annales of William Wyrcester record the birth 21 Oct 1449 “in Hibernia” of “Georgius vi filius Ricardi ducis”', 'names "Cecily Duchess of York" as mother of "George Duke of Clarence"']],
  ['RICHARDNEVILLEWARWICK', 'PM', 'EN', 'son of RICHARD Neville Earl of Salisbury & his wife Alice Ctss of Salisbury (1428-killed in battle Barnet 14 Apr 1471'],
  ['EDWARDWESTMINSTER', 'M', 'ENGLAND', '“Edwardus princeps filius regis Henrici VI et Margarete regine”'],
  ['RICHARDNEVILLESALISBURY', 'PM', 'EN', NEVILLES],
];
const norm = text => text.replace(/\u00ad/g, '').replace(/[|¶]/g, ' ').replace(/\s+/g, ' ').trim();
const out = {}, missing = [];
for (const [id, claims, ref, quotes, {c = 'documented', nota, notaEn} = {}] of ROWS) {
  const f = FUENTES[ref], q = [].concat(quotes), file = `.cache/v13-fil/${ref}.txt`;
  if (fs.existsSync(file)) { const text = norm(fs.readFileSync(file, 'utf8')); for (const x of q) if (!text.includes(norm(x))) missing.push(`${id} · ${ref}: ${x}`); }
  for (const letter of claims) out[`person:${id}:${letter === 'P' ? 'father' : 'mother'}`] = {reviewedAt: '2026-12-23', editor: 'El Árbol de Europa', certainty: c, sources: [{title: f.titulo, url: f.url,
    locator: `${f.pre}: ${q.map(x => `«${x}»`).join(' … ')}${nota ? ` (${nota})` : ''}`, locatorEn: `${f.pre}: ${q.map(x => `“${x}”`).join(' … ')}${notaEn ? ` (${notaEn})` : ''}`}]};
}
if (missing.length) { console.error(`Pasajes que no aparecen en la fuente (${missing.length}):\n${missing.join('\n')}`); process.exit(1); }
const dir = 'src/lotes/v13-61-filiacion-con-fuente';
fs.mkdirSync(dir, {recursive: true});
fs.writeFileSync(`${dir}/revisiones.json`, `${JSON.stringify(out, null, 1)}\n`);
fs.writeFileSync(`${dir}/lote.json`, `${JSON.stringify({titulo: 'V13 · Padres con fuente de fichas importantes', grupoFuentes: 'Filiación de fichas importantes (V13)'}, null, 1)}\n`);
console.log(`Revisiones de filiación: ${Object.keys(out).length}`);
