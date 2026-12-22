// Lote 981 · Padres que faltaban en fichas importantes (V12, 3.ª parte): las madres de los margraves ascanios de
// Brandeburgo (de Alberto II a Valdemar), las de Federico I y Francisco II Gonzaga, la de Boleslao IV de Varsovia y el
// padre de Renato II de Lorena y los padres de Nicolás III de Este y la madre de Leonello y Borso. Cada dato cita el pasaje
// literal de MedLands (fmg.ac) o del Dizionario Biografico degli Italiani (Treccani).
//   node scripts/research/aplicar-lote.mjs scripts/research/lote981/spec.mjs
const MED = 'https://fmg.ac/Projects/MedLands/';
export const PAGE = {
  BRA: ['BRANDENBURG_PRUSSIA', 'BRANDENBURG,%20PRUSSIA.htm', 'Brandenburg, Prussia'],
  ITN: ['NORTHERN_ITALY_after_1400', 'NORTHERN%20ITALY%20after%201400.htm', 'Northern Italy after 1400'],
  LOR: ['LORRAINE', 'LORRAINE.htm', 'Lorraine'], POL: ['POLAND', 'POLAND.htm', 'Poland'],
};
export const LOTE = {carpeta: '981-padres-fichas-importantes-3', titulo: 'Padres que faltaban en fichas importantes (V12, 3.ª parte)', grupoFuentes: 'Madres de los margraves de Brandeburgo, de los Gonzaga, de los Este y de Boleslao IV; padre de Renato II', revisado: '2026-12-22'};

// Pasajes de MedLands (tests/lote-981.test.mjs los comprueba contra la copia de .cache/v11-gob/fmg).
export const Q = {
  OTTO1: ['BRA', 'OTTO von Brandenburg , son of ALBRECHT "der Bär" Markgraf von Brandenburg [Ballenstedt] & his wife Sophie von Winzenburg ([1126/28]-7 Mar 1184, bur Kloster Lehnin)', 'He succeeded his father in 1170 as OTTO I Markgraf von Brandenburg .'],
  ADEL: ['BRA', 'm secondly ([1171/75]) ADELHEID , daughter of ---. A charter of Markgraf Otto I dated 1 Jan 1177 names " Adelheida conjugis mea et…heredibus meis Ottone et Heinrico et Adelberto "', 'According to Europäische Stammtafeln [145] , she was Ada of Holland , daughter of Floris III Count of Holland & his wife Ada of Scotland.'],
  ALB2: ['BRA', 'ALBRECHT von Brandenburg , son of OTTO I Markgraf von Brandenburg & his second wife Adelheid [Ada of Holland?] ([1172/76]-25 Feb 1220, bur Kloster Lehnin)'],
  MATL: ['BRA', 'm (Aug 1205) MATHILDE von Landsberg , daughter of KONRAD von Landsberg Graf von Groitzsch und Sommerschenburg [Wettin] & his wife Elźbieta of Poland (-Salzwedel 1255, bur Kloster Lehnin).', '" Mechtildis…marchionissa Brandenburgensis, Johannes et Otto filii eius " purchased territories from the archbishop of Magdeburg'],
  JOH1: ['BRA', 'JOHANN von Brandenburg , son of ALBRECHT II Markgraf von Brandenburg [Ballenstedt] & his wife Mathilde von Landsberg [Wettin] ([1208/13]-[3 Jun 1266/2 Feb 1267], bur Kloster Chorin )'],
  MATB: ['BRA', 'Albrecht II & his wife had four children: 1. MATHILDE ([1206/15]-10 Jun 1261)'],
  SOPH: ['BRA', 'm firstly ([1233/35]) SOPHIE of Denmark , daughter of VALDEMAR II "Sejr/the Conqueror" King of Denmark & his second wife Infanta dona Berengaria de Portugal (1217-Flensburg 2 Nov 1247, bur Ribe, Franciscan Abbey )'],
  KONR: ['BRA', 'The Cronica Principum Saxonie names (in order) " Iohannem…Ottonem…Conradum…Ericum " as sons of " Iohannes " and his wife Sophia'],
  JUTT: ['BRA', 'm secondly (Papal dispensation 7 May 1255) JUTTA von Sachsen , daughter of ALBRECHT I Duke of Saxony [Askanier] & his second wife Agnes of Thuringia (-before 23 Dec 1287, bur Stendal Franciscan Monastery).'],
  HEIN: ['BRA', 'The Cronica Principum Saxonie names (in order) " Albertum, Hermannum et Henricum " as sons of " Iohannes " and his second wife Jutta [338]', 'HEINRICH [I] von Brandenburg "ohne Land" (1260-14 Feb 1318 )'],
  BEAT: ['BRA', 'm (before Jun 1243) BEATRIX [Božena] of Bohemia , daughter of WENZEL I King of Bohemia & his wife Kunigunde von Hohenstaufen ([1230/31]-Breslau 27 May 1290, bur Breslau Klarissenkloster).', 'The Cronica Principum Saxonie names " Beatricem filiam regis Boemie " as wife of " Otto III "'],
  OTTO5: ['BRA', 'b) OTTO [V] "der Lange" von Brandenburg ([1245/53]-[23/24] Aug 1298, bur Kloster Lehnin) . The Cronica Principum Saxonie names (in order) " Iohannem de Praga , Ottonem Magnum, Albertum, Ottonem, Conegundim, Mechtildim " as children of " Otto III " & his wife'],
  WALD: ['BRA', 'WALDEMAR Markgraf von Brandenburg , son of KONRAD I Markgraf von Brandenburg [Askanier] & his wife Konstancja of Poland [Piast]'],
  BARB: ['ITN', 'm (Mantua 12 Nov 1433 ) BARBARA von Brandenburg , daughter of JOHANN "der Alchymist" Markgraf von Brandenburg & his wife Barbara von Sachsen (1423-Mantua 7 Nov 1481, bur Mantua San Francesco ).'],
  FED1: ['ITN', 'FEDERICO Gonzaga , son of LODOVICO Gonzaga di Mantua [later LODOVICO III Marchese di Mantua] & his wife Barbara von Brandenburg ( 25 Jun 1441-Mantua 14 Jul 1484, bur Mantua San Andrea )'],
  MARG: ['ITN', 'm (Mantua 10 May 1463) MARGARETA von Bayern , daughter of ALBRECHT III Duke of Bavaria & his wife Anna von Braunschweig-Grubenhagen (1 Jan 1442-Mantua 14 Oct 1479, bur Mantua San Andrea ).', 'adding that Margareta married “ dem marggrafen von Montaw ”'],
  FRA2: ['ITN', 'Federico & his wife had six children', '2. GIAN FRANCESCO Gonzaga (10 Aug 1466-29 Mar 1519)'],
  FERR: ['LOR', 'Comte Antoine & his wife had five children: a) FERRY de Vaudémont (1417-Joinville 31 Aug 1470, bur Joinville Saint-Laurent). Seigneur de Lambesc, de Suse et de Verbenne 1453. Governor of Bar 1456. Lieutenant General in the Sicilian army. Comte de Vaudémont. m (promise of marriage 13 Feb 1433, contract Bar-le-Duc 1 Jul 1433, Nancy 1445) YOLANDE d\'Anjou'],
  RENE: ['LOR', 'RENE de Vaudémont, son of FERRY de Vaudémont & his wife Yolande d’Anjou (Angers 2 May 1451-10 Dec 1508'],
  ANNA: ['POL', 'm (before 1413) ANNA Ivanovna Holczánska, daughter of IVAN Olgimontovich Holczánski & his wife --- (-[3 May/1 Aug] 1458).'],
  BOL4: ['POL', 'BOLESŁAW of Mazovia, son of BOLESŁAW [III] Prince of Ciechanów and Warsaw & his wife Anna Ivanovna Holczánska (before 1421-10 Sep 1454)'],
};
const S = (...keys) => {
  const byPage = new Map();
  for (const k of keys) { const [pg, ...qs] = Q[k]; byPage.set(pg, [...(byPage.get(pg) || []), ...qs]); }
  return [...byPage].map(([pg, qs]) => ({title: `Foundation for Medieval Genealogy · MedLands, ${PAGE[pg][2]}`, url: MED + PAGE[pg][1],
    locator: `MedLands: ${qs.map(q => `«${q}»`).join(' … ')}`, locatorEn: `MedLands: ${qs.map(q => `“${q}”`).join(' … ')}`}));
};

