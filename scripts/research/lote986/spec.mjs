// 9.7 · The kings of Bohemia and the Piast dukes already in the tree, placed on the Polish duchies the map paints
// (Kraków, Sandomierz, Greater Poland, Sieradz-Łęczyca, Kuyavia, Pomerelia, 1200–1320), which had no ruler at all.
// Wenceslas I gains his co-kingship and Upper Lusatia, Wenceslas II the Polish duchies he held before and after his
// coronation in Gniezno, and John of Bohemia his claim to the Polish crown. Sources: MedLands (Poland, Bohemia, Silesia)
// and the ADB/NDB articles on Wenceslas I, Wenceslas II and John, quoted for every new claim.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote986/spec.mjs
const PL = ['Foundation for Medieval Genealogy · MedLands, Poland', 'https://fmg.ac/Projects/MedLands/POLAND.htm'];
const BO = ['Foundation for Medieval Genealogy · MedLands, Bohemia', 'https://fmg.ac/Projects/MedLands/BOHEMIA.htm'];
const SI = ['Foundation for Medieval Genealogy · MedLands, Silesia', 'https://fmg.ac/Projects/MedLands/SILESIA.htm'];
const W1 = ['Adolf Bachmann · Wenzel I., König von Böhmen · ADB 41 (1896)', 'https://www.deutsche-biographie.de/sfz75093.html#adbcontent'];
const W2 = ['Adolf Bachmann · Wenzel II., König von Böhmen und Polen · ADB 41 (1896)', 'https://www.deutsche-biographie.de/sfz41769.html#adbcontent'];
const JO = ['Ferdinand Seibt · Johann von Luxemburg · NDB 10 (1974) y ADB 14 (1881)', 'https://www.deutsche-biographie.de/sfz70260.html'];
// MedLands is quoted in English and the ADB/NDB in German, in both languages.
const cite = ([title, url], label) => (...quotes) => ({title, url, locator: `${label}: ` + quotes.map(q => `«${q}»`).join(' … '),
  locatorEn: `${label}: ` + quotes.map(q => `“${q}”`).join(' … ')});
const pl = cite(PL, 'MedLands'), bo = cite(BO, 'MedLands'), si = cite(SI, 'MedLands'), w1 = cite(W1, 'ADB'), w2 = cite(W2, 'ADB'), jo = cite(JO, 'NDB/ADB');
const J = 'juliano';
const CR = 'Ducado de Cracovia', SA = 'Ducado de Sandomierz', GP = 'Ducado de Gran Polonia', SL = 'Ducados de Sieradz y Łęczyca',
  CU = 'Ducado de Cuyavia', PO = 'Pomerelia';
// Pomerelia is ranked as a government; its dukes keep the ducal title through titulosDeGobierno (as Masovia).
const duke = (territorio, desde, hasta, nota, extra = {}) => ({territorio, desde, hasta, titulo: 'Duque', clase: territorio === PO ? 'gobierno' : 'ducado', condicion: 'efectivo', nota,
  ...(extra.desdeFecha || extra.hastaFecha ? {calendarioFechas: J} : {}), ...extra});
const co = (territorio, desde, hasta, nota, extra = {}) => duke(territorio, desde, hasta, nota, {condicion: 'corregente', ...extra});
const key = g => `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`;
const notes = (govs, en) => Object.fromEntries(govs.map((g, i) => [g.nota, en[i]]).filter(([es]) => es));

export const LOTE = {carpeta: '986-coronas-bohemia-polonia', titulo: 'Reyes de Bohemia y duques de Polonia en sus territorios (1198–1346)',
  grupoFuentes: 'Coronas de Bohemia y Polonia', revisado: '2026-12-17'};

