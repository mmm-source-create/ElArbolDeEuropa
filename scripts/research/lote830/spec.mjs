// V12 · The founder knights of the Garter painted in William Bruges's Garter Book who still had no card, with the
// parents of Hugh Courtenay and the daughter of John Mohun, who tie them to the Bohun and Montagu families.
// Sources: G. F. Beltz, Memorials of the Order of the Garter (1841), British History Online and MedLands (fmg.ac).
//   node scripts/research/aplicar-lote.mjs scripts/research/lote830/spec.mjs
const BELTZ = {title: 'G. F. Beltz, Memorials of the Most Noble Order of the Garter (Londres, 1841)', url: 'https://archive.org/stream/memorialsofmostn00beltuoft/memorialsofmostn00beltuoft_djvu.txt'};
const BHO = (label, path) => ({title: 'British History Online · ' + label, url: 'https://www.british-history.ac.uk/' + path});
const ML = (label, page) => ({title: 'Foundation for Medieval Genealogy · MedLands, ' + label, url: 'https://fmg.ac/Projects/MedLands/' + page});
const EN1 = ML('English nobility medieval (Salisbury y otros condados)', 'ENGLISH%20NOBILITY%20MEDIEVAL1.htm');
const EN0 = ML('English nobility medieval (condados ingleses)', 'ENGLISH%20NOBILITY%20MEDIEVAL.htm');
const BNF = {title: 'Bibliothèque nationale de France · Grailly, Jean de (1331?-1376)', url: 'https://catalogue.bnf.fr/ark:/12148/cb16521001v'};
const P = {
  glos: BHO('Victoria County History, Gloucestershire X: Eastington', 'vch/glos/vol10/pp127-131'),
  wilts: BHO('Victoria County History, Wiltshire X: Stert', 'vch/wilts/vol10/pp155-159'),
  hants: BHO('Victoria County History, Hampshire IV: Greywell', 'vch/hants/vol4/pp76-79'),
  ipm: BHO('Inquisitions Post Mortem, Henry IV, n.º 1127', 'inquis-post-mortem/vol18/pp376-398'),
  cambs: BHO('Victoria County History, Cambridgeshire X: Great Wilbraham', 'vch/cambs/vol10/pp306-311'),
  beds2: BHO('Victoria County History, Bedfordshire II: Campton', 'vch/beds/vol2/pp266-276'),
  oxon: BHO('Victoria County History, Oxfordshire XVI: Rotherfield Greys', 'vch/oxon/vol16/pp266-302'),
  beds3: BHO('Victoria County History, Bedfordshire III: Chalgrave', 'vch/beds/vol3/pp345-349'),
  surrey: BHO('Victoria County History, Surrey III: Long Ditton', 'vch/surrey/vol3/pp516-522'),
  norf: BHO('Blomefield, Topographical History of Norfolk IX: Ingham', 'topographical-hist-norfolk/vol9/pp316-327'),
  yorks: BHO('Victoria County History, Yorkshire North Riding I: Bedale', 'vch/yorks/north/vol1/pp291-301'),
  kent: BHO('Hasted, History of Kent VIII: Stowting', 'survey-kent/vol8/pp46-51'),
};
// Each source is quoted in its own language in both editions.
const cite = (source, prefix, prefixEn = prefix) => (...quotes) => ({title: source.title, url: source.url,
  locator: prefix + quotes.map(x => `«${x}»`).join(' … '), locatorEn: prefixEn + quotes.map(x => `“${x}”`).join(' … ')});
const beltz = (pages, ...quotes) => cite(BELTZ, `Beltz, ${pages}: `)(...quotes);
const bho = Object.fromEntries(Object.entries(P).map(([k, s]) => [k, cite(s, '')]));
const en0 = cite(EN0, 'MedLands: '), en1 = cite(EN1, 'MedLands: '), bnf = cite(BNF, 'BnF: ');
const ref = ({title, url}) => ({titulo: title, url});
const nota = (campo, estado, texto) => ({campo, estado, texto});

export const LOTE = {carpeta: '830-caballeros-jarretera', titulo: 'Caballeros fundadores de la Jarretera del libro de William Bruges',
  grupoFuentes: 'Orden de la Jarretera; nobleza inglesa y gascona del siglo XIV', revisado: '2026-12-22'};

// ── Notes, Spanish → English ─────────────────────────────────────────────────
const N = {
  grailly: ['El catálogo de la BnF, que sigue el Dictionnaire de biographie française, da 1331 (dudoso) y 1376; Beltz sitúa la muerte en 1377.',
    'The BnF catalogue, which follows the Dictionnaire de biographie française, gives 1331 (doubtful) and 1376; Beltz places his death in 1377.'],
  burghersh: ['Beltz dice que tomó las armas con dieciséis años, en 1339; de ahí el nacimiento hacia 1323.',
    'Beltz says that he took up arms at sixteen, in 1339; hence a birth around 1323.'],
  courtenay: ['Murió antes del 2 de septiembre de 1349, cuando la reina Felipa ofreció un paño de oro ante su tumba en la abadía de Forde.',
    'He died before 2 September 1349, when Queen Philippa offered a cloth of gold at his tomb in Forde Abbey.'],
  mohun: ['Tenía nueve años cumplidos a la muerte de su abuelo, hacia 1330. Murió entre abril de 1375, cuando se le entregó ropa de la orden, y abril de 1376, cuando otro caballero ocupaba su asiento; la Victoria County History da 1376.',
    'He was in his tenth year when his grandfather died, around 1330. He died between April 1375, when robes of the order were issued to him, and April 1376, when another knight held his stall; the Victoria County History gives 1376.'],
  lisle: ['Las fuentes no coinciden en el año: la Victoria County History da 1355 en el volumen de Cambridgeshire y 1356 en el de Bedfordshire, y Beltz el 14 de octubre de 1356. La cabalgada en la que cayó fue la del otoño de 1355. El nacimiento se calcula por sus diecisiete años en 1336.',
    'The sources disagree on the year: the Victoria County History gives 1355 in the Cambridgeshire volume and 1356 in the Bedfordshire one, and Beltz 14 October 1356. The raid on which he fell was that of autumn 1355. His birth is worked out from his age, seventeen, in 1336.'],
  grey: ['Probó su mayoría de edad en 1321, lo que sitúa su nacimiento hacia 1300. Las averiguaciones sobre su muerte dan fechas de agosto a octubre de 1359; la mayoría, el 1 de septiembre.',
    'He proved his age in 1321, which places his birth around 1300. The inquests on his death give dates from August to October 1359; most have 1 September.'],
  stapleton: ['Beltz y Blomefield fechan la muerte el miércoles anterior a San Nicolás de 1364; la Victoria County History de Yorkshire da 1363.',
    'Beltz and Blomefield date his death to the Wednesday before St Nicholas in 1364; the Victoria County History of Yorkshire gives 1363.'],
  paveley: ['Estaba en su octavo año cuando murió su padre, en 1327; de ahí el nacimiento hacia 1319.',
    'He was in his eighth year when his father died in 1327; hence a birth around 1319.'],
  wale: ['Tenía cuarenta años en 1343, cuando heredó de su madre; de ahí el nacimiento hacia 1303.',
    'He was forty in 1343, when he inherited from his mother; hence a birth around 1303.'],
};
const n = (...keys) => Object.fromEntries(keys.map(k => N[k]));
const fechas = (k, estado = 'aclaracion') => ({notas: [nota('Fechas', estado, N[k][0])]});
const KNIGHT = 'Caballero / Comandante', KNIGHT_EN = 'Knight / Commander';

