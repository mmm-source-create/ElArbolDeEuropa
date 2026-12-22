// Lote 984 · Madres que faltaban en fichas importantes (V12): las duquesas de Lorena de Inés de Bar a
// Cristina de Salm, Adelaida de Maurienne (madre de Luis VII) y Uliana de Tver (madre de Jogaila).
// Cada dato cita el pasaje literal de MedLands (fmg.ac) que lo respalda.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote984/spec.mjs
const MED = 'https://fmg.ac/Projects/MedLands/';
const PAGE = {LOR: ['LORRAINE.htm', 'Lorraine'], CAP: ['CAPET.htm', 'Capet'], LIT: ['LITHUANIA.htm', 'Lithuania']};
const SRC = (page, ...quotes) => [{title: `Foundation for Medieval Genealogy · MedLands, ${PAGE[page][1]}`, url: MED + PAGE[page][0],
  locator: `MedLands: ${quotes.map(q => `«${q}»`).join(' … ')}`, locatorEn: `MedLands: ${quotes.map(q => `“${q}”`).join(' … ')}`}];
export const LOTE = {carpeta: '984-madres-fichas-importantes', titulo: 'Madres que faltaban en fichas importantes (V12)', grupoFuentes: 'Madres de duques de Lorena, de Luis VII y de Jogaila', revisado: '2026-12-22'};

// Pasajes de MedLands (comprobados contra la copia de .cache/v11-gob/fmg por tests/lote-984.test.mjs).
export const Q = {
  AGNES: ['LOR', 'AGNES de Bar, Dame d\'Amance, de Longwy et de Stenay, daughter of THIBAUT Comte de Bar & his first wife Laurette de Looz ([1177]-19 Jun 1226, bur Abbaye de Beaupré)', 'Duke Ferry II & his wife had [seven] children'],
  CATH: ['LOR', 'm (Aug 1225) CATHERINE de Limbourg, daughter of WALRAM III Duke of Limburg & his second wife Ermensende Ctss de Luxembourg ([1215]-18 Apr 1255, Beaupré Abbey)', 'FERRY de Lorraine, son of MATHIEU II Duke of Lorraine & his wife Catherine de Limbourg (early 1240-31 Dec 1303'],
  MARG: ['LOR', 'MARGUERITE de Champagne Infanta de Navarra, daughter of THIBAUT IV Comte de Champagne [Teobaldo King of Navarre] & his third wife Marguerite de Bourbon ([1240]-3 Oct 1307, bur Nancy, église des Précheresses)', 'THIBAUT de Lorraine, son of FERRY III Duke of Lorraine & his wife Marguerite de Champagne Infanta de Navarra (1263-13 May 1312'],
  ISAB: ['LOR', 'ISABELLE de Rumigny Dame de Florennes, de Boves, de Rumigny, de Martigny et d\'Aubenton, daughter of HUGUES [II] Seigneur de Rumigny & his second wife Philippa van Beveren (Jun 1263-after 7 Dec 1325', 'Duke Thibaut II & his wife had seven children: 1. FERRY de Lorraine (Château de Gondréville 15 Apr 1282-Paris 21 Apr 1329, bur Beaupré Abbey)'],
  ELIS: ['LOR', 'ELISABETH of Austria, daughter of ALBRECHT I King of Germany, Duke of Austria & his wife Elisabeth von Görz-Tirol (-19 May 1352, bur Nancy, transferred to St Paul im Lavanttal, Carinthia)', 'RAOUL de Lorraine, son of FERRY IV Duke of Lorraine & his wife Elisabeth of Austria ([Mar/Apr] 1320-killed in battle Crécy 26 Aug 1346'],
  MARIE: ['LOR', 'MARIE de Châtillon dite de Blois, daughter of GUY de Châtillon Comte de Blois et de Dunois & his wife Marguerite de Valois ([1323]-1363)', 'JEAN de Lorraine, son of RAOUL Duke of Lorraine & his second wife Marie de Châtillon dite de Blois (early 1346-Paris 23 Sep 1390'],
  SOPH: ['LOR', 'm (Stuttgart 16 Dec 1361) SOPHIE von Württemberg, daughter of EBERHARD II "dem Greiner" Graf von Württemberg & his wife Elisabeth von Henneberg-Schleusingen (1343-Stuttgart 26/27 Jul 1369, bur Stuttgart Stiftskirche)', 'CHARLES de Lorraine, son of JEAN I Duke of Lorraine & his wife Sophie von Württemberg ([1364]-Nancy 25 Jan 1431'],
  PHIL: ['LOR', 'PHILIPPA van Gelre, daughter of ADOLF van Egmond Duke of Gelre & his wife Catherine de Bourbon ([1465]-Pont-à-Mousson 26 Feb 1547, bur Pont-à-Mousson). She became a Clarissan nun at Pont-à-Mousson in 1519.', 'René II & his second wife had twelve children'],
  CHRIS: ['LOR', 'm (contract Nancy 12 Mar 1597) CHRISTINE KATHARINA Gräfin von Salm, daughter of PAUL Graf von Salm & his wife --- (1575-31 Dec 1627). Heiress of half Grafschaft Salm 1600.', 'CHARLES de Lorraine, son of FRANÇOIS II Duke of Lorraine and Bar & his wife Christina Katharina Gräfin von Salm (5 Apr 1604-Bernkastel 18 Sep 1675'],
  NICF: ['LOR', 'NICOLAS FRANÇOIS Duke of Lorraine, son of FRANÇOIS II Duke of Lorraine and Bar & his wife Christina Katharina Gräfin von Salm (6 Dec 1609-25 Jan 1670'],
  RENEE: ['LOR', 'FRANÇOIS de Lorraine, son of ANTOINE II Duke of Lorraine and Bar & his wife Renée de Bourbon-Montpensier (Nancy 15 Feb or 23 Aug 1517-Remiremont, Plombières 12 Jun 1545'],
  ADEL: ['CAP', 'ADELAIDE de Maurienne, daughter of HUMBERT III "le Renforcé" Comte de Maurienne et de Savoie & his wife Gisèle de Bourgogne [Comté] ([1092]-Montmartre 18 Nov 1154, bur Montmartre, église abbatiale de Saint-Pierre)', 'LOUIS de France, son of LOUIS VI King of France & his wife Adélaïde de Maurienne [Savoie] (1120-Paris, Palais Royal de la Cité 18/19 Sep 1180'],
  ROB: ['CAP', 'King Louis VI & his wife had nine children', 'ROBERT de France ([1124/26]-Braine [10/12] Oct 1188'],
  ULI: ['LIT', 'm secondly ([1350]) IULIANA Aleksandrovna of Tver , daughter of ALEXANDER I Mikhailovich Prince of Tver, ex-Grand Prince of Vladimir & his wife Anastasia [Iurievna of Galich] ([1325]-1392)', 'Algirdas & his second wife had twelve children'],
};
const S = key => SRC(Q[key][0], ...Q[key].slice(1));

