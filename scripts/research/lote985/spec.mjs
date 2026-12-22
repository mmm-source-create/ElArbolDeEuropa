// Lote 985 · Padres que faltaban en fichas importantes (V12, 2.ª parte): los padres de Federico Barbarroja,
// de Valdemar I de Dinamarca y de Magnus II de Brunswick, y las madres de Bolko I de Świdnica, de los duques
// de Brunswick-Luneburgo y de Nicolás II de Opava. Cada dato cita el pasaje literal de MedLands (fmg.ac).
//   node scripts/research/aplicar-lote.mjs scripts/research/lote985/spec.mjs
const MED = 'https://fmg.ac/Projects/MedLands/';
export const PAGE = {
  SWA: ['SWABIA', 'SWABIA.htm', 'Swabia'], DEN: ['DENMARK', 'DENMARK.htm', 'Denmark'], ANH: ['ANHALT', 'ANHALT.htm', 'Anhalt'],
  SIL: ['SILESIA', 'SILESIA.htm', 'Silesia'], POL: ['POLAND', 'POLAND.htm', 'Poland'], BRU: ['BRUNSWICK', 'BRUNSWICK.htm', 'Brunswick'],
  ITN: ['NORTHERN_ITALY_after_1400', 'NORTHERN%20ITALY%20after%201400.htm', 'Northern Italy after 1400'], CAP: ['CAPET', 'CAPET.htm', 'Capet'],
};
const SRC = (page, ...quotes) => [{title: `Foundation for Medieval Genealogy · MedLands, ${PAGE[page][2]}`, url: MED + PAGE[page][1],
  locator: `MedLands: ${quotes.map(q => `«${q}»`).join(' … ')}`, locatorEn: `MedLands: ${quotes.map(q => `“${q}”`).join(' … ')}`}];
export const LOTE = {carpeta: '985-padres-fichas-importantes', titulo: 'Padres que faltaban en fichas importantes (V12, 2.ª parte)', grupoFuentes: 'Padres de Barbarroja, Valdemar I, Bolko I y los duques de Brunswick', revisado: '2026-12-22'};