// Dizionario Biografico degli Italiani (Treccani) para los Este; caché en .cache/v12-trec.
export const DBI = {
  NICCOLO: ['Antonio Menniti Ippolito', "ESTE, Niccolò d'", 'Dizionario Biografico degli Italiani 43 (1993)', 'niccolo-d-este_%28Dizionario-Biografico%29'],
  LEONELLO: ['Giampiero Brunelli', "ESTE, Leonello d'", 'Dizionario Biografico degli Italiani 43 (1993)', 'leonello-d-este_%28Dizionario-Biografico%29'],
  BORSO: ['Luciano Chiappini', "BORSO d'Este, duca di Modena, Reggio e Ferrara", 'Dizionario Biografico degli Italiani 13 (1971)', 'borso-d-este-duca-di-modena-reggio-e-ferrara_%28Dizionario-Biografico%29'],
  STELLA: ['Enrica Guerra', 'TOLOMEI, Stella', 'Dizionario Biografico degli Italiani 96 (2019)', 'stella-tolomei_%28Dizionario-Biografico%29'],
};
export const QT = {
  NIC: ['NICCOLO', "nacque in Ferrara il 9 nov. 1383 dal marchese Alberto (V), signore di Ferrara, e da Isotta Albaresani", "Alberto, in prossimità della morte, avvenuta il 30 luglio 1393, regolarizzasse la sua unione con l'Albaresani per legittimare il giovanissimo successore. Il fatto è da escludere, dato che l'E. era già stato ufficialmente legittimato da papa Bonifacio IX nel 1391"],
  LEO: ['LEONELLO', "Nacque a Ferrara il 21 sett. 1407 dal marchese Niccolò (III) e da Stella dei Tolomei dell'Assassino"],
  BOR: ['BORSO', "Nacque a Ferrara il 24 ag. 1413 dal marchese Niccolò III d'Este e da Stella dei Tolomei dell'Assassino, madre, oltre che di B., di Lionello e di Ugo."],
  STE: ['STELLA', 'Dalla relazione nacque Ugo (17 novembre 1405), primo erede maschio, per quanto illegittimo, di Niccolò III. Nel 1407 e nel 1413 Stella diede alla luce altri due figli di Niccolò, futuri signori dei domini estensi: Leonello e Borso.', 'Stella morì l’11 luglio 1419.'],
};
const T = (...keys) => {
  const byArt = new Map();
  for (const k of keys) { const [art, ...qs] = QT[k]; byArt.set(art, [...(byArt.get(art) || []), ...qs]); }
  return [...byArt].map(([art, qs]) => { const [autor, titulo, obra, slug] = DBI[art];
    return {title: `${autor} · ${titulo} · ${obra}`, url: `https://www.treccani.it/enciclopedia/${slug}/`, locator: qs.map(q => `«${q}»`).join(' … '), locatorEn: qs.map(q => `“${q}”`).join(' … ')}; });
};

