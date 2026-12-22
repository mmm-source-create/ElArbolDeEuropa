// Lote 979 · Padres que faltaban en fichas importantes (V12, 4.ª parte): los padres de Carlos I de Baden, de Carlos
// Teodoro del Palatinado y de Ezzelino III da Romano. Cada dato cita el pasaje literal de MedLands (fmg.ac).
//   node scripts/research/aplicar-lote.mjs scripts/research/lote979/spec.mjs
const MED = 'https://fmg.ac/Projects/MedLands/';
export const PAGE = {
  BAD: ['BADEN', 'BADEN.htm', 'Baden'], PAL: ['PALATINATE', 'PALATINATE.htm', 'Palatinate'],
  ITA: ['NORTHERN_ITALY_1100-1400', 'NORTHERN%20ITALY%201100-1400.htm', 'Northern Italy 1100-1400'],
};
export const LOTE = {carpeta: '979-padres-fichas-importantes-4', titulo: 'Padres que faltaban en fichas importantes (V12, 4.ª parte)', grupoFuentes: 'Padres de Carlos I de Baden, de Carlos Teodoro del Palatinado y de Ezzelino III da Romano', revisado: '2026-12-22'};

// Pasajes de MedLands (tests/lote-979.test.mjs los comprueba contra la copia de .cache/v11-gob/fmg).
export const Q = {
  JAKB: ['BAD', 'JAKOB von Baden , son of BERNHARD I Markgraf von Baden & his second wife Anna von Oettingen (15 Mar 1407-Mühlburg 13 Oct 1453, bur Baden-Baden Stiftskirche)', 'He succeeded in 1431 as JAKOB I Markgraf von Baden .', 'He founded the Kollegiatkirche at Baden-Baden 1453.'],
  CATL: ['BAD', 'm (before 25 Jul 1422) CATHERINE de Lorraine , daughter of CHARLES II Duke of Lorraine & his wife Pfalzgräfin Margareta (1407-Baden-Baden 1 Mar 1439, bur Baden-Baden Stiftskirche).', 'Jakob I & his wife had seven children: 1. KARL (-Pforzheim 24 Feb 1475, bur Baden-Baden Stiftskirche)'],
  KARL: ['BAD', 'KARL von Baden , son of JAKOB I Markgraf von Baden & his wife Catherine de Lorraine (-Pforzheim 24 Feb 1475, bur Baden-Baden Stiftskirche)'],
  JCHR: ['PAL', '6. JOHANN CHRISTIAN JOSEPH Pfalzgraf zu Sulzbach (Sulzbach 23 Jan 1700-Sulzbach 20 Jul 1733, bur Sulzbach Mariä Himmelfahrtskirche) . Markies van Bergen op Zoom 1722, by right of his first wife. He succeeded his father in 1733 as Pfalzgraf und Herzog von Sulzbach .'],
  MHEN: ['PAL', 'm firstly (Bergen op Zoom 15 Feb 1722) MARIE HENRIETTE LEOPOLDINE de La Tour , Markiezin van Bergen op Zoom , daughter of FRANÇOIS EGON Comte d’Auvergne, dit le Prince d\'Auvergne, Markies van Bergen op Zoom & his wife Marie Anne de Croÿ de Ligne d’Arenberg (Bergen op Zoom 24 Oct 1708-Hilpoltstein 28 Jul 1728, bur Sulzbach Mariä Himmelfahrtskirche).'],
  KTHE: ['PAL', 'KARL THEODOR Pfalzgraf zu Sulzbach , son of JOHANN CHRISTIAN JOSEPH Pfalzgraf und Herzog von Sulzbach & his first wife Marie Henriette Léopoldine de La Tour d\'Auvergne Marquise de Bergen op Zoom (Drogenbosch near Uccle, Brussels 10 Dec 1724-Munich 16 Feb 1799, bur Munich St Kajetan)'],
  EZZ2: ['ITA', 'EZZELINO [IV] "il Monaco" da Romano ([1150]-1235) . The Cronica Alberti de Bezanis names " fillius primi Ezelini…primo filliam unicam Cunizam " and " secundo fillium Ezzelinum " as the children of " dominus Ezelinus de Romano qui dictus est Balbus "', 'Podestà di Treviso.', '" Dñus Ecelinus de Romano " divided his property between " Ecelini et Alberici filiorum eius " by charter dated 5 Jul 1223'],
  AGNE: ['ITA', 'm firstly as her first husband, AGNESE d\'Este , daughter of AZZO [V] d\'Este & his wife ---.'],
  ALEI: ['ITA', 'm secondly ALEIDA di Mangono , daughter of ---. The Cronica Alberti de Bezanis states that " Ezelino secundo " had two wives in his boyhood, the second of whom was " Aledeytam sororem comitum de Mangono qui etiam comites Rabiosi nominantur "'],
  EZZ3: ['ITA', 'EZZELINO [V] da Romano (6 Apr 1194-in jail Sarcino 27 Sep 1259, bur Castro Sulcini) . The Cronica Alberti de Bezanis names " Ezelinum tertium " as fourth child of " Ezelino secundo " & his second wife, specifying that he was born " 1194 VI Apr "'],
};
const S = (...keys) => {
  const byPage = new Map();
  for (const k of keys) { const [pg, ...qs] = Q[k]; byPage.set(pg, [...(byPage.get(pg) || []), ...qs]); }
  return [...byPage].map(([pg, qs]) => ({title: `Foundation for Medieval Genealogy · MedLands, ${PAGE[pg][2]}`, url: MED + PAGE[pg][1],
    locator: `MedLands: ${qs.map(q => `«${q}»`).join(' … ')}`, locatorEn: `MedLands: ${qs.map(q => `“${q}”`).join(' … ')}`}));
};