// Pasajes de MedLands (tests/lote-985.test.mjs los comprueba contra la copia de .cache/v11-gob/fmg).
export const Q = {
  FED2: ['SWA', '3. FRIEDRICH von Staufen (1090-Alzey 4 or 6 Apr 1147, bur Walburg Abbey)', 'He succeeded his father as FRIEDRICH II "der Einäugige" Duke of Swabia in 1105. Regent of Germany 1116.'],
  JUD: ['SWA', 'm firstly ([1119/21]) JUDITH of Bavaria , daughter of HEINRICH "dem Schwarzen" Duke of Bavaria [Welf] & his wife Wulfhild of Saxony [Billung] (after 1100-22 Feb [1130/31], bur Walburg im Heiligen Forst, Alsace )'],
  BARB: ['SWA', 'FRIEDRICH von Staufen , son of FRIEDRICH II "der Einäugige" von Staufen Duke of Swabia & his first wife Judith of Bavaria (1122-drowned Göks or Saleph River, Asia Minor 10 Jun 1190'],
  BERTA: ['SWA', 'The Historia Welforum names " Fridericum imperatorem nostrum et uxorem Mathei ducis Lotharingiæ " as the children of " Friderico Suevorum duci " and his wife Judith'],
  KNUD: ['DEN', 'KNUD "Lavard/the Lord" (Roskilde 12 [Mar/Apr] [1096]-murdered Haraldsted Skov, near Ringsted 7 Jan 1131, bur Ringsted)', 'He was appointed Count in Sønderjylland [Schleswig] in 1115 by his uncle Niels King of Denmark.'],
  INGE: ['DEN', 'm ([1116]) INGEBORG Mstislavna , daughter of MSTISLAV I Vladimirovich Grand Prince of Kiev & his first wife Christine of Sweden (-after 1131)'],
  VALD: ['DEN', 'VALDEMAR Knudsen , son of KNUT "Lavard" Duke of South Jutland/Sønderjylland [Schleswig] and King of the Obotriten & his wife Ingeborg Mstislavna of Kiev (14 Jan 1131-Vordingborg 12 May 1182'],
  HEDW: ['ANH', 'HEDWIG von Anhalt (-21 Dec 1259, bur Liegnitz Dominikanerkirche)', 'The Epytaphia ducum Slezie record the death " 1259 12 Kal Ian " of " Hedwigis uxor eiusdem ducis Bolezlai Legnitzensis filia comitis de Anhalt "'],
  BOLKO: ['SIL', 'BOLKO von Liegnitz , son of BOLESLAW Duke of Lower Silesia, Liegnitz and Glogau & his first wife Hedwig von Anhalt ([1252/56]-Grüssow [Krzeszów] 9 Nov 1301'],
  HEN5: ['POL', 'HEINRICH von Liegnitz, son of BOLESLAW II "Rogatka" Duke of Silesia, Liegnitz and Glogau & his first wife Hedwig von Anhalt ([1248]-22 Feb 1296)'],
  MARGW: ['BRU', 'MARGARETA von Sachsen-Wittenberg , daughter of WENZEL Elector of Saxony & his wife Cecilia di Carrara (-12 Jun 1418, bur Lüneburg St Michael)', 'the younger daughter Margarete married Bernhard'],
  FRB: ['BRU', 'FRIEDRICH von Braunschweig , son of BERNHARD I Herzog von Braunschweig und Lüneburg & his wife Margareta von Sachsen-Wittenberg (-Celle 19 Mar 1478'],
  OTTO: ['BRU', 'Bernhard I & his wife had [four] children: a) OTTO von Braunschweig (-27 May or 1 Jun 1445, bur Lüneburg St Michael)'],
  MAG1: ['BRU', 'MAGNUS von Braunschweig , son of ALBRECHT II "der Fette/der Feiste" Herzog von Braunschweig und Lüneburg in Göttingen und Braunschweig & his wife Richza von Werle ([1304]-[15 Jun/15 Aug] 1369, bur Lüneburg St Michaelis)', 'Magnus becoming Herzog von Braunschweig in Braunschweig 1345'],
  SOPHB: ['BRU', 'SOPHIE von Brandenburg , daughter of HEINRICH I "Ohne Land" Markgraf von Brandenburg [Askanier] & his wife Agnes von Bayern (1300-[1356])', 'Magnus I & his wife had nine children'],
  MAG2: ['BRU', 'MAGNUS von Braunschweig , son of MAGNUS I "dem Frommen" Herzog von Braunschweig in Braunschweig und Göttingen & his wife Sophie von Brandenburg ([1328]-killed in battle near Leveste 26 Jul 1373'],
  KATH: ['BRU', 'KATHARINA von Anhalt , daughter of BERNHARD III Fürst von Anhalt-Bernburg & his second wife Mathilde von Anhalt in Köthen und Zerbst (-30 Jan 1390, bur Lüneburg St Michaelis)', 'Magnus II & his wife had twelve children'],
  BERN: ['BRU', 'Magnus II & his wife had twelve children', '6. BERNHARD von Braunschweig-Lüneburg (-11 Jun Winsen 1434, bur Lüneburg St Michael)'],
  HEIN: ['BRU', 'Magnus II & his wife had twelve children', '7. HEINRICH von Braunschweig (-Ülzen 14 Oct 1416, bur Braunschweig)'],
  SOPHP: ['BRU', 'SOPHIE von Pommern , daughter of WARTISLAW VI Duke of Pomerania-Wolgast & his wife Anna von Mecklenburg (-28 Jun 1406)', 'married “ Soffyam des Hertoghen dochter van Bard unde Wolgast ”'],
  WILH: ['BRU', 'Heinrich II & his first wife had two children', '2. WILHELM von Braunschweig-Wolfenbüttel (1392-Braunschweig 25 Jul 1482, bur Braunschweig Cathedral)'],
  ADEL: ['SIL', 'ADELHEID von Habsburg , [671] [niece of RUDOLF I Graf von Habsburg King of Germany] , daughter of --- (-1313). The primary source which confirms her parentage and marriage has not yet been identified.'],
  NIK2: ['SIL', 'NIKOLAUS von Troppau , son of NIKOLAUS I Duke of Troppau [Přemyslid] & his wife Adelheid von Habsburg ([1288]-8 Dec 1365)'],
  LUDO: ['ITN', 'LODOVICO di Borbone Prince of Parma , son of FERDINANDO di Borbone Duke of Parma, Piacenza, and Guastalla & his wife Maria Amalie Archduchess of Austria (Piacenza 5 Jul 1773-Palazzo Pitti, Florence 27 May 1803'],
  NICL: ['CAP', 'NICOLAS d\'Anjou Duca di Calabria, son of JEAN d\'Anjou Duca di Calabria & his wife Marie de Bourbon (Nancy [1/7] Jul 1448-Nancy 27 Jul 1473'],
  BEAT: ['SIL', 'daughter of OTTO V Markgraf von Brandenburg & his wife Judith von Henneberg (1270-[10 Apr 1312/26 Apr 1316])'],
};
const S = key => SRC(Q[key][0], ...Q[key].slice(1));

