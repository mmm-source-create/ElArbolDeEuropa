// Nassau-Weilburg (1305–1806) and the Nassau princes of Orange (1544–1650).
// The Moving Polygons map of the house of Nassau (December 2026) showed that the tree had no Walramian
// count after Adolf of Nassau (1298) and no ruler at all in the Principality of Orange. This batch adds the
// main line of Nassau-Weilburg from Gerlach I to Frederick William, Carolina of Orange-Nassau (the link
// between Weilburg and the Orange stadtholders), the princes of Orange from William the Silent to William II,
// and the dates of four Nassau profiles that had none. William III's Orange (1650–1702) is left out: Louis
// XIV occupied it several times and the dates still need a source.
// Sources: Foundation for Medieval Genealogy (MedLands, NASSAU) and the Neue and Allgemeine Deutsche Biographie.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote990/spec.mjs
const DB = 'https://www.deutsche-biographie.de/';
const S = {
  fmg: ['Foundation for Medieval Genealogy · MedLands, Nassau', 'https://fmg.ac/Projects/MedLands/NASSAU.htm'],
  wilhelm1: ['Neue Deutsche Biographie · Wilhelm I. von Oranien-Nassau, genannt de Zwijger', DB + 'sfz69142.html#ndbcontent'],
  moritz: ['Neue Deutsche Biographie · Moritz, Prinz von Oranien', DB + 'sfz70746.html#ndbcontent'],
  philippW: ['Allgemeine Deutsche Biographie · Philipp Wilhelm, Prinz von Oranien', DB + 'sfz68842.html#adbcontent'],
  rijks: ['Rijksmuseum · Filips Willem, prins van Oranje', 'https://www.rijksmuseum.nl/en/collection/object/Filips-Willem-prins-van-Oranje-Geb-19-Dec-1554-Overl-20-Febr-1618--f92313e8852baeb116444e6056d1b65e'],
  friedrichH: ['Allgemeine Deutsche Biographie · Friedrich Heinrich, Prinz von Oranien', DB + 'sfz68345.html#adbcontent'],
  wilhelm2: ['Allgemeine Deutsche Biographie · Wilhelm II., Prinz von Oranien', DB + 'sfz56465.html#adbcontent'],
  friedrichW: ['Neue Deutsche Biographie · Friedrich Wilhelm, Fürst von Nassau-Weilburg', DB + 'sfz56977.html#ndbcontent'],
};
const src = (key, locator, locatorEn) => ({title: S[key][0], url: S[key][1], locator, locatorEn});
const fmg = (locator, locatorEn) => src('fmg', 'MedLands: ' + locator, 'MedLands: ' + locatorEn);
const N = 'Nassau', W = 'Nassau-Weilburg', O = 'Orange';
const gov = (desde, hasta, nota, extra = {}) => ({territorio: N, desde, hasta, titulo: 'Conde', clase: 'condado', condicion: 'rama', ambito: W, nota, ...extra});
const prince = (desde, hasta, nota, extra = {}) => gov(desde, hasta, nota, {titulo: 'Príncipe', clase: 'principado', ...extra});
const orange = (desde, hasta, nota) => ({territorio: O, desde, hasta, titulo: 'Príncipe', clase: 'principado', condicion: 'efectivo', nota});
const key = g => `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`;
const notes = (govs, en) => Object.fromEntries(govs.map((g, i) => [g.nota, en[i]]));

export const LOTE = {carpeta: '990-casa-nassau', titulo: 'Nassau-Weilburg y los príncipes de Orange', grupoFuentes: 'Casa de Nassau: Weilburg y Orange', revisado: '2026-12-21'};

// ── Governments ──────────────────────────────────────────────────────────────
const gGerlach = [gov(1305, 1344, 'Hijo de Adolfo de Nassau, sucede en 1305 en Wiesbaden, Idstein y Weilburg; abdica en 1344 en favor de sus hijos.', {ambito: 'Rama walramiana'})];
const gJohann1 = [gov(1355, 1371, 'Recibe Weilburg en el reparto de 1355 con sus sobrinos de Wiesbaden-Idstein; muere en Weilburg el 20 de septiembre de 1371.', {hastaFecha: '1371-09-20', calendarioFechas: 'juliano'})];
const gPhilipp1 = [gov(1371, 1429, 'Sucede a su padre en 1371; gobierna también Saarbrücken (desde 1381) y Kirchheim y Stauf por su primera esposa. Muere el 2 de julio de 1429.', {hastaFecha: '1429-07-02', calendarioFechas: 'juliano'})];
const gPhilipp2 = [gov(1429, 1492, 'Sucede a su padre en 1429; desde 1442 su hermano Juan II gobierna aparte Nassau-Saarbrücken. Muere en Maguncia el 19 de marzo de 1492.', {hastaFecha: '1492-03-19', calendarioFechas: 'juliano'})];
const gLudwig1 = [gov(1492, 1523, 'Sucede a su abuelo Felipe II en 1492, porque su padre Juan III había muerto en 1480; muere el 28 de mayo de 1523.', {hastaFecha: '1523-05-28', calendarioFechas: 'juliano'})];
const gPhilipp3 = [gov(1523, 1559, 'Sucede a su padre en 1523; muere en Weilburg el 4 de octubre de 1559.', {hastaFecha: '1559-10-04', calendarioFechas: 'juliano'})];
const gAlbrecht = [gov(1559, 1593, 'Hereda Weilburg a la muerte de su padre (1559) junto con su medio hermano Felipe IV; en 1574 recibe además Ottweiler, Kirchheim, Lahr y Mahlberg. Muere en Ottweiler el 11 de noviembre de 1593.', {hastaFecha: '1593-11-11', calendarioFechas: 'juliano'})];
const gLudwig2 = [gov(1593, 1627, 'Sucede a su padre en 1593, primero junto con sus hermanos, con residencia en Ottweiler; hereda Saarbrücken de su tío Felipe IV en 1602 e Idstein en 1605. Muere en Saarbrücken en noviembre de 1627.', {ambito: 'Nassau-Weilburg; Saarbrücken desde 1602 e Idstein desde 1605'})];
const gErnst = [gov(1629, 1655, 'En el reparto de 1629 entre los hijos de Luis II se queda con Weilburg; en el exilio de Metz de 1635 a 1646, durante la guerra de los Treinta Años. Muere en Weilburg en abril de 1655.')];
const gFriedrich = [gov(1655, 1675, 'Sucede a su padre en 1655; muere en Weilburg en septiembre de 1675.')];
const gJohannErnst = [
  gov(1675, 1688, 'Sucede a su padre en 1675.'),
  prince(1688, 1719, 'Príncipe de Nassau-Weilburg desde el 4 de agosto de 1688; muere en Heidelberg el 27 de febrero de 1719.'),
];
const gKarlAugust = [prince(1719, 1753, 'Sucede a su padre en 1719; muere en Weilburg el 9 de noviembre de 1753.')];
const gKarlChristian = [prince(1753, 1788, 'Sucede a su padre en 1753, menor de edad hasta 1754; general al servicio de las Provincias Unidas y gobernador de Maastricht de 1773 a 1784. Muere el 28 de noviembre de 1788.')];
const gFriedrichWilhelm = [prince(1788, 1816, 'Sucede a su padre en 1788. En 1806 entra en la Confederación del Rin y funda con Federico Augusto de Nassau-Usingen el ducado de Nassau, que gobiernan juntos, Federico Augusto como duque y él como príncipe, hasta su muerte, el 9 de enero de 1816.', {hastaFecha: '1816-01-09', calendarioFechas: 'gregoriano'})];

const gWilhelm1 = [orange(1544, 1584, 'Hereda en 1544 de su primo Renato de Chalon el principado de Orange, en el Ródano, y los bienes de Breda; asesinado en Delft el 10 de julio de 1584.')];
const gPhilippW = [orange(1584, 1618, 'Príncipe de Orange a la muerte de su padre, aunque cautivo en España desde 1568 hasta 1595; muere en Bruselas el 20 de febrero de 1618.')];
const gMoritz = [orange(1618, 1625, 'Príncipe de Orange desde la muerte de su medio hermano Felipe Guillermo en 1618; muere en La Haya el 23 de abril de 1625.')];
const gFriedrichH = [orange(1625, 1647, 'Hereda de su medio hermano Mauricio en 1625; muere en 1647.')];
const gWilhelm2 = [orange(1647, 1650, 'Sucede a su padre Federico Enrique en 1647; muere en 1650.')];