export const PEOPLE = [
  {
    id: 'JUANGRAILLYCAPTAL',
    persona: {nombre: 'Juan III de Grailly, captal de Buch', dinastia: 'Grailly', reinos: ['Aquitania', 'Inglaterra', 'Navarra'], titulo: KNIGHT,
      aliases: ['Jean III de Grailly', 'Juan de Grailly', 'Captal de Buch'], nac: 1331, nacAprox: true, muer: 1376, documentacion: fechas('grailly', 'discutida')},
    en: {name: 'Jean III de Grailly, Captal de Buch', role: KNIGHT_EN}, notesEn: n('grailly'),
    resumen: 'Señor gascón al servicio de Eduardo III de Inglaterra y uno de los grandes capitanes de su tiempo. Combatió en Poitiers, perdió la batalla de Cocherel frente a Bertrand du Guesclin y murió preso en París.',
    summary: 'A Gascon lord in the service of Edward III of England and one of the great captains of his day. He fought at Poitiers, lost the battle of Cocherel to Bertrand du Guesclin and died a prisoner in Paris.',
    parts: [
      ['Un gascón en la Jarretera', 'A Gascon in the Garter',
        'Los captales de Buch eran los señores de una fortaleza de la costa, cerca de Burdeos, y servían desde antiguo a los reyes de Inglaterra. Juan heredó el título de su padre poco antes de entrar en la Orden de la Jarretera, de la que fue el único fundador gascón. En la batalla de Poitiers, en 1356, dirigió el reconocimiento previo a las órdenes de Eduardo de Woodstock y capturó a Jaime I de Borbón-La Marche. Dos años después volvía de Prusia con su primo Gastón III de Foix cuando ambos entraron en Meaux y dispersaron con unas decenas de lanzas a los campesinos de la Jacquerie, que amenazaban a la delfina y a sus damas.',
        'The captals of Buch were lords of a coastal fortress near Bordeaux and had long served the kings of England. Jean inherited the title from his father shortly before he joined the Order of the Garter, whose only Gascon founder he was. At the battle of Poitiers in 1356 he led the scouting party for Edward of Woodstock and captured James I of Bourbon-La Marche. Two years later he was returning from Prussia with his cousin Gaston III, Count of Foix, when the two entered Meaux and with a few dozen lances scattered the peasants of the Jacquerie, who were threatening the dauphine and her ladies.'],
      ['Cocherel, Nájera y el Temple', 'Cocherel, Nájera and the Temple',
        'En 1364 Carlos II de Navarra le dio el mando de sus tropas para impedir la coronación de Carlos V de Francia. El 6 de mayo Bertrand du Guesclin lo derrotó y lo hizo prisionero en Cocherel. Carlos V de Francia le ofreció el castillo de Nemours a cambio de su homenaje; Juan lo aceptó y lo devolvió después, ante los reproches de Eduardo de Woodstock. Luchó con él en Nájera, en 1367, en defensa de Pedro I de Castilla, y recibió el condado de Bigorra en 1370. Dos años más tarde cayó preso ante Soubise. El rey de Francia se negó a canjearlo si no juraba no volver a combatir contra él, y Juan prefirió quedarse en la torre del Temple hasta su muerte. No tuvo hijos de su esposa, Rosa de Albret, y dejó sus tierras a su tío Archambaud de Grailly.',
        'In 1364 Charles II of Navarre gave him command of his troops to prevent the coronation of Charles V of France. On 6 May Bertrand du Guesclin defeated and captured him at Cocherel. Charles V of France offered him the castle of Nemours in return for his homage; Jean accepted it and later gave it back when Edward of Woodstock reproached him. He fought beside Edward at Nájera in 1367, in defence of Peter I of Castile, and received the county of Bigorre in 1370. Two years later he was captured before Soubise. The King of France refused to exchange him unless he swore never to fight against him again, and Jean chose to stay in the Temple tower until he died. He had no children by his wife, Rose d’Albret, and left his lands to his uncle Archambaud of Grailly.'],
    ],
    reviews: {death: [bnf('Mort : 1376', 'DBF : Grailly, Jean de, captal de Buch (1331-1376)'), beltz('p. 32', 'remained in prison until his death, which happened in 1377, after a detention of five years')]},
  },
  {
    id: 'JAIMEAUDLEY',
    persona: {nombre: 'Jaime de Audley', reinos: ['Inglaterra', 'Aquitania'], titulo: KNIGHT, aliases: ['James Audley', 'James de Audeley', 'Sir James Audley'], muer: 1369},
    en: {name: 'James Audley', role: KNIGHT_EN}, notesEn: {},
    resumen: 'Compañero de armas de Eduardo de Woodstock y fundador de la Jarretera. En Poitiers cumplió el voto de ser el primero en atacar, y el príncipe lo declaró el más valiente de los suyos.',
    summary: 'Companion in arms of Edward of Woodstock and a founder of the Garter. At Poitiers he fulfilled a vow to be the first to attack, and the prince declared him the bravest of his men.',
    parts: [
      ['El voto de Poitiers', 'The vow at Poitiers',
        'Era señor de Eastington, en Gloucestershire, que heredó de su abuela en 1338, y sobrino de Hugo de Audley, conde de Gloucester. Pasó a Francia en 1346 con el séquito de Eduardo de Woodstock y desde entonces apenas se separó de él. Según el cronista Froissart, había jurado ser el primero en atacar si alguna vez combatía junto al rey de Inglaterra o uno de sus hijos. El 19 de septiembre de 1356, en Poitiers, pidió permiso para cumplirlo y se adelantó con cuatro escuderos. Lo sacaron del campo malherido. El príncipe le concedió una renta de quinientos marcos, que él repartió entre sus escuderos, y al saberlo Eduardo le asignó otra de seiscientos.',
        'He was lord of Eastington in Gloucestershire, which he inherited from his grandmother in 1338, and a nephew of Hugh Audley, Earl of Gloucester. He crossed to France in 1346 in the retinue of Edward of Woodstock and from then on was rarely far from him. According to the chronicler Froissart, he had sworn to be the first to attack if he ever fought beside the King of England or one of his sons. On 19 September 1356, at Poitiers, he asked leave to keep his word and went forward with four esquires. He was carried off the field badly wounded. The prince granted him an income of five hundred marks, which he shared out among his esquires, and on hearing of it Edward gave him another of six hundred.'],
      ['Senescal de Poitou', 'Seneschal of Poitou',
        'En 1362 acompañó al príncipe a Aquitania y la gobernó en su ausencia mientras Eduardo combatía en Castilla. En 1369, reanudada la guerra, era gran senescal de Poitou y saqueó el Berry con mil doscientas lanzas. Tras la toma de La Roche-sur-Yon se retiró a Fontenay-le-Comte, donde enfermó y murió ese mismo año. El príncipe asistió a sus funerales en Poitiers. No se le conoce matrimonio, y Eastington pasó a los Stafford, descendientes de su tío. A menudo se le ha confundido con su pariente el barón Jaime de Audley de Heleigh, que vivió hasta 1385.',
        'In 1362 he went with the prince to Aquitaine and governed it in his absence while Edward was fighting in Castile. In 1369, with the war renewed, he was grand seneschal of Poitou and ravaged Berry with twelve hundred lances. After the capture of La Roche-sur-Yon he withdrew to Fontenay-le-Comte, where he fell ill and died that same year. The prince attended his funeral in Poitiers. No marriage is known, and Eastington passed to the Staffords, his uncle’s descendants. He has often been confused with his kinsman, the baron James Audley of Heighley, who lived until 1385.'],
    ],
    reviews: {death: [bho.glos('Sir James, who died in 1369, held it in 1357 and 1368'), beltz('p. 81', 'where he was taken ill of a painful disease, of which he died')]},
  },
  {
    id: 'BARTBURGHERSH',
    persona: {nombre: 'Bartolomé de Burghersh', reinos: ['Inglaterra'], titulo: KNIGHT, aliases: ['Bartholomew de Burghersh', 'Bartholomew Burghersh the younger', 'Lord Burghersh'],
      nac: 1323, nacAprox: true, muer: 1369, muerFecha: '1369-04-05', documentacion: fechas('burghersh')},
    en: {name: 'Bartholomew de Burghersh', role: KNIGHT_EN}, notesEn: n('burghersh'),
    resumen: 'Barón inglés, fundador de la Jarretera mientras su padre aún vivía. Combatió en Crécy y Poitiers con Eduardo de Woodstock y juró la paz de Brétigny.',
    summary: 'An English baron, a founder of the Garter while his father was still alive. He fought at Crécy and Poitiers with Edward of Woodstock and swore to the peace of Brétigny.',
    parts: [
      ['Al lado del príncipe', 'At the prince’s side',
        'Era hijo del segundo lord Burghersh, del mismo nombre, y sobrino de Enrique Burghersh, obispo de Lincoln y canciller de Eduardo III de Inglaterra. Tomó las armas con dieciséis años en la expedición a Flandes de 1339 y luchó en Crécy junto a su padre. Los estatutos de la Jarretera lo llaman «el hijo», de modo que fue él, y no su padre, el caballero fundador. En 1355 marchó a Burdeos con Eduardo de Woodstock, que le había regalado dos jofainas de plata esmaltada, y en Poitiers hizo prisionero a Baudouin d’Ennequin.',
        'He was the son of the second Lord Burghersh, of the same name, and a nephew of Henry Burghersh, Bishop of Lincoln and chancellor of Edward III of England. He took up arms at sixteen in the Flanders expedition of 1339 and fought at Crécy beside his father. The statutes of the Garter call him “the son”, so it was he, not his father, who was the founder knight. In 1355 he went to Bordeaux with Edward of Woodstock, who had given him two basins of enamelled silver, and at Poitiers he captured Baudouin d’Ennequin.'],
      ['La mina de Courmicy', 'The mine at Courmicy',
        'En la campaña de 1359 tomó la torre de Courmicy, en Champaña, minando sus cimientos, un episodio que cuenta Froissart. Fue uno de los que juraron en Calais el tratado de Brétigny, el 24 de octubre de 1360, y en 1364 recibió en Dover a Juan II de Francia cuando el rey volvió a su cautiverio. Murió el 5 de abril de 1369 y pidió ser enterrado en Walsingham. De su primera esposa, Cecilia de Weyland, tuvo una sola hija, Isabel, que llevó la herencia a su marido, Eduardo Despenser. Su hermana Juana se casó con otro de los fundadores, Juan de Mohun.',
        'In the campaign of 1359 he took the tower of Courmicy, in Champagne, by mining its foundations, an episode told by Froissart. He was among those who swore to the treaty of Brétigny at Calais on 24 October 1360, and in 1364 he met John II of France at Dover when the king returned to his captivity. He died on 5 April 1369 and asked to be buried at Walsingham. By his first wife, Cecily de Weyland, he had an only daughter, Elizabeth, who carried the inheritance to her husband, Edward Despenser. His sister Joan married another of the founders, John de Mohun.'],
    ],
    reviews: {death: [beltz('p. 46', 'He made his will at Hendine, 4th April 1369, and died on the day following'), bho.wilts('Bartholomew Burghersh, the younger, died in 1369')]},
    refs: [ref(EN1)],
  },
  {
    id: 'HUGOCOURTENAYDEV',
    persona: {nombre: 'Hugo de Courtenay, II conde de Devon', reinos: ['Inglaterra'], titulo: 'Conde', aliases: ['Hugh de Courtenay, 2nd Earl of Devon', 'Hugh Courtenay, 10th Earl of Devon'],
      nac: 1303, nacFecha: '1303-07-12', muer: 1377, muerFecha: '1377-05-02', conyuges: ['MARGBOHUNDEVON']},
    en: {name: 'Hugh de Courtenay, 2nd Earl of Devon', role: 'Earl'}, notesEn: {},
    resumen: 'Conde de Devon desde 1340, casado con una nieta de Eduardo I de Inglaterra. Entre sus muchos hijos estuvieron un caballero fundador de la Jarretera y un arzobispo de Canterbury.',
    summary: 'Earl of Devon from 1340, married to a granddaughter of Edward I of England. His many children included a founder knight of the Garter and an Archbishop of Canterbury.',
    parts: [['El conde y sus hijos', 'The earl and his children',
      'Nació el 12 de julio de 1303 y sucedió en 1340 a su padre, al que Eduardo III de Inglaterra había reconocido como conde de Devon cinco años antes. El 11 de agosto de 1325 se casó con Margarita de Bohun, hija de Humphrey de Bohun, IV conde de Hereford, y de la princesa Isabel de Rhuddlan. MedLands les atribuye diecisiete hijos. En 1347 el rey lo dispensó de servir fuera del reino por su mala salud, a petición de su primogénito, Hugo de Courtenay, y de su cuñado Guillermo de Bohun, que estaban en el sitio de Calais. Aquel primogénito murió antes que él, y también el hijo que dejó, de modo que el condado pasó en 1377 a otro nieto, Eduardo. Su hijo Guillermo fue arzobispo de Canterbury. Hugo murió el 2 de mayo de 1377 y está enterrado en la catedral de Exeter.',
      'He was born on 12 July 1303 and in 1340 succeeded his father, whom Edward III of England had recognised as Earl of Devon five years earlier. On 11 August 1325 he married Margaret de Bohun, a daughter of Humphrey de Bohun, 4th Earl of Hereford, and the princess Elizabeth of Rhuddlan. MedLands credits them with seventeen children. In 1347 the king excused him from serving outside the realm because of his poor health, at the request of his eldest son, Hugh de Courtenay, and his brother-in-law William de Bohun, who were at the siege of Calais. That eldest son died before him, as did the son he left, so that in 1377 the earldom passed to another grandson, Edward. His son William became Archbishop of Canterbury. Hugh died on 2 May 1377 and is buried in Exeter Cathedral.']],
    reviews: {birth: [en1('HUGH (12 Jul 1303-2 May 1377, bur Exeter Cathedral)')], death: [en1('HUGH (12 Jul 1303-2 May 1377, bur Exeter Cathedral)', 'note that he died “on 2 May last')],
      'spouse:MARGBOHUNDEVON': [en1('m (contract 27 Sep 1314, 11 Aug 1325) MARGARET de Bohun, daughter of HUMPHREY de Bohun Earl of Hertford and Essex & his wife Elizabeth of England')]},
    refs: [ref(BELTZ)],
  },
  {
    id: 'MARGBOHUNDEVON',
    persona: {nombre: 'Margarita de Bohun, condesa de Devon', dinastia: 'Bohun', reinos: ['Inglaterra'], titulo: 'Condesa consorte', aliases: ['Margaret de Bohun, Countess of Devon'],
      muer: 1391, muerFecha: '1391-12-16', padre: 'HUMPH4BOHUN', madre: 'ELIZRHUDDLAN', conyuges: ['HUGOCOURTENAYDEV']},
    en: {name: 'Margaret de Bohun, Countess of Devon', role: 'Countess consort'}, notesEn: {},
    resumen: 'Nieta de Eduardo I de Inglaterra por su madre, Isabel de Rhuddlan. Se casó con el conde de Devon y fue madre de una familia muy numerosa, entre la que estuvo el arzobispo de Canterbury Guillermo Courtenay.',
    summary: 'A granddaughter of Edward I of England through her mother, Elizabeth of Rhuddlan. She married the Earl of Devon and was the mother of a very large family that included William Courtenay, Archbishop of Canterbury.',
    parts: [['Una nieta del rey en Devon', 'A king’s granddaughter in Devon',
      'Era hija de Humphrey de Bohun, IV conde de Hereford, y de Isabel de Rhuddlan, hija de Eduardo I de Inglaterra. Su matrimonio se acordó en septiembre de 1314, cuando era una niña, y se celebró el 11 de agosto de 1325, muerto ya su padre en la revuelta contra Eduardo II de Inglaterra. Su marido fue Hugo de Courtenay, II conde de Devon desde 1340. Sobrevivió catorce años a su marido y a varios de sus hijos, entre ellos Hugo de Courtenay, caballero fundador de la Jarretera. En su testamento, del 28 de enero de 1391, repartió bienes entre los que quedaban, con el arzobispo de Canterbury a la cabeza, y pidió ser enterrada en la catedral de Exeter. Murió el 16 de diciembre de aquel año.',
      'She was a daughter of Humphrey de Bohun, 4th Earl of Hereford, and Elizabeth of Rhuddlan, a daughter of Edward I of England. Her marriage was agreed in September 1314, when she was a child, and took place on 11 August 1325, after her father had died in the rising against Edward II of England. Her husband was Hugh de Courtenay, 2nd Earl of Devon from 1340. She outlived him by fourteen years, as well as several of her children, among them Hugh de Courtenay, a founder knight of the Garter. In her will of 28 January 1391 she divided goods among those who remained, the Archbishop of Canterbury first among them, and asked to be buried in Exeter Cathedral. She died on 16 December of that year.']],
    reviews: {death: [en1('MARGARET de Bohun, daughter of HUMPHREY de Bohun Earl of Hertford and Essex & his wife Elizabeth of England (-16 Dec 1391, bur Exeter Cathedral)')],
      father: [en1('“dominæ Margaretæ filiæ comitis Herefordiæ domini Humphredi de Bohun”')], mother: [en1('adding that her mother was “dominam Elizabetham…regis…Edwardi…primi filiam”')],
      'spouse:HUGOCOURTENAYDEV': [en1('records the marriage ”1325 III Id Aug” of “Hugonem tertium” and “dominæ Margaretæ filiæ comitis Herefordiæ domini Humphredi de Bohun”')]},
  },
  {
    id: 'HUGOCOURTENAYKG',
    persona: {nombre: 'Hugo de Courtenay', reinos: ['Inglaterra'], titulo: KNIGHT, aliases: ['Hugh de Courtenay', 'Hugh Courtenay'], nac: 1327, nacFecha: '1327-03-22', muer: 1349, muerAprox: true,
      padre: 'HUGOCOURTENAYDEV', madre: 'MARGBOHUNDEVON', documentacion: fechas('courtenay')},
    en: {name: 'Hugh de Courtenay', role: KNIGHT_EN}, notesEn: n('courtenay'),
    resumen: 'Heredero del condado de Devon y uno de los fundadores más jóvenes de la Jarretera. Estuvo en el sitio de Calais, brilló en los torneos de Eltham y murió con unos veintidós años.',
    summary: 'Heir to the earldom of Devon and one of the youngest founders of the Garter. He was at the siege of Calais, shone in the tournament at Eltham and died at about twenty-two.',
    parts: [['Una promesa breve', 'A brief promise',
      'Nació el 22 de marzo de 1327. Era el hijo mayor de Hugo de Courtenay, II conde de Devon, y bisnieto de Eduardo I de Inglaterra por su madre, Margarita de Bohun. Hacia 1341 se casó con Isabel de Vere, hija del conde de Oxford. Marchó a Francia con Eduardo III de Inglaterra en 1346 y al año siguiente estaba en el sitio de Calais en la compañía de su tío Guillermo de Bohun. A finales de 1347 participó en el torneo de Eltham, donde el rey le regaló una capucha blanca bordada con figuras de danzantes y abotonada con perlas. Murió poco después. El 2 de septiembre de 1349 la reina Felipa de Henao, de paso por la abadía de Forde, dejó un paño de oro sobre su tumba. Guillermo de Bohun ocupó su asiento en la capilla de San Jorge de Windsor.',
      'He was born on 22 March 1327. He was the eldest son of Hugh de Courtenay, 2nd Earl of Devon, and a great-grandson of Edward I of England through his mother, Margaret de Bohun. Around 1341 he married Elizabeth de Vere, a daughter of the Earl of Oxford. He went to France with Edward III of England in 1346 and the next year was at the siege of Calais in the company of his uncle William de Bohun. At the end of 1347 he took part in the tournament at Eltham, where the king gave him a white hood embroidered with dancing figures and buttoned with pearls. He died soon afterwards. On 2 September 1349 Queen Philippa of Hainaut, passing through Forde Abbey, left a cloth of gold on his tomb. William de Bohun took his stall in St George’s Chapel, Windsor.']],
    reviews: {birth: [en1('HUGH de Courtenay (22 Mar 1327-before 2 Sep 1349, bur Forde Abbey)')],
      father: [en1('names ”Hugonem…quartum…Thomam, Edwardum, Johannem, Margaretam, Elizabetham, Catherinam” as the children of “Hugonem tertium” and his wife'), beltz('p. 52', 'six sons, of whom the eldest was sir Hugh Courtenay')],
      mother: [en1('“Hugo et Margareta de Courtenay, Elizabeth, Thomas, Edwardus, Johannes, Alianore, Caterina, Guenevera, Willielmus, Humfredus, Johannes et Isabella” as the children of “domino Hugoni de Cortney…comitem de Devonschire” and his wife Margaret')]},
  },
  {
    id: 'JUANMOHUN',
    persona: {nombre: 'Juan de Mohun, señor de Dunster', reinos: ['Inglaterra'], titulo: KNIGHT, aliases: ['Juan de Mohun', 'John de Mohun', 'John Mohun', 'Lord Mohun of Dunster'],
      nac: 1320, nacAprox: true, muer: 1376, documentacion: fechas('mohun')},
    en: {name: 'John de Mohun of Dunster', role: KNIGHT_EN}, notesEn: n('mohun'),
    resumen: 'Último señor de Dunster de una familia llegada con Guillermo el Conquistador. Fue fundador de la Jarretera, sirvió en Francia y Aquitania y dejó tres hijas, casadas con grandes señores.',
    summary: 'The last lord of Dunster of a family that had come over with William the Conqueror. He was a founder of the Garter, served in France and Aquitaine and left three daughters married to great lords.',
    parts: [['El último Mohun de Dunster', 'The last Mohun of Dunster',
      'Quedó como heredero de su abuelo hacia 1330, con unos diez años, y su tutela recayó en el obispo de Lincoln, Enrique Burghersh, que lo casó con su sobrina Juana. Entró así en la familia de Bartolomé de Burghersh, con quien compartió la fundación de la Orden de la Jarretera. Pasó a Bretaña en 1342 y a Normandía en 1346 en el séquito de Eduardo de Woodstock, y volvió a servir con él en Burdeos en 1355. Murió hacia 1376 sin hijos varones. Su viuda vendió el derecho sobre el castillo de Dunster a Isabel Luttrell, y los herederos pleitearon después en vano contra los Luttrell. Tuvo tres hijas: Isabel Mohun se casó con Guillermo de Montagu, II conde de Salisbury; Felipa, con Eduardo, duque de York, y Matilde, con lord Strange de Knockin.',
      'He became his grandfather’s heir around 1330, at about ten years old, and his wardship fell to the Bishop of Lincoln, Henry Burghersh, who married him to his niece Joan. He thus joined the family of Bartholomew de Burghersh, with whom he shared the foundation of the Order of the Garter. He went to Brittany in 1342 and to Normandy in 1346 in the retinue of Edward of Woodstock, and served with him again in Bordeaux in 1355. He died around 1376 without sons. His widow sold the right to Dunster Castle to Elizabeth Luttrell, and the heirs later went to law against the Luttrells in vain. He had three daughters: Elizabeth Mohun married William Montagu, 2nd Earl of Salisbury; Philippa married Edward, Duke of York, and Maud married Lord Strange of Knockin.']],
    reviews: {death: [bho.hants('Sir John de Mohun died in 1376'), beltz('p. 50', 'it is clear that it happened between the 14th April, 49 Edw. 3, 1375')]},
    refs: [ref(P.ipm)],
  },
  {
    id: 'ISABELMOHUN',
    persona: {nombre: 'Isabel Mohun', reinos: ['Inglaterra'], titulo: 'Condesa consorte', aliases: ['Elizabeth Mohun', 'Elizabeth Montagu, Countess of Salisbury'], nac: 1343, muer: 1415,
      padre: 'JUANMOHUN', conyuges: ['GUILLERMOMONTAGU2']},
    en: {name: 'Elizabeth Mohun', role: 'Countess consort'}, notesEn: {},
    resumen: 'Hija del señor de Dunster y segunda esposa de Guillermo de Montagu, II conde de Salisbury, después de que el papa anulara el matrimonio de este con Juana de Kent.',
    summary: 'A daughter of the lord of Dunster and second wife of William Montagu, 2nd Earl of Salisbury, after the pope annulled his marriage to Joan of Kent.',
    parts: [['Condesa de Salisbury', 'Countess of Salisbury',
      'Era hija de Juan de Mohun, señor de Dunster, y de Juana Burghersh. Se casó con Guillermo de Montagu, II conde de Salisbury, compañero de su padre entre los fundadores de la Jarretera, que había perdido a su primera esposa, Juana de Kent, por sentencia papal en 1349. Su único hijo, Guillermo, murió en Windsor el 6 de agosto de 1382 en una justa, según se dijo a manos de su propio padre. El conde la recordó en su testamento de abril de 1397 y murió ese año. En 1404, al morir su madre, Isabel fue reconocida como una de las tres herederas de los Mohun. Hizo testamento el 24 de noviembre de 1414, eligió sepultura en el priorato de Bisham y murió a mediados de enero de 1415.',
      'She was a daughter of John de Mohun of Dunster and Joan Burghersh. She married William Montagu, 2nd Earl of Salisbury, her father’s companion among the founders of the Garter, who had lost his first wife, Joan of Kent, by papal sentence in 1349. Their only son, William, died at Windsor on 6 August 1382 in a joust, it was said at his own father’s hand. The earl remembered her in his will of April 1397 and died that year. In 1404, on her mother’s death, Elizabeth was recognised as one of the three heirs of the Mohuns. She made her will on 24 November 1414, chose burial in Bisham Priory and died in mid-January 1415.']],
    reviews: {birth: [en1('ELIZABETH Mohun, daughter of JOHN [V] Mohun Lord Mohun of Dunster & his wife Joan Burghersh (1343-[14/16] Jan 1415)')], death: [en1('ELIZABETH Mohun, daughter of JOHN [V] Mohun Lord Mohun of Dunster & his wife Joan Burghersh (1343-[14/16] Jan 1415)')],
      father: [bho.ipm('Elizabeth countess of Salisbury, one daughter of John de Mohun and Joan')], 'spouse:GUILLERMOMONTAGU2': [en1('m secondly ELIZABETH Mohun, daughter of JOHN [V] Mohun Lord Mohun of Dunster & his wife Joan Burghersh')]},
  },
  {
    id: 'JUANLISLE',
    persona: {nombre: 'Juan de Lisle, señor de Rougemont', reinos: ['Inglaterra'], titulo: KNIGHT, aliases: ['Juan de Lisle', 'John de Lisle', 'John Lisle', 'Lord Lisle of Rougemont'],
      nac: 1319, nacAprox: true, muer: 1355, documentacion: fechas('lisle', 'discutida')},
    en: {name: 'John de Lisle of Rougemont', role: KNIGHT_EN}, notesEn: n('lisle'),
    resumen: 'Barón inglés, fundador de la Jarretera y capitán en Bretaña, Gascuña y Normandía. Murió por una saeta de ballesta en la gran cabalgada de Eduardo de Woodstock por el Languedoc.',
    summary: 'An English baron, a founder of the Garter and a captain in Brittany, Gascony and Normandy. He was killed by a crossbow bolt on the great raid of Edward of Woodstock through Languedoc.',
    parts: [['Veinte años de guerra', 'Twenty years of war',
      'Su padre, Roberto de Lisle, le cedió tierras siendo muy joven para que pudiera servir al rey en la guerra; en 1342 tomó el hábito franciscano y le dejó el resto. Juan estuvo en Flandes en 1339, en Aquitania en 1341 y en el sitio de Nantes en 1342. Entró entre los fundadores de la Orden de la Jarretera y en 1346 formó parte del séquito de Eduardo III de Inglaterra en Normandía. El 26 de agosto, el día de Crécy, el rey le concedió doscientas libras anuales para sostener el rango de caballero con bandera propia. En 1355 tuvo un mando en la expedición de Eduardo de Woodstock a Gascuña. Cayó herido por una saeta de ballesta al comienzo de la cabalgada que el príncipe llevó hasta Narbona. Su hijo Roberto heredó el título y renunció después a casi todas sus tierras en favor de la Corona.',
      'His father, Robert de Lisle, made over lands to him when he was very young so that he could serve the king in war; in 1342 he took the Franciscan habit and left him the rest. John was in Flanders in 1339, in Aquitaine in 1341 and at the siege of Nantes in 1342. He was among the founders of the Order of the Garter and in 1346 belonged to the retinue of Edward III of England in Normandy. On 26 August, the day of Crécy, the king granted him two hundred pounds a year to support the rank of knight banneret. In 1355 he had a command in the expedition of Edward of Woodstock to Gascony. He was struck by a crossbow bolt early in the raid that the prince led as far as Narbonne. His son Robert inherited the title and later gave up almost all his lands to the Crown.']],
    reviews: {death: [bho.cambs('After John, Lord Lisle, fell fighting in France in 1355'), bho.beds2('John, who was one of the first founders of the order of the Garter, was summoned to Parliament from 1350 to 1354, and died in 1356'), beltz('p. 43', 'wounded by a quarrel, shot from a cross-bow, and died on the 14th October 1356')]},
  },
  {
    id: 'JUANGREYROTH',
    persona: {nombre: 'Juan de Grey, señor de Rotherfield', reinos: ['Inglaterra'], titulo: KNIGHT, aliases: ['John de Grey of Rotherfield', 'John Grey, 1st Baron Grey de Rotherfield'],
      nac: 1300, nacAprox: true, muer: 1359, muerFecha: '1359-09-01', documentacion: fechas('grey')},
    en: {name: 'John de Grey of Rotherfield', role: KNIGHT_EN}, notesEn: n('grey'),
    resumen: 'Barón de Oxfordshire, mayordomo de la casa de Eduardo III de Inglaterra y fundador de la Jarretera. En 1332 había sido encarcelado por sacar un cuchillo delante del rey.',
    summary: 'An Oxfordshire baron, steward of the household of Edward III of England and a founder of the Garter. In 1332 he had been imprisoned for drawing a knife in front of the king.',
    parts: [['Del calabozo a la mayordomía', 'From prison to the stewardship',
      'Era de los fundadores de más edad: cobró su herencia en 1321, al probar que era mayor. En 1332 discutió con lord Zouche en presencia de Eduardo III de Inglaterra y sacó un cuchillo contra él. Zouche quedó libre, pero Grey volvió a la cárcel y perdió sus tierras hasta que se sometió. Recuperó pronto el favor del rey y sirvió en Escocia, Flandes, Bretaña, Gascuña y Calais. En 1346 obtuvo licencia para fortificar su casa de Rotherfield Greys, la actual Greys Court, que conserva torres medievales. En 1353 era mayordomo de la casa real. Murió el 1 de septiembre de 1359. Se casó con Catalina FitzAlan, de Bedale, y después con Avicia Marmion; le sucedió su hijo Juan.',
      'He was one of the older founders: he received his inheritance in 1321, on proving that he was of age. In 1332 he quarrelled with Lord Zouche in the presence of Edward III of England and drew a knife on him. Zouche was released, but Grey went back to prison and lost his lands until he submitted. He soon recovered the king’s favour and served in Scotland, Flanders, Brittany, Gascony and at Calais. In 1346 he obtained a licence to fortify his house at Rotherfield Greys, now Greys Court, which keeps medieval towers. In 1353 he was steward of the royal household. He died on 1 September 1359. He married Katherine FitzAlan of Bedale and later Avice Marmion; his son John succeeded him.']],
    reviews: {death: [beltz('p. 59', 'his death, which happened on the 1st September 1359'), bho.oxon('John, 1st Lord Grey of Rotherfield (d. 1359)', 'John came of age only in 1321')]},
  },
  {
    id: 'NIGELLORING',
    persona: {nombre: 'Nigel Loring', reinos: ['Inglaterra', 'Aquitania'], titulo: KNIGHT, aliases: ['Neil Loring', 'Nele Loring', 'Sir Nigel Loring'], muer: 1386, muerFecha: '1386-03-18'},
    en: {name: 'Nigel Loring', role: KNIGHT_EN}, notesEn: {},
    resumen: 'Caballero de Bedfordshire, chambelán y negociador de Eduardo de Woodstock. Ganó las espuelas en la batalla naval de La Esclusa y protegió al príncipe en Poitiers.',
    summary: 'A Bedfordshire knight, chamberlain and negotiator for Edward of Woodstock. He won his spurs in the naval battle of Sluys and guarded the prince at Poitiers.',
    parts: [
      ['Caballero en el campo de batalla', 'Knighted on the field',
        'Era hijo de Roger Loring, de Chalgrave, y de Casandra Perot. Eduardo III de Inglaterra lo armó caballero tras la victoria naval de La Esclusa, el 24 de junio de 1340, y dos días después le concedió una renta de veinte libras. Pronto se le encargaron también misiones delicadas: en 1345 fue a la corte del papa para pedir la dispensa que habría permitido casar a Eduardo de Woodstock con una hija del duque de Brabante. En Poitiers, en 1356, estuvo entre los designados para acompañar al príncipe, que lo hizo su chambelán.',
        'He was a son of Roger Loring of Chalgrave and Cassandra Perot. Edward III of England knighted him after the naval victory of Sluys on 24 June 1340, and two days later granted him an income of twenty pounds. He was soon given delicate missions as well: in 1345 he went to the papal court to ask for the dispensation that would have let Edward of Woodstock marry a daughter of the Duke of Brabant. At Poitiers in 1356 he was among those chosen to attend the prince, who made him his chamberlain.'],
      ['De Castilla a Chalgrave', 'From Castile to Chalgrave',
        'Fue uno de los guardianes de la paz de Brétigny. En 1366 el príncipe lo envió a hablar con Pedro I de Castilla, destronado por Enrique II de Castilla, y luego a consultar a Londres si convenía ayudarlo. Combatió en Nájera al año siguiente y en 1369 acompañó a John Chandos en Anjou. Se retiró a Chalgrave, donde había cercado un parque y fundado una capellanía, y murió el 18 de marzo de 1386. Lo enterraron en el priorato de Dunstable. Un libro de la abadía de San Albano, de la que fue benefactor, conserva una imagen suya con manto blanco sembrado de jarreteras azules. De Margarita Beauple dejó dos hijas.',
        'He was one of the guardians of the peace of Brétigny. In 1366 the prince sent him to speak with Peter I of Castile, dethroned by Henry II of Castile, and then to London to ask whether it was wise to help him. He fought at Nájera the next year and in 1369 was with John Chandos in Anjou. He retired to Chalgrave, where he had enclosed a park and founded a chantry, and died on 18 March 1386. He was buried in Dunstable Priory. A book from St Albans Abbey, of which he was a benefactor, keeps a picture of him in a white mantle strewn with blue garters. By Margaret Beauple he left two daughters.'],
    ],
    reviews: {death: [beltz('p. 67', 'dying on the 18th March 1385-6, he was buried in the priory of Dunstaple'), bho.beds3('He retired to Chalgrave about 1365 and died c. 1386')]},
  },
  {
    id: 'OTONHOLLAND',
    persona: {nombre: 'Otón de Holland', dinastia: 'Holland', reinos: ['Inglaterra'], titulo: KNIGHT, aliases: ['Otho Holland', 'Otes Holland', 'Otto de Holand'], muer: 1359, muerFecha: '1359-09-03'},
    en: {name: 'Otho Holland', role: KNIGHT_EN}, notesEn: {},
    resumen: 'Hermano menor de Tomás de Holland, conde de Kent, y fundador con él de la Jarretera. En 1350 fue a prisión por dejar que un cautivo del rey se paseara armado por Calais.',
    summary: 'Younger brother of Thomas Holland, Earl of Kent, and with him a founder of the Garter. In 1350 he went to prison for letting a captive of the king walk about Calais in arms.',
    parts: [['El prisionero mal guardado', 'The badly guarded prisoner',
      'Era hijo de Roberto de Holland y de Matilde la Zouche, y hermano de Tomás de Holland, conde de Kent. Tomás había capturado en Caen, en 1346, al condestable de Francia, el conde de Eu, y se lo vendió a Eduardo III de Inglaterra. El rey confió la custodia a Otón con la condición de que el conde no saliera de Inglaterra ni llevara armas en público hasta pagar el rescate. Otón se lo llevó a Calais, donde lo vieron libre y armado. Llevado ante los jueces en 1350, no pudo negarlo, se puso a merced del rey y fue encarcelado. En 1355 acompañó a su hermano a Bretaña, y en 1359 gobernaba las islas del Canal. Murió en Normandía el 3 de septiembre de ese año, sin hijos, y sus tierras volvieron a sus hermanos.',
      'He was a son of Robert de Holland and Maud la Zouche and a brother of Thomas Holland, Earl of Kent. At Caen in 1346 Thomas had captured the constable of France, the Count of Eu, and sold him to Edward III of England. The king entrusted him to Otho on condition that the count neither left England nor wore arms in public until he had paid his ransom. Otho took him to Calais, where he was seen at liberty and armed. Brought before the judges in 1350, he could not deny it, put himself at the king’s mercy and was imprisoned. In 1355 he went with his brother to Brittany, and in 1359 he was governing the Channel Islands. He died in Normandy on 3 September of that year, without children, and his lands went back to his brothers.']],
    reviews: {death: [beltz('p. 85', 'He died soon afterwards, 3rd September 1359, in Normandy, without issue'), bho.surrey('granted the manor of Talworth for life to Sir Otho de Holand, his younger brother, who died in 1359')]},
  },
  {
    id: 'MILESSTAPLETON',
    persona: {nombre: 'Miles Stapleton', reinos: ['Inglaterra'], titulo: KNIGHT, aliases: ['Miles de Stapleton', 'Miles Stapleton of Bedale'], muer: 1364, muerFecha: '1364-12-04', documentacion: fechas('stapleton', 'discutida')},
    en: {name: 'Miles Stapleton', role: KNIGHT_EN}, notesEn: n('stapleton'),
    resumen: 'Señor de Bedale e Ingham, fundador de la Jarretera. Sirvió más de veinte años en las guerras de Francia y negoció la paz tanto como la combatió.',
    summary: 'Lord of Bedale and Ingham and a founder of the Garter. He served for more than twenty years in the French wars and worked for peace as much as he fought.',
    parts: [['Bedale e Ingham', 'Bedale and Ingham',
      'Era hijo de Gilbert Stapleton y de Inés FitzAlan, coheredera de Bedale, en Yorkshire. Empezó a servir en la expedición a Bretaña de 1342 y combatió en Crécy y Calais. En 1354 fue uno de los nobles encargados de exponer ante el papa el pleito entre Inglaterra y Francia, y en 1356 luchó en Normandía junto a Felipe de Navarra, hermano de Carlos II de Navarra. Tras la paz de Brétigny vigiló con Nigel Loring que se respetara la tregua, y Eduardo III de Inglaterra le pagó con cien libras anuales. Se casó con Juana de Ingham, viuda de lord Strange, y con ella fundó un priorato en Ingham, en Norfolk, donde está enterrado. Murió el 4 de diciembre de 1364 y le sucedió su hijo, también llamado Miles.',
      'He was a son of Gilbert Stapleton and Agnes FitzAlan, co-heiress of Bedale in Yorkshire. He first served in the Brittany expedition of 1342 and fought at Crécy and Calais. In 1354 he was one of the nobles charged with putting the dispute between England and France before the pope, and in 1356 he fought in Normandy beside Philip of Navarre, brother of Charles II of Navarre. After the peace of Brétigny he and Nigel Loring watched over the truce, and Edward III of England rewarded him with a hundred pounds a year. He married Joan of Ingham, widow of Lord Strange, and with her founded a priory at Ingham in Norfolk, where he is buried. He died on 4 December 1364 and was succeeded by his son, also called Miles.']],
    reviews: {death: [beltz('p. 62', 'He died on Wednesday next before the feast of St. Nicholas, 4th December 1364, and was buried at Ingham, in Norfolk'), bho.norf('was Knight of the Garter, one of the founders, and in the wars of France with King Edward III. from his 16th to the 38th year of his reign'), bho.yorks('He died in 1363 and was succeeded by Sir Miles')]},
  },
  {
    id: 'WALTERPAVELEY',
    persona: {nombre: 'Walter Paveley', reinos: ['Inglaterra'], titulo: KNIGHT, aliases: ['Walter de Paveley', 'Walter Pavely'], nac: 1319, nacAprox: true, muer: 1375, muerFecha: '1375-06-28', documentacion: fechas('paveley')},
    en: {name: 'Walter Paveley', role: KNIGHT_EN}, notesEn: n('paveley'),
    resumen: 'Caballero de familia normanda, emparentado por su madre con los Burghersh. Fue uno de los fundadores de la Jarretera y sirvió en las campañas de Eduardo III de Inglaterra.',
    summary: 'A knight of Norman descent, related to the Burghersh family through his mother. He was one of the founders of the Garter and served in the campaigns of Edward III of England.',
    parts: [['Pariente de los Burghersh', 'A kinsman of the Burghershes',
      'Su padre, del mismo nombre, debía su posición a la boda con Matilde de Burghersh, sobrina del obispo de Lincoln, y murió en 1327, cuando Walter tenía siete años. En 1341 heredó las tierras del obispo en Northamptonshire. Era pariente de Bartolomé de Burghersh y, por él, de Juan de Mohun, señor de Dunster: los tres figuran entre los fundadores de la Orden de la Jarretera. Tuvo en Kent los señoríos de Boughton Aluph y Stowting. Murió el 28 de junio de 1375 y fue enterrado en la iglesia de los dominicos de Londres. Su hijo mayor, Eduardo, lo siguió en diciembre, y el menor, Walter, vendió las tierras de Kent y murió sin descendencia.',
      'His father, of the same name, owed his standing to his marriage to Maud de Burghersh, a niece of the Bishop of Lincoln, and died in 1327, when Walter was seven. In 1341 he inherited the bishop’s lands in Northamptonshire. He was a kinsman of Bartholomew de Burghersh and, through him, of John de Mohun of Dunster: all three are among the founders of the Order of the Garter. In Kent he held the manors of Boughton Aluph and Stowting. He died on 28 June 1375 and was buried in the church of the Blackfriars in London. His elder son, Edward, followed him in December, and the younger, Walter, disposed of the Kent lands and died without issue.']],
    reviews: {death: [beltz('p. 95', 'Sir Walter Paveley died on the 28th June 1375 and was buried in the church of the Friars Preachers, or Blackfriars, London'), bho.kent('Sir Walter de Pavely, knight of the garter, died possessed of it in the 49th year of that reign')]},
  },
  {
    id: 'TOMASWALE',
    persona: {nombre: 'Tomás Wale', reinos: ['Inglaterra'], titulo: KNIGHT, aliases: ['Thomas Wale', 'Thomas Walle'], nac: 1303, nacAprox: true, muer: 1352, muerFecha: '1352-10-26', documentacion: fechas('wale')},
    en: {name: 'Thomas Wale', role: KNIGHT_EN}, notesEn: n('wale'),
    resumen: 'Caballero de Northamptonshire, uno de los fundadores menos conocidos de la Jarretera. Sirvió en Flandes y Bretaña y murió en Gascuña.',
    summary: 'A Northamptonshire knight, one of the least known founders of the Garter. He served in Flanders and Brittany and died in Gascony.',
    parts: [['Un caballero sin herederos', 'A knight without heirs',
      'Era el único hijo varón de otro Tomás Wale y de Lucía, señora de Weedon Pinkney, y heredó aquel señorío a la muerte de su madre, en 1343, con cuarenta años. Estuvo en Flandes con Eduardo III de Inglaterra en 1339 y tuvo un mando en la expedición a Bretaña de 1342 a las órdenes de Guillermo de Bohun. En 1348 Eduardo de Woodstock le regaló una copa de plata dorada. Murió en Gascuña el 26 de octubre de 1352, sin hijos de su esposa Nicolasa. Fue uno de los primeros fundadores en morir. Sus hermanas y un sobrino cedieron Weedon al rey al año siguiente.',
      'He was the only son of another Thomas Wale and Lucy, lady of Weedon Pinkney, and inherited that manor on his mother’s death in 1343, aged forty. He was in Flanders with Edward III of England in 1339 and had a command in the Brittany expedition of 1342 under William de Bohun. In 1348 Edward of Woodstock gave him a silver-gilt cup. He died in Gascony on 26 October 1352, with no children by his wife Nichola. He was among the first of the founders to die. His sisters and a nephew gave up Weedon to the king the following year.']],
    reviews: {death: [beltz('p. 63', 'He died in Gascony 26th October 1352, leaving no issue by Nichola, his wife')]},
  },
];

// William Montagu's second marriage is recorded in his own batch, 992, which is loaded after this one.
export const LINKS = [];
