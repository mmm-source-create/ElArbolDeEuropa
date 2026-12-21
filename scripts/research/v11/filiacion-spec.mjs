// V11.3 · Filiación y fechas con fuente de las fichas importantes casi completas.
// Mismo formato que gobiernos-spec.mjs (f = clave de FUENTES de ese archivo,
// q = pasajes literales, c = certeza). Se compila con:
// node scripts/research/v11/filiacion-build.mjs
const k = (id, campo) => `person:${id}:${campo}`;
const both = (id, f, q) => ({[k(id, 'father')]: {s: [{f, q}]}, [k(id, 'mother')]: {s: [{f, q}]}});

export const REVISIONES = {
  [k('CARLOS1ANJ', 'mother')]: {s: [{f: 'fmg:PROVENCE', q: ["CHARLES de France Comte d'Anjou et de Maine, son of LOUIS VIII King of France & Infanta doña Blanca de Castilla"]}]},
  [k('AMEDEO8SAB', 'mother')]: {s: [{f: 'fmg:SAVOY', q: ['AMEDEE de Savoie, son of AMEDEE VII "le Comte Rouge" Comte de Savoie & his wife Bonne de Berry']}]},
  [k('RENATOANJOU', 'mother')]: {s: [{f: 'fmg:LORRAINE', q: ["RENE d'Anjou, son of LOUIS II Duc d'Anjou & his wife Infanta doña Violante de Aragón"]}]},
  [k('CRISTINADIN', 'mother')]: {s: [{f: 'fmg:LORRAINE', q: ['daughter of CHRISTIAN II King of Denmark, King of Norway & his wife Isabel Archduchess of Austria, Infanta of Spain (1521-Tortona 10 Dec 1590)']}]},
  ...both('JUAN1BORG', 'fmg:BURGUNDY', ['JEAN de Bourgogne, son of PHILIPPE II "le Hardi" Duke of Burgundy & his wife Marguerite III Ctss of Flanders']),
  [k('CARLOS6FRA', 'mother')]: {s: [{f: 'fmg:CAPET', q: ['CHARLES de France, son of CHARLES V "le Sage" King of France & his wife Jeanne de Bourbon (Hôtel de Saint-Pol, Paris 3 Dec 1368']}]},
  [k('ENRIQ4ING', 'mother')]: {s: [{f: 'fmg:ENGLAND,%20Kings%201066-1603', q: ['HENRY "of Bolingbroke", son of JOHN "of Gaunt" Duke of Lancaster & his first wife Blanche of Lancaster']}]},
  [k('EDUARDO4ING', 'father')]: {s: [{f: 'fmg:ENGLAND,%20Kings%201066-1603', q: ['EDWARD of York, son of RICHARD Duke of York & his wife Cecily Neville (Rouen 28 Apr 1442']}]},
  [k('FEDERICO2SIC', 'father')]: {s: [{f: 'fmg:SICILY', q: ['FEDERIGO I King of Trinacria [Sicily], son of PEDRO III King of Aragon & his wife Constanza of Sicily [Hohenstaufen] (Barcelona 1272-Palermo 25 Jun 1337']}]},
  [k('LADI1', 'mother')]: {s: [{f: 'fmg:POLAND', q: ['WŁADISŁAW of Poland Prince of Kujavia, son of KAZIMIERZ I Prince of Kujavia, Łęczyca and Sieradz [Piast] & his third wife Euphrosyne von Oppeln [Piast]']}]},
  [k('INESBORGBORBON', 'birth')]: {s: [{f: 'fmg:BURGUNDY', q: ['AGNES de Bourgogne (1407-Château de Moulins, Allier 1 Dec 1476']}]},
  [k('INESBORGBORBON', 'death')]: {s: [{f: 'fmg:BURGUNDY', q: ['AGNES de Bourgogne (1407-Château de Moulins, Allier 1 Dec 1476']}]},
  // Piastas (MedLands POLAND): los años entre corchetes quedan como aproximados.
  [k('KONRAD1MAZ', 'birth')]: {c: 'approximate', s: [{f: 'fmg:POLAND', q: ['KONRAD ([1187/88]-31 Aug 1247)']}]},
  [k('KONRAD1MAZ', 'death')]: {s: [{f: 'fmg:POLAND', q: ['KONRAD ([1187/88]-31 Aug 1247)']}]},
  [k('LESZEKBLANCO', 'death')]: {s: [{f: 'fmg:POLAND', q: ['LESZEK ([1186/87]-killed in battle 23 Nov 1227)']}]},
  [k('CASIMIRO2POL', 'birth')]: {c: 'approximate', s: [{f: 'fmg:POLAND', q: ['KAZIMIERZ (1138-5 May 1194)']}], nota: 'año sin día ni mes', notaEn: 'year without day or month'},
  [k('MIESZKO3POL', 'birth')]: {c: 'approximate', s: [{f: 'fmg:POLAND', q: ['MIESZKO ([1126/27]-13 Mar 1202)']}]},
  [k('LESZEKNEGRO', 'birth')]: {c: 'approximate', s: [{f: 'fmg:POLAND', q: ['LESZEK ([1240/42]-30 Sep 1288)']}]},
  [k('CASIM1KUY', 'birth')]: {c: 'approximate', s: [{f: 'fmg:POLAND', q: ['KAZIMIERZ ([1211]-14 Nov 1267)']}]},
  [k('CASIM1KUY', 'death')]: {s: [{f: 'fmg:POLAND', q: ['KAZIMIERZ ([1211]-14 Nov 1267)']}]},
  // Deutsche Biographie (línea «Genealogie»: V = padre, M = madre)
  [k('FRED1PRUSSIA', 'mother')]: {s: [{f: 'ndb:FRED1PRUSSIA', q: ['M Prn. Luise Henriette v. Oranien († 1667)']}]},
  [k('JOHNSIGBRAND', 'mother')]: {s: [{f: 'ndb:JOHNSIGBRAND', q: ['M Katharina († 1602), T d. Mgf. Johann v. B.-Küstrin']}]},
  [k('ERICOPOMERANIA', 'father')]: {s: [{f: 'ndb:ERICOPOMERANIA', q: ['Genealogie V Hzg. Wartislaw VII. v. Pommern-Stolp']}]},
  ...both('CRISTIAN1NORD', 'ndb:CRISTIAN1NORD', ['Genealogie V Gf. Dietrich der Glückliche v. Oldenburg u. Delmenhorst († 1440); M Heilwig v. Schleswig-Holstein († 1436)']),
  // Navarra (RAH)
  [k('ENRIQ2NAV', 'mother')]: {s: [{f: 'rah:ENRIQ2NAV', q: ['Fue el hijo y heredero de los últimos reyes de Navarra, Catalina de Foix y Juan de Albret']}]},
  [k('JUANA3NAV', 'mother')]: {s: [{f: 'rah:JUANA3NAV', q: ['Juana de Albret fue hija y heredera de Enrique II, rey de Navarra (1517-1555), y de Margarita de Valois.']}]},
  // Duques de Borbón (MedLands BOURBON)
  ...Object.fromEntries([['LUIS2BORBON', '4 Aug 1337-Château de Montluçon 19 Aug 1410'], ['JUAN1BORBON', 'JEAN de Bourbon (Mar 1381-in prison London 5 Jan 1434'],
    ['CARLOS1BORBON', 'CHARLES de Bourbon (1401-Château de Moulins 4 Dec 1456']].flatMap(([id, q]) => ['birth', 'death'].map(campo => [k(id, campo), {s: [{f: 'fmg:BOURBON', q: [q]}]}]))),
};