// ── People ───────────────────────────────────────────────────────────────────
export const PEOPLE = [
  {
    id: 'GERLACH1NASSAU',
    persona: {nombre: 'Gerlaco I de Nassau', dinastia: 'Nassau', reinos: [N], titulo: 'Conde', aliases: ['Gerlach I. von Nassau', 'Gerlach I of Nassau'],
      muer: 1371, muerFecha: '1371-01-01', padre: 'ADOLFN', madre: 'IMAGISEN', gobiernos: gGerlach},
    en: {name: 'Gerlach I of Nassau', role: 'Count of Nassau'},
    notesEn: notes(gGerlach, ['A son of Adolf of Nassau, he succeeds in 1305 in Wiesbaden, Idstein and Weilburg; abdicates in 1344 in favour of his sons.']),
    resumen: 'Hijo de Adolfo de Nassau, rey de romanos, gobernó las tierras walramianas de Nassau (Wiesbaden, Idstein y Weilburg) de 1305 a 1344. Abdicó en sus hijos, que se repartieron la herencia: de su hijo Juan desciende la línea de Nassau-Weilburg.',
    summary: 'A son of Adolf of Nassau, King of the Romans, he ruled the Walramian lands of Nassau (Wiesbaden, Idstein and Weilburg) from 1305 to 1344. He abdicated in favour of his sons, who divided the inheritance: the Nassau-Weilburg line descends from his son John.',
    part: ['El hijo del rey', 'The king’s son',
      'Gerlaco era hijo de Adolfo de Nassau y de Imagina de Isenburg-Limburg. Destinado a la Iglesia, fue canónigo de Lieja, pero dejó el estado clerical y se casó; en 1328 el papa le levantó la excomunión que le había valido. Desde 1305 fue conde de Nassau en Wiesbaden, Idstein y Weilburg, y en 1326 sumó la mitad de Weilnau. En 1344 abdicó en sus hijos. De su hijo Juan I de Nassau-Weilburg desciende la línea de Weilburg, y su hijo Gerlaco fue arzobispo elector de Maguncia. Murió el 1 de enero de 1371.',
      'Gerlach was a son of Adolf of Nassau and Imagina of Isenburg-Limburg. Intended for the Church, he was a canon of Liège, but he gave up the clerical state and married; in 1328 the pope lifted the excommunication this had earned him. From 1305 he was Count of Nassau in Wiesbaden, Idstein and Weilburg, and in 1326 he added half of Weilnau. In 1344 he abdicated in favour of his sons. The Weilburg line descends from his son John I of Nassau-Weilburg, and his son Gerlach was Archbishop-Elector of Mainz. He died on 1 January 1371.'],
    reviews: {
      [key(gGerlach[0])]: [fmg('«He succeeded in 1305 as Graf von Nassau in Wiesbaden, Idstein and Weilburg… Abdicated 1344».', '“He succeeded in 1305 as Graf von Nassau in Wiesbaden, Idstein and Weilburg… Abdicated 1344”.')],
      father: [fmg('«GERLACH [I] von Nassau, son of ADOLF Graf von Nassau King of Germany & his wife Imagina von Isenburg-Limburg».', '“GERLACH [I] von Nassau, son of ADOLF Graf von Nassau King of Germany & his wife Imagina von Isenburg-Limburg”.')],
      mother: [fmg('«son of ADOLF Graf von Nassau King of Germany & his wife Imagina von Isenburg-Limburg».', '“son of ADOLF Graf von Nassau King of Germany & his wife Imagina von Isenburg-Limburg”.')],
      death: [fmg('«(-1 Jan 1371, bur Kloster Liebenau)».', '“(-1 Jan 1371, bur Kloster Liebenau)”.')],
    },
  },
  {
    id: 'JOHANN1WEILBURG',
    persona: {nombre: 'Juan I de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Conde', aliases: ['Johann I. von Nassau-Weilburg', 'John I of Nassau-Weilburg'],
      nac: 1309, muer: 1371, muerFecha: '1371-09-20', padre: 'GERLACH1NASSAU', gobiernos: gJohann1},
    en: {name: 'John I of Nassau-Weilburg', role: 'Count of Nassau-Weilburg'},
    notesEn: notes(gJohann1, ['Receives Weilburg in the division of 1355 with his nephews of Wiesbaden-Idstein; dies at Weilburg on 20 September 1371.']),
    resumen: 'Hijo de Gerlaco I de Nassau, fue el primer conde de Nassau-Weilburg, desde 1355. Por sus matrimonios con las herederas de Merenberg y de Saarbrücken preparó la expansión de la línea hacia el Sarre.',
    summary: 'A son of Gerlach I of Nassau, he was the first Count of Nassau-Weilburg, from 1355. Through his marriages to the heiresses of Merenberg and Saarbrücken he prepared the line’s expansion towards the Saar.',
    part: ['El primer conde de Weilburg', 'The first Count of Weilburg',
      'Juan nació en 1309, hijo de Gerlaco I de Nassau y de Inés de Hesse. Fue canónigo de Maguncia y arcediano de Wurzburgo antes de renunciar a sus cargos eclesiásticos en 1327. En 1355 recibió Weilburg en el reparto de la herencia walramiana y fundó así la línea de Nassau-Weilburg. Se casó primero con Gertrudis, heredera de Merenberg y Gleiberg, y después con Juana, hija del conde de Saarbrücken, cuya herencia pasaría a su hijo Felipe I de Nassau-Weilburg. Murió en Weilburg el 20 de septiembre de 1371.',
      'John was born in 1309, the son of Gerlach I of Nassau and Agnes of Hesse. He was a canon of Mainz and archdeacon of Würzburg before giving up his church offices in 1327. In 1355 he received Weilburg in the division of the Walramian inheritance and so founded the Nassau-Weilburg line. He married first Gertrude, heiress of Merenberg and Gleiberg, and then Joanna, daughter of the Count of Saarbrücken, whose inheritance would pass to his son Philip I of Nassau-Weilburg. He died at Weilburg on 20 September 1371.'],
    reviews: {
      [key(gJohann1[0])]: [fmg('«He succeeded in 1355 as JOHANN I Graf von Nassau in Weilburg»; «(1309-Weilburg 20 Sep 1371)».', '“He succeeded in 1355 as JOHANN I Graf von Nassau in Weilburg”; “(1309-Weilburg 20 Sep 1371)”.')],
      father: [fmg('«JOHANN Graf von Nassau, son of GERLACH [I] Graf von Nassau in Wiesbaden, Idstein and Weilburg & his first wife Agnes von Hessen».', '“JOHANN Graf von Nassau, son of GERLACH [I] Graf von Nassau in Wiesbaden, Idstein and Weilburg & his first wife Agnes von Hessen”.')],
      birth: [fmg('«(1309-Weilburg 20 Sep 1371)».', '“(1309-Weilburg 20 Sep 1371)”.')],
      death: [fmg('«(1309-Weilburg 20 Sep 1371)».', '“(1309-Weilburg 20 Sep 1371)”.')],
    },
  },
  {
    id: 'PHILIPP1WEILBURG',
    persona: {nombre: 'Felipe I de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Conde', aliases: ['Philipp I. von Nassau-Weilburg', 'Philip I of Nassau-Weilburg'],
      nac: 1368, muer: 1429, muerFecha: '1429-07-02', padre: 'JOHANN1WEILBURG', gobiernos: gPhilipp1},
    en: {name: 'Philip I of Nassau-Weilburg', role: 'Count of Nassau-Weilburg'},
    notesEn: notes(gPhilipp1, ['Succeeds his father in 1371; also rules Saarbrücken (from 1381) and Kirchheim and Stauf through his first wife. Dies on 2 July 1429.']),
    resumen: 'Conde de Nassau-Weilburg de 1371 a 1429 y señor de Saarbrücken, heredado de su madre. Fue baile imperial de la Wetterau y consejero del Palatinado.',
    summary: 'Count of Nassau-Weilburg from 1371 to 1429 and lord of Saarbrücken, inherited from his mother. He was imperial bailiff of the Wetterau and a counsellor of the Palatinate.',
    part: ['Weilburg y Saarbrücken', 'Weilburg and Saarbrücken',
      'Felipe nació en 1368, hijo de Juan I de Nassau-Weilburg y de Juana de Saarbrücken. Sucedió a su padre en 1371, con tres años, y desde 1381 gobernó también Saarbrücken, la herencia de su madre. Su primera esposa, Ana de Hohenlohe, le trajo Kirchheim y Stauf, y la segunda, Isabel de Lorena-Vaudémont, le dio a sus herederos: Felipe II de Nassau-Weilburg y Juan, que fundó la línea de Nassau-Saarbrücken. Fue baile imperial de la Wetterau y consejero del Palatinado. Murió el 2 de julio de 1429.',
      'Philip was born in 1368, the son of John I of Nassau-Weilburg and Joanna of Saarbrücken. He succeeded his father in 1371, aged three, and from 1381 also ruled Saarbrücken, his mother’s inheritance. His first wife, Anna of Hohenlohe, brought him Kirchheim and Stauf, and the second, Elizabeth of Lorraine-Vaudémont, gave him his heirs: Philip II of Nassau-Weilburg and John, who founded the Nassau-Saarbrücken line. He was imperial bailiff of the Wetterau and a counsellor of the Palatinate. He died on 2 July 1429.'],
    reviews: {
      [key(gPhilipp1[0])]: [fmg('«He succeeded his father in 1371 as PHILIPP I Graf von Nassau-Weilburg. From (1381, in Saarbrücken… Landvogt der Wetterau 1415/17. Counsellor of the Palatinate 1416/26».', '“He succeeded his father in 1371 as PHILIPP I Graf von Nassau-Weilburg. From 1381, in Saarbrücken… Landvogt der Wetterau 1415/17. Counsellor of the Palatinate 1416/26”.')],
      father: [fmg('entre los hijos de Juan I y su segunda esposa: «6. PHILIPP (1368-Wiesbaden 2 Jul 1429, bur Kloster Klarenthal)».', 'among the children of John I and his second wife: “6. PHILIPP (1368-Wiesbaden 2 Jul 1429, bur Kloster Klarenthal)”.')],
      birth: [fmg('«PHILIPP (1368-Wiesbaden 2 Jul 1429)».', '“PHILIPP (1368-Wiesbaden 2 Jul 1429)”.')],
      death: [fmg('«PHILIPP (1368-Wiesbaden 2 Jul 1429, bur Kloster Klarenthal)».', '“PHILIPP (1368-Wiesbaden 2 Jul 1429, bur Kloster Klarenthal)”.')],
    },
  },
  {
    id: 'PHILIPP2WEILBURG',
    persona: {nombre: 'Felipe II de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Conde', aliases: ['Philipp II. von Nassau-Weilburg', 'Philip II of Nassau-Weilburg'],
      nac: 1418, nacFecha: '1418-03-12', muer: 1492, muerFecha: '1492-03-19', padre: 'PHILIPP1WEILBURG', gobiernos: gPhilipp2},
    en: {name: 'Philip II of Nassau-Weilburg', role: 'Count of Nassau-Weilburg'},
    notesEn: notes(gPhilipp2, ['Succeeds his father in 1429; from 1442 his brother John II rules Nassau-Saarbrücken separately. Dies at Mainz on 19 March 1492.']),
    resumen: 'Conde de Nassau-Weilburg durante más de sesenta años, de 1429 a 1492. Con él se separó la línea de Nassau-Saarbrücken de su hermano Juan. Le sucedió su nieto Luis I de Nassau-Weilburg.',
    summary: 'Count of Nassau-Weilburg for more than sixty years, from 1429 to 1492. Under him the Nassau-Saarbrücken line of his brother John split off. He was succeeded by his grandson Louis I of Nassau-Weilburg.',
    part: ['Sesenta años en Weilburg', 'Sixty years at Weilburg',
      'Felipe nació el 12 de marzo de 1418, hijo de Felipe I de Nassau-Weilburg y de Isabel de Lorena-Vaudémont. Heredó Weilburg en 1429, con once años; en 1442 su hermano Juan tomó Saarbrücken y fundó una línea propia. Desde 1472 gobernó con su hijo Juan III, que murió en 1480, de modo que a su muerte, en Maguncia el 19 de marzo de 1492, le sucedió su nieto Luis I de Nassau-Weilburg.',
      'Philip was born on 12 March 1418, the son of Philip I of Nassau-Weilburg and Elizabeth of Lorraine-Vaudémont. He inherited Weilburg in 1429, aged eleven; in 1442 his brother John took Saarbrücken and founded a line of his own. From 1472 he ruled with his son John III, who died in 1480, so on his death, at Mainz on 19 March 1492, he was succeeded by his grandson Louis I of Nassau-Weilburg.'],
    reviews: {
      [key(gPhilipp2[0])]: [fmg('«He succeeded his father in 1429 as PHILIPP II Graf von Nassau-Weilburg»; su hermano Juan: «He succeeded in 1442 as JOHANN II Graf von Nassau-Saarbrücken».', '“He succeeded his father in 1429 as PHILIPP II Graf von Nassau-Weilburg”; his brother John: “He succeeded in 1442 as JOHANN II Graf von Nassau-Saarbrücken”.')],
      father: [fmg('entre los hijos de Felipe I y su segunda esposa: «c) PHILIPP (12 Mar 1418-Mainz 19 Mar 1492). He succeeded his father in 1429».', 'among the children of Philip I and his second wife: “c) PHILIPP (12 Mar 1418-Mainz 19 Mar 1492). He succeeded his father in 1429”.')],
      birth: [fmg('«PHILIPP (12 Mar 1418-Mainz 19 Mar 1492)».', '“PHILIPP (12 Mar 1418-Mainz 19 Mar 1492)”.')],
      death: [fmg('«PHILIPP (12 Mar 1418-Mainz 19 Mar 1492)».', '“PHILIPP (12 Mar 1418-Mainz 19 Mar 1492)”.')],
    },
  },
  {
    id: 'LUDWIG1WEILBURG',
    persona: {nombre: 'Luis I de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Conde', aliases: ['Ludwig I. von Nassau-Weilburg', 'Louis I of Nassau-Weilburg'],
      nac: 1473, nacAprox: true, muer: 1523, muerFecha: '1523-05-28', gobiernos: gLudwig1},
    en: {name: 'Louis I of Nassau-Weilburg', role: 'Count of Nassau-Weilburg'},
    notesEn: notes(gLudwig1, ['Succeeds his grandfather Philip II in 1492, because his father John III had died in 1480; dies on 28 May 1523.']),
    resumen: 'Nieto de Felipe II de Nassau-Weilburg, le sucedió en 1492 y gobernó hasta 1523. Se casó con una prima de la línea de Wiesbaden, María Margarita de Nassau.',
    summary: 'A grandson of Philip II of Nassau-Weilburg, he succeeded him in 1492 and ruled until 1523. He married a cousin of the Wiesbaden line, Maria Margaret of Nassau.',
    part: ['El nieto heredero', 'The heir grandson',
      'Luis nació hacia 1473, hijo de Juan III de Nassau-Weilburg y de Isabel de Hesse, llamada «la Bella». Su padre, corregente desde 1472, murió en 1480, y en 1492 Luis sucedió directamente a su abuelo Felipe II de Nassau-Weilburg. En 1502 se casó con María Margarita, hija del conde Adolfo III de Nassau-Wiesbaden, de la otra línea walramiana. Murió el 28 de mayo de 1523 y fue enterrado en Weilburg; le sucedió su hijo Felipe III de Nassau-Weilburg.',
      'Louis was born around 1473, the son of John III of Nassau-Weilburg and Elizabeth of Hesse, called “the Fair”. His father, co-ruler from 1472, died in 1480, and in 1492 Louis succeeded his grandfather Philip II of Nassau-Weilburg directly. In 1502 he married Maria Margaret, daughter of Count Adolf III of Nassau-Wiesbaden, of the other Walramian line. He died on 28 May 1523 and was buried at Weilburg; he was succeeded by his son Philip III of Nassau-Weilburg.'],
    reviews: {
      [key(gLudwig1[0])]: [fmg('«He succeeded his grandfather in 1492 as LUDWIG I Graf von Nassau-Weilburg»; su padre Juan III: «(27 Jun 1441-15 Jul 1480). He ruled jointly with his father from 1472».', '“He succeeded his grandfather in 1492 as LUDWIG I Graf von Nassau-Weilburg”; his father John III: “(27 Jun 1441-15 Jul 1480). He ruled jointly with his father from 1472”.')],
      birth: [fmg('«LUDWIG ([1473]-28 May 1523, bur Weilburg)».', '“LUDWIG ([1473]-28 May 1523, bur Weilburg)”.')],
      death: [fmg('«LUDWIG ([1473]-28 May 1523, bur Weilburg)».', '“LUDWIG ([1473]-28 May 1523, bur Weilburg)”.')],
    },
  },
  {
    id: 'PHILIPP3WEILBURG',
    persona: {nombre: 'Felipe III de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Conde', aliases: ['Philipp III. von Nassau-Weilburg', 'Philip III of Nassau-Weilburg'],
      nac: 1504, nacFecha: '1504-09-20', muer: 1559, muerFecha: '1559-10-04', padre: 'LUDWIG1WEILBURG', gobiernos: gPhilipp3},
    en: {name: 'Philip III of Nassau-Weilburg', role: 'Count of Nassau-Weilburg'},
    notesEn: notes(gPhilipp3, ['Succeeds his father in 1523; dies at Weilburg on 4 October 1559.']),
    resumen: 'Conde de Nassau-Weilburg de 1523 a 1559, hijo de Luis I de Nassau-Weilburg. Se casó tres veces; de sus hijos Alberto y Felipe IV salieron las ramas de Weilburg y de Saarbrücken del siglo XVI.',
    summary: 'Count of Nassau-Weilburg from 1523 to 1559, a son of Louis I of Nassau-Weilburg. He married three times; his sons Albert and Philip IV founded the sixteenth-century branches of Weilburg and Saarbrücken.',
    part: ['Tres matrimonios', 'Three marriages',
      'Felipe nació en Weilnau el 20 de septiembre de 1504, hijo de Luis I de Nassau-Weilburg y de María Margarita de Nassau-Wiesbaden. Sucedió a su padre en 1523. Se casó con Isabel de Sayn, con Ana de Mansfeld, madre de Alberto de Nassau-Weilburg, y con Amalia de Isenburg-Büdingen, madre de Felipe IV, que gobernaría Saarbrücken. Murió en Weilburg el 4 de octubre de 1559.',
      'Philip was born at Weilnau on 20 September 1504, the son of Louis I of Nassau-Weilburg and Maria Margaret of Nassau-Wiesbaden. He succeeded his father in 1523. He married Elizabeth of Sayn, Anna of Mansfeld, mother of Albert of Nassau-Weilburg, and Amalia of Isenburg-Büdingen, mother of Philip IV, who would rule Saarbrücken. He died at Weilburg on 4 October 1559.'],
    reviews: {
      [key(gPhilipp3[0])]: [fmg('«PHILIPP (Weilnau 20 Sep 1504-Weilburg 4 Oct 1559, bur Weilburg). He succeeded his father in 1523 as PHILIPP III Graf von Nassau-Weilburg».', '“PHILIPP (Weilnau 20 Sep 1504-Weilburg 4 Oct 1559, bur Weilburg). He succeeded his father in 1523 as PHILIPP III Graf von Nassau-Weilburg”.')],
      father: [fmg('entre los hijos de Luis I: «i) PHILIPP (Weilnau 20 Sep 1504-Weilburg 4 Oct 1559)».', 'among the children of Louis I: “i) PHILIPP (Weilnau 20 Sep 1504-Weilburg 4 Oct 1559)”.')],
      birth: [fmg('«PHILIPP (Weilnau 20 Sep 1504-Weilburg 4 Oct 1559)».', '“PHILIPP (Weilnau 20 Sep 1504-Weilburg 4 Oct 1559)”.')],
      death: [fmg('«PHILIPP (Weilnau 20 Sep 1504-Weilburg 4 Oct 1559, bur Weilburg)».', '“PHILIPP (Weilnau 20 Sep 1504-Weilburg 4 Oct 1559, bur Weilburg)”.')],
    },
  },
  {
    id: 'ALBRECHTWEILBURG',
    persona: {nombre: 'Alberto de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Conde', aliases: ['Albrecht von Nassau-Weilburg', 'Albert of Nassau-Weilburg'],
      nac: 1537, nacFecha: '1537-12-26', muer: 1593, muerFecha: '1593-11-11', padre: 'PHILIPP3WEILBURG', gobiernos: gAlbrecht},
    en: {name: 'Albert of Nassau-Weilburg', role: 'Count of Nassau-Weilburg'},
    notesEn: notes(gAlbrecht, ['Inherits Weilburg on his father’s death (1559) together with his half-brother Philip IV; in 1574 he also receives Ottweiler, Kirchheim, Lahr and Mahlberg. Dies at Ottweiler on 11 November 1593.']),
    resumen: 'Conde de Nassau-Weilburg desde 1559, en 1574 heredó también Ottweiler, Kirchheim, Lahr y Mahlberg de la línea extinguida de Saarbrücken. Se casó con Ana de Nassau-Dillenburg, hermana de Guillermo de Orange.',
    summary: 'Count of Nassau-Weilburg from 1559, in 1574 he also inherited Ottweiler, Kirchheim, Lahr and Mahlberg from the extinct Saarbrücken line. He married Anna of Nassau-Dillenburg, sister of William of Orange.',
    part: ['El cuñado de Guillermo de Orange', 'William of Orange’s brother-in-law',
      'Alberto nació en Neuweilnau el 26 de diciembre de 1537, hijo de Felipe III de Nassau-Weilburg y de Ana de Mansfeld. A la muerte de su padre, en 1559, heredó Weilburg con su medio hermano Felipe IV, y ese mismo año, el 16 de junio, se casó en Dillenburg con Ana, hija de Guillermo I de Nassau-Dillenburg y hermana de Guillermo de Orange, uniendo las dos ramas de la casa. En 1574, extinguida la línea de Nassau-Saarbrücken, recibió Ottweiler, Kirchheim, Lahr y Mahlberg. Tuvo catorce hijos y murió en Ottweiler el 11 de noviembre de 1593.',
      'Albert was born at Neuweilnau on 26 December 1537, the son of Philip III of Nassau-Weilburg and Anna of Mansfeld. On his father’s death in 1559 he inherited Weilburg with his half-brother Philip IV, and that same year, on 16 June, he married at Dillenburg Anna, daughter of William I of Nassau-Dillenburg and sister of William of Orange, joining the two branches of the house. In 1574, when the Nassau-Saarbrücken line died out, he received Ottweiler, Kirchheim, Lahr and Mahlberg. He had fourteen children and died at Ottweiler on 11 November 1593.'],
    reviews: {
      [key(gAlbrecht[0])]: [fmg('«He succeeded in 1574 as ALBRECHT Graf von Nassau-Weilburg in Ottweiler, Hohenburg, Kirchheim, Lahr und Mahlberg»; su padre Felipe III muere el 4 de octubre de 1559 (inicio de 1559 inferido de esa muerte).', '“He succeeded in 1574 as ALBRECHT Graf von Nassau-Weilburg in Ottweiler, Hohenburg, Kirchheim, Lahr und Mahlberg”; his father Philip III died on 4 October 1559 (the 1559 start is inferred from that death).')],
      father: [fmg('«ALBRECHT Graf von Nassau-Weilburg, son of PHILIPP III Graf von Nassau-Weilburg & his second wife Anna von Mansfeld».', '“ALBRECHT Graf von Nassau-Weilburg, son of PHILIPP III Graf von Nassau-Weilburg & his second wife Anna von Mansfeld”.')],
      birth: [fmg('«(Neuweilnau 26 Dec 1537-Schloß Ottweiler 11 Nov 1593)».', '“(Neuweilnau 26 Dec 1537-Schloß Ottweiler 11 Nov 1593)”.')],
      death: [fmg('«(Neuweilnau 26 Dec 1537-Schloß Ottweiler 11 Nov 1593, bur Schloß Ottweiler)».', '“(Neuweilnau 26 Dec 1537-Schloß Ottweiler 11 Nov 1593, bur Schloß Ottweiler)”.')],
    },
  },
  {
    id: 'LUDWIG2WEILBURG',
    persona: {nombre: 'Luis II de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Conde', aliases: ['Ludwig II. von Nassau-Weilburg', 'Louis II of Nassau-Weilburg', 'Luis II de Nassau-Saarbrücken'],
      nac: 1565, nacFecha: '1565-08-09', muer: 1627, padre: 'ALBRECHTWEILBURG', gobiernos: gLudwig2},
    en: {name: 'Louis II of Nassau-Weilburg', role: 'Count of Nassau-Weilburg'},
    notesEn: notes(gLudwig2, ['Succeeds his father in 1593, at first together with his brothers, residing at Ottweiler; inherits Saarbrücken from his uncle Philip IV in 1602 and Idstein in 1605. Dies at Saarbrücken in November 1627.']),
    resumen: 'Hijo de Alberto de Nassau-Weilburg, gobernó desde 1593 con sus hermanos y fue el último en reunir las tierras walramianas de Nassau. Sus hijos se las repartieron en 1629.',
    summary: 'A son of Albert of Nassau-Weilburg, he ruled from 1593 with his brothers and was the last to bring the Walramian lands of Nassau together. His sons divided them in 1629.',
    part: ['La herencia reunida', 'The inheritance reunited',
      'Luis nació en Weilburg el 9 de agosto de 1565, hijo de Alberto de Nassau-Weilburg y de Ana de Nassau-Dillenburg. A la muerte de su padre, en 1593, gobernó junto con sus hermanos, residiendo en Ottweiler, mientras Guillermo lo hacía en Weilburg y Juan Casimiro en Gleiberg. La muerte de los hermanos y de su tío Felipe IV de Saarbrücken (1602) fue concentrando en él todas las tierras de la línea walramiana. Murió en Saarbrücken en noviembre de 1627, y en 1629 sus hijos se repartieron la herencia: Ernesto Casimiro de Nassau-Weilburg recibió Weilburg.',
      'Louis was born at Weilburg on 9 August 1565, the son of Albert of Nassau-Weilburg and Anna of Nassau-Dillenburg. On his father’s death in 1593 he ruled together with his brothers, residing at Ottweiler, while William resided at Weilburg and John Casimir at Gleiberg. The deaths of his brothers and of his uncle Philip IV of Saarbrücken (1602) gradually gathered in his hands all the lands of the Walramian line. He died at Saarbrücken in November 1627, and in 1629 his sons divided the inheritance: Ernest Casimir of Nassau-Weilburg received Weilburg.'],
    reviews: {
      [key(gLudwig2[0])]: [fmg('«He succeeded his father in 1593 as LUDWIG II Joint Graf von Nassau-Weilburg, jointly with his brothers, his residence being in Ottweiler»; «He changed his residence to Saarbrücken, after inheriting this from his uncle Philipp in 1602. He inherited Wiesbaden and Idstein from his cousin Johann Ludwig in 1605»; «(Weilburg 9 Aug 1565-Saarbrücken 8/18 Nov 1627)».', '“He succeeded his father in 1593 as LUDWIG II Joint Graf von Nassau-Weilburg, jointly with his brothers, his residence being in Ottweiler”; “He changed his residence to Saarbrücken, after inheriting this from his uncle Philipp in 1602. He inherited Wiesbaden and Idstein from his cousin Johann Ludwig in 1605”; “(Weilburg 9 Aug 1565-Saarbrücken 8/18 Nov 1627)”.')],
      father: [fmg('entre los hijos de Alberto: «4. LUDWIG Graf von Nassau-Weilburg (Weilburg 9 Aug 1565-Saarbrücken 8/18 Nov 1627)».', 'among the children of Albert: “4. LUDWIG Graf von Nassau-Weilburg (Weilburg 9 Aug 1565-Saarbrücken 8/18 Nov 1627)”.')],
      birth: [fmg('«(Weilburg 9 Aug 1565-Saarbrücken 8/18 Nov 1627)».', '“(Weilburg 9 Aug 1565-Saarbrücken 8/18 Nov 1627)”.')],
      death: [fmg('«(Weilburg 9 Aug 1565-Saarbrücken 8/18 Nov 1627, bur St Arnoul)»: la fuente da la fecha en los dos calendarios.', '“(Weilburg 9 Aug 1565-Saarbrücken 8/18 Nov 1627, bur St Arnoul)”: the source gives the date in both calendars.')],
    },
  },
  {
    id: 'ERNSTKASIMIRWEILBURG',
    persona: {nombre: 'Ernesto Casimiro de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Conde', aliases: ['Ernst Kasimir von Nassau-Weilburg', 'Ernest Casimir of Nassau-Weilburg'],
      nac: 1607, muer: 1655, padre: 'LUDWIG2WEILBURG', gobiernos: gErnst},
    en: {name: 'Ernest Casimir of Nassau-Weilburg', role: 'Count of Nassau-Weilburg'},
    notesEn: notes(gErnst, ['In the division of 1629 among the sons of Louis II he keeps Weilburg; in exile at Metz from 1635 to 1646, during the Thirty Years’ War. Dies at Weilburg in April 1655.']),
    resumen: 'Hijo de Luis II de Nassau-Weilburg, recibió Weilburg en el reparto de 1629 y refundó la línea de Weilburg. Pasó la peor parte de la guerra de los Treinta Años en el exilio de Metz.',
    summary: 'A son of Louis II of Nassau-Weilburg, he received Weilburg in the division of 1629 and refounded the Weilburg line. He spent the worst of the Thirty Years’ War in exile at Metz.',
    part: ['Weilburg en la guerra', 'Weilburg at war',
      'Ernesto Casimiro nació en Saarbrücken en noviembre de 1607, hijo de Luis II de Nassau-Weilburg y de Ana María de Hesse-Kassel. Tras la muerte de su padre gobernó con sus hermanos, y en el reparto de 1629 se quedó con Weilburg. La guerra de los Treinta Años lo obligó a exiliarse en Metz de 1635 a 1646. En el nuevo reparto de 1651 recibió Weilburg, Merenberg, Gleiberg, Kirchheim y Stauf, entre otras tierras. Murió en Weilburg en abril de 1655; le sucedió su hijo Federico de Nassau-Weilburg.',
      'Ernest Casimir was born at Saarbrücken in November 1607, the son of Louis II of Nassau-Weilburg and Anna Maria of Hesse-Kassel. After his father’s death he ruled with his brothers, and in the division of 1629 he kept Weilburg. The Thirty Years’ War forced him into exile at Metz from 1635 to 1646. In the new division of 1651 he received Weilburg, Merenberg, Gleiberg, Kirchheim and Stauf, among other lands. He died at Weilburg in April 1655; he was succeeded by his son Frederick of Nassau-Weilburg.'],
    reviews: {
      [key(gErnst[0])]: [fmg('«He and his brothers divided the territories in 1629, Ernst Kasimir taking Weilburg. Exiled to Metz 1635-1646»; «(Saarbrücken 15 Nov 1607-Weilburg 16/26 Apr 1655)».', '“He and his brothers divided the territories in 1629, Ernst Kasimir taking Weilburg. Exiled to Metz 1635-1646”; “(Saarbrücken 15 Nov 1607-Weilburg 16/26 Apr 1655)”.')],
      father: [fmg('«ERNST KASIMIR Graf von Nassau-Saarbrücken, son of LUDWIG II Graf von Nassau-Weilburg & his wife Anna Maria Landgräfin von Hessen-Cassel».', '“ERNST KASIMIR Graf von Nassau-Saarbrücken, son of LUDWIG II Graf von Nassau-Weilburg & his wife Anna Maria Landgräfin von Hessen-Cassel”.')],
      birth: [fmg('«(Saarbrücken 15 Nov 1607-Weilburg 16/26 Apr 1655)».', '“(Saarbrücken 15 Nov 1607-Weilburg 16/26 Apr 1655)”.')],
      death: [fmg('«(Saarbrücken 15 Nov 1607-Weilburg 16/26 Apr 1655)»: la fuente da la muerte en los dos calendarios.', '“(Saarbrücken 15 Nov 1607-Weilburg 16/26 Apr 1655)”: the source gives the death in both calendars.')],
    },
  },
  {
    id: 'FRIEDRICHWEILBURG',
    persona: {nombre: 'Federico de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Conde', aliases: ['Friedrich von Nassau-Weilburg', 'Frederick of Nassau-Weilburg'],
      nac: 1640, muer: 1675, padre: 'ERNSTKASIMIRWEILBURG', gobiernos: gFriedrich},
    en: {name: 'Frederick of Nassau-Weilburg', role: 'Count of Nassau-Weilburg'},
    notesEn: notes(gFriedrich, ['Succeeds his father in 1655; dies at Weilburg in September 1675.']),
    resumen: 'Conde de Nassau-Weilburg de 1655 a 1675, nacido en el exilio de Metz. Su hijo Juan Ernesto de Nassau-Weilburg sería el primer príncipe de la línea.',
    summary: 'Count of Nassau-Weilburg from 1655 to 1675, born in exile at Metz. His son John Ernest of Nassau-Weilburg would be the first prince of the line.',
    part: ['Nacido en Metz', 'Born at Metz',
      'Federico nació en Metz en abril de 1640, durante el exilio de su padre Ernesto Casimiro de Nassau-Weilburg. Sucedió a su padre en 1655 y en 1663 se casó con Cristiana Isabel de Sayn-Wittgenstein-Homburg. Murió en Weilburg en septiembre de 1675, con treinta y cinco años; le sucedió su hijo Juan Ernesto de Nassau-Weilburg, de once.',
      'Frederick was born at Metz in April 1640, during the exile of his father Ernest Casimir of Nassau-Weilburg. He succeeded his father in 1655 and in 1663 married Christiane Elisabeth of Sayn-Wittgenstein-Homburg. He died at Weilburg in September 1675, aged thirty-five; he was succeeded by his eleven-year-old son John Ernest of Nassau-Weilburg.'],
    reviews: {
      [key(gFriedrich[0])]: [fmg('«He succeeded his father in 1655 as FRIEDRICH Graf von Nassau-Saarbrücken in Weilburg»; «(Metz 16/26 Apr 1640-Weilburg 19/29 Sep 1675)».', '“He succeeded his father in 1655 as FRIEDRICH Graf von Nassau-Saarbrücken in Weilburg”; “(Metz 16/26 Apr 1640-Weilburg 19/29 Sep 1675)”.')],
      father: [fmg('«FRIEDRICH Erbgraf von Nassau-Saarbrücken in Weilburg… He succeeded his father in 1655», entre los hijos de Ernesto Casimiro.', '“FRIEDRICH Erbgraf von Nassau-Saarbrücken in Weilburg… He succeeded his father in 1655”, among the children of Ernest Casimir.')],
      birth: [fmg('«(Metz 16/26 Apr 1640-Weilburg 19/29 Sep 1675)».', '“(Metz 16/26 Apr 1640-Weilburg 19/29 Sep 1675)”.')],
      death: [fmg('«(Metz 16/26 Apr 1640-Weilburg 19/29 Sep 1675)».', '“(Metz 16/26 Apr 1640-Weilburg 19/29 Sep 1675)”.')],
    },
  },
  {
    id: 'JOHANNERNSTWEILBURG',
    persona: {nombre: 'Juan Ernesto de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Príncipe', aliases: ['Johann Ernst von Nassau-Weilburg', 'John Ernest of Nassau-Weilburg'],
      nac: 1664, muer: 1719, muerFecha: '1719-02-27', calendario: 'gregoriano', padre: 'FRIEDRICHWEILBURG', gobiernos: gJohannErnst},
    en: {name: 'John Ernest of Nassau-Weilburg', role: 'Prince of Nassau-Weilburg'},
    notesEn: notes(gJohannErnst, ['Succeeds his father in 1675.', 'Prince of Nassau-Weilburg from 4 August 1688; dies at Heidelberg on 27 February 1719.']),
    resumen: 'Conde de Nassau-Weilburg desde 1675 y primer príncipe de la línea desde 1688. Gobernó hasta su muerte, en 1719.',
    summary: 'Count of Nassau-Weilburg from 1675 and the first prince of the line from 1688. He ruled until his death in 1719.',
    part: ['El primer príncipe', 'The first prince',
      'Juan Ernesto nació en Weilburg en junio de 1664, hijo de Federico de Nassau-Weilburg y de Cristiana Isabel de Sayn-Wittgenstein-Homburg. Heredó el condado en 1675, con once años, y el 4 de agosto de 1688 la línea de Weilburg fue elevada a principado. Murió en Heidelberg el 27 de febrero de 1719; le sucedió su hijo Carlos Augusto de Nassau-Weilburg.',
      'John Ernest was born at Weilburg in June 1664, the son of Frederick of Nassau-Weilburg and Christiane Elisabeth of Sayn-Wittgenstein-Homburg. He inherited the county in 1675, aged eleven, and on 4 August 1688 the Weilburg line was raised to a principality. He died at Heidelberg on 27 February 1719; he was succeeded by his son Charles August of Nassau-Weilburg.'],
    reviews: {
      [key(gJohannErnst[0])]: [fmg('«He succeeded his father in 1675 as JOHANN ERNST Graf von Nassau-Saarbrücken in Weilburg».', '“He succeeded his father in 1675 as JOHANN ERNST Graf von Nassau-Saarbrücken in Weilburg”.')],
      [key(gJohannErnst[1])]: [fmg('«From 4 Aug 1688, Fürst zu Nassau-Weilburg»; «(Weilburg 13/23 Jun 1664-Heidelberg 27 Feb 1719)».', '“From 4 Aug 1688, Fürst zu Nassau-Weilburg”; “(Weilburg 13/23 Jun 1664-Heidelberg 27 Feb 1719)”.')],
      father: [fmg('entre los hijos de Federico: «a) JOHANN ERNST Erbgraf von Nassau-Weilburg (Weilburg 13/23 Jun 1664-Heidelberg 27 Feb 1719)».', 'among the children of Frederick: “a) JOHANN ERNST Erbgraf von Nassau-Weilburg (Weilburg 13/23 Jun 1664-Heidelberg 27 Feb 1719)”.')],
      birth: [fmg('«(Weilburg 13/23 Jun 1664-Heidelberg 27 Feb 1719)».', '“(Weilburg 13/23 Jun 1664-Heidelberg 27 Feb 1719)”.')],
      death: [fmg('«(Weilburg 13/23 Jun 1664-Heidelberg 27 Feb 1719)»; en 1719 la Alemania protestante ya seguía el calendario gregoriano.', '“(Weilburg 13/23 Jun 1664-Heidelberg 27 Feb 1719)”; by 1719 Protestant Germany already followed the Gregorian calendar.')],
    },
  },
  {
    id: 'KARLAUGUSTWEILBURG',
    persona: {nombre: 'Carlos Augusto de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Príncipe', aliases: ['Karl August von Nassau-Weilburg', 'Charles August of Nassau-Weilburg'],
      nac: 1685, muer: 1753, muerFecha: '1753-11-09', calendario: 'gregoriano', padre: 'JOHANNERNSTWEILBURG', gobiernos: gKarlAugust},
    en: {name: 'Charles August of Nassau-Weilburg', role: 'Prince of Nassau-Weilburg'},
    notesEn: notes(gKarlAugust, ['Succeeds his father in 1719; dies at Weilburg on 9 November 1753.']),
    resumen: 'Príncipe de Nassau-Weilburg de 1719 a 1753, hijo de Juan Ernesto de Nassau-Weilburg. Su hijo Carlos Cristián de Nassau-Weilburg se casaría con una hija de Guillermo IV de Orange-Nassau.',
    summary: 'Prince of Nassau-Weilburg from 1719 to 1753, a son of John Ernest of Nassau-Weilburg. His son Charles Christian of Nassau-Weilburg would marry a daughter of William IV of Orange-Nassau.',
    part: ['Príncipe en Weilburg', 'Prince at Weilburg',
      'Carlos Augusto nació en Weilburg el 17 de septiembre de 1685, hijo de Juan Ernesto de Nassau-Weilburg y de María Polixena de Leiningen-Dagsburg-Hartenburg. Sucedió a su padre en 1719 y se casó con Augusta Federica de Nassau-Idstein, de la otra línea walramiana. Murió en Weilburg el 9 de noviembre de 1753; le sucedió su hijo Carlos Cristián de Nassau-Weilburg, aún menor de edad.',
      'Charles August was born at Weilburg on 17 September 1685, the son of John Ernest of Nassau-Weilburg and Maria Polyxena of Leiningen-Dagsburg-Hartenburg. He succeeded his father in 1719 and married Augusta Frederica of Nassau-Idstein, of the other Walramian line. He died at Weilburg on 9 November 1753; he was succeeded by his son Charles Christian of Nassau-Weilburg, still a minor.'],
    reviews: {
      [key(gKarlAugust[0])]: [fmg('«He succeeded his father in 1719 as KARL AUGUST Fürst zu Nassau-Weilburg»; «(Weilburg 17 Sep 1685-Weilburg 9 Nov 1753)».', '“He succeeded his father in 1719 as KARL AUGUST Fürst zu Nassau-Weilburg”; “(Weilburg 17 Sep 1685-Weilburg 9 Nov 1753)”.')],
      father: [fmg('«KARL AUGUST Fürst von Nassau-Weilburg, son of JOHANN ERNST Fürst von Nassau-Weilburg & his wife Marie Polyxena Gräfin von Leiningen-Dagsburg-Hartenburg».', '“KARL AUGUST Fürst von Nassau-Weilburg, son of JOHANN ERNST Fürst von Nassau-Weilburg & his wife Marie Polyxena Gräfin von Leiningen-Dagsburg-Hartenburg”.')],
      birth: [fmg('«(Weilburg 17 Sep 1685-Weilburg 9 Nov 1753)».', '“(Weilburg 17 Sep 1685-Weilburg 9 Nov 1753)”.')],
      death: [fmg('«(Weilburg 17 Sep 1685-Weilburg 9 Nov 1753)».', '“(Weilburg 17 Sep 1685-Weilburg 9 Nov 1753)”.')],
    },
  },
  {
    id: 'KARLCHRISTIANWEILBURG',
    persona: {nombre: 'Carlos Cristián de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Príncipe', aliases: ['Karl Christian von Nassau-Weilburg', 'Charles Christian of Nassau-Weilburg'],
      nac: 1735, nacFecha: '1735-01-16', muer: 1788, muerFecha: '1788-11-28', calendario: 'gregoriano', padre: 'KARLAUGUSTWEILBURG', conyuges: ['CAROLINAORANGENASSAU'], gobiernos: gKarlChristian},
    en: {name: 'Charles Christian of Nassau-Weilburg', role: 'Prince of Nassau-Weilburg'},
    notesEn: notes(gKarlChristian, ['Succeeds his father in 1753, a minor until 1754; a general in the service of the United Provinces and governor of Maastricht from 1773 to 1784. Dies on 28 November 1788.']),
    resumen: 'Príncipe de Nassau-Weilburg de 1753 a 1788, general al servicio de las Provincias Unidas y gobernador de Maastricht. Su boda en 1760 con Carolina de Orange-Nassau, hija de Guillermo IV de Orange-Nassau, unió la línea de Weilburg con la de los estatúderes.',
    summary: 'Prince of Nassau-Weilburg from 1753 to 1788, a general in the service of the United Provinces and governor of Maastricht. His marriage in 1760 to Carolina of Orange-Nassau, daughter of William IV of Orange-Nassau, joined the Weilburg line to that of the stadtholders.',
    part: ['Un príncipe alemán en La Haya', 'A German prince at The Hague',
      'Carlos Cristián nació en Weilburg el 16 de enero de 1735, hijo de Carlos Augusto de Nassau-Weilburg. Heredó el principado en 1753, menor de edad hasta el año siguiente. Hizo carrera en el ejército de las Provincias Unidas, donde llegó a general de infantería y fue gobernador de Maastricht de 1773 a 1784. El 5 de marzo de 1760 se casó en La Haya con Carolina de Orange-Nassau, hija de Guillermo IV de Orange-Nassau y hermana de Guillermo V de Orange-Nassau; varios de sus hijos nacieron en La Haya. Murió el 28 de noviembre de 1788, cerca de Kirchheim; le sucedió su hijo Federico Guillermo de Nassau-Weilburg.',
      'Charles Christian was born at Weilburg on 16 January 1735, the son of Charles August of Nassau-Weilburg. He inherited the principality in 1753, a minor until the following year. He made his career in the army of the United Provinces, where he rose to general of infantry, and was governor of Maastricht from 1773 to 1784. On 5 March 1760 he married at The Hague Carolina of Orange-Nassau, daughter of William IV of Orange-Nassau and sister of William V of Orange-Nassau; several of their children were born at The Hague. He died on 28 November 1788, near Kirchheim; he was succeeded by his son Frederick William of Nassau-Weilburg.'],
    reviews: {
      [key(gKarlChristian[0])]: [fmg('«He succeeded his father in 1753 as KARL CHRISTIAN Fürst zu Nassau-Weilburg, minor until 1754. General of Infantry. Governor of Maastricht from 5 Jan 1773 to 1784».', '“He succeeded his father in 1753 as KARL CHRISTIAN Fürst zu Nassau-Weilburg, minor until 1754. General of Infantry. Governor of Maastricht from 5 Jan 1773 to 1784”.')],
      father: [fmg('«KARL CHRISTIAN Erbgraf von Nassau-Saarbrücken-Weilburg, son of KARL AUGUST Fürst zu Nassau-Weilburg & his wife Auguste Friederike Pss von Nassau-Saarbrücken».', '“KARL CHRISTIAN Erbgraf von Nassau-Saarbrücken-Weilburg, son of KARL AUGUST Fürst zu Nassau-Weilburg & his wife Auguste Friederike Pss von Nassau-Saarbrücken”.')],
      birth: [fmg('«(Weilburg 16 Jan 1735-Münster-Dreissen near Kirchheim 28 Nov 1788, bur Kirchheim)».', '“(Weilburg 16 Jan 1735-Münster-Dreissen near Kirchheim 28 Nov 1788, bur Kirchheim)”.')],
      death: [fmg('«(Weilburg 16 Jan 1735-Münster-Dreissen near Kirchheim 28 Nov 1788, bur Kirchheim)».', '“(Weilburg 16 Jan 1735-Münster-Dreissen near Kirchheim 28 Nov 1788, bur Kirchheim)”.')],
      'spouse:CAROLINAORANGENASSAU': [fmg('«m [firstly] (The Hague 5 Mar 1760) WILHELMINA CAROLINA Pss van Oranje-Nassau-Diez, daughter of WILLEM IV Prince van Oranje-Nassau-Diez».', '“m [firstly] (The Hague 5 Mar 1760) WILHELMINA CAROLINA Pss van Oranje-Nassau-Diez, daughter of WILLEM IV Prince van Oranje-Nassau-Diez”.')],
    },
  },
  {
    id: 'CAROLINAORANGENASSAU',
    persona: {nombre: 'Carolina de Orange-Nassau', dinastia: 'Nassau', reinos: [N, 'Países Bajos'], titulo: 'Consorte', aliases: ['Wilhelmina Carolina van Oranje-Nassau', 'Carolina of Orange-Nassau', 'Carolina van Oranje-Nassau'],
      nac: 1743, nacFecha: '1743-02-28', muer: 1787, muerFecha: '1787-05-06', calendario: 'gregoriano', padre: 'WILLIAM4ORANGE', madre: 'ANNEGBORANGE', conyuges: ['KARLCHRISTIANWEILBURG']},
    en: {name: 'Carolina of Orange-Nassau', role: 'Princess of Nassau-Weilburg'},
    notesEn: {},
    resumen: 'Hija de Guillermo IV de Orange-Nassau y de Ana de Gran Bretaña, y hermana de Guillermo V de Orange-Nassau. Se casó en 1760 con Carlos Cristián de Nassau-Weilburg; por ella descienden de los estatúderes los Nassau-Weilburg.',
    summary: 'A daughter of William IV of Orange-Nassau and Anne of Great Britain, and sister of William V of Orange-Nassau. She married Charles Christian of Nassau-Weilburg in 1760; through her the Nassau-Weilburgs descend from the stadtholders.',
    part: ['Entre Orange y Weilburg', 'Between Orange and Weilburg',
      'Carolina nació en Leeuwarden el 28 de febrero de 1743, hija de Guillermo IV de Orange-Nassau y de Ana de Gran Bretaña, princesa real. El 5 de marzo de 1760 se casó en La Haya con Carlos Cristián de Nassau-Weilburg, general al servicio de la república, y varios de sus hijos nacieron en La Haya, entre ellos Federico Guillermo de Nassau-Weilburg. Murió en Kirchheim el 6 de mayo de 1787.',
      'Carolina was born at Leeuwarden on 28 February 1743, the daughter of William IV of Orange-Nassau and Anne of Great Britain, Princess Royal. On 5 March 1760 she married at The Hague Charles Christian of Nassau-Weilburg, a general in the service of the Republic, and several of their children were born at The Hague, among them Frederick William of Nassau-Weilburg. She died at Kirchheim on 6 May 1787.'],
    reviews: {
      father: [fmg('«WILHELMINA CAROLINA Pss van Oranje-Nassau-Diez, daughter of WILLEM IV Prince van Oranje-Nassau-Diez Stadhouder of the United Provinces & his wife Anne Pss of Great Britain».', '“WILHELMINA CAROLINA Pss van Oranje-Nassau-Diez, daughter of WILLEM IV Prince van Oranje-Nassau-Diez Stadhouder of the United Provinces & his wife Anne Pss of Great Britain”.')],
      mother: [fmg('«daughter of WILLEM IV… & his wife Anne Pss of Great Britain».', '“daughter of WILLEM IV… & his wife Anne Pss of Great Britain”.')],
      birth: [fmg('«(Leeuwarden 28 Feb 1743-Kirchheim 6 May 1787)».', '“(Leeuwarden 28 Feb 1743-Kirchheim 6 May 1787)”.')],
      death: [fmg('«(Leeuwarden 28 Feb 1743-Kirchheim 6 May 1787)».', '“(Leeuwarden 28 Feb 1743-Kirchheim 6 May 1787)”.')],
      'spouse:KARLCHRISTIANWEILBURG': [fmg('«m [firstly] (The Hague 5 Mar 1760) WILHELMINA CAROLINA Pss van Oranje-Nassau-Diez».', '“m [firstly] (The Hague 5 Mar 1760) WILHELMINA CAROLINA Pss van Oranje-Nassau-Diez”.')],
    },
  },
  {
    id: 'FRIEDRICHWILHELMWEILBURG',
    persona: {nombre: 'Federico Guillermo de Nassau-Weilburg', dinastia: 'Nassau', reinos: [N], titulo: 'Príncipe', aliases: ['Friedrich Wilhelm von Nassau-Weilburg', 'Frederick William of Nassau-Weilburg'],
      nac: 1768, nacFecha: '1768-10-25', muer: 1816, muerFecha: '1816-01-09', calendario: 'gregoriano', padre: 'KARLCHRISTIANWEILBURG', madre: 'CAROLINAORANGENASSAU', gobiernos: gFriedrichWilhelm},
    en: {name: 'Frederick William of Nassau-Weilburg', role: 'Prince of Nassau-Weilburg'},
    notesEn: notes(gFriedrichWilhelm, ['Succeeds his father in 1788; In 1806 he joins the Confederation of the Rhine and founds with Frederick Augustus of Nassau-Usingen the Duchy of Nassau, which they rule jointly, Frederick Augustus as duke and he as prince, until his death on 9 January 1816.']),
    resumen: 'Último príncipe de Nassau-Weilburg, desde 1788. En 1806 fundó con Nassau-Usingen el ducado de Nassau, que gobernó junto a su primo hasta 1816. Era nieto de Guillermo IV de Orange-Nassau, y su hijo Guillermo fue duque de Nassau desde 1816.',
    summary: 'The last Prince of Nassau-Weilburg, from 1788. In 1806 he founded with Nassau-Usingen the Duchy of Nassau, which he ruled jointly with his cousin until 1816. He was a grandson of William IV of Orange-Nassau, and his son William was Duke of Nassau from 1816.',
    part: ['Del principado al ducado', 'From principality to duchy',
      'Federico Guillermo nació en La Haya el 25 de octubre de 1768, hijo de Carlos Cristián de Nassau-Weilburg y de Carolina de Orange-Nassau. Sucedió a su padre en 1788. Tras perder sus tierras de la orilla izquierda del Rin recibió a cambio territorios de Tréveris en el Lahn y el Westerwald. En 1806 entró en la Confederación del Rin y fundó con su primo Federico Augusto de Nassau-Usingen el ducado de Nassau, que gobernaron juntos, Federico Augusto como duque y él como príncipe. Murió en Weilburg el 9 de enero de 1816, y ese mismo año su hijo Guillermo heredó el ducado a la muerte de Federico Augusto, el 24 de marzo.',
      'Frederick William was born at The Hague on 25 October 1768, the son of Charles Christian of Nassau-Weilburg and Carolina of Orange-Nassau. He succeeded his father in 1788. Having lost his lands on the left bank of the Rhine, he received in exchange lands of Trier on the Lahn and in the Westerwald. In 1806 he joined the Confederation of the Rhine and founded with his cousin Frederick Augustus of Nassau-Usingen the Duchy of Nassau, which they ruled jointly, Frederick Augustus as duke and he as prince. He died at Weilburg on 9 January 1816, and that same year his son William inherited the duchy on the death of Frederick Augustus, on 24 March.'],
    reviews: {
      [key(gFriedrichWilhelm[0])]: [src('friedrichW', 'NDB: «trat 1806 dem Rheinbund bei. Mit dem Fürsten Friedrich August von Nassau-Usingen († 1816) begründete er das Herzogtum Nassau, das bis 1816 von Friedrich August als Herzog und von F. als Fürst gemeinschaftlich [regiert wurde]»; encabezamiento: «† 9.1.1816 Weilburg/Lahn».', 'NDB: “joined the Confederation of the Rhine in 1806. With Prince Frederick Augustus of Nassau-Usingen († 1816) he founded the Duchy of Nassau, [ruled] jointly until 1816 by Frederick Augustus as duke and F. as prince”; heading: “† 9.1.1816 Weilburg/Lahn”.'), fmg('«He succeeded his father in 1788 as FRIEDRICH WILHELM Fürst von Nassau-Weilburg»; el capítulo se titula «FÜRSTEN von NASSAU-WEILBURG 1688-1806».', '“He succeeded his father in 1788 as FRIEDRICH WILHELM Fürst von Nassau-Weilburg”; the chapter is headed “FÜRSTEN von NASSAU-WEILBURG 1688-1806”.')],
      father: [fmg('«FRIEDRICH WILHELM Prinz von Nassau-Weilburg, son of KARL CHRISTIAN Fürst zu Nassau-Weilburg & his [first] wife Carolina Pss van Oranje-Nassau-Diez».', '“FRIEDRICH WILHELM Prinz von Nassau-Weilburg, son of KARL CHRISTIAN Fürst zu Nassau-Weilburg & his [first] wife Carolina Pss van Oranje-Nassau-Diez”.')],
      mother: [fmg('«son of KARL CHRISTIAN… & his [first] wife Carolina Pss van Oranje-Nassau-Diez».', '“son of KARL CHRISTIAN… & his [first] wife Carolina Pss van Oranje-Nassau-Diez”.')],
      birth: [fmg('«(The Hague 25 Oct 1768-Weilburg 9 Jan 1816, bur Weilburg)».', '“(The Hague 25 Oct 1768-Weilburg 9 Jan 1816, bur Weilburg)”.')],
      death: [fmg('«(The Hague 25 Oct 1768-Weilburg 9 Jan 1816, bur Weilburg)».', '“(The Hague 25 Oct 1768-Weilburg 9 Jan 1816, bur Weilburg)”.')],
    },
  },
];