const W = (nombre, extra) => ({titulo: 'Consorte', gobiernos: [], ...extra, nombre});
const raw = [
 ['INESBARLORENA', W('Inés de Bar', {dinastia: 'Bar', reinos: ['Lorena', 'Bar'], nac: 1177, nacAprox: true, muer: 1226, muerFecha: '1226-06-19', conyuges: ['FERRY2LORENA'], aliases: ['Agnès de Bar', 'Agnes of Bar']}),
  {name: 'Agnes of Bar', role: 'Duchess consort of Lorraine'}, 'AGNES',
  'Hija del conde Teobaldo de Bar y esposa de Federico II de Lorena, fue madre de los duques Teobaldo I y Mateo II.',
  'The daughter of Count Theobald of Bar and the wife of Frederick II of Lorraine, she was the mother of Dukes Theobald I and Matthias II.',
  [['Una heredera de Bar', 'An heiress of Bar',
   'Hija del conde Teobaldo de Bar y de su primera esposa, Laureta de Looz, nació hacia 1177 y aportó al matrimonio los señoríos de Amance, Longwy y Stenay. Se casó antes de mediados de 1189 con Federico II de Lorena, que heredó el ducado en 1206.',
   'The daughter of Count Theobald of Bar and his first wife, Laurette of Looz, she was born around 1177 and brought the lordships of Amance, Longwy and Stenay to her marriage. Before mid-1189 she married Frederick II of Lorraine, who inherited the duchy in 1206.'],
  ['Madre de dos duques', 'Mother of two dukes',
   'La genealogía de la estirpe de san Arnulfo nombra entre los hijos del duque a Teobaldo I de Lorena y a Mateo II de Lorena, que gobernaron sucesivamente el ducado. Inés murió el 19 de junio de 1226 y fue enterrada en la abadía de Beaupré.',
   'The genealogy of the line of Saint Arnulf names among the duke’s sons Theobald I of Lorraine and Matthias II of Lorraine, who ruled the duchy in turn. Agnes died on 19 June 1226 and was buried at Beaupré Abbey.']]],
 ['CATALINALIMBLORENA', W('Catalina de Limburgo', {reinos: ['Lorena', 'Limburgo'], nac: 1215, nacAprox: true, muer: 1255, muerFecha: '1255-04-18', padre: 'WALERAN3LIMB', madre: 'ERMESINDALUX', conyuges: ['MATEO2LORENA'], aliases: ['Catherine de Limbourg', 'Catherine of Limburg']}),
  {name: 'Catherine of Limburg', role: 'Duchess consort of Lorraine'}, 'CATH',
  'Hija de Waleran III de Limburgo y de Ermesinda de Luxemburgo, fue duquesa de Lorena como esposa de Mateo II y madre de Federico III.',
  'The daughter of Waleran III of Limburg and Ermesinde of Luxembourg, she was duchess of Lorraine as the wife of Matthias II and the mother of Frederick III.',
  [['Entre Limburgo y Luxemburgo', 'Between Limburg and Luxembourg',
   'Nació hacia 1215 del segundo matrimonio de Waleran III de Limburgo con Ermesinda de Luxemburgo; la crónica de Alberico de Trois-Fontaines la llama «duquesa de Lorena» al nombrar a sus padres. En agosto de 1225 se casó con Mateo II de Lorena.',
   'She was born around 1215 of the second marriage of Waleran III of Limburg to Ermesinde of Luxembourg; the chronicle of Alberic of Trois-Fontaines calls her “duchess of Lorraine” when naming her parents. In August 1225 she married Matthias II of Lorraine.'],
  ['La duquesa', 'The duchess',
   'Una carta de 1250 de su marido a favor de Sainte-Marie-au-Bois se otorgó con el consentimiento de «Catalina su mujer y de Ferry su hijo», el futuro Federico III de Lorena. Murió el 18 de abril de 1255 y fue enterrada en la abadía de Beaupré.',
   'A charter of 1250 from her husband in favour of Sainte-Marie-au-Bois was granted with the consent of “Catherine his wife and Ferry his son”, the future Frederick III of Lorraine. She died on 18 April 1255 and was buried at Beaupré Abbey.']]],
 ['MARGARITACHAMPLORENA', W('Margarita de Champaña', {dinastia: 'Champaña', reinos: ['Lorena', 'Navarra', 'Champaña'], nac: 1240, nacAprox: true, muer: 1307, muerFecha: '1307-10-03', padre: 'TEOB1NAV', madre: 'MARGBORB', conyuges: ['FERRY3LORENA'], aliases: ['Marguerite de Champagne', 'Margarita de Navarra, duquesa de Lorena', 'Margaret of Champagne']}),
  {name: 'Margaret of Champagne', role: 'Duchess consort of Lorraine'}, 'MARG',
  'Infanta de Navarra, hija de Teobaldo I de Navarra y Margarita de Borbón, fue duquesa de Lorena como esposa de Federico III y madre de Teobaldo II.',
  'An infanta of Navarre, the daughter of Theobald I of Navarre and Margaret of Bourbon, she was duchess of Lorraine as the wife of Frederick III and the mother of Theobald II.',
  [['Una infanta de Navarra', 'An infanta of Navarre',
   'Hija del tercer matrimonio de Teobaldo I de Navarra, conde de Champaña, con Margarita de Borbón, nació hacia 1240. El contrato de su boda con Federico III de Lorena, firmado por el rey y su esposa, lleva fecha del 10 de julio de 1255; poco después renunció a sus derechos sobre el condado de Champaña.',
   'The daughter of the third marriage of Theobald I of Navarre, count of Champagne, to Margaret of Bourbon, she was born around 1240. The contract for her marriage to Frederick III of Lorraine, signed by the king and his wife, is dated 10 July 1255; shortly afterwards she renounced her rights over the county of Champagne.'],
  ['Madre del heredero', 'Mother of the heir',
   'De este matrimonio nació en 1263 Teobaldo II de Lorena, que sucedió a su padre en 1303. Margarita murió el 3 de octubre de 1307 y fue enterrada en Nancy, en la iglesia de las Predicadoras.',
   'Theobald II of Lorraine, who succeeded his father in 1303, was born of this marriage in 1263. Margaret died on 3 October 1307 and was buried in Nancy, in the church of the Dominican nuns.']]],
 ['ISABELRUMIGNYLORENA', W('Isabel de Rumigny', {reinos: ['Lorena'], nac: 1263, muer: 1325, muerAprox: true, conyuges: ['TEOBALDO2LORENA'], aliases: ['Isabelle de Rumigny', 'Isabelle of Rumigny']}),
  {name: 'Isabelle of Rumigny', role: 'Duchess consort of Lorraine'}, 'ISAB',
  'Señora de Florennes, Boves y Rumigny, fue duquesa de Lorena como esposa de Teobaldo II y madre de Federico IV.',
  'Lady of Florennes, Boves and Rumigny, she was duchess of Lorraine as the wife of Theobald II and the mother of Frederick IV.',
  [['Una heredera de las Ardenas', 'An heiress of the Ardennes',
   'Hija de Hugo II, señor de Rumigny, y de su segunda esposa, Felipa de Beveren, nació en junio de 1263 y heredó los señoríos de Florennes, Boves, Rumigny, Martigny y Aubenton. El contrato de su boda con Teobaldo II de Lorena se pactó en 1270 y el matrimonio se celebró en 1278.',
   'The daughter of Hugh II, lord of Rumigny, and his second wife, Philippa of Beveren, she was born in June 1263 and inherited the lordships of Florennes, Boves, Rumigny, Martigny and Aubenton. The contract for her marriage to Theobald II of Lorraine was agreed in 1270 and the marriage took place in 1278.'],
  ['Madre de Federico IV', 'Mother of Frederick IV',
   'Fue madre de siete hijos; el mayor, Federico IV de Lorena, nació en el castillo de Gondreville el 15 de abril de 1282 y fue señor de Florennes y Rumigny desde 1310. Tras enviudar en 1312 volvió a casarse. Seguía viva el 7 de diciembre de 1325; la fecha de su muerte no consta.',
   'She was the mother of seven children; the eldest, Frederick IV of Lorraine, was born at the castle of Gondreville on 15 April 1282 and was lord of Florennes and Rumigny from 1310. Widowed in 1312, she married again. She was still alive on 7 December 1325; the date of her death is not recorded.']]],
 ['ISABELAUSTRIALORENA', W('Isabel de Austria, duquesa de Lorena', {dinastia: 'Habsburgo', reinos: ['Lorena', 'Austria'], muer: 1352, muerFecha: '1352-05-19', padre: 'ALB1HAB', madre: 'ISABTIR', conyuges: ['FERRY4LORENA'], aliases: ['Elisabeth von Österreich', 'Elisabeth of Austria, Duchess of Lorraine']}),
  {name: 'Elisabeth of Austria, Duchess of Lorraine', role: 'Duchess consort and regent of Lorraine'}, 'ELIS',
  'Hija del rey Alberto I de Habsburgo, fue duquesa de Lorena como esposa de Federico IV y regente del ducado en 1329 durante la minoría de su hijo Rodolfo.',
  'The daughter of King Albert I of Habsburg, she was duchess of Lorraine as the wife of Frederick IV and regent of the duchy in 1329 during the minority of her son Rudolph.',
  [['Una Habsburgo en Lorena', 'A Habsburg in Lorraine',
   'Hija de Alberto I de Habsburgo y de Isabel de Tirol, se casó con Federico IV de Lorena según un contrato firmado en Saint-Dié el 6 de agosto de 1306. La crónica de Matías de Neuenburg recuerda que otra hija del rey Alberto casó con el duque de Lorena; en Lorena se la conoció como Isabel.',
   'The daughter of Albert I of Habsburg and Isabella of Tyrol, she married Frederick IV of Lorraine under a contract signed at Saint-Dié on 6 August 1306. The chronicle of Matthias of Neuenburg records that another daughter of King Albert married the duke of Lorraine; in Lorraine she was known as Isabelle.'],
  ['Regente de su hijo', 'Regent for her son',
   'Fue madre de Rodolfo de Lorena, que sucedió a su padre en 1329 siendo niño. Ella asumió la regencia, pero fue apartada de ella el 26 de octubre de 1331. Murió el 19 de mayo de 1352; enterrada primero en Nancy, sus restos se trasladaron a la abadía de San Pablo en Lavanttal, en Carintia.',
   'She was the mother of Rudolph of Lorraine, who succeeded his father as a child in 1329. She took the regency but was removed from it on 26 October 1331. She died on 19 May 1352; first buried in Nancy, her remains were moved to the abbey of St Paul im Lavanttal in Carinthia.']]],
 ['MARIACHATILLONLORENA', W('María de Châtillon, duquesa de Lorena', {dinastia: 'Châtillon', reinos: ['Lorena'], nac: 1323, nacAprox: true, muer: 1363, conyuges: ['RODOLFOLORENA'], aliases: ['Marie de Blois, duchesse de Lorraine', 'Marie de Châtillon, Duchess of Lorraine']}),
  {name: 'Marie de Châtillon, Duchess of Lorraine', role: 'Duchess consort and regent of Lorraine'}, 'MARIE',
  'Hija del conde Guy de Blois, fue la segunda esposa de Rodolfo de Lorena y gobernó el ducado como regente durante la minoría de su hijo Juan I.',
  'The daughter of Count Guy of Blois, she was the second wife of Rudolph of Lorraine and governed the duchy as regent during the minority of her son John I.',
  [['Una Châtillon de Blois', 'A Châtillon of Blois',
   'Hija de Guy de Châtillon, conde de Blois y de Dunois, y de Margarita de Valois, nació hacia 1323. La dispensa para su matrimonio con Rodolfo de Lorena es del 30 de mayo de 1334. El testamento del duque, de agosto de 1346, deja bienes a «mi mujer María de Blois» y la nombra albacea.',
   'The daughter of Guy de Châtillon, count of Blois and Dunois, and Margaret of Valois, she was born around 1323. The dispensation for her marriage to Rudolph of Lorraine is dated 30 May 1334. The duke’s will of August 1346 leaves property to “my wife Marie de Blois” and names her as executor.'],
  ['Regente de Lorena', 'Regent of Lorraine',
   'Rodolfo murió en Crécy ese mismo mes, y su hijo Juan I de Lorena, nacido a comienzos de 1346, quedó bajo la regencia de su madre hasta 1361. En 1353 María volvió a casarse con Federico, conde de Leiningen-Dagsburg. Murió en 1363.',
   'Rudolph was killed at Crécy that same month, and their son John I of Lorraine, born early in 1346, was under his mother’s regency until 1361. In 1353 Marie married Frederick, count of Leiningen-Dagsburg. She died in 1363.']]],
 ['SOFIAWURTTLORENA', W('Sofía de Württemberg, duquesa de Lorena', {dinastia: 'Württemberg', reinos: ['Lorena', 'Württemberg'], nac: 1343, muer: 1369, conyuges: ['JUAN1LORENA'], aliases: ['Sophie von Württemberg', 'Sophie of Württemberg, Duchess of Lorraine']}),
  {name: 'Sophie of Württemberg, Duchess of Lorraine', role: 'Duchess consort of Lorraine'}, 'SOPH',
  'Hija del conde Everardo II de Württemberg, fue duquesa de Lorena como esposa de Juan I y madre de Carlos II.',
  'The daughter of Count Eberhard II of Württemberg, she was duchess of Lorraine as the wife of John I and the mother of Charles II.',
  [['Una boda en Stuttgart', 'A wedding in Stuttgart',
   'Hija de Everardo II el Pendenciero, conde de Württemberg, y de Isabel de Henneberg-Schleusingen, nació en 1343. Se casó con Juan I de Lorena en Stuttgart el 16 de diciembre de 1361, el año en que terminó la regencia de la madre del duque; la historia de Enrique de Diessenhofen recoge la boda.',
   'The daughter of Eberhard II the Quarrelsome, count of Württemberg, and Elisabeth of Henneberg-Schleusingen, she was born in 1343. She married John I of Lorraine in Stuttgart on 16 December 1361, the year the regency of the duke’s mother ended; the history of Henry of Diessenhofen records the wedding.'],
  ['Madre de Carlos II', 'Mother of Charles II',
   'Tuvo tres hijos con el duque; el mayor, Carlos II de Lorena, nació hacia 1364 y gobernó el ducado desde 1390. Sofía murió en Stuttgart el 26 o 27 de julio de 1369 y fue enterrada en la colegiata de la ciudad.',
   'She had three children with the duke; the eldest, Charles II of Lorraine, was born around 1364 and ruled the duchy from 1390. Sophie died in Stuttgart on 26 or 27 July 1369 and was buried in the town’s collegiate church.']]],
 ['FELIPAGUELDRES', W('Felipa de Güeldres', {dinastia: 'Egmond', reinos: ['Lorena', 'Güeldres'], nac: 1465, nacAprox: true, muer: 1547, muerFecha: '1547-02-26', padre: 'ADOLFEGMOND', madre: 'CATALINABORBGELD', conyuges: ['RENATO2LORENA'], aliases: ['Philippa van Gelre', 'Philippe de Gueldre', 'Philippa of Guelders']}),
  {name: 'Philippa of Guelders', role: 'Duchess consort of Lorraine'}, 'PHIL',
  'Hija de Adolfo de Egmond, duque de Güeldres, fue la segunda esposa de Renato II de Lorena, madre del duque Antonio y de Claudio de Guisa, y acabó su vida como clarisa.',
  'The daughter of Adolf of Egmond, duke of Guelders, she was the second wife of René II of Lorraine, the mother of Duke Antoine and of Claude of Guise, and ended her life as a Poor Clare.',
  [['La segunda duquesa de Renato II', 'René II’s second duchess',
   'Hija de Adolfo de Egmond y de Catalina de Borbón, duquesa de Güeldres, nació hacia 1465 y se casó con Renato II de Lorena en Orleans el 1 de septiembre de 1485. Tuvieron doce hijos, entre ellos Antonio de Lorena, que heredó el ducado en 1508, y Claudio de Lorena, primer duque de Guisa.',
   'The daughter of Adolf of Egmond and Catherine of Bourbon, duchess of Guelders, she was born around 1465 and married René II of Lorraine at Orléans on 1 September 1485. They had twelve children, among them Antoine of Lorraine, who inherited the duchy in 1508, and Claude of Lorraine, the first duke of Guise.'],
  ['Clarisa en Pont-à-Mousson', 'A Poor Clare at Pont-à-Mousson',
   'Tras enviudar en 1508, en 1519 tomó el hábito de clarisa en el convento de Pont-à-Mousson, donde vivió casi treinta años. Murió allí el 26 de febrero de 1547 y allí fue enterrada.',
   'Widowed in 1508, in 1519 she took the habit of a Poor Clare at the convent of Pont-à-Mousson, where she lived for almost thirty years. She died there on 26 February 1547 and was buried there.']]],
 ['CRISTINASALMLORENA', W('Cristina de Salm', {reinos: ['Lorena'], nac: 1575, muer: 1627, muerFecha: '1627-12-31', calendario: 'gregoriano', conyuges: ['FRANCISCO2LORENA'], aliases: ['Christine de Salm', 'Christina Katharina von Salm', 'Christina of Salm']}),
  {name: 'Christina of Salm', role: 'Countess of Salm'}, 'CHRIS',
  'Heredera de la mitad del condado de Salm, se casó con Francisco II de Lorena y fue madre de los duques Carlos IV y Nicolás Francisco.',
  'Heiress to half of the county of Salm, she married Francis II of Lorraine and was the mother of Dukes Charles IV and Nicholas Francis.',
  [['La herencia de Salm', 'The Salm inheritance',
   'Hija del conde Pablo de Salm, nació en 1575. Su contrato de matrimonio con Francisco II de Lorena se firmó en Nancy el 12 de marzo de 1597. En 1600 heredó la mitad del condado de Salm, que pasó así a la casa de Lorena.',
   'The daughter of Count Paul of Salm, she was born in 1575. Her marriage contract with Francis II of Lorraine was signed in Nancy on 12 March 1597. In 1600 she inherited half of the county of Salm, which thus passed to the house of Lorraine.'],
  ['Madre de dos duques', 'Mother of two dukes',
   'Tuvo seis hijos; entre ellos Carlos IV de Lorena, nacido el 5 de abril de 1604, y Nicolás Francisco de Lorena, nacido el 6 de diciembre de 1609, que se sucedieron en el ducado. Murió el 31 de diciembre de 1627.',
   'She had six children, among them Charles IV of Lorraine, born on 5 April 1604, and Nicholas Francis of Lorraine, born on 6 December 1609, who succeeded each other in the duchy. She died on 31 December 1627.']]],
 ['ADELAIDAMAURIENNE', W('Adelaida de Maurienne', {dinastia: 'Saboya', reinos: ['Francia', 'Saboya'], nac: 1092, nacAprox: true, muer: 1154, muerFecha: '1154-11-18', padre: 'HUMBERTO2SAB', madre: 'GISELABORGSAB', conyuges: ['LUIS6FRA'], aliases: ['Adélaïde de Maurienne', 'Adelaida de Saboya, reina de Francia', 'Adelaide of Maurienne']}),
  {name: 'Adelaide of Maurienne', role: 'Queen consort of France'}, 'ADEL',
  'Hija del conde Humberto de Maurienne y Saboya, fue reina de Francia como esposa de Luis VI y madre de Luis VII y de Roberto I de Dreux.',
  'The daughter of Count Humbert of Maurienne and Savoy, she was queen of France as the wife of Louis VI and the mother of Louis VII and of Robert I of Dreux.',
  [['Reina de Francia', 'Queen of France',
   'Hija de Humberto el Reforzado, conde de Maurienne y de Saboya, y de Gisela de Borgoña, nació hacia 1092. Se casó con Luis VI de Francia en París en marzo de 1115; Orderico Vital registra la boda y nombra a su padre y a sus cuatro hijos mayores. Tuvieron nueve hijos, entre ellos Luis VII de Francia y Roberto I de Dreux.',
   'The daughter of Humbert the Reinforced, count of Maurienne and Savoy, and Gisela of Burgundy, she was born around 1092. She married Louis VI of France in Paris in March 1115; Orderic Vitalis records the marriage and names her father and her four eldest sons. They had nine children, among them Louis VII of France and Robert I of Dreux.'],
  ['Montmartre', 'Montmartre',
   'Influyó mucho en su marido y participó en la caída del canciller Esteban de Garlande. Viuda desde 1137, hacia 1138 se casó con Mateo de Montmorency, condestable de Francia, y en 1153 se retiró a la abadía de Saint-Pierre de Montmartre, que ella había fundado. Murió allí el 18 de noviembre de 1154 y fue enterrada en la iglesia abacial de Saint-Pierre.',
   'She had great influence over her husband and took part in the fall of the chancellor Stephen of Garlande. Widowed in 1137, around 1138 she married Matthew of Montmorency, constable of France, and in 1153 retired to the abbey of Saint-Pierre at Montmartre, which she had founded. She died there on 18 November 1154 and was buried in the abbey church of Saint-Pierre.']]],
 ['ULIANATVER', W('Uliana de Tver', {dinastia: 'Rurikida', reinos: ['Lituania'], nac: 1325, nacAprox: true, muer: 1392, conyuges: ['ALGIRDASLIT'], aliases: ['Juliana de Tver', 'Iuliana Aleksandrovna', 'Uliana of Tver']}),
  {name: 'Uliana of Tver', role: 'Grand duchess consort of Lithuania'}, 'ULI',
  'Princesa rurikida de Tver y segunda esposa de Algirdas, gran duque de Lituania, fue madre de Jogaila, rey de Polonia como Ladislao II.',
  'A Rurikid princess of Tver and the second wife of Algirdas, grand duke of Lithuania, she was the mother of Jogaila, king of Poland as Władysław II.',
  [['Una princesa de Tver', 'A princess of Tver',
   'Hija de Alejandro I Mijáilovich, príncipe de Tver y antiguo gran príncipe de Vladímir, y de Anastasia de Gálich, nació hacia 1325. Hacia 1350 se casó con Algirdas como su segunda esposa.',
   'The daughter of Alexander I Mikhailovich, prince of Tver and former grand prince of Vladimir, and Anastasia of Galich, she was born around 1325. Around 1350 she became the second wife of Algirdas.'],
  ['Madre de Jogaila', 'Mother of Jogaila',
   'Tuvo doce hijos, entre ellos Ladislao II de Polonia, Skirgaila, Švitrigaila y Alejandra de Lituania. Sobrevivió a Algirdas, muerto en 1377, y vio a su hijo Jogaila bautizarse y coronarse rey de Polonia en 1386. Murió en 1392.',
   'She had twelve children, among them Władysław II Jagiełło, Skirgaila, Švitrigaila and Alexandra of Lithuania. She outlived Algirdas, who died in 1377, and saw her son Jogaila baptised and crowned king of Poland in 1386. She died in 1392.']]],
];