const W = (nombre, extra) => ({titulo: 'Consorte', gobiernos: [], ...extra, nombre});
// [id, persona, en, reviews, resumen, summary, parts]
const raw = [
 ['JAKOB1BADEN', {nombre: 'Jacobo I de Baden', dinastia: 'Zähringen-Baden', reinos: ['Baden'], titulo: 'Margrave', nac: 1407, nacFecha: '1407-03-15', muer: 1453, muerFecha: '1453-10-13', conyuges: ['CATALINALORENABADEN'], aliases: ['Jakob I. von Baden', 'Jacob I of Baden'],
   gobiernos: [{territorio: 'Baden', desde: 1431, hasta: 1453, titulo: 'Margrave', clase: 'margraviato', condicion: 'efectivo'}]},
  {name: 'James I of Baden', role: 'Margrave of Baden'}, {birth: S('JAKB'), death: S('JAKB'), 'government:Baden:1431:1453:Margrave': S('JAKB'), 'spouse:CATALINALORENABADEN': S('CATL')},
  'Margrave de Baden desde 1431, fundó la colegiata de Baden-Baden; fue el padre de Carlos I de Baden.',
  'Margrave of Baden from 1431, he founded the collegiate church of Baden-Baden; he was the father of Charles I of Baden.',
  [['El fundador de la colegiata', 'The founder of the collegiate church',
   'Hijo del margrave Bernardo I de Baden y de Ana de Oettingen, nació el 15 de marzo de 1407 y sucedió a su padre como margrave en 1431. Desde 1437 gobernó también parte del condado de Sponheim, junto con el conde palatino Federico de Veldenz. Antes de 1422 se casó con Catalina de Lorena, margravina de Baden, con quien tuvo siete hijos; el mayor fue Carlos I de Baden y el segundo, Bernardo, fue beatificado en 1769. En 1453 fundó la colegiata de Baden-Baden, donde fue enterrado tras morir en Mühlburg el 13 de octubre de ese año.',
   'The son of Margrave Bernard I of Baden and Anna of Oettingen, he was born on 15 March 1407 and succeeded his father as margrave in 1431. From 1437 he also ruled part of the county of Sponheim, together with Count Palatine Frederick of Veldenz. Before 1422 he married Catherine of Lorraine, Margravine of Baden, with whom he had seven children; the eldest was Charles I of Baden, and the second, Bernard, was beatified in 1769. In 1453 he founded the collegiate church of Baden-Baden, where he was buried after dying at Mühlburg on 13 October of that year.']]],
 ['CATALINALORENABADEN', W('Catalina de Lorena, margravina de Baden', {dinastia: 'Lorena', reinos: ['Baden'], nac: 1407, muer: 1439, muerFecha: '1439-03-01', padre: 'CARLOS2LORENA', conyuges: ['JAKOB1BADEN'], aliases: ['Katharina von Lothringen', 'Catherine of Lorraine, Margravine of Baden']}),
  {name: 'Catherine of Lorraine, Margravine of Baden', role: 'Margravine consort of Baden'}, {death: S('CATL'), father: S('CATL'), 'spouse:JAKOB1BADEN': S('CATL')},
  'Hija del duque Carlos II de Lorena, fue la esposa de Jacobo I de Baden y la madre de Carlos I de Baden.',
  'The daughter of Duke Charles II of Lorraine, she was the wife of James I of Baden and the mother of Charles I of Baden.',
  [['Una princesa de Lorena en Baden', 'A princess of Lorraine in Baden',
   'Nació en 1407, hija de Carlos II de Lorena y de su esposa, la condesa palatina Margarita. Antes de julio de 1422 se casó con Jacobo I de Baden, con quien tuvo siete hijos, entre ellos su sucesor Carlos I de Baden. Murió en Baden-Baden el 1 de marzo de 1439, catorce años antes que su marido, y fue enterrada en la colegiata de la ciudad.',
   'She was born in 1407, the daughter of Charles II of Lorraine and his wife, Countess Palatine Margaret. Before July 1422 she married James I of Baden, with whom she had seven children, among them his successor Charles I of Baden. She died at Baden-Baden on 1 March 1439, fourteen years before her husband, and was buried in the town’s collegiate church.']]],
 ['JUANCRISTIANSULZBACH', {nombre: 'Juan Cristián de Sulzbach', dinastia: 'Wittelsbach', reinos: ['Palatinado'], titulo: 'Duque', nac: 1700, nacFecha: '1700-01-23', muer: 1733, muerFecha: '1733-07-20', conyuges: ['MARIEHENRIETTELATOUR'], gobiernos: [], aliases: ['Johann Christian von Pfalz-Sulzbach', 'John Christian of Sulzbach']},
  {name: 'John Christian of Sulzbach', role: 'Count Palatine and Duke of Sulzbach'}, {birth: S('JCHR'), death: S('JCHR'), 'spouse:MARIEHENRIETTELATOUR': S('MHEN')},
  'Conde palatino y duque de Sulzbach en 1733, fue el padre de Carlos Teodoro, elector palatino y de Baviera.',
  'Count Palatine and Duke of Sulzbach in 1733, he was the father of Charles Theodore, Elector Palatine and of Bavaria.',
  [['El padre de Carlos Teodoro', 'The father of Charles Theodore',
   'Nació en Sulzbach el 23 de enero de 1700, hijo de la rama de Sulzbach de los Wittelsbach. En 1722 se casó en Bergen op Zoom con María Enriqueta de La Tour d’Auvergne y por derecho de ella fue marqués de Bergen op Zoom; de este matrimonio nació en 1724 Carlos Teodoro del Palatinado-Neoburgo. Viudo en 1728, se casó en 1731 con Leonor de Hesse-Rheinfels-Rotenburg. Sucedió a su padre como conde palatino y duque de Sulzbach en 1733 y murió en Sulzbach el 20 de julio de ese mismo año.',
   'He was born at Sulzbach on 23 January 1700, a son of the Sulzbach branch of the Wittelsbachs. In 1722 he married Marie Henriette de La Tour d’Auvergne at Bergen op Zoom and in her right became marquis of Bergen op Zoom; from this marriage Charles Theodore of the Palatinate-Neuburg was born in 1724. Widowed in 1728, he married Eleonore of Hesse-Rheinfels-Rotenburg in 1731. He succeeded his father as count palatine and duke of Sulzbach in 1733 and died at Sulzbach on 20 July of that same year.']]],
 ['MARIEHENRIETTELATOUR', W('María Enriqueta de La Tour d’Auvergne', {reinos: ['Palatinado'], titulo: 'Noble', nac: 1708, nacFecha: '1708-10-24', muer: 1728, muerFecha: '1728-07-28', conyuges: ['JUANCRISTIANSULZBACH'], aliases: ['Marie Henriette de La Tour d’Auvergne', 'Maria Henriette de La Tour d’Auvergne', 'Marie Henriette de La Tour d’Auvergne, Marchioness of Bergen op Zoom']}),
  {name: 'Marie Henriette de La Tour d’Auvergne', role: 'Marchioness of Bergen op Zoom'}, {birth: S('MHEN'), death: S('MHEN'), 'spouse:JUANCRISTIANSULZBACH': S('MHEN')},
  'Marquesa de Bergen op Zoom, esposa de Juan Cristián de Sulzbach, fue la madre del elector Carlos Teodoro.',
  'Marchioness of Bergen op Zoom and wife of John Christian of Sulzbach, she was the mother of Elector Charles Theodore.',
  [['La heredera de Bergen op Zoom', 'The heiress of Bergen op Zoom',
   'Nació en Bergen op Zoom el 24 de octubre de 1708, hija de Francisco Egon de La Tour d’Auvergne, marqués de Bergen op Zoom, y de María Ana de Croÿ-Arenberg. Heredera del marquesado, se casó en 1722 con Juan Cristián de Sulzbach, que por ella llevó el título. En 1724 nació su hijo Carlos Teodoro del Palatinado-Neoburgo, que llegó a elector palatino en 1743 y de Baviera en 1777. Murió en Hilpoltstein el 28 de julio de 1728, con diecinueve años.',
   'She was born at Bergen op Zoom on 24 October 1708, the daughter of François Egon de La Tour d’Auvergne, marquis of Bergen op Zoom, and Marie Anne de Croÿ-Arenberg. Heiress of the marquisate, she married John Christian of Sulzbach in 1722, who bore the title through her. In 1724 her son Charles Theodore of the Palatinate-Neuburg was born; he became Elector Palatine in 1743 and Elector of Bavaria in 1777. She died at Hilpoltstein on 28 July 1728, aged nineteen.']]],
 ['EZZELINO2ROMANO', {nombre: 'Ezzelino II da Romano', reinos: ['Vicenza'], titulo: 'Señor', nac: 1150, nacAprox: true, muer: 1235, conyuges: ['ALEIDAMANGONA'], gobiernos: [], aliases: ['Ezzelino il Monaco', 'Ezzelino II il Monaco']},
  {name: 'Ezzelino II da Romano', role: 'Podestà of Treviso'}, {birth: S('EZZ2'), death: S('EZZ2'), 'spouse:ALEIDAMANGONA': S('ALEI')},
  'Llamado el Monje, fue podestà de Treviso y el padre de Ezzelino III da Romano, señor de Verona, Vicenza y Padua.',
  'Called the Monk, he was podestà of Treviso and the father of Ezzelino III da Romano, lord of Verona, Vicenza and Padua.',
  [['El padre de Ezzelino III', 'The father of Ezzelino III',
   'Hijo de Ezzelino da Romano el Tartamudo, nació hacia 1150 y es conocido como «il Monaco», el Monje. Fue podestà de Treviso a comienzos de la década de 1190. Se casó primero con Inés de Este, hija de Azzo V, que tras separarse de él casó con Dulcemanino de Padua, y después con Adelaida de Mangona, hermana de los condes de Mangona. De este segundo matrimonio nació en 1194 Ezzelino III da Romano. En 1223 repartió sus bienes entre sus hijos Ezzelino y Alberico. Murió en 1235.',
   'The son of Ezzelino da Romano the Stammerer, he was born around 1150 and is known as “il Monaco”, the Monk. He was podestà of Treviso in the early 1190s. He married first Agnese d’Este, daughter of Azzo V, who after their separation married Dulcemanino of Padua, and then Adelaide of Mangona, sister of the counts of Mangona. From this second marriage Ezzelino III da Romano was born in 1194. In 1223 he divided his property between his sons Ezzelino and Alberico. He died in 1235.']]],
 ['ALEIDAMANGONA', W('Adelaida de Mangona', {reinos: ['Vicenza'], titulo: 'Noble', conyuges: ['EZZELINO2ROMANO'], aliases: ['Adelaide di Mangona', 'Aleida di Mangona', 'Adelaide of Mangona']}),
  {name: 'Adelaide of Mangona', role: 'Mother of Ezzelino III da Romano'}, {'spouse:EZZELINO2ROMANO': S('ALEI')},
  'Segunda esposa de Ezzelino II da Romano, fue la madre de Ezzelino III da Romano.',
  'The second wife of Ezzelino II da Romano, she was the mother of Ezzelino III da Romano.',
  [['La madre de Ezzelino III', 'The mother of Ezzelino III',
   'Hermana de los condes de Mangona, también llamados condes Rabbiosi, fue la segunda esposa de Ezzelino II da Romano. La crónica de Alberto de Bezanis la nombra como madre de Ezzelino III da Romano, su cuarto hijo, nacido el 6 de abril de 1194. Sobre su propia vida las fuentes consultadas no dan más datos.',
   'A sister of the counts of Mangona, also called the Rabbiosi counts, she was the second wife of Ezzelino II da Romano. The chronicle of Alberto de Bezanis names her as the mother of Ezzelino III da Romano, her fourth child, born on 6 April 1194. The sources consulted give no further facts about her own life.']]],
];