// ── Existing governments, kept as they are ────────────────────────────────────
const KEEP = {
  OTAK1: [{territorio: 'Bohemia', desde: 1198, hasta: 1230, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo'},
    {territorio: 'Moravia', desde: 1223, hasta: 1223, titulo: 'Príncipe', clase: 'principado', condicion: 'efectivo', nota: 'Título princeps Moraviae documentado en 1223 durante la administración regia posterior a Vladislav Enrique.'}],
  WEN1: [{territorio: 'Bohemia', desde: 1230, hasta: 1253, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo'}],
  WEN2: [{territorio: 'Bohemia', desde: 1278, hasta: 1305, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo'},
    {territorio: 'Moravia', desde: 1283, hasta: 1305, titulo: 'Margrave', clase: 'margraviato', condicion: 'efectivo', nota: 'Los reyes de Bohemia gobernaron Moravia directamente entre 1283 y 1334, sin otorgarla a un margrave propio.'},
    {territorio: 'Polonia', desde: 1300, hasta: 1305, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo'}],
  JUAN1B: [{territorio: 'Bohemia', desde: 1310, hasta: 1346, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo'},
    {territorio: 'Moravia', desde: 1311, hasta: 1334, titulo: 'Margrave', clase: 'margraviato', condicion: 'efectivo', nota: 'Los reyes de Bohemia gobernaron Moravia directamente entre 1283 y 1334, sin otorgarla a un margrave propio.'},
    {territorio: 'Luxemburgo', desde: 1313, hasta: 1346, titulo: 'Conde', clase: 'condado', condicion: 'efectivo'},
    {territorio: 'Silesia', desde: 1335, hasta: 1346, titulo: 'Soberano', clase: 'gobierno', condicion: 'efectivo', ambito: 'Soberanía superior de la Corona de Bohemia sobre los ducados silesianos; no propiedad ducal directa', nota: 'Los príncipes feudatarios y el obispo de Nysa conservan gobiernos propios. La superficie representa soberanía superior; Schweidnitz-Jauer se incorpora en 1392. Gran Polonia, Lusacia y Glatz quedan fuera. No se deriva del cargo imperial.'},
    {territorio: 'Alta Lusacia', desde: 1319, hasta: 1346, titulo: 'Soberano', clase: 'gobierno', condicion: 'efectivo', nota: 'Bautzen desde 1319 y Görlitz desde 1329. Los estamentos y las Seis Ciudades conservan su autonomía. Cedida al elector de Sajonia en la paz de Praga de 1635.'}],
  PREM2: [{territorio: 'Polonia', desde: 1295, hasta: 1296, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo'}],
  LADI1: [{territorio: 'Polonia', desde: 1320, hasta: 1333, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo'}],
  KONRAD1MAZ: [{territorio: 'Mazovia', desde: 1202, hasta: 1247, titulo: 'Duque', clase: 'gobierno', condicion: 'efectivo', nota: 'Hereda Mazovia y Cuyavia en 1202 a la muerte de su hermano Boleslao; en 1229 toma también Cracovia. Muere el 31 de agosto de 1247.', calendarioFechas: 'juliano', hastaFecha: '1247-08-31'}],
  BOLESLAO1MAZ: [{territorio: 'Mazovia', desde: 1234, hasta: 1247, titulo: 'Duque', clase: 'gobierno', condicion: 'corregente', nota: 'Su padre le confía Mazovia en 1234, mientras él disputa Cracovia; en 1241 los documentos lo llaman «Bolezlao Mazovie».'},
    {territorio: 'Mazovia', desde: 1247, hasta: 1248, titulo: 'Duque', clase: 'gobierno', condicion: 'efectivo', nota: 'Gobierna solo tras la muerte de su padre (31 de agosto de 1247) y muere en 1248, sin hijos.'}],
};

// ── New governments ──────────────────────────────────────────────────────────
const NEW = {
  OTAK1: [{territorio: 'Alta Lusacia', desde: 1198, hasta: 1230, titulo: 'Soberano', clase: 'gobierno', condicion: 'efectivo',
    nota: 'La tierra de Budissin (Bautzen), la futura Alta Lusacia, la conservan en su mano los reyes de Bohemia hasta que Wenceslao I la cede como dote a Brandeburgo.'}],
  WEN1: [
    {territorio: 'Bohemia', desde: 1228, hasta: 1230, titulo: 'Rey', clase: 'reinado', condicion: 'corregente', desdeFecha: '1228-02-06', calendarioFechas: J,
      nota: 'Coronado rey asociado de Bohemia el 6 de febrero de 1228, en vida de su padre, Otakar I.'},
    {territorio: 'Alta Lusacia', desde: 1230, hasta: 1253, titulo: 'Soberano', clase: 'gobierno', condicion: 'efectivo',
      nota: 'Conserva en su mano la tierra de Budissin (Bautzen), la futura Alta Lusacia, hasta que la cede como dote al margrave de Brandeburgo; desde 1253 el mapa la muestra bajo los ascanios.'},
  ],
  WEN2: [
    duke(CR, 1291, 1305, 'Obtiene en 1291 que Premislao II renuncie a Cracovia y la ciudad lo acepta como duque; Ladislao el Breve, capturado, también renuncia. Desde 1300 la gobierna como rey de Polonia, hasta su muerte el 21 de junio de 1305.', {hastaFecha: '1305-06-21'}),
    duke(SA, 1292, 1305, 'Domina Sandomierz desde 1292, junto con Cracovia: la Pequeña Polonia queda bajo la corona bohemia hasta su muerte el 21 de junio de 1305.', {hastaFecha: '1305-06-21'}),
    duke(GP, 1300, 1305, 'Ocupa Gran Polonia a comienzos de 1300 y la gobierna como rey de Polonia tras su coronación en Gniezno en septiembre; muere el 21 de junio de 1305.', {hastaFecha: '1305-06-21'}),
    duke(PO, 1300, 1305, 'Ocupa Pomerelia (Gdańsk) a comienzos de 1300, al expulsar a Ladislao el Breve, y la gobierna como rey de Polonia hasta su muerte en 1305.', {hastaFecha: '1305-06-21'}),
    duke(CU, 1300, 1305, 'Ocupa Cuyavia a comienzos de 1300 y obliga a Ladislao el Breve a exiliarse; los duques de Inowrocław la tienen como vasallos suyos hasta 1305.', {hastaFecha: '1305-06-21'}),
    duke(SL, 1300, 1305, 'Con el exilio de Ladislao el Breve en 1300 también Sieradz y Łęczyca pasan al rey de Bohemia y Polonia, hasta que Ladislao vuelve en 1304–1305.', {hastaFecha: '1305-06-21'}),
  ],
  JUAN1B: [{territorio: 'Polonia', desde: 1310, hasta: 1335, titulo: 'Rey', clase: 'reinado', condicion: 'pretensión',
    nota: 'Hereda de los Přemysl la pretensión a la corona polaca y se titula rey de Polonia frente a Ladislao el Breve y Casimiro III; renuncia en 1335 (congreso de Trenčín y Visegrado) a cambio del reconocimiento de su soberanía sobre Silesia.'}],
  PREM2: [
    duke(GP, 1279, 1295, 'Duque de Poznań desde antes de 1277 y de toda Gran Polonia desde la muerte de su tío Boleslao el Piadoso en 1279; en 1295 se corona rey.'),
    duke(CR, 1290, 1291, 'Enrique IV Probus lo designa su sucesor en Cracovia en 1290 y se titula «duque de Polonia y Cracovia»; en 1291 renuncia a favor de Wenceslao II.'),
    duke(PO, 1294, 1295, 'Hereda Pomerelia en 1294 a la muerte del duque Mestwin II, el último de los samboridas; en 1295 se corona rey de Polonia.'),
  ],
  LADI1: [
    co(CU, 1267, 1300, 'Hereda niño en 1267 la Cuyavia meridional, con Brześć y Dobrzyń; su medio hermano Ziemomysł y sus hijos gobiernan la septentrional, con Inowrocław. Exiliado por Wenceslao II a comienzos de 1300.'),
    duke(SL, 1288, 1300, 'Hereda Sieradz en 1288 a la muerte sin hijos de su medio hermano Leszek el Negro; lo pierde con el exilio de 1300.'),
    duke(GP, 1296, 1300, 'Los nobles de Gran Polonia lo reconocen en 1296 como sucesor de Premislao II; Wenceslao II lo expulsa a comienzos de 1300.'),
    duke(PO, 1296, 1300, 'Reconocido en 1296 como sucesor de Premislao II también en Pomerelia, que este había heredado de Mestwin II; la pierde en 1300.'),
    co(CU, 1304, 1320, 'Vuelve en septiembre de 1304 con tropas húngaras y recupera sus tierras de Cuyavia, que conserva hasta su coronación en 1320.'),
    duke(SL, 1304, 1320, 'Recupera Sieradz y Łęczyca tras su vuelta de 1304; en 1320 se integran en el reino restaurado.'),
    duke(SA, 1305, 1320, 'Duque de Sandomierz desde 1305, al morir Wenceslao II; en 1320 se integra en el reino restaurado.'),
    duke(CR, 1306, 1320, 'Toma Cracovia en 1306; sofoca en 1311–1312 la rebelión que pretendía devolverla a Bohemia y es coronado rey en su catedral el 20 de enero de 1320.', {hastaFecha: '1320-01-20'}),
    duke(PO, 1306, 1308, 'Recupera Pomerelia tras la muerte de Wenceslao III; la rebelión de Gdańsk y la invasión de Brandeburgo de 1308 terminan con la ocupación de la Orden Teutónica.'),
    duke(GP, 1314, 1320, 'En 1314 expulsa de Gran Polonia a los hijos de Enrique de Głogów y desde 1315 se titula «duque de toda Gran Polonia».'),
  ],
  KONRAD1MAZ: [
    duke(SL, 1202, 1247, 'Recibe en 1202 Sieradz y Łęczyca con Mazovia y Cuyavia; en 1241 se titula aún «duque de Cracovia y Łęczyca». Muere el 31 de agosto de 1247.', {hastaFecha: '1247-08-31'}),
    duke(CR, 1229, 1231, 'Conquista Cracovia en 1229 y llega a capturar a Enrique el Barbudo de Silesia; tras la muerte de Ladislao Laskonogi en 1231, el silesio se hace con Cracovia.'),
    duke(CR, 1241, 1243, 'Vuelve a Cracovia tras la muerte de Enrique el Piadoso ante los mongoles (1241); en 1243 se la arrebata su sobrino Boleslao V.'),
  ],
  BOLESLAO1MAZ: [
    duke(SA, 1230, 1232, 'Su padre lo hace duque de Sandomierz de 1230 a 1232, mientras disputa Cracovia.'),
    co(SL, 1233, 1234, 'Su padre le confía Sieradz en 1233–1234, antes de darle Mazovia.'),
  ],
  ODONIC: [duke(GP, 1229, 1239, 'Duque de Kalisz desde 1194 y de Poznań desde 1227; en 1229 se hace con Gran Polonia frente a su tío Ladislao Laskonogi. Muere el 5 de junio de 1239.', {hastaFecha: '1239-06-05'})],
  PREM1: [duke(GP, 1239, 1257, 'Hereda Gran Polonia en 1239 con su hermano Boleslao; desde 1247 gobierna Poznań y desde 1250 también Gniezno, y muere en 1257.')],
  BOLESL: [
    co(GP, 1247, 1257, 'Recibe en 1247 la parte de Kalisz, mientras su hermano Premislao gobierna Poznań; desde 1249–1250 tiene también Gniezno.'),
    duke(GP, 1257, 1279, 'Reúne toda Gran Polonia en 1257 a la muerte de su hermano; muere el 13 de abril de 1279 y deja el ducado a su sobrino Premislao II.', {hastaFecha: '1279-04-13'}),
  ],
  CASIM1KUY: [
    duke(CU, 1233, 1267, 'Recibe Cuyavia de su padre hacia 1233, como ducado separado de Mazovia; muere el 14 de noviembre de 1267 y la reparten sus hijos.', {hastaFecha: '1267-11-14'}),
    duke(SL, 1247, 1267, 'Hereda Sieradz y Łęczyca a la muerte de su padre en 1247; en 1261 se titula aún «duque de Łęczyca y Cuyavia». Le sucede su hijo Leszek el Negro.', {hastaFecha: '1267-11-14'}),
  ],
  ZIEMOMYSLKUY: [co(CU, 1267, 1287, 'Hereda en 1267 la Cuyavia septentrional, con sede en Inowrocław, mientras su medio hermano Ladislao el Breve recibe la meridional; muere en 1287.')],
  BOLESLAO5CRAC: [
    duke(CR, 1243, 1279, 'Hijo de Leszek el Blanco, recupera en 1243 el ducado de Cracovia de su padre; muere sin hijos el 7 de diciembre de 1279.', {hastaFecha: '1279-12-07'}),
    duke(SA, 1243, 1279, 'Duque de Cracovia y Sandomierz desde 1243, como se titula en sus diplomas; muere el 7 de diciembre de 1279.', {hastaFecha: '1279-12-07'}),
  ],
  ENRIQUE2SIL: [
    duke(CR, 1238, 1241, 'Sucede a su padre, Enrique el Barbudo, en 1238 en Silesia, Cracovia y Gran Polonia; muere en la batalla de Legnica contra los mongoles el 9 de abril de 1241.', {hastaFecha: '1241-04-09'}),
    co(GP, 1238, 1241, 'Hereda en 1238 la parte de Gran Polonia que dominaba su padre, frente a Ladislao Odonic y sus hijos; muere en Legnica en 1241.', {hastaFecha: '1241-04-09'}),
  ],
};
const EN = {
  OTAK1: ['The land of Budissin (Bautzen), later Upper Lusatia, is kept in the kings’ own hands until Wenceslas I gives it to Brandenburg as a dowry.'],
  WEN1: ['Crowned associate King of Bohemia on 6 February 1228, in the lifetime of his father, Ottokar I.',
    'Keeps the land of Budissin (Bautzen), later Upper Lusatia, in his own hands until he gives it to the Margrave of Brandenburg as a dowry; from 1253 the map shows it under the Ascanians.'],
  WEN2: ['In 1291 he obtains Przemysł II’s renunciation of Kraków and the city accepts him as duke; Władysław the Short, taken prisoner, renounces as well. From 1300 he rules it as King of Poland, until his death on 21 June 1305.',
    'Holds Sandomierz from 1292, with Kraków: Lesser Poland stays under the Bohemian crown until his death on 21 June 1305.',
    'Occupies Greater Poland in early 1300 and rules it as King of Poland after his coronation in Gniezno that September; dies on 21 June 1305.',
    'Occupies Pomerelia (Gdańsk) in early 1300, driving out Władysław the Short, and rules it as King of Poland until his death in 1305.',
    'Occupies Kuyavia in early 1300 and forces Władysław the Short into exile; the dukes of Inowrocław hold it as his vassals until 1305.',
    'With Władysław the Short’s exile in 1300, Sieradz and Łęczyca also pass to the King of Bohemia and Poland, until Władysław returns in 1304–1305.'],
  JUAN1B: ['Inherits the Přemyslid claim to the Polish crown and styles himself King of Poland against Władysław the Short and Casimir III; he renounces it in 1335 (congress of Trenčín and Visegrád) in return for recognition of his sovereignty over Silesia.'],
  PREM2: ['Duke of Poznań before 1277 and of all Greater Poland from the death of his uncle Bolesław the Pious in 1279; crowned king in 1295.',
    'Henry IV Probus names him his successor in Kraków in 1290 and he styles himself “Duke of Poland and Kraków”; in 1291 he renounces it in favour of Wenceslas II.',
    'Inherits Pomerelia in 1294 on the death of Duke Mestwin II, the last of the Samborides; crowned King of Poland in 1295.'],
  LADI1: ['Inherits southern Kuyavia, with Brześć and Dobrzyń, as a child in 1267; his half-brother Ziemomysł and his sons rule the north, with Inowrocław. Driven into exile by Wenceslas II in early 1300.',
    'Inherits Sieradz in 1288 on the childless death of his half-brother Leszek the Black; loses it with his exile in 1300.',
    'The nobles of Greater Poland recognise him in 1296 as the successor of Przemysł II; Wenceslas II drives him out in early 1300.',
    'Recognised in 1296 as Przemysł II’s successor in Pomerelia too, which Przemysł had inherited from Mestwin II; he loses it in 1300.',
    'Returns in September 1304 with Hungarian troops and recovers his Kuyavian lands, which he keeps until his coronation in 1320.',
    'Recovers Sieradz and Łęczyca after his return in 1304; in 1320 they become part of the restored kingdom.',
    'Duke of Sandomierz from 1305, on the death of Wenceslas II; in 1320 it becomes part of the restored kingdom.',
    'Takes Kraków in 1306; crushes the rebellion of 1311–1312 that sought to return it to Bohemia and is crowned king in its cathedral on 20 January 1320.',
    'Recovers Pomerelia after the death of Wenceslas III; the rebellion of Gdańsk and the Brandenburg invasion of 1308 end with its occupation by the Teutonic Order.',
    'In 1314 he drives the sons of Henry of Głogów out of Greater Poland and from 1315 styles himself “Duke of all Greater Poland”.'],
  KONRAD1MAZ: ['Receives Sieradz and Łęczyca in 1202 with Masovia and Kuyavia; in 1241 he still styles himself “Duke of Kraków and Łęczyca”. Dies on 31 August 1247.',
    'Conquers Kraków in 1229 and even captures Henry the Bearded of Silesia; after the death of Władysław Spindleshanks in 1231 the Silesian takes Kraków.',
    'Returns to Kraków after the death of Henry the Pious fighting the Mongols (1241); in 1243 his nephew Bolesław V takes it from him.'],
  BOLESLAO1MAZ: ['His father makes him Duke of Sandomierz from 1230 to 1232, while he contends for Kraków.',
    'His father entrusts Sieradz to him in 1233–1234, before giving him Masovia.'],
  ODONIC: ['Duke of Kalisz from 1194 and of Poznań from 1227; in 1229 he takes Greater Poland from his uncle Władysław Spindleshanks. Dies on 5 June 1239.'],
  PREM1: ['Inherits Greater Poland in 1239 with his brother Bolesław; from 1247 he rules Poznań and from 1250 Gniezno as well, and dies in 1257.'],
  BOLESL: ['Receives the Kalisz share in 1247, while his brother Przemysł rules Poznań; from 1249–1250 he also holds Gniezno.',
    'Reunites all Greater Poland in 1257 on his brother’s death; dies on 13 April 1279 and leaves the duchy to his nephew Przemysł II.'],
  CASIM1KUY: ['Receives Kuyavia from his father around 1233, as a duchy separate from Masovia; dies on 14 November 1267 and his sons divide it.',
    'Inherits Sieradz and Łęczyca on his father’s death in 1247; in 1261 he still styles himself “Duke of Łęczyca and Kuyavia”. His son Leszek the Black succeeds him.'],
  ZIEMOMYSLKUY: ['Inherits northern Kuyavia in 1267, ruling from Inowrocław, while his half-brother Władysław the Short receives the south; dies in 1287.'],
  BOLESLAO5CRAC: ['A son of Leszek the White, he recovers his father’s duchy of Kraków in 1243; dies childless on 7 December 1279.',
    'Duke of Kraków and Sandomierz from 1243, as his charters style him; dies on 7 December 1279.'],
  ENRIQUE2SIL: ['Succeeds his father, Henry the Bearded, in 1238 in Silesia, Kraków and Greater Poland; killed at the battle of Legnica against the Mongols on 9 April 1241.',
    'Inherits in 1238 the part of Greater Poland his father held, against Władysław Odonic and his sons; killed at Legnica in 1241.'],
};

// ── Sources for each new government ──────────────────────────────────────────
const SRC = {
  OTAK1: [[w1('Die Lausitz behielten die Könige ohnehin in der eigenen Hand', 'der ihm Böhmen und Mähren hinterließ, nachdem er die Lausitz als Mitgift seiner Tochter an Brandenburg gegeben')]],
  WEN1: [[bo('He was crowned associate King of Bohemia 6 Feb 1228. He succeeded his father in 1230 as WENZEL I King of Bohemia')],
    [w1('Die Lausitz behielten die Könige ohnehin in der eigenen Hand', 'der ihm Böhmen und Mähren hinterließ, nachdem er die Lausitz als Mitgift seiner Tochter an Brandenburg gegeben')]],
  WEN2: [
    [bo('obtained from Przemysł II Prince of Greater Poland his renunciation of claims to the duchy of Krakow in 1291', 'He was accepted by the population as Duke of Krakow and Sandomir, and captured Wladysław “Lokietek” and forced him to renounce his claims to the duchy', '17 Sep 1271-21 Jun 1305'), w2('die böhmische Herrschaft über Kleinpolen (Krakau und Sandomir, 1292)')],
    [w2('die böhmische Herrschaft über Kleinpolen (Krakau und Sandomir, 1292)', 'Theile Polens, die sich seit 1291, 1292 bei Böhmen befanden'), bo('He was accepted by the population as Duke of Krakow and Sandomir', '17 Sep 1271-21 Jun 1305')],
    [bo('In early 1300, he occupied Greater Poland, Pomorze and Kujavia', 'he was crowned at Gniezno in Sep 1300 as WACLAW King of Poland', '17 Sep 1271-21 Jun 1305')],
    [bo('In early 1300, he occupied Greater Poland, Pomorze and Kujavia, forcing Wladysław “Lokietek” into exile', '17 Sep 1271-21 Jun 1305')],
    [bo('In early 1300, he occupied Greater Poland, Pomorze and Kujavia, forcing Wladysław “Lokietek” into exile'), pl('He was forced into exile in early 1300 after King Václav occupied Greater Poland, Pomorze and Kujavia and was crowned King of Poland in Sep 1300')],
    [pl('He was forced into exile in early 1300 after King Václav occupied Greater Poland, Pomorze and Kujavia', 'returned to Poland in Sep 1304 and captured Krakow in 1306. By this time, he had reasserted control over all of Poland except Greater Poland and Silesia')],
  ],
  JUAN1B: [[jo('Dazu übernahm J. auch die außenpolitischen Ansprüche der Přemysliden auf die Krone von Polen', 'als er schließlich 1335 im slowak. Trentschin mit dem Polenkönig Frieden schloß … endgültig auf poln. Thronansprüche verzichtete', 'auch trug er den Titel König von Polen seit dieser Zeit nicht mehr')]],
  PREM2: [
    [pl('He succeeded before 1277 as Prince of Poznan. Prince of Greater Poland 1279', 'He was crowned 26 Jun 1295 in Gniezno cathedral as PRZEMYSŁ II King of Poland'), pl('The Annales Cracovienses Compilati record the deaths in 1279 of “Boleslaus dux maioris Polonie”')],
    [pl('Heinrich IV “Probus” Duke of Breslau, Prince of Krakow appointed Przemysł his successor in Little Poland in 1290', '“Premizlius Dux Polonie et Cracouie” donated property to the deacon of Krakow by charter dated 24 Aug 1290'), bo('obtained from Przemysł II Prince of Greater Poland his renunciation of claims to the duchy of Krakow in 1291')],
    [pl('He succeeded as Duke of Pomorze [Pommerellen] after the death in 1294 of Mszczuj [Mestwin] II Duke of Pomorze', 'He was crowned 26 Jun 1295 in Gniezno cathedral')],
  ],
  LADI1: [
    [pl('He succeeded his father in 1267 as WŁADYSŁAW Prince of southern Kujavia, Brześć and Dobrzyń', 'He succeeded his father in 1267 as ZIEMOMYSŁ Prince of northern Kujavia, based at Inowrocław', 'He was forced into exile in early 1300')],
    [pl('On the death without heirs in 1288 of his half-brother Leszek, Wladysław inherited Sieradz', 'He was forced into exile in early 1300')],
    [pl('He was recognised by the nobles of Greater Poland as the successor of Przemysł II King of Poland in 1296', 'He was forced into exile in early 1300 after King Václav occupied Greater Poland, Pomorze and Kujavia')],
    [pl('Wladysław “Lokietek” who had been recognised as successor to Przemysł II King of Poland (who had inherited Pomorze from Mszczuj II Duke of Pomorze in 1294)', 'He was forced into exile in early 1300 after King Václav occupied Greater Poland, Pomorze and Kujavia')],
    [pl('Prince Wladysław, supported by Hungarian troops, returned to Poland in Sep 1304', 'he had reasserted control over all of Poland except Greater Poland and Silesia', 'He was crowned in Wawel Cathedral at Kraków 20 Jan 1320')],
    [pl('returned to Poland in Sep 1304 and captured Krakow in 1306. By this time, he had reasserted control over all of Poland except Greater Poland and Silesia')],
    [pl('Prince of Krakow and Sandomir in 1305 and Prince of Greater Poland in 1314. He was crowned in 1320')],
    [pl('captured Krakow in 1306', 'In 1311, Krakow rebelled with the aim of restoring Bohemian rule, but by summer 1312 the rebellion was crushed', 'he was crowned in Wawel Cathedral at Kraków 20 Jan 1320 as WŁADYSŁAW I “Łokietek/the Short” King of Poland')],
    [pl('After the rebellion of Gdańsk in 1308, and the Askanian invasion of Pomorze, Prince Wladyslaw enlisted the help of the Teutonic Knights who, after lifting the siege, occupied the town and by end 1311 had captured eastern Pomorze for themselves')],
    [pl('By 1314, Wladysław succeeded in expelling the sons of Heinrich I Duke of Glogau from Greater Poland, and by 1315 he styled himself “Duke of all Greater Poland”')],
  ],
  KONRAD1MAZ: [
    [pl('He succeeded in 1202 as KONRAD I Prince of Mazovia, Kujavia, Sieradz and Łęczyca', '“Conradus Cracovie et Lancicie Dux cum filiis nostris” … by charter dated 10 Nov 1241', 'The Annales Cracovienses Compilati record the death in 1247 of “dux Conradus Mazoviensis”')],
    [pl('including the conquest of Krakow in 1229'), si('The Annales Capituli Cracoviensis record that in 1229 “Henricus dux Zlesie captus est a duce Cunrado”', 'After the death in 1231 of his cousin Władysław III “Laskonogi/Thinboned”, Heinrich attempted to establish control over Greater Poland and Krakow')],
    [pl('“Conradus Cracovie et Lancicie Dux cum filiis nostris Bolezlao Mazovie, Kazimiro Cujavie Ducibus et Duce Semovitho” donated property to Sulejovia by charter dated 10 Nov 1241', 'He succeeded in 1243 as BOLESŁAW V “Wstydliwy/the Modest” Prince of Krakow and Sandomir')],
  ],
  BOLESLAO1MAZ: [[pl('He succeeded 1230-1232 as BOLESŁAW I Prince of Sandomir, 1233-34 Prince of Sieradz, 1234 Prince of Mazovia')],
    [pl('He succeeded 1230-1232 as BOLESŁAW I Prince of Sandomir, 1233-34 Prince of Sieradz, 1234 Prince of Mazovia')]],
  ODONIC: [[pl('He succeeded in 1194 as Prince of Kalisch. Prince of Poznan 1227', 'Prince of Greater Poland 1229', 'WŁADYSŁAW of Poland, son of ODON Prince of Posen and Kalisch … ([1190]-5 Jun 1239)')]],
  PREM1: [[pl('“Premisl et Boleslaus Duces Majoris Polonie” confirmed the rights of the monastery of Lubyn by charter dated 30 Apr 1242', 'He succeeded in 1247 as PRZEMYSŁ I Prince of Poznan. Prince of Kalisch 1249-1253. Prince of Gnesen/Gniezien 1250')]],
  BOLESL: [[pl('He succeeded in 1247 as BOLESŁAW “Poboźny/the Pious” Prince of Kalisch, until 1249 and 1253. Prince of Gnesen 1249/50 and Prince of Greater Poland 1257')],
    [pl('Prince of Greater Poland 1257', 'The Annales Polonorum record the death “1279 VII Id Apr” of “Bolezlaus Polonie qui habebat uxorem Ioheleth, filiam Bele regis Ungarorum”', 'He succeeded before 1277 as Prince of Poznan. Prince of Greater Poland 1279')]],
  CASIM1KUY: [[pl('He succeeded in [1233] as KAZIMIERZ I Prince of Kujavia', 'KAZIMIERZ ([1211]-14 Nov 1267)', 'He succeeded his father in 1267 as ZIEMOMYSŁ Prince of northern Kujavia')],
    [pl('He succeeded in [1233] as KAZIMIERZ I Prince of Kujavia, 1247-1260 Prince of Łęczyca and Sieradz', '“Kazimirus Dux Lancicie et Cujavie” granted rights to the monastery of Sulejovie … by charter dated 6 Feb 1261', 'He succeeded his father in 1267 as LESZEK II “Czarny/the Black” Prince of Sieradz and Łęczyca')]],
  ZIEMOMYSLKUY: [[pl('He succeeded his father in 1267 as ZIEMOMYSŁ Prince of northern Kujavia, based at Inowrocław', 'The Annales Polonorum record the death in 1287 of “Semovitus dux Cuyavie”')]],
  BOLESLAO5CRAC: [[pl('He succeeded in 1243 as BOLESŁAW V “Wstydliwy/the Modest” Prince of Krakow and Sandomir', 'BOLESŁAW (21 Jun 1226-7 Dec 1279)', 'The Chronica principum Polonie name “Boleslaum, Cracovie et Sandomirie ducem et Salomeam sanctam reginam” as the children of “Lesko albus dictus”')],
    [pl('“Bolezlaus filius Lestconis Dux Cracovie et Sudomirie” donated property to Wachock monastery by charter dated 25 Jul 1249', 'BOLESŁAW (21 Jun 1226-7 Dec 1279)')]],
  ENRIQUE2SIL: [[si('He succeeded his father in 1238 as HEINRICH II Duke of Lower Silesia, Krakow and Greater Poland', 'killed in battle near Liegnitz 9 Apr 1241')],
    [si('He succeeded his father in 1238 as HEINRICH II Duke of Lower Silesia, Krakow and Greater Poland', 'killed in battle near Liegnitz 9 Apr 1241')]],
};

// Territories each person is filed under (reinos) gain the duchies they now rule.
const REALMS = {
  JUAN1B: ['Bohemia', 'Luxemburgo', 'Silesia', 'Moravia', 'Alta Lusacia', 'Polonia'],
  WEN1: ['Bohemia', 'Alta Lusacia'], OTAK1: ['Bohemia', 'Moravia', 'Alta Lusacia'],
  WEN2: ['Bohemia', 'Polonia', 'Moravia', CR, SA, GP, PO, CU, SL],
  PREM2: ['Polonia', GP, CR, PO], LADI1: ['Polonia', CU, SL, GP, PO, SA, CR],
  KONRAD1MAZ: ['Mazovia', 'Polonia', SL, CR], BOLESLAO1MAZ: ['Mazovia', SA, SL],
  ODONIC: [GP], PREM1: [GP], BOLESL: [GP], CASIM1KUY: [CU, SL], ZIEMOMYSLKUY: [CU], BOLESLAO5CRAC: [CR, SA], ENRIQUE2SIL: ['Silesia', CR, GP],
};

// The map group of kingdomMaps.js ('coronas-bohemia-polonia-exterior') shows its note in the English profiles.
const GROUP_NOTE = {'Dominios de Wenceslao II y Wenceslao III: Bohemia y Moravia, los ducados de Cracovia y Sandomierz desde 1291–1292 y, tras la coronación en Gniezno de 1300, el reino de Polonia. Cada corona conserva su título e instituciones; la unión termina con el asesinato de Wenceslao III en 1306.':
  'The lands of Wenceslas II and Wenceslas III: Bohemia and Moravia, the duchies of Kraków and Sandomierz from 1291–1292 and, after the coronation in Gniezno in 1300, the Kingdom of Poland. Each crown keeps its title and institutions; the union ends with the murder of Wenceslas III in 1306.'};
export const PEOPLE = [];
export const LINKS = Object.keys(NEW).map(id => {
  const added = NEW[id], gobiernos = [...(KEEP[id] || []), ...added];
  if (SRC[id].length !== added.length || EN[id].length !== added.length) throw new Error(`Fuentes o traducciones incompletas: ${id}`);
  return {id, set: {gobiernos, ...(REALMS[id] ? {reinos: REALMS[id]} : {})}, notesEn: {...notes(added, EN[id]), ...(id === 'WEN2' ? GROUP_NOTE : {})},
    reviews: Object.fromEntries(added.map((g, i) => [key(g), SRC[id][i]]))};
});