export const PEOPLE = raw.map(([id, persona, en, key, resumen, summary, parts]) => {
  const reviews = {};
  if (persona.muerFecha) reviews.death = S(key);
  if (persona.nacFecha) reviews.birth = S(key);
  if (persona.padre) reviews.father = S(key);
  if (persona.madre) reviews.mother = S(key);
  for (const s of persona.conyuges) reviews[`spouse:${s}`] = S(key);
  const page = PAGE[Q[key][0]];
  return {id, persona, en, notesEn: {}, refs: [{titulo: `Foundation for Medieval Genealogy · MedLands, ${page[1]}`, url: MED + page[0]}], resumen, summary, parts, reviews};
});

const MOM = Object.fromEntries(raw.map(([id, , , key]) => [id, key]));
const husband = (id, wife) => ({id, add: {conyuges: [wife]}, reviews: {[`spouse:${wife}`]: S(MOM[wife])}});
const child = (id, madre, key = MOM[madre]) => ({id, set: {madre}, reviews: {mother: S(key)}});
// aplicar-lote keeps one change per person: entries for the same id (husband and son) are merged.
const merge = list => [...list.reduce((m, l) => { const o = m.get(l.id) || {id: l.id};
  m.set(l.id, {...o, ...(l.set || o.set ? {set: {...o.set, ...l.set}} : {}), ...(l.add || o.add ? {add: {...o.add, ...l.add}} : {}), reviews: {...o.reviews, ...l.reviews}}); return m; }, new Map()).values()];