const W = (nombre, extra) => ({titulo: 'Consorte', gobiernos: [], ...extra, nombre});
// [id, persona, en, reviews, resumen, summary, parts]
const raw = [
 ['OTTO1BRAND', {nombre: 'Otón I de Brandeburgo', dinastia: 'Ascania', reinos: ['Brandeburgo'], titulo: 'Margrave', nac: 1127, nacAprox: true, muer: 1184, muerFecha: '1184-03-07', conyuges: ['ADELAIDABRAND'], gobiernos: [], aliases: ['Otto I. von Brandenburg', 'Otto I of Brandenburg']},
  {name: 'Otto I of Brandenburg', role: 'Margrave of Brandenburg'}, {death: S('OTTO1'), 'spouse:ADELAIDABRAND': S('ADEL')},
  'Hijo de Alberto el Oso y margrave de Brandeburgo desde 1170, fundó el monasterio de Lehnin; fue el padre de Alberto II de Brandeburgo.',
  'The son of Albert the Bear and margrave of Brandenburg from 1170, he founded Lehnin Abbey; he was the father of Albert II of Brandenburg.',
  [['El fundador de Lehnin', 'The founder of Lehnin',
   'Hijo de Alberto el Oso y de Sofía de Winzenburg, nació hacia 1126–1128. Desde 1144 gobernó junto a su padre y en 1170 le sucedió como margrave de Brandeburgo. En 1180 fundó el monasterio cisterciense de Lehnin, donde fue enterrado, y en 1184 el convento benedictino de Arendsee. De su primera esposa, Judit de Polonia, tuvo a su sucesor Otón II; con la segunda, Adelaida, margravina de Brandeburgo, tuvo a Alberto II de Brandeburgo. Murió el 7 de marzo de 1184.',
   'The son of Albert the Bear and Sophia of Winzenburg, he was born around 1126–1128. From 1144 he ruled alongside his father and in 1170 succeeded him as margrave of Brandenburg. In 1180 he founded the Cistercian abbey of Lehnin, where he was buried, and in 1184 the Benedictine convent of Arendsee. By his first wife, Judith of Poland, he had his successor Otto II; by the second, Adelaide, Margravine of Brandenburg, he had Albert II of Brandenburg. He died on 7 March 1184.']]],
 ['ADELAIDABRAND', W('Adelaida, margravina de Brandeburgo', {reinos: ['Brandeburgo'], conyuges: ['OTTO1BRAND'], aliases: ['Adelheid von Brandenburg', 'Adelaide, Margravine of Brandenburg']}),
  {name: 'Adelaide, Margravine of Brandenburg', role: 'Margravine consort of Brandenburg'}, {'spouse:OTTO1BRAND': S('ADEL')},
  'Segunda esposa del margrave Otón I de Brandeburgo y madre de Alberto II; su origen no consta en las fuentes primarias.',
  'The second wife of Margrave Otto I of Brandenburg and mother of Albert II; her origin is not recorded in the primary sources.',
  [['Una margravina sin linaje conocido', 'A margravine of unknown lineage',
   'Se casó con Otón I de Brandeburgo entre 1171 y 1175. Una carta del margrave del 1 de enero de 1177 la llama su esposa y nombra como herederos a Otón, Enrique y Alberto; el más joven fue Alberto II de Brandeburgo. Las fuentes primarias no dicen de quién era hija. Las Europäische Stammtafeln la identifican con Ada de Holanda, hija del conde Florencio III, pero MedLands no ha encontrado el documento que lo confirme y la identificación queda en duda.',
   'She married Otto I of Brandenburg between 1171 and 1175. A charter of the margrave of 1 January 1177 calls her his wife and names Otto, Henry and Albert as his heirs; the youngest was Albert II of Brandenburg. The primary sources do not say whose daughter she was. The Europäische Stammtafeln identify her as Ada of Holland, daughter of Count Floris III, but MedLands has not found a document that confirms it, and the identification remains doubtful.']]],
 ['MATILDELANDSBERG', W('Matilde de Landsberg', {dinastia: 'Wettin', reinos: ['Brandeburgo'], muer: 1255, conyuges: ['ALB2BRAND'], aliases: ['Mathilde von Landsberg', 'Matilda of Landsberg']}),
  {name: 'Matilda of Landsberg', role: 'Margravine consort of Brandenburg'}, {'spouse:ALB2BRAND': S('MATL')},
  'Hija del conde Conrado de Landsberg, de la casa de Wettin, fue esposa de Alberto II de Brandeburgo y madre de los margraves Juan I y Otón III.',
  'The daughter of Count Conrad of Landsberg, of the house of Wettin, she was the wife of Albert II of Brandenburg and the mother of Margraves John I and Otto III.',
  [['Tutora de dos margraves', 'Guardian of two margraves',
   'Hija mayor de Conrado de Landsberg, conde de Groitzsch, y de Isabel de Polonia, se casó con Alberto II de Brandeburgo en agosto de 1205. Viuda en 1220, en 1221 compró con sus hijos Juan I de Brandeburgo y Otón III de Brandeburgo tierras al arzobispo de Magdeburgo, cuando los dos eran todavía menores y estaban bajo tutela. También fue madre de Matilde de Brandeburgo, duquesa de Brunswick. Murió en Salzwedel en 1255 y fue enterrada en Lehnin.',
   'The elder daughter of Conrad of Landsberg, count of Groitzsch, and Elisabeth of Poland, she married Albert II of Brandenburg in August 1205. Widowed in 1220, in 1221 she and her sons John I of Brandenburg and Otto III of Brandenburg bought lands from the archbishop of Magdeburg, while the two were still minors under guardianship. She was also the mother of Matilda of Brandenburg, Duchess of Brunswick. She died at Salzwedel in 1255 and was buried at Lehnin.']]],
 ['SOFIADENBRAND', W('Sofía de Dinamarca, margravina de Brandeburgo', {dinastia: 'Estridsen', reinos: ['Brandeburgo'], nac: 1217, muer: 1247, muerFecha: '1247-11-02', padre: 'VALDEMAR2DEN', madre: 'BERENGPORTDEN', conyuges: ['JUAN1BRAND'], aliases: ['Sophie von Dänemark', 'Sophia of Denmark, Margravine of Brandenburg']}),
  {name: 'Sophia of Denmark, Margravine of Brandenburg', role: 'Margravine consort of Brandenburg'}, {death: S('SOPH'), father: S('SOPH'), mother: S('SOPH'), 'spouse:JUAN1BRAND': S('SOPH')},
  'Hija del rey Valdemar II de Dinamarca y de Berenguela de Portugal, fue la primera esposa de Juan I de Brandeburgo y madre de Conrado I.',
  'The daughter of King Valdemar II of Denmark and Berengaria of Portugal, she was the first wife of John I of Brandenburg and the mother of Conrad I.',
  [['Una princesa danesa en Brandeburgo', 'A Danish princess in Brandenburg',
   'Nació en 1217, hija de Valdemar II de Dinamarca y de su segunda esposa, Berenguela de Portugal. Entre 1233 y 1235 se casó con Juan I de Brandeburgo, con quien tuvo seis hijos, entre ellos Otón IV y Conrado I de Brandeburgo. La Cronica Principum Saxonie cuenta que murió en Dinamarca el 2 de noviembre de 1247, durante un viaje para negociar con sus hermanos, el rey Erico y el duque Abel, y que fue enterrada con los franciscanos de Ribe.',
   'She was born in 1217, the daughter of Valdemar II of Denmark and his second wife, Berengaria of Portugal. Between 1233 and 1235 she married John I of Brandenburg, with whom she had six children, among them Otto IV and Conrad I of Brandenburg. The Cronica Principum Saxonie relates that she died in Denmark on 2 November 1247, during a journey to negotiate with her brothers, King Eric and Duke Abel, and that she was buried with the Franciscans at Ribe.']]],
 ['JUTTASAJBRAND', W('Jutta de Sajonia', {dinastia: 'Ascania', reinos: ['Brandeburgo'], muer: 1287, muerAprox: true, conyuges: ['JUAN1BRAND'], aliases: ['Jutta von Sachsen', 'Jutta of Saxony']}),
  {name: 'Jutta of Saxony', role: 'Margravine consort of Brandenburg'}, {'spouse:JUAN1BRAND': S('JUTT')},
  'Hija del duque Alberto I de Sajonia, fue la segunda esposa de Juan I de Brandeburgo y madre de Enrique I de Brandeburgo, el Sin Tierra.',
  'The daughter of Duke Albert I of Saxony, she was the second wife of John I of Brandenburg and the mother of Henry I of Brandenburg, the Landless.',
  [['La segunda margravina de Juan I', 'John I’s second margravine',
   'Hija de Alberto I, duque de Sajonia, y de su segunda esposa, Inés de Turingia, se casó con Juan I de Brandeburgo, viudo de Sofía de Dinamarca, margravina de Brandeburgo, con dispensa papal del 7 de mayo de 1255. Tuvieron cinco hijos; la Cronica Principum Saxonie nombra entre ellos a Alberto, Hermann, obispo de Havelberg, y Enrique I de Brandeburgo, llamado el Sin Tierra. Murió antes del 23 de diciembre de 1287 y fue enterrada con los franciscanos de Stendal.',
   'The daughter of Albert I, duke of Saxony, and his second wife, Agnes of Thuringia, she married John I of Brandenburg, widower of Sophia of Denmark, Margravine of Brandenburg, with a papal dispensation of 7 May 1255. They had five children; the Cronica Principum Saxonie names among them Albert, Hermann, bishop of Havelberg, and Henry I of Brandenburg, called the Landless. She died before 23 December 1287 and was buried with the Franciscans at Stendal.']]],
 ['BEATRIZBOHBRAND', W('Beatriz de Bohemia', {dinastia: 'Přemysl', reinos: ['Brandeburgo'], nac: 1230, nacAprox: true, muer: 1290, muerFecha: '1290-05-27', padre: 'WEN1', madre: 'CUNS', conyuges: ['OTTO3BRAND'], aliases: ['Božena', 'Beatrix von Böhmen', 'Beatrice of Bohemia']}),
  {name: 'Beatrice of Bohemia', role: 'Margravine consort of Brandenburg'}, {death: S('BEAT'), father: S('BEAT'), mother: S('BEAT'), 'spouse:OTTO3BRAND': S('BEAT')},
  'Hija del rey Wenceslao I de Bohemia, llamada también Božena, fue esposa de Otón III de Brandeburgo y madre de Otón V el Largo.',
  'The daughter of King Wenceslaus I of Bohemia, also called Božena, she was the wife of Otto III of Brandenburg and the mother of Otto V the Tall.',
  [['Božena, margravina de Brandeburgo', 'Božena, margravine of Brandenburg',
   'Hija de Wenceslao I de Bohemia y de Cunegunda de Suabia, nació hacia 1230–1231 y se casó antes de junio de 1243 con Otón III de Brandeburgo. Una carta de 1253 la nombra como «Beatriz, nuestra esposa». Tuvieron seis hijos, entre ellos Juan, muerto en un torneo en Merseburgo, y Otón V de Brandeburgo, llamado el Largo. Murió en Breslavia el 27 de mayo de 1290 y fue enterrada con las clarisas de la ciudad; las notas de Santa Clara la recuerdan como hermana de la duquesa Ana, esposa del duque Enrique de Silesia.',
   'The daughter of Wenceslaus I of Bohemia and Kunigunde of Swabia, she was born around 1230–1231 and married Otto III of Brandenburg before June 1243. A charter of 1253 names her as “Beatrix, our wife”. They had six children, among them John, killed in a tournament at Merseburg, and Otto V of Brandenburg, called the Tall. She died at Breslau on 27 May 1290 and was buried with the Poor Clares of the city; the notes of St Clare remember her as a sister of Duchess Anne, wife of Duke Henry of Silesia.']]],
 ['BARBARABRANDMANT', W('Bárbara de Brandeburgo', {dinastia: 'Hohenzollern', reinos: ['Mantua'], nac: 1423, muer: 1481, muerFecha: '1481-11-07', conyuges: ['LUDOVICO3GONZAGA'], aliases: ['Barbara von Brandenburg', 'Barbara of Brandenburg']}),
  {name: 'Barbara of Brandenburg', role: 'Marchioness consort of Mantua'}, {death: S('BARB'), 'spouse:LUDOVICO3GONZAGA': S('BARB')},
  'Hija del margrave Juan el Alquimista de Brandeburgo, fue marquesa de Mantua como esposa de Ludovico III Gonzaga y madre de Federico I Gonzaga.',
  'The daughter of Margrave John the Alchemist of Brandenburg, she was marchioness of Mantua as the wife of Ludovico III Gonzaga and the mother of Federico I Gonzaga.',
  [['Una Hohenzollern en Mantua', 'A Hohenzollern at Mantua',
   'Nació en 1423, hija de Juan el Alquimista, margrave de Brandeburgo, y de Bárbara de Sajonia. El 12 de noviembre de 1433, con diez años, se casó en Mantua con Ludovico III Gonzaga. Fue madre, entre otros, de Federico I Gonzaga, que sucedió a su padre en 1478, del cardenal Francesco Gonzaga y de Gianfrancesco, conde de Sabbioneta. Murió en Mantua el 7 de noviembre de 1481 y fue enterrada en San Francesco.',
   'She was born in 1423, the daughter of John the Alchemist, margrave of Brandenburg, and Barbara of Saxony. On 12 November 1433, aged ten, she married Ludovico III Gonzaga at Mantua. She was the mother, among others, of Federico I Gonzaga, who succeeded his father in 1478, of Cardinal Francesco Gonzaga and of Gianfrancesco, count of Sabbioneta. She died at Mantua on 7 November 1481 and was buried in San Francesco.']]],
 ['MARGARITABAVMANT', W('Margarita de Baviera, marquesa de Mantua', {dinastia: 'Wittelsbach', reinos: ['Mantua'], nac: 1442, nacFecha: '1442-01-01', muer: 1479, muerFecha: '1479-10-14', padre: 'ALB3BAV', madre: 'ANNABRUNBAV', conyuges: ['FEDERICO1GONZAGA'], aliases: ['Margarethe von Bayern', 'Margaret of Bavaria, Marchioness of Mantua']}),
  {name: 'Margaret of Bavaria, Marchioness of Mantua', role: 'Marchioness consort of Mantua'}, {birth: S('MARG'), death: S('MARG'), father: S('MARG'), mother: S('MARG'), 'spouse:FEDERICO1GONZAGA': S('MARG')},
  'Hija del duque Alberto III de Baviera-Múnich, fue esposa de Federico I Gonzaga y madre del marqués Francisco II Gonzaga.',
  'The daughter of Duke Albert III of Bavaria-Munich, she was the wife of Federico I Gonzaga and the mother of Marquis Francesco II Gonzaga.',
  [['De Múnich a Mantua', 'From Munich to Mantua',
   'Nació el 1 de enero de 1442, hija de Alberto III de Baviera-Múnich y de Ana de Brunswick-Grubenhagen; la crónica bávara de Ulrich Füetrer la nombra la primera de sus tres hijas y dice que se casó con «el marqués de Mantua». La boda con Federico I Gonzaga se celebró en Mantua el 10 de mayo de 1463. Tuvieron seis hijos, entre ellos Chiara, condesa de Montpensier, y Francisco II Gonzaga, nacido en 1466. Murió en Mantua el 14 de octubre de 1479, un año después de que su marido heredara el marquesado, y fue enterrada en Sant’Andrea.',
   'She was born on 1 January 1442, the daughter of Albert III of Bavaria-Munich and Anne of Brunswick-Grubenhagen; Ulrich Füetrer’s Bavarian chronicle names her the first of their three daughters and says she married “the margrave of Mantua”. The wedding with Federico I Gonzaga took place at Mantua on 10 May 1463. They had six children, among them Chiara, countess of Montpensier, and Francesco II Gonzaga, born in 1466. She died at Mantua on 14 October 1479, a year after her husband inherited the marquisate, and was buried in Sant’Andrea.']]],
 ['FERRYVAUDEMONT', {nombre: 'Federico II de Vaudémont', dinastia: 'Lorena', reinos: ['Lorena', 'Bar'], titulo: 'Conde', nac: 1417, muer: 1470, muerFecha: '1470-08-31', conyuges: ['YOLANDAANJOUBAR'], gobiernos: [], aliases: ['Ferry II de Vaudémont', 'Frederick II of Vaudémont']},
  {name: 'Frederick II of Vaudémont', role: 'Count of Vaudémont'}, {death: S('FERR'), 'spouse:YOLANDAANJOUBAR': S('FERR')},
  'Conde de Vaudémont y gobernador de Bar, su boda con Yolanda de Anjou cerró la guerra por Lorena; fue el padre del duque Renato II de Lorena.',
  'Count of Vaudémont and governor of Bar, his marriage to Yolande of Anjou ended the war over Lorraine; he was the father of Duke René II of Lorraine.',
  [['Una boda para cerrar una guerra', 'A marriage to end a war',
   'Nació en 1417, hijo mayor de Antonio, conde de Vaudémont, y de María de Harcourt. Su padre disputó Lorena a Renato I de Anjou y lo derrotó en Bulgnéville en 1431; para cerrar el pleito, los dos acordaron en Bruselas en 1433 el matrimonio de sus hijos, y Federico se casó con Yolanda de Anjou, prometida ese año y casada en Nancy en 1445. Fue señor de Lambesc, gobernador de Bar desde 1456, lugarteniente general del ejército angevino en Italia y conde de Vaudémont. Murió en Joinville el 31 de agosto de 1470. Su hijo Renato II de Lorena, nacido en Angers en 1451, recibió Lorena de su madre, que tomó el título de duquesa en 1473.',
   'He was born in 1417, the eldest son of Anthony, count of Vaudémont, and Marie of Harcourt. His father disputed Lorraine with René I of Anjou and defeated him at Bulgnéville in 1431; to end the dispute, the two agreed at Brussels in 1433 on the marriage of their children, and Frederick married Yolande of Anjou, betrothed that year and wed at Nancy in 1445. He was lord of Lambesc, governor of Bar from 1456, lieutenant general of the Angevin army in Italy and count of Vaudémont. He died at Joinville on 31 August 1470. His son René II of Lorraine, born at Angers in 1451, received Lorraine from his mother, who took the title of duchess in 1473.']]],
 ['ANNAHOLSZANSKA', W('Ana Holszańska', {reinos: ['Mazovia'], muer: 1458, muerAprox: true, conyuges: ['BOLESLAOJANUSZ'], aliases: ['Anna Iwanówna Holszańska', 'Anna Holszańska']}),
  {name: 'Anna Holszańska', role: 'Princess consort of Warsaw'}, {'spouse:BOLESLAOJANUSZ': S('ANNA')},
  'Hija del príncipe lituano Iván Holszański, fue esposa de Boleslao Januszowic y madre del duque Boleslao IV de Varsovia.',
  'The daughter of the Lithuanian prince Ivan Holszański, she was the wife of Bolesław Januszowic and the mother of Duke Bolesław IV of Warsaw.',
  [['Una princesa lituana en Mazovia', 'A Lithuanian princess in Mazovia',
   'Hija de Iván Olgimóntovich Holszański, de una familia principesca lituana, se casó antes de 1413 con Boleslao Januszowic, heredero de Mazovia. Tuvieron tres hijos: Conrado, muerto niño en 1427; Eufemia, que se casó con Miguel Boleslao de Lituania; y Boleslao IV de Varsovia, nacido antes de 1421, que en 1428 heredó Varsovia, Ciechanów y Łomża. Murió entre mayo y agosto de 1458.',
   'The daughter of Ivan Olgimontovich Holszański, of a Lithuanian princely family, she married Bolesław Januszowic, heir of Mazovia, before 1413. They had three children: Conrad, who died young in 1427; Euphemia, who married Michael Bolesław of Lithuania; and Bolesław IV of Warsaw, born before 1421, who in 1428 inherited Warsaw, Ciechanów and Łomża. She died between May and August 1458.']]],
 ['ALBERTO5ESTE', {nombre: 'Alberto V de Este', dinastia: 'Este', reinos: ['Ferrara', 'Módena'], titulo: 'Señor de Ferrara y Módena', muer: 1393, muerFecha: '1393-07-30', amantes: ['ISOTTAALBARESANI'], gobiernos: [], aliases: ["Alberto V d'Este", "Albert V d'Este"]},
  {name: "Albert V d'Este", role: 'Lord of Ferrara'}, {death: T('NIC')},
  'Señor de Ferrara, fue el padre de Nicolás III de Este, al que hizo legitimar por el papa en 1391 y dejó al frente del Estado a los nueve años.',
  'Lord of Ferrara, he was the father of Niccolò III d’Este, whom he had legitimised by the pope in 1391 and left at the head of the state aged nine.',
  [['Un heredero legitimado', 'A legitimised heir',
   'Señor de Ferrara, de su relación con Isotta Albaresani nació en Ferrara, el 9 de noviembre de 1383, Nicolás III de Este. Alberto obtuvo del papa Bonifacio IX su legitimación en 1391. Una tradición de finales del siglo XVI cuenta que, al sentir cerca la muerte, se casó con Isotta para legitimar al heredero; el Dizionario Biografico degli Italiani la descarta, porque el niño ya estaba legitimado y su esposa, Giovanna de’ Roberti, seguía viva en 1393. Murió el 30 de julio de 1393 tras dejar dispuesto un consejo de regencia para su hijo.',
   'Lord of Ferrara, his relationship with Isotta Albaresani produced Niccolò III d’Este, born at Ferrara on 9 November 1383. Albert obtained his legitimation from Pope Boniface IX in 1391. A late sixteenth-century tradition holds that, feeling death near, he married Isotta to legitimise the heir; the Dizionario Biografico degli Italiani rules it out, because the boy was already legitimised and his wife, Giovanna de’ Roberti, was still alive in 1393. He died on 30 July 1393, having arranged a regency council for his son.']]],
 ['ISOTTAALBARESANI', {nombre: 'Isotta Albaresani', reinos: ['Ferrara'], titulo: 'Noble', amantes: ['ALBERTO5ESTE'], gobiernos: [], aliases: ['Isotta Albaresani']},
  {name: 'Isotta Albaresani', role: 'Mother of Niccolò III d’Este'}, {},
  'Compañera del señor Alberto V de Este, fue la madre de Nicolás III de Este.',
  'The companion of Albert V d’Este, lord of Ferrara, she was the mother of Niccolò III d’Este.',
  [['La madre de Nicolás III', 'The mother of Niccolò III',
   'De su relación con Alberto V de Este, señor de Ferrara, nació en Ferrara el 9 de noviembre de 1383 Nicolás III de Este, legitimado por el papa en 1391. Una tradición de finales del siglo XVI, que el Dizionario Biografico degli Italiani descarta, sostiene que Alberto se casó con ella poco antes de morir en 1393 para legitimar a su hijo.',
   'Her relationship with Albert V d’Este, lord of Ferrara, produced Niccolò III d’Este, born at Ferrara on 9 November 1383 and legitimised by the pope in 1391. A late sixteenth-century tradition, which the Dizionario Biografico degli Italiani rules out, holds that Albert married her shortly before his death in 1393 to legitimise their son.']]],
 ['STELLATOLOMEI', {nombre: 'Stella de’ Tolomei', reinos: ['Ferrara'], titulo: 'Noble', muer: 1419, muerFecha: '1419-07-11', amantes: ['NICCOLO3ESTE'], gobiernos: [], aliases: ["Stella dei Tolomei", "Stella dell'Assassino", 'Stella Tolomei']},
  {name: 'Stella de’ Tolomei', role: 'Favourite of Niccolò III d’Este'}, {death: T('STE')},
  'Favorita de Nicolás III de Este, fue la madre de Ugo y de los señores de Ferrara Leonello y Borso de Este.',
  'The favourite of Niccolò III d’Este, she was the mother of Ugo and of the lords of Ferrara Leonello and Borso d’Este.',
  [['La favorita del marqués', 'The marquis’s favourite',
   'Nacida en Ferrara en la segunda mitad del siglo XIV, descendía de una rama de los Tolomei de Siena asentada en Ferrara, llamada «dell’Assassino». Su relación con Nicolás III de Este empezó hacia 1400; en 1402 el marqués le dio tierras en la podestería de Lendinara. Tuvieron tres hijos, todos tratados como legítimos: Ugo, nacido en 1405 y ejecutado en 1425 por su relación con Parisina Malatesta, Leonello de Este, nacido en 1407, y Borso de Este, nacido en 1413. Murió el 11 de julio de 1419 y fue enterrada con honores en San Francesco de Ferrara, la iglesia de los Este. La promesa de matrimonio que se le atribuye tras la muerte de la primera esposa del marqués, en 1416, no tiene respaldo documental.',
   'Born at Ferrara in the second half of the fourteenth century, she came from a branch of the Tolomei of Siena settled at Ferrara and known as “dell’Assassino”. Her relationship with Niccolò III d’Este began around 1400; in 1402 the marquis granted her lands in the podesteria of Lendinara. They had three sons, all treated as legitimate: Ugo, born in 1405 and executed in 1425 for his affair with Parisina Malatesta, Leonello d’Este, born in 1407, and Borso d’Este, born in 1413. She died on 11 July 1419 and was buried with honours in San Francesco at Ferrara, the Este church. The promise of marriage attributed to her after the death of the marquis’s first wife in 1416 has no documentary support.']]],
];

