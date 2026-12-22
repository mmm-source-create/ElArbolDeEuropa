// V12 · Gobiernos con fuente de las fichas importantes (importancia ≥ 10) casi
// completas, segunda ronda. f = página de MedLands, q = pasajes literales,
// c = certeza, nota/notaEn = por qué la certeza es la que es.
// Se compila con: node scripts/research/v12/gobiernos2-build.mjs
const g = (id, territorio, desde, hasta, titulo) => `person:${id}:government:${territorio}:${desde}:${hasta}:${titulo}`;
const r = (f, q, extra = {}) => ({s: [{f, q}], ...extra});
const SIGUE = (es, en) => ({c: 'approximate', nota: es, notaEn: en});
const ENG = 'fmg:ENGLAND,%20Kings%201066-1603';

export const REVISIONES = {
  // Navarra y Champaña (MedLands NAVARRE)
  [g('FELIPEVREUX', 'Navarra', 1328, 1343, 'Rey')]: r('fmg:NAVARRE', ['PHILIPPE d’Evreux, son of LOUIS de France Comte d’Evreux & his wife Marguerite d’Artois (27 Mar 1306-Jerez de la Frontera 23 Sep 1343', 'He was proclaimed FELIPE III “le Bon/le Sage” King of Navarre by an Assembly 1328']),
  [g('FRANCISCOFEBONAV', 'Navarra', 1479, 1483, 'Rey')]: r('fmg:NAVARRE', ['FRANCISCO FEBO de Navarra ([Nov/Dec] 1466-Pamplona 30 Jan 1483', 'He succeeded his paternal grandmother in 1479 as FRANCISCO FEBO King of Navarre.']),
  [g('FRANCISCOFEBONAV', 'Bearne', 1472, 1483, 'Vizconde')]: r('fmg:NAVARRE', ['FRANCISCO FEBO de Navarra ([Nov/Dec] 1466-Pamplona 30 Jan 1483', 'He succeeded his grandfather 1472 as Comte de Foix et de Bigorre, Vicomte de Béarn.']),
  [g('JUANA1NAV', 'Champaña', 1274, 1305, 'Condesa')]: r('fmg:NAVARRE', ['JEANNE de Champagne, Infanta doña JUANA de Navarra (Bar-sur-Seine 14 Jan 1273-Château de Vincennes 31 Mar or 2 Apr 1305', 'She succeeded her father in 1274 as JEANNE Ctss de Champagne et de Brie']),
  [g('TEOB1NAV', 'Champaña', 1201, 1253, 'Conde')]: r('fmg:NAVARRE', ['THIBAUT de Champagne, son of THIBAUT III Comte de Champagne & his wife Infanta doña Blanca de Navarra ([Troyes] [30 May] 1201-Pamplona 8 Jul 1253', 'He succeeded his father from birth as THIBAUT IV Comte de Champagne et de Brie.']),
  [g('FEL4FRA', 'Navarra', 1284, 1305, 'Rey')]: r('fmg:NAVARRE', ['He succeeded in 1284 by right of his wife as FELIPE I King of Navarre, Comte de Champagne.', 'He succeeded his mother 1305 as LUIS I King of Navarre, Comte de Champagne.'],
    {nota: 'rey por su mujer, Juana I; a la muerte de ella en 1305 la corona pasó a su hijo Luis', notaEn: 'king through his wife, Joan I; on her death in 1305 the crown passed to their son Louis'}),
  // Francia (MedLands CAPET)
  [g('LUISORLEANS', 'Orleans', 1392, 1407, 'Duque')]: r('fmg:CAPET', ['LOUIS de France, son of CHARLES V "le Sage" King of France & his wife Jeanne de Bourbon (Hôtel de Saint-Pol, Paris 13 Mar 1372-murdered Paris 23 Nov 1407', "Duc d'Orléans at Paris 4 Jun 1392, in exchange for the duchy of Touraine"]),
  // Castilla y Aragón
  [g('FERN3', 'Castilla', 1217, 1252, 'Rey')]: r('fmg:CASTILE', ['Infante don FERNANDO de León, son of ALFONSO IX King of León & his second wife Infanta doña Berenguela de Castilla (Monte de Valparaíso [30 Jul/5 Aug] 1201-Seville 30 May 1252', 'He succeeded his maternal uncle in 1217 as FERNANDO III “el Santo” King of Castile, Toledo and Extremadura.']),
  [g('FERN3', 'León', 1230, 1252, 'Rey')]: r('fmg:CASTILE', ['Infante don FERNANDO de León, son of ALFONSO IX King of León & his second wife Infanta doña Berenguela de Castilla (Monte de Valparaíso [30 Jul/5 Aug] 1201-Seville 30 May 1252', 'He succeeded his father in 1230 as FERNANDO III King of León and Galicia.']),
  ...Object.fromEntries([['Aragón', 'Rey'], ['Condado de Barcelona', 'Conde'], ['Valencia', 'Rey']].map(([t, titulo]) => [g('ALF3ARAG', t, 1285, 1291, titulo),
    r('fmg:ARAGON%20&%20CATALONIA', ['Infante don ALFONSO de Aragón (Valencia 4 Nov 1265-Barcelona 18 Jun 1291', 'He succeeded his father in 1285 as ALFONSO III "el Liberal" King of Aragon and Valencia, Count of Barcelona.'])])),
  // Saboya: el principado de Piamonte seguía al ducado
  [g('CARLOSEMANUEL1SAB', 'Piamonte', 1580, 1630, 'Príncipe')]: r('fmg:SAVOY', ['CHARLES EMMANUEL (Château de Rivoli 12 Jan 1562-Savigliano 26 Jul 1630). He succeeded his father in 1580 as CHARLES EMMANUEL I "le Grand" Duke of Savoy.'],
    SIGUE('el Piamonte seguía al ducado de Saboya', 'Piedmont followed the duchy of Savoy')),
  [g('CARLOSEMANUEL3SAB', 'Piamonte', 1730, 1773, 'Príncipe')]: r('fmg:SAVOY', ["CARLO EMANUELE Prince of Sardinia], son of VICTOR AMEDEE II Duke of Savoy [later VITTORIO AMEDEO I King of Sardinia] & his first wife Anne Marie d'Orléans (Turin 27 Apr 1701-Turin 20 Feb 1773", 'He succeeded his father in 1730 as CARLO EMANUELE I King of Sardinia.'],
    SIGUE('el Piamonte seguía a la casa de Saboya, reyes de Cerdeña; la fuente numera a los reyes de Cerdeña aparte', 'Piedmont followed the house of Savoy, kings of Sardinia; the source numbers the kings of Sardinia separately')),
  // Sacro Imperio, Polonia, Hungría y Serbia
  [g('ALBERTSAX', 'Sajonia', 1485, 1500, 'Duque')]: r('fmg:SAXONY', ['ALBRECHT von Sachsen , son of FRIEDRICH II "dem Sanftmütigen" Elector of Saxony & his wife Margareta of Austria (Grimma 31 Jul 1443-Emden 12 Sep 1500', 'under the Treaty of Leipzig 17 Jun 1485 (implemented 11 Nov 1485), Albrecht was obliged to accept a division of the family territories, taking Meissen and part of Osterland, with Dresden as his residence']),
  [g('FREDWIL1PRU', 'Brandeburgo', 1713, 1740, 'Elector')]: r(ENG, ['FRIEDRICH WILHELM Crown Prince of Prussia, son of FRIEDRICH I King in Prussia & his second wife Sophie Charlotte Pss von Braunschweig-Lüneburg-Hannover (Cölln an der Spree 14 Aug 1688-Schloß Potsdam 31 May 1740', 'He succeeded his father in 1713 as FRIEDRICH WILHELM I King in Prussia.'],
    SIGUE('el electorado de Brandeburgo iba unido a la corona prusiana', 'the electorate of Brandenburg went with the Prussian crown')),
  [g('BOLESLAO3POL', 'Polonia', 1102, 1138, 'Príncipe')]: r('fmg:POLAND', ['BOLESŁAW of Poland, son of WŁADYSŁAW I HERMAN Prince of Poland & his second wife Judith of Bohemia (20 Aug [1086]-28 Oct 1138', 'He succeeded his father in 1102 as BOLESŁAW III "Krzywousty/Wrymouth" Prince of Poland.']),
  [g('JUAN1ZAPOLYA', 'Hungría', 1526, 1540, 'Rey')]: r('fmg:HUNGARY', ['JÁNOS Zápolya, son of ISTVÁN Zápolya & his second wife Jadwiga von Teschen [Piast] (1487-17 or 21 Jul 1540', 'Jan Zápolya was acclaimed as JÁNOS I King of Hungary in Oct 1526 at Tokaj']),
  [g('DRAGUTINSER', 'Serbia', 1276, 1282, 'Rey')]: r('fmg:HUNGARY', ['succeeded 1276 as STEFAN DRAGUTIN King of Serbia, abdicated 1282']),
  // Italia, Portugal, Rusia e Inglaterra
  [g('FRAN1SFOR', 'Milán', 1450, 1466, 'Duque')]: r('fmg:MILAN', ['FRANCESCO ALESSANDRO Sforza , son of GIACOPO MUCIO Attendolo Sforza & his wife Lucia di Torsano (San Miniato, Tuscany 23 Jul 1401-6 Mar 1466', 'he finally entered Milan 25 Mar 1450, succeeding as FRANCESCO I Duke of Milan']),
  [g('LUDOVSFOR', 'Milán', 1494, 1499, 'Duque')]: r('fmg:MILAN', ['He succeeded his nephew 1494 as LODOVICO “il Moro” Duke of Milan . Deposed 1499.']),
  [g('JUAN5PORT', 'Portugal', 1706, 1750, 'Rey')]: r('fmg:PORTUGAL', ['Infante dom JOÃO de Bragança e Neuburg , son of PEDRO II King of Portugal & his second wife Maria Sophia Elisabeth Pss von Pfalz-Neuburg (Lisbon 22 Oct 1689-Lisbon 31 Jul 1750', 'He succeeded his father in 1706 as JOÃO V King of Portugal .']),
  [g('IVAN4RUS', 'Rusia', 1533, 1546, 'Gran príncipe')]: r('fmg:RUSSIA,%20Rurik', ['He succeeded his father in 1533 as IVAN IV "Grozniy/the Terrible" Grand Prince of Moscow', 'Ivan personally assumed power 16 Jan 1547, being crowned Tsar of all Russias'],
    {c: 'approximate', nota: 'gran príncipe hasta su coronación como zar en enero de 1547', notaEn: 'grand prince until his coronation as tsar in January 1547'}),
  [g('EDUARDO6ING', 'Irlanda', 1547, 1553, 'Rey')]: r(ENG, ['He succeeded his father 1547 as EDWARD VI King of England.'],
    SIGUE('el reino de Irlanda seguía a la corona inglesa', 'the kingdom of Ireland followed the English crown')),
};