const W = (nombre, extra) => ({titulo: 'Consorte', gobiernos: [], ...extra, nombre});
// [id, persona, en, key, resumen, summary, parts]
const raw = [
 ['FEDERICO2SUABIA', {nombre: 'Federico II de Suabia', dinastia: 'Hohenstaufen', reinos: ['Suabia', 'Alemania'], titulo: 'Duque', nac: 1090, muer: 1147, conyuges: ['JUDITBAVSUABIA'], sobrenombre: 'el Tuerto', gobiernos: [], aliases: ['Friedrich II. von Schwaben', 'Federico el Tuerto', 'Frederick II, Duke of Swabia']},
  {name: 'Frederick II, Duke of Swabia', nickname: 'the One-Eyed', role: 'Duke of Swabia'}, 'FED2',
  'Duque de Suabia desde 1105 y sobrino del emperador Enrique V, fue el padre de Federico Barbarroja y de Berta de Suabia, duquesa de Lorena.',
  'Duke of Swabia from 1105 and a nephew of Emperor Henry V, he was the father of Frederick Barbarossa and of Bertha of Swabia, duchess of Lorraine.',
  [['El Tuerto de Staufen', 'The One-Eyed of Staufen',
   'Nació en 1090, hijo del duque Federico I de Suabia y de Inés, hija del emperador Enrique IV. Sucedió a su padre en 1105 y en 1116 fue regente de Alemania; su tío Enrique V lo consideró su sucesor y le dejó los bienes de la casa salia. Hacia 1120 se casó con Judit de Baviera, madre de Federico I del Sacro Imperio y de Berta de Suabia; tras enviudar volvió a casarse con Inés de Saarbrücken. Murió en Alzey en abril de 1147 y fue enterrado en la abadía de Walburg.',
   'He was born in 1090, the son of Duke Frederick I of Swabia and of Agnes, daughter of Emperor Henry IV. He succeeded his father in 1105 and in 1116 was regent of Germany; his uncle Henry V regarded him as his successor and left him the properties of the Salian house. Around 1120 he married Judith of Bavaria, mother of Frederick I of the Holy Roman Empire and of Bertha of Swabia; once widowed he married Agnes of Saarbrücken. He died at Alzey in April 1147 and was buried at Walburg Abbey.']]],
 ['JUDITBAVSUABIA', W('Judit de Baviera', {dinastia: 'Welf', reinos: ['Suabia', 'Baviera'], nac: 1100, nacAprox: true, muer: 1130, muerAprox: true, conyuges: ['FEDERICO2SUABIA'], aliases: ['Judith von Bayern', 'Judith of Bavaria']}),
  {name: 'Judith of Bavaria', role: 'Duchess consort of Swabia'}, 'JUD',
  'Hija del duque Enrique el Negro de Baviera, de la casa güelfa, fue duquesa de Suabia como esposa de Federico II y madre de Federico Barbarroja.',
  'The daughter of Duke Henry the Black of Bavaria, of the Welf house, she was duchess of Swabia as the wife of Frederick II and the mother of Frederick Barbarossa.',
  [['Una güelfa entre los Staufen', 'A Welf among the Staufen',
   'Hija de Enrique el Negro, duque de Baviera, y de Wulfhilda de Sajonia, la Historia Welforum la nombra la primera de sus cuatro hijas y dice que se casó con «Federico, duque de los suabos». La boda, hacia 1120, unió a las dos casas que después se disputarían el Imperio. Fue madre de Federico I del Sacro Imperio, nacido en 1122, y de Berta de Suabia, esposa de Mateo I de Lorena. Murió el 22 de febrero de 1130 o 1131 y fue enterrada en Walburg, en Alsacia.',
   'The daughter of Henry the Black, duke of Bavaria, and Wulfhild of Saxony, she is named by the Historia Welforum as the first of their four daughters, married to “Frederick, duke of the Swabians”. The marriage, around 1120, joined the two houses that would later contend for the Empire. She was the mother of Frederick I of the Holy Roman Empire, born in 1122, and of Bertha of Swabia, wife of Matthias I of Lorraine. She died on 22 February 1130 or 1131 and was buried at Walburg in Alsace.']]],
 ['KNUDLAVARD', {nombre: 'Canuto Lavard', dinastia: 'Estridsen', reinos: ['Dinamarca'], titulo: 'Duque', nac: 1096, nacAprox: true, muer: 1131, muerFecha: '1131-01-07', conyuges: ['INGEBORGKIEV'], gobiernos: [], aliases: ['Knud Lavard', 'Canute Lavard', 'San Canuto Lavard']},
  {name: 'Canute Lavard', role: 'Duke of Schleswig'}, 'KNUD',
  'Hijo del rey Erico I de Dinamarca y señor de Jutlandia del Sur, fue asesinado en 1131 por su primo Magnus; su hijo póstumo fue el rey Valdemar I.',
  'A son of King Eric I of Denmark and lord of South Jutland, he was murdered in 1131 by his cousin Magnus; his posthumous son was King Valdemar I.',
  [['El señor de Jutlandia', 'The lord of Jutland',
   'Nació en Roskilde hacia 1096, hijo legítimo del rey Erico I el Bueno. Su tío, el rey Niels, lo nombró en 1115 conde de Jutlandia del Sur (Schleswig), donde defendió la frontera frente a los eslavos y llegó a titularse rey de los abodritas. Hacia 1116 se casó con Ingeborg de Kiev, hija del gran príncipe Mstislav. El 7 de enero de 1131 lo asesinó su primo Magnus en el bosque de Haraldsted, cerca de Ringsted. Su hijo Valdemar I de Dinamarca nació días después.',
   'He was born at Roskilde around 1096, the legitimate son of King Eric I the Good. His uncle King Niels made him count of South Jutland (Schleswig) in 1115, where he defended the border against the Slavs and came to call himself king of the Obotrites. Around 1116 he married Ingeborg of Kiev, daughter of Grand Prince Mstislav. On 7 January 1131 he was murdered by his cousin Magnus in the Haraldsted forest near Ringsted. His son Valdemar I of Denmark was born days later.']]],
 ['INGEBORGKIEV', W('Ingeborg de Kiev', {dinastia: 'Rurikida', reinos: ['Dinamarca'], muer: 1131, muerAprox: true, conyuges: ['KNUDLAVARD'], aliases: ['Ingeborg Mstislavna', 'Ingeborg of Kiev']}),
  {name: 'Ingeborg of Kiev', role: 'Duchess consort of Schleswig'}, 'INGE',
  'Hija del gran príncipe Mstislav I de Kiev, se casó con Canuto Lavard y fue madre del rey Valdemar I de Dinamarca.',
  'The daughter of Grand Prince Mstislav I of Kiev, she married Canute Lavard and was the mother of King Valdemar I of Denmark.',
  [['Madre de Valdemar', 'Mother of Valdemar',
   'Hija de Mstislav I Vladímirovich, gran príncipe de Kiev, y de Cristina de Suecia, las sagas nórdicas la llaman hija de «Harald», el nombre escandinavo de su padre. Su tía materna Margarita, reina de Dinamarca, concertó su boda con Canuto Lavard hacia 1116. Una carta de 1194–1195 la nombra madre del rey Valdemar I de Dinamarca, que nació en enero de 1131, días después de la muerte de su padre. Seguía viva después de 1131.',
   'The daughter of Mstislav I Vladimirovich, grand prince of Kiev, and Christina of Sweden, she is called a daughter of “Harald”, her father’s Scandinavian name, in the Norse sagas. Her maternal aunt Margaret, queen of Denmark, arranged her marriage to Canute Lavard around 1116. A charter of 1194–1195 names her as the mother of King Valdemar I of Denmark, born in January 1131, days after his father’s death. She was still alive after 1131.']]],
 ['EDUVIGESANHALT', W('Eduviges de Anhalt', {dinastia: 'Ascania', reinos: ['Silesia'], muer: 1259, muerFecha: '1259-12-21', conyuges: ['BOLESLAO2LEGNICA'], aliases: ['Hedwig von Anhalt', 'Jadwiga anhalcka', 'Hedwig of Anhalt']}),
  {name: 'Hedwig of Anhalt', role: 'Duchess consort of Legnica'}, 'HEDW',
  'Hija del conde Enrique I de Anhalt, fue la primera esposa de Boleslao II de Legnica y madre de Enrique V de Legnica y de Bolko I de Świdnica.',
  'The daughter of Count Henry I of Anhalt, she was the first wife of Bolesław II of Legnica and the mother of Henry V of Legnica and Bolko I of Świdnica.',
  [['Una Ascania en Silesia', 'An Ascanian in Silesia',
   'La Cronica Principum Saxonie la nombra entre las hijas del conde Enrique de Anhalt y dice que se casó con «Bolizslaus dux Slesie», Boleslao II de Legnica; la boda se celebró en 1242. Fue madre de Enrique V de Legnica, nacido hacia 1248, y de Bolko I de Świdnica. Los epitafios de los duques de Silesia fechan su muerte el 21 de diciembre de 1259 y la llaman esposa del duque de Legnica e hija del conde de Anhalt; fue enterrada en la iglesia de los dominicos de Legnica.',
   'The Cronica Principum Saxonie names her among the daughters of Count Henry of Anhalt and says she married “Bolizslaus dux Slesie”, Bolesław II of Legnica; the marriage took place in 1242. She was the mother of Henry V of Legnica, born around 1248, and of Bolko I of Świdnica. The epitaphs of the dukes of Silesia date her death to 21 December 1259 and call her the wife of the duke of Legnica and daughter of the count of Anhalt; she was buried in the Dominican church at Legnica.']]],
 ['MARGARITASAJWITT', W('Margarita de Sajonia-Wittenberg', {dinastia: 'Ascania', reinos: ['Brunswick-Luneburgo'], muer: 1418, muerFecha: '1418-06-12', conyuges: ['BERN1BRUN'], aliases: ['Margareta von Sachsen-Wittenberg', 'Margaret of Saxe-Wittenberg']}),
  {name: 'Margaret of Saxe-Wittenberg', role: 'Duchess consort of Brunswick-Lüneburg'}, 'MARGW',
  'Hija del elector Wenceslao de Sajonia, fue esposa de Bernardo I de Brunswick-Luneburgo y madre de los duques Otón el Cojo y Federico II.',
  'The daughter of Elector Wenceslaus of Saxony, she was the wife of Bernard I of Brunswick-Lüneburg and the mother of Dukes Otto the Lame and Frederick II.',
  [['Dos hermanas para dos hermanos', 'Two sisters for two brothers',
   'Hija de Wenceslao, elector de Sajonia, y de Cecilia de Carrara, la crónica de Botho cuenta que los hermanos Federico y Bernardo de Brunswick se casaron con dos hijas del duque Wenceslao, y que la menor, Margarita, fue la esposa de Bernardo I de Brunswick-Luneburgo. Fue madre de Otón el Cojo y de Federico II de Brunswick-Luneburgo, que gobernaron después Luneburgo. Murió el 12 de junio de 1418 y fue enterrada en San Miguel de Luneburgo.',
   'The daughter of Wenceslaus, elector of Saxony, and Cecilia of Carrara, she is recorded by Botho’s chronicle as one of two daughters of Duke Wenceslaus married to the brothers Frederick and Bernard of Brunswick, the younger, Margaret, becoming the wife of Bernard I of Brunswick-Lüneburg. She was the mother of Otto the Lame and of Frederick II of Brunswick-Lüneburg, who later ruled Lüneburg. She died on 12 June 1418 and was buried at St Michael’s in Lüneburg.']]],
 ['ADELAIDAHABSOPAVA', W('Adelaida de Habsburgo, duquesa de Opava', {dinastia: 'Habsburgo', reinos: ['Ducado de Opava'], muer: 1313, conyuges: ['NICOLAS1OPAVA'], aliases: ['Adelheid von Habsburg', 'Adelaide of Habsburg']}),
  {name: 'Adelaide of Habsburg, Duchess of Opava', role: 'Duchess consort of Opava'}, 'ADEL',
  'Pariente del rey Rodolfo I de Habsburgo, fue esposa de Nicolás I de Opava y madre de Nicolás II; la fuente aún no ha confirmado su filiación.',
  'A relative of King Rudolf I of Habsburg, she was the wife of Nicholas I of Opava and the mother of Nicholas II; her parentage is not yet confirmed by the source.',
  [['La duquesa de Opava', 'The duchess of Opava',
   'MedLands la presenta como sobrina de Rodolfo I de Habsburgo, sin nombrar a su padre, y advierte de que aún no se ha encontrado la fuente primaria que confirme su filiación y su matrimonio. Se casó con Nicolás I de Opava, hijo ilegítimo de Otakar II de Bohemia, y tuvo tres hijos; el mayor, Nicolás II de Opava, nacido hacia 1288, recibió el ducado de manos del rey de Bohemia en 1318. Murió en 1313.',
   'MedLands presents her as a niece of Rudolf I of Habsburg, without naming her father, and notes that the primary source confirming her parentage and marriage has not yet been found. She married Nicholas I of Opava, an illegitimate son of Ottokar II of Bohemia, and had three children; the eldest, Nicholas II of Opava, born around 1288, received the duchy from the king of Bohemia in 1318. She died in 1313.']]],
 ['MAGNUS1BRUN', {nombre: 'Magnus I de Brunswick', dinastia: 'Welf', reinos: ['Brunswick-Luneburgo'], titulo: 'Duque', nac: 1304, nacAprox: true, muer: 1369, conyuges: ['SOFIABRANDBRUN'], sobrenombre: 'el Piadoso', gobiernos: [], aliases: ['Magnus der Fromme', 'Magnus I of Brunswick', 'Magnus the Pious']},
  {name: 'Magnus I of Brunswick', nickname: 'the Pious', role: 'Duke of Brunswick'}, 'MAG1',
  'Duque de Brunswick desde 1318 junto con sus hermanos y solo en Brunswick desde 1345, fue el padre de Magnus II de Brunswick-Luneburgo.',
  'Duke of Brunswick from 1318 jointly with his brothers and alone in Brunswick from 1345, he was the father of Magnus II of Brunswick-Lüneburg.',
  [['El Piadoso', 'The Pious',
   'Hijo de Alberto II el Gordo, duque de Brunswick en Gotinga y Brunswick, y de Riquilda de Werle, nació hacia 1304. Sucedió a su padre en 1318 en un gobierno común con sus hermanos Otón y Ernesto; tras la muerte de Otón, él y Ernesto se repartieron las tierras y Magnus quedó en 1345 como duque en Brunswick. Se casó con Sofía de Brandeburgo, duquesa de Brunswick, hija de Enrique I de Brandeburgo, y tuvo nueve hijos, entre ellos Magnus II de Brunswick-Luneburgo. Murió en 1369 y fue enterrado en San Miguel de Luneburgo.',
   'The son of Albert II the Fat, duke of Brunswick at Göttingen and Brunswick, and Richza of Werle, he was born around 1304. He succeeded his father in 1318, ruling jointly with his brothers Otto and Ernest; after Otto’s death he and Ernest divided their lands, and in 1345 Magnus became duke in Brunswick. He married Sophia of Brandenburg, Duchess of Brunswick, daughter of Henry I of Brandenburg, and had nine children, among them Magnus II of Brunswick-Lüneburg. He died in 1369 and was buried at St Michael’s in Lüneburg.']]],
 ['SOFIABRANDBRUN', W('Sofía de Brandeburgo, duquesa de Brunswick', {dinastia: 'Ascania', reinos: ['Brunswick-Luneburgo'], nac: 1300, muer: 1356, muerAprox: true, padre: 'ENRIQUE1BRAND', conyuges: ['MAGNUS1BRUN'], aliases: ['Sophie von Brandenburg', 'Sophia of Brandenburg, Duchess of Brunswick']}),
  {name: 'Sophia of Brandenburg, Duchess of Brunswick', role: 'Duchess consort of Brunswick'}, 'SOPHB',
  'Hija de Enrique I de Brandeburgo, el Sin Tierra, fue duquesa de Brunswick como esposa de Magnus I y madre de Magnus II.',
  'The daughter of Henry I of Brandenburg, the Landless, she was duchess of Brunswick as the wife of Magnus I and the mother of Magnus II.',
  [['Una Ascania en Brunswick', 'An Ascanian in Brunswick',
   'Nació en 1300, hija de Enrique I de Brandeburgo, llamado el Sin Tierra, y de Inés de Baviera. Se casó con Magnus I de Brunswick, con quien tuvo nueve hijos; el segundo, Magnus II de Brunswick-Luneburgo, nació hacia 1328 y llegó a gobernar Brunswick y Luneburgo. Murió hacia 1356.',
   'She was born in 1300, the daughter of Henry I of Brandenburg, called the Landless, and Agnes of Bavaria. She married Magnus I of Brunswick, with whom she had nine children; the second, Magnus II of Brunswick-Lüneburg, was born around 1328 and came to rule Brunswick and Lüneburg. She died around 1356.']]],
 ['CATALINAANHALTBRUN', W('Catalina de Anhalt, duquesa de Brunswick', {dinastia: 'Ascania', reinos: ['Brunswick-Luneburgo'], muer: 1390, muerFecha: '1390-01-30', conyuges: ['MAGNUS2BRUN'], aliases: ['Katharina von Anhalt', 'Catherine of Anhalt, Duchess of Brunswick']}),
  {name: 'Catherine of Anhalt, Duchess of Brunswick', role: 'Duchess consort of Brunswick-Lüneburg'}, 'KATH',
  'Hija del príncipe Bernardo III de Anhalt-Bernburg, fue esposa de Magnus II de Brunswick-Luneburgo y madre de los duques Bernardo I y Enrique el Clemente.',
  'The daughter of Prince Bernard III of Anhalt-Bernburg, she was the wife of Magnus II of Brunswick-Lüneburg and the mother of Dukes Bernard I and Henry the Mild.',
  [['Madre de doce hijos', 'Mother of twelve',
   'Hija de Bernardo III, príncipe de Anhalt-Bernburg, y de su segunda esposa, Matilde de Anhalt, se casó con Magnus II de Brunswick-Luneburgo, con quien tuvo doce hijos; entre ellos, Bernardo I de Brunswick-Luneburgo y Enrique el Clemente, que se repartieron después las tierras de la casa. Viuda en 1373, entre 1373 y 1374 se casó con Alberto III de Sajonia-Wittenberg, duque de Luneburgo. Murió el 30 de enero de 1390 y fue enterrada en San Miguel de Luneburgo.',
   'The daughter of Bernard III, prince of Anhalt-Bernburg, and his second wife, Matilda of Anhalt, she married Magnus II of Brunswick-Lüneburg and had twelve children with him; among them Bernard I of Brunswick-Lüneburg and Henry the Mild, who later divided the lands of the house. Widowed in 1373, she married Albert III of Saxe-Wittenberg, duke of Lüneburg, in 1373–1374. She died on 30 January 1390 and was buried at St Michael’s in Lüneburg.']]],
 ['SOFIAPOMBRUN', W('Sofía de Pomerania, duquesa de Brunswick', {dinastia: 'Grifo', reinos: ['Brunswick-Luneburgo'], muer: 1406, muerFecha: '1406-06-28', conyuges: ['ENRIQCLEMBRUN'], aliases: ['Sophie von Pommern', 'Sophia of Pomerania, Duchess of Brunswick']}),
  {name: 'Sophia of Pomerania, Duchess of Brunswick', role: 'Duchess consort of Brunswick-Lüneburg'}, 'SOPHP',
  'Hija del duque Wartislao VI de Pomerania-Wolgast, fue la primera esposa de Enrique el Clemente y madre de Guillermo I de Brunswick-Luneburgo.',
  'The daughter of Duke Wartislaw VI of Pomerania-Wolgast, she was the first wife of Henry the Mild and the mother of William I of Brunswick-Lüneburg.',
  [['La duquesa de Wolgast', 'The duchess from Wolgast',
   'Hija de Wartislao VI, duque de Pomerania-Wolgast, y de Ana de Mecklemburgo, la crónica de Botho cuenta que el duque Enrique, hijo de Magnus, se casó con «Sofía, hija del duque de Barth y Wolgast». De este matrimonio nacieron dos hijos: Catalina, que se casó con el margrave Federico de Meissen, y Guillermo I de Brunswick-Luneburgo, nacido en 1392. Murió el 28 de junio de 1406; tres años después su viudo, Enrique el Clemente, se casó con Margarita de Hesse.',
   'The daughter of Wartislaw VI, duke of Pomerania-Wolgast, and Anna of Mecklenburg, she is recorded by Botho’s chronicle as “Sophia, daughter of the duke of Barth and Wolgast”, wife of Duke Henry, son of Magnus. Two children were born of the marriage: Catherine, who married Margrave Frederick of Meissen, and William I of Brunswick-Lüneburg, born in 1392. She died on 28 June 1406; three years later her widower, Henry the Mild, married Margaret of Hesse.']]],
];