export const PEOPLE = raw.map(([id, persona, en, reviews, resumen, summary, parts]) => {
  const extra = id === 'ISOTTAALBARESANI' ? T('NIC') : [];
  const refs = [...new Map([...Object.values(reviews).flat(), ...extra].map(s => [s.url, {titulo: s.title, url: s.url}])).values()];
  return {id, persona: {reinos: [], ...persona}, en, notesEn: {}, refs, resumen, summary, parts, reviews};
});

const husband = (id, wife, ...keys) => ({id, add: {conyuges: [wife]}, reviews: {[`spouse:${wife}`]: S(...keys)}});
const child = (id, set, ...keys) => ({id, set, reviews: Object.fromEntries(Object.keys(set).map(k => [k === 'padre' ? 'father' : 'mother', S(...keys)]))});
const merge = list => [...list.reduce((m, l) => { const o = m.get(l.id) || {id: l.id};
  m.set(l.id, {...o, ...(l.set || o.set ? {set: {...o.set, ...l.set}} : {}), ...(l.add || o.add ? {add: Object.fromEntries([...new Set([...Object.keys(o.add || {}), ...Object.keys(l.add || {})])].map(k => [k, [...(o.add?.[k] || []), ...(l.add?.[k] || [])]]))} : {}), reviews: {...o.reviews, ...l.reviews}}); return m; }, new Map()).values()];