// ── Existing profiles ────────────────────────────────────────────────────────
export const LINKS = [
  {id: 'WILLIAMSILENT', add: {reinos: [O], gobiernos: gWilhelm1},
    notesEn: notes(gWilhelm1, ['Inherits in 1544 from his cousin René of Chalon the Principality of Orange, on the Rhône, and the Breda estates; assassinated at Delft on 10 July 1584.']),
    reviews: {[key(gWilhelm1[0])]: [src('wilhelm1', 'NDB: «1544 erbte W. von seinem Vetter René v. Chalon jene niederl. Besitzungen um das Zentrum in Breda sowie das an der Rhône gelegene kleine Fürstentum Orange»; encabezamiento: «† (ermordet) 10.7.1584 Delft».', 'NDB: “In 1544 W. inherited from his cousin René of Chalon the Netherlandish estates centred on Breda and the small Principality of Orange on the Rhône”; heading: “† (assassinated) 10.7.1584 Delft”.')]}},
  {id: 'PHILIPWILLIAMORANGE', add: {reinos: [O], gobiernos: gPhilippW},
    notesEn: notes(gPhilippW, ['Prince of Orange on his father’s death, although a captive in Spain from 1568 to 1595; dies at Brussels on 20 February 1618.']),
    reviews: {[key(gPhilippW[0])]: [src('philippW', 'ADB: «Nach dessen Tode Prinz von Oranien und rechtmäßiger Besitzer eines großen Theiles der väterlichen Erbschaft blieb er doch gefangen»; «Erst 1595 erhielt er die Freiheit»; «bis er am 28. Febr. 1618 starb».', 'ADB: “After his [father’s] death Prince of Orange and lawful owner of a large part of the paternal inheritance, he nevertheless remained a prisoner”; “Only in 1595 did he gain his freedom”; “until he died on 28 Feb. 1618”.'),
      src('rijks', 'Título del retrato: «Filips Willem, prins van Oranje. - Geb. 19 Dec. 1554, Overl. 20 Febr. 1618». La ADB da el 28 de febrero.', 'Title of the portrait: “Filips Willem, prins van Oranje. - Geb. 19 Dec. 1554, Overl. 20 Febr. 1618”. The ADB gives 28 February.')]}},
  {id: 'MAURICEORANGE', add: {reinos: [O], gobiernos: gMoritz},
    notesEn: notes(gMoritz, ['Prince of Orange from the death of his half-brother Philip William in 1618; dies at The Hague on 23 April 1625.']),
    reviews: {[key(gMoritz[0])]: [src('moritz', 'NDB, encabezamiento: «Moritz Graf von Nassau-Katzenelnbogen, Prinz von Oranien (seit 1618) … † 23.4.1625 Den Haag».', 'NDB, heading: “Maurice Count of Nassau-Katzenelnbogen, Prince of Orange (from 1618) … † 23.4.1625 The Hague”.'),
      src('philippW', 'ADB de Felipe Guillermo: «Sein Halbbruder Moritz hat seine Güter geerbt».', 'ADB of Philip William: “His half-brother Maurice inherited his estates”.')]}},
  {id: 'FREDERICKHENRYORANGE', add: {reinos: [O], gobiernos: gFriedrichH},
    notesEn: notes(gFriedrichH, ['Inherits from his half-brother Maurice in 1625; dies in 1647.']),
    reviews: {[key(gFriedrichH[0])]: [src('moritz', 'NDB de Mauricio, genealogía: «Friedrich Heinrich (1584–1647), Prinz v. Oranien … übernahm M.s Erbteil».', 'NDB of Maurice, genealogy: “Frederick Henry (1584–1647), Prince of Orange … took over M.’s inheritance”.'),
      src('friedrichH', 'ADB: «Friedrich Heinrich, Prinz von Oranien»; sucede a Mauricio, muerto «am 24. April 1625».', 'ADB: “Frederick Henry, Prince of Orange”; succeeds Maurice, who died “on 24 April 1625”.')]}},
  {id: 'WILLIAM2ORANGE', add: {reinos: [O], gobiernos: gWilhelm2},
    notesEn: notes(gWilhelm2, ['Succeeds his father Frederick Henry in 1647; dies in 1650.']),
    reviews: {[key(gWilhelm2[0])]: [src('wilhelm2', 'ADB: «Wilhelm II., Prinz von Oranien, der einzige Sohn des Prinzen Friedrich Heinrich»; «als am 14. Mai des Jahres 1647 der Vater starb»; ficha: «Lebensdaten 1626 – 1650».', 'ADB: “William II, Prince of Orange, the only son of Prince Frederick Henry”; “when his father died in 1647”; record: “Life dates 1626 – 1650”.')]}},
  // Ottonian-line profiles that had no dates.
  {id: 'JOHN1DILL', set: {muer: 1328},
    reviews: {death: [fmg('«JOHANN von Nassau-Dillenburg (-killed in battle Wetzlar [10 Aug] 1328)… Graf von Nassau-Dillenburg in Beilstein und Herborn 1303».', '“JOHANN von Nassau-Dillenburg (-killed in battle Wetzlar [10 Aug] 1328)… Graf von Nassau-Dillenburg in Beilstein und Herborn 1303”.')]}},
  {id: 'JOHN7SIEGEN', set: {nac: 1561, muer: 1623},
    reviews: {birth: [fmg('«JOHANN (Dillenburg 7 Jun 1561-Siegen 27 Sep 1623)… He succeeded in 1607 as JOHANN VII "der Mittelste" Graf von Nassau in Siegen und Freudenberg».', '“JOHANN (Dillenburg 7 Jun 1561-Siegen 27 Sep 1623)… He succeeded in 1607 as JOHANN VII "der Mittelste" Graf von Nassau in Siegen und Freudenberg”.')],
      death: [fmg('«JOHANN (Dillenburg 7 Jun 1561-Siegen 27 Sep 1623)».', '“JOHANN (Dillenburg 7 Jun 1561-Siegen 27 Sep 1623)”.')]}},
  {id: 'GEORGDILL', set: {nac: 1562, muer: 1623},
    reviews: {birth: [fmg('«GEORG Graf von Nassau-Dillenburg, son of JOHANN VI "der Ältere"… (Dillenburg 1 Sep 1562-Dillenburg 9 Aug 1623, bur Dillenburg)».', '“GEORG Graf von Nassau-Dillenburg, son of JOHANN VI "der Ältere"… (Dillenburg 1 Sep 1562-Dillenburg 9 Aug 1623, bur Dillenburg)”.')],
      death: [fmg('«(Dillenburg 1 Sep 1562-Dillenburg 9 Aug 1623, bur Dillenburg)».', '“(Dillenburg 1 Sep 1562-Dillenburg 9 Aug 1623, bur Dillenburg)”.')]}},
];