export const PEOPLE = raw.map(([id, persona, en, reviews, resumen, summary, parts]) => {
  const refs = [...new Map(Object.values(reviews).flat().map(s => [s.url, {titulo: s.title, url: s.url}])).values()];
  return {id, persona: {reinos: [], ...persona}, en, notesEn: {}, refs, resumen, summary, parts, reviews};
});

const husband = (id, wife, ...keys) => ({id, add: {conyuges: [wife]}, reviews: {[`spouse:${wife}`]: S(...keys)}});
const child = (id, set, ...keys) => ({id, set, reviews: Object.fromEntries(Object.keys(set).map(k => [k === 'padre' ? 'father' : 'mother', S(...keys)]))});
const merge = list => [...list.reduce((m, l) => { const o = m.get(l.id) || {id: l.id};
  m.set(l.id, {...o, ...(l.set || o.set ? {set: {...o.set, ...l.set}} : {}), ...(l.add || o.add ? {add: Object.fromEntries([...new Set([...Object.keys(o.add || {}), ...Object.keys(l.add || {})])].map(k => [k, [...(o.add?.[k] || []), ...(l.add?.[k] || [])]]))} : {}), reviews: {...o.reviews, ...l.reviews}}); return m; }, new Map()).values()];
export const LINKS = merge([
  child('KARL1BADEN', {padre: 'JAKOB1BADEN', madre: 'CATALINALORENABADEN'}, 'KARL', 'CATL'),
  child('CARLOSTEODOROPAL', {padre: 'JUANCRISTIANSULZBACH', madre: 'MARIEHENRIETTELATOUR'}, 'KTHE'),
  child('EZZELINO3ROMANO', {padre: 'EZZELINO2ROMANO', madre: 'ALEIDAMANGONA'}, 'EZZ3'),
]);