export const LINKS = merge([
  child('ALB2BRAND', {padre: 'OTTO1BRAND', madre: 'ADELAIDABRAND'}, 'ALB2'), husband('ALB2BRAND', 'MATILDELANDSBERG', 'MATL'),
  child('JUAN1BRAND', {madre: 'MATILDELANDSBERG'}, 'JOH1', 'MATL'), child('OTTO3BRAND', {madre: 'MATILDELANDSBERG'}, 'MATL'),
  child('MATILDEBRANDLUN', {madre: 'MATILDELANDSBERG'}, 'MATB'),
  husband('JUAN1BRAND', 'SOFIADENBRAND', 'SOPH'), husband('JUAN1BRAND', 'JUTTASAJBRAND', 'JUTT'),
  child('CONRADO1BRAND', {madre: 'SOFIADENBRAND'}, 'KONR'), child('ENRIQUE1BRAND', {madre: 'JUTTASAJBRAND'}, 'HEIN'),
  husband('OTTO3BRAND', 'BEATRIZBOHBRAND', 'BEAT'), child('OTTO5BRAND', {madre: 'BEATRIZBOHBRAND'}, 'OTTO5'),
  child('WALDEMARBRAND', {madre: 'KONSTANCJAPREM'}, 'WALD'),
  husband('LUDOVICO3GONZAGA', 'BARBARABRANDMANT', 'BARB'), child('FEDERICO1GONZAGA', {madre: 'BARBARABRANDMANT'}, 'FED1'),
  husband('FEDERICO1GONZAGA', 'MARGARITABAVMANT', 'MARG'), child('FRAN2GONZAGA', {madre: 'MARGARITABAVMANT'}, 'FRA2'),
  husband('YOLANDAANJOUBAR', 'FERRYVAUDEMONT', 'FERR'), child('RENATO2LORENA', {padre: 'FERRYVAUDEMONT'}, 'RENE'),
  husband('BOLESLAOJANUSZ', 'ANNAHOLSZANSKA', 'ANNA'), child('BOLESLAO4MAZ', {madre: 'ANNAHOLSZANSKA'}, 'BOL4'),
  {id: 'NICCOLO3ESTE', set: {padre: 'ALBERTO5ESTE', madre: 'ISOTTAALBARESANI'}, add: {amantes: ['STELLATOLOMEI']}, reviews: {father: T('NIC'), mother: T('NIC')}},
  {id: 'LEONELLOESTE', set: {madre: 'STELLATOLOMEI'}, reviews: {mother: T('LEO')}},
  {id: 'BORSOESTE', set: {madre: 'STELLATOLOMEI'}, reviews: {mother: T('BOR')}},
]);