export const PEOPLE = raw.map(([id, persona, en, key, resumen, summary, parts]) => {
  const reviews = {};
  if (persona.muerFecha) reviews.death = S(key);
  if (persona.padre) reviews.father = S(key);
  if (persona.madre) reviews.mother = S(key);
  for (const s of persona.conyuges) reviews[`spouse:${s}`] = S(key);
  const page = PAGE[Q[key][0]];
  return {id, persona: {reinos: [], ...persona}, en, notesEn: {}, refs: [{titulo: `Foundation for Medieval Genealogy · MedLands, ${page[2]}`, url: MED + page[1]}], resumen, summary, parts, reviews};
});

const KEY = Object.fromEntries(raw.map(([id, , , key]) => [id, key]));
const husband = (id, wife) => ({id, add: {conyuges: [wife]}, reviews: {[`spouse:${wife}`]: S(KEY[wife])}});
const child = (id, set, key) => ({id, set, reviews: Object.fromEntries(Object.keys(set).map(k => [k === 'padre' ? 'father' : 'mother', S(key)]))});
const merge = list => [...list.reduce((m, l) => { const o = m.get(l.id) || {id: l.id};
  m.set(l.id, {...o, ...(l.set || o.set ? {set: {...o.set, ...l.set}} : {}), ...(l.add || o.add ? {add: {...o.add, ...l.add}} : {}), reviews: {...o.reviews, ...l.reviews}}); return m; }, new Map()).values()];