export const LINKS = merge([
  husband('FERRY2LORENA', 'INESBARLORENA'), child('MATEO2LORENA', 'INESBARLORENA'), child('TEOBALDO1LORENA', 'INESBARLORENA'),
  husband('MATEO2LORENA', 'CATALINALIMBLORENA'), child('FERRY3LORENA', 'CATALINALIMBLORENA'),
  husband('FERRY3LORENA', 'MARGARITACHAMPLORENA'), child('TEOBALDO2LORENA', 'MARGARITACHAMPLORENA'),
  husband('TEOBALDO2LORENA', 'ISABELRUMIGNYLORENA'), child('FERRY4LORENA', 'ISABELRUMIGNYLORENA'),
  husband('FERRY4LORENA', 'ISABELAUSTRIALORENA'), child('RODOLFOLORENA', 'ISABELAUSTRIALORENA'),
  husband('RODOLFOLORENA', 'MARIACHATILLONLORENA'), child('JUAN1LORENA', 'MARIACHATILLONLORENA'),
  husband('JUAN1LORENA', 'SOFIAWURTTLORENA'), child('CARLOS2LORENA', 'SOFIAWURTTLORENA'),
  husband('RENATO2LORENA', 'FELIPAGUELDRES'), child('ANTONIOLORENA', 'FELIPAGUELDRES'), child('CLAUDIOGUISA', 'FELIPAGUELDRES'),
  child('FRANCISCO1LORENA', 'RENATABORBON', 'RENEE'),
  husband('FRANCISCO2LORENA', 'CRISTINASALMLORENA'), child('CARLOS4LORENA', 'CRISTINASALMLORENA'), child('NICOLASFRANLORENA', 'CRISTINASALMLORENA', 'NICF'),
  husband('LUIS6FRA', 'ADELAIDAMAURIENNE'), child('LUIS7FRA', 'ADELAIDAMAURIENNE'), child('ROBERT1DREUX', 'ADELAIDAMAURIENNE', 'ROB'),
  husband('ALGIRDASLIT', 'ULIANATVER'), ...['LADI2', 'SKIRGAILALIT', 'SVITRIGAILALIT', 'ALEKSANDRAMAZ'].map(id => child(id, 'ULIANATVER')),
]);