// Bolesław II, Bolko I y Beatriz están en el lote 988, que se aplica después de este: sus campos nuevos (cónyuge,
// madre, padre) van en src/lotes/988-ducados-silesia-opava/personas.json y aquí quedan solo sus revisiones.
const LATER = new Set(['BOLESLAO2LEGNICA', 'BOLKO1SWIDNICA', 'BEATRIZBRANDSWID']);
const reviewsOnly = l => (LATER.has(l.id) ? {id: l.id, reviews: l.reviews} : l);
export const LINKS = merge([
  child('FED1BARBARROJA', {padre: 'FEDERICO2SUABIA', madre: 'JUDITBAVSUABIA'}, 'BARB'),
  child('BERTASUABIALOR', {padre: 'FEDERICO2SUABIA', madre: 'JUDITBAVSUABIA'}, 'BERTA'),
  child('VALDEMAR1DEN', {padre: 'KNUDLAVARD', madre: 'INGEBORGKIEV'}, 'VALD'),
  husband('BOLESLAO2LEGNICA', 'EDUVIGESANHALT'), child('BOLKO1SWIDNICA', {madre: 'EDUVIGESANHALT'}, 'BOLKO'), child('ENRIQUE5LEGNICA', {madre: 'EDUVIGESANHALT'}, 'HEN5'),
  husband('BERN1BRUN', 'MARGARITASAJWITT'), child('FED2BRUNLUN', {madre: 'MARGARITASAJWITT'}, 'FRB'), child('OTTOCOJOLUN', {madre: 'MARGARITASAJWITT'}, 'OTTO'),
  husband('NICOLAS1OPAVA', 'ADELAIDAHABSOPAVA'), child('NICOLAS2OPAVA', {madre: 'ADELAIDAHABSOPAVA'}, 'NIK2'),
  child('MAGNUS2BRUN', {padre: 'MAGNUS1BRUN', madre: 'SOFIABRANDBRUN'}, 'MAG2'),
  husband('MAGNUS2BRUN', 'CATALINAANHALTBRUN'), child('BERN1BRUN', {madre: 'CATALINAANHALTBRUN'}, 'BERN'), child('ENRIQCLEMBRUN', {madre: 'CATALINAANHALTBRUN'}, 'HEIN'),
  husband('ENRIQCLEMBRUN', 'SOFIAPOMBRUN'), child('GUILL1BRUN', {madre: 'SOFIAPOMBRUN'}, 'WILH'),
  child('LUDOVICO1ETR', {madre: 'MARIAAMALIAPARMA'}, 'LUDO'),
  child('NICOLASLORENA', {madre: 'MARIABORBCALABRIA'}, 'NICL'),
  child('BEATRIZBRANDSWID', {padre: 'OTTO5BRAND'}, 'BEAT'),
].map(reviewsOnly));
