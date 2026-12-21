// V11.2 · Gobiernos con fuente de las fichas importantes casi completas.
// Una revisión por afirmación de gobierno: fuente concreta y pasaje literal.
// f = clave de FUENTES; q = pasajes tal como los da la fuente; c = certeza
// (documented si el pasaje sostiene el cargo y sus límites; approximate si
// sostiene el cargo pero un límite sale de otro dato, como la muerte).
// Se compila con: node scripts/research/v11/gobiernos-build.mjs
import fs from 'node:fs';

const NDB = JSON.parse(fs.readFileSync(new URL('./fuentes-gob.json', import.meta.url), 'utf8'));

const MEDLANDS = {HUNGARY: 'Hungary', BOHEMIA: 'Bohemia', POLAND: 'Poland', SICILY: 'Sicily (Naples)', PROVENCE: 'Provence', CAPET: 'France, Capetian kings', CYPRUS: 'Cyprus',
  'ENGLAND,%20Kings%201066-1603': 'England, kings 1066-1603', AQUITAINE: 'Aquitaine', 'ANJOU,%20MAINE': 'Anjou, Maine', NORMANDY: 'Normandy', SAVOY: 'Savoy', LORRAINE: 'Lorraine',
  BURGUNDY: 'Burgundy', NAVARRE: 'Navarre', CASTILE: 'Castile', BOURBON: 'Bourbon'};

const TRECCANI = {
  'ranuccio-ii-farnese-duca-di-parma-e-piacenza': 'Ranuccio II Farnese', 'ferrante-gonzaga': 'Ferrante Gonzaga', 'lorenzo-de-medici': 'Lorenzo de’ Medici',
  'francesco-maria-ii-della-rovere-duca-di-urbino': 'Francesco Maria II Della Rovere', 'cesare-borgia': 'Cesare Borgia', 'caterina-de-medici-regina-di-francia': 'Caterina de’ Medici'};

export const FUENTES = {
  ...NDB,
  ...Object.fromEntries(Object.entries(MEDLANDS).map(([page, name]) => [`fmg:${page}`, {
    titulo: `Foundation for Medieval Genealogy · MedLands, ${name}`, url: `https://fmg.ac/Projects/MedLands/${page}.htm`,
    cache: `fmg/${page.replace(/%20/g, '_').replace(/,/g, '')}.txt`}])),
  ...Object.fromEntries(Object.entries(TRECCANI).map(([slug, name]) => [`trec:${slug}`, {
    titulo: `Treccani · Dizionario Biografico degli Italiani · ${name}`, url: `https://www.treccani.it/enciclopedia/${slug}_(Dizionario-Biografico)/`,
    cache: `trec/${slug}.txt`}])),
};

const ESLAVONIA = {nota: 'corona que seguía a la de Hungría', notaEn: 'a crown that followed the Hungarian one'};

const g = (id, territorio, desde, hasta, titulo) => `person:${id}:government:${territorio}:${desde}:${hasta}:${titulo}`;

export const REVISIONES = {
  // Carlos V
  [g('CARLOS5', 'Condado de Borgoña', 1506, 1555, 'Conde')]: {s: [{f: 'ndb:CARLOS5', q: [
    'arrondierte den Burgundischen Reichskreis mit Geldern, Zütphen, Artois, Flandern und der Freigrafschaft Burgund',
    'vollzog der Kaiser zunächst seine Abdankung vor den niederländischen Ständen (25.10.1555) in Brüssel']}]},
  [g('CARLOS5', 'Milán', 1535, 1555, 'Duque')]: {c: 'approximate', s: [{f: 'ndb:CARLOS5', q: [
    'Der Tod des Herzogs von Mailand, Francesco Sforza (1.11.1535), veränderte die Situation in Italien schlagartig',
    'Im Oktober 1540 beschloß K., den unsicheren dynastischen Wechselfällen durch die geheime Investitur seines Sohnes Philipp mit Mailand zuvorzukommen']}],
  nota: 'la investidura de Felipe hace que el final de la administración directa de Carlos sea aproximado', notaEn: 'Philip’s investiture makes the end of Charles’s direct rule approximate'},
  [g('CARLOS5', 'Austria Anterior', 1519, 1522, 'Archiduque')]: {s: [
    {f: 'ndb:CARLOS5', q: ['Am 21. April 1521 trat K. an Ferdinand die Habsburgischen Besitzungen in Deutschland (Oesterreich, Tirol und Vorderösterreich) ab.']},
    {f: 'ndb:FERN1EMP', q: ['im (zunächst geheimgehaltenen) Teilungsvertrag von Brüssel (7.2.1522) außerdem Tirol, die österreichischen Vorlande und Württemberg']}]},

  // Francisco II: Silesia austriaca como rey de Bohemia
  [g('FRAN2HRE', 'Silesia', 1792, 1835, 'Soberano')]: {c: 'approximate', s: [{f: 'ndb:FRAN2HRE', q: [
    'folgte er seinem frühzeitig verstorbenen Vater Leopold auf den Thron (1.3.1792)', '† 2.3.1835 Wien']}],
  nota: 'la Silesia que quedó a los Habsburgo tras 1742 seguía a la corona de Bohemia', notaEn: 'the part of Silesia left to the Habsburgs after 1742 followed the Bohemian crown'},

  // Juan de Bohemia
  [g('JUAN1B', 'Alta Lusacia', 1319, 1346, 'Soberano')]: {s: [{f: 'ndb:JUAN1B', q: [
    'Beim Aussterben der Askanier in Brandenburg 1319 griff er sofort nach der westl. Oberlausitz',
    'gewann J. die Mark Budissin, die früher unter Ottokar II. an den Markgrafen Otto von Brandenburg gekommen war und nun durch Vertrag vom 22. Septbr. 1319 ihm von Heinrich, Herzog in Schlesien und Herrn von Jauer, zuerkannt wurde']}]},
  [g('JUAN1B', 'Silesia', 1335, 1346, 'Soberano')]: {s: [{f: 'ndb:JUAN1B', q: [
    'als er schließlich 1335 im slowak. Trentschin mit dem Polenkönig Frieden schloß',
    'dabei die Grenzen zwischen Schlesien und Polen für 600 Jahre bestimmte']}]},
  [g('JUAN1B', 'Moravia', 1311, 1334, 'Margrave')]: {c: 'approximate', s: [{f: 'ndb:JUAN1B', q: [
    'Noch im März desselben Jahres gelang es ihm, die von seinem Vater an die Herzoge von Oesterreich verpfändete Markgrafschaft Mähren wieder zu gewinnen']}],
  nota: 'el final de 1334 corresponde a la cesión del margraviato a su hijo Carlos', notaEn: 'the 1334 end is the handover of the margraviate to his son Charles'},

  // Otakar II, Luis IV, Maximiliano I
  [g('OTAK2', 'Austria', 1251, 1276, 'Duque')]: {s: [{f: 'ndb:OTAK2', q: ['Herzog von Österreich (1251-76)',
    'Im Frieden von Wien (21.11.1276), zu dem er auch durch einen Adelsaufstand in Böhmen (angeführt v. Riesenburgern u. Witigonen) gezwungen war, mußte er auf Österreich, Steiermark, Kärnten, Krain und Eger verzichten.']}]},
  [g('LUIS4', 'Baviera', 1294, 1347, 'Duque')]: {s: [{f: 'ndb:LUIS4', q: ['Herzog von Baiern 1294—1347, römischer König 1314—47']}]},
  [g('MAXIM1', 'Austria Anterior', 1490, 1519, 'Archiduque')]: {s: [{f: 'ndb:MAXIM1', q: [
    'bewog M. seinen Vetter Erzhzg. Sigmund gegen eine ansehnliche Rente zur sofortigen Abtretung Tirols und der Vorlande (16.3.1490)']}]},

  // Conrado IV, Rodolfo I, Alberto I, Federico el Hermoso, Leopoldo III
  [g('CONRADO4HOH', 'Alemania', 1237, 1250, 'Rey de Romanos')]: {s: [{f: 'ndb:CONRADO4HOH', q: [
    'Im Februar 1237 wurde K. in Wien zum deutschen König gewählt, aber niemals gekrönt.', 'V Kaiser Friedrich II. († 1250']}]},
  [g('CONRADO4HOH', 'Alemania', 1251, 1254, 'Rey de Romanos')]: {s: [{f: 'ndb:CONRADO4HOH', q: [
    'V Kaiser Friedrich II. († 1250', '† 21.5.1254 bei Lavello (Provinz Potenza)']}]},
  [g('ROD1HAB', 'Austria', 1278, 1282, 'Duque')]: {s: [{f: 'ndb:ROD1HAB', q: [
    'R. nutzte die Verfügungsmöglichkeit über das Reichslehen Österreich, indem er es am 27.12.1282 als Lehen an seine beiden Söhne Rudolf und Albrecht ausgab']}]},
  [g('FED1HERM', 'Austria', 1308, 1330, 'Duque')]: {s: [{f: 'ndb:FED1HERM', q: [
    'Herzog von Österreich und Steiermark (als Friedrich III.), * 1289, † 13.1.1330 Burg Gutenstein', 'V Albrecht I. († 1308)']}]},

  [g('ALB1HAB', 'Alemania', 1298, 1308, 'Rey de Romanos')]: {s: [{f: 'ndb:ALB1HAB', q: [
    'Am 27.7.1298 wurde A. in Frankfurt erneut gewählt und am 24. 8. in Aachen gekrönt.', 'ermordet 1.5.1308 Brugg/Reuss']}]},
  [g('LEOP3AUS', 'Tirol', 1365, 1378, 'Conde')]: {c: 'approximate', s: [{f: 'ndb:LEOP3AUS', q: [
    'Herzog von Österreich, Steiermark, Kärnten und Krain, Graf von Tirol',
    'bei Rudolfs IV. frühem Tode am 27. Juli 1365 Albrecht III. die oberste Regierung in die Hand',
    'Nach einem Teilungsvertrag vom 7.7.1379 nahm man schließlich am 25.9.1379 im Kloster Neuberg/Mürz']}],
  nota: 'gobierno conjunto con su hermano Alberto III hasta la partición de Neuberg', notaEn: 'joint rule with his brother Albert III until the Neuberg partition'},
  [g('MAXIM3TIROL', 'Prusia', 1590, 1618, 'Gran maestre')]: {s: [{f: 'ndb:MAXIM3TIROL', q: [
    'Hoch- und Deutschmeister (seit 1590)', '† 2.11.1618 Wien']}]},

  // Prusia
  [g('FRED2PRUSSIA', 'Brandeburgo', 1740, 1786, 'Elector')]: {s: [{f: 'ndb:FRED2PRUSSIA', q: [
    'Als F. am 31.5.1740 die Regierung antrat', '† 17.8.1786 Sanssouci bei Potsdam']}]},
  [g('FRED2PRUSSIA', 'Silesia', 1742, 1786, 'Soberano')]: {s: [{f: 'ndb:FRED2PRUSSIA', q: [
    'F.s Sieg bei Chotusitz in Böhmen (17.5.) ermöglichte den Friedensschluß in Berlin (28.7.). Preußen erhielt Schlesien', '† 17.8.1786 Sanssouci bei Potsdam']}]},
  [g('FREDWIL2PRU', 'Silesia', 1786, 1797, 'Soberano')]: {c: 'approximate', s: [{f: 'ndb:FREDWIL2PRU', q: [
    'König von Preußen, * 25.9.1744 Berlin, † 16.11.1797 Potsdam', 'Ov Kg. Friedrich d. Gr. († 1786']}],
  nota: 'Silesia era provincia prusiana durante todo su reinado', notaEn: 'Silesia was a Prussian province throughout his reign'},
  [g('FREDWIL3PRU', 'Silesia', 1797, 1840, 'Soberano')]: {c: 'approximate', s: [{f: 'ndb:FREDWIL3PRU', q: [
    'König von Preußen, * 3.8.1770 Potsdam, † 7.6.1840 Berlin', 'V Kg. Frdr. Wilh. II. v. P. († 1797']}],
  nota: 'Silesia era provincia prusiana durante todo su reinado', notaEn: 'Silesia was a Prussian province throughout his reign'},

  // Tirol y Bohemia
  [g('FERN2TIROL', 'Austria Anterior', 1564, 1595, 'Archiduque')]: {s: [{f: 'ndb:FERN2TIROL', q: [
    'Regent Tirols und der Vorlande, geboren am 14. Juni 1529, † am 24. Januar 1595', 'V Kaiser Ferdinand I. († 1564']}]},
  [g('FED5PALBOH', 'Alta Lusacia', 1619, 1620, 'Soberano')]: {c: 'approximate', s: [{f: 'ndb:FED5PALBOH', q: [
    'Nach seiner Wahl zum böhmischen König siedelte F. im Oktober 1619 nach Prag über und blieb hier bis zum Zusammenbruch der pfälzischen Herrschaft im November 1620']}],
  nota: 'las Lusacias seguían a la corona de Bohemia', notaEn: 'the Lusatias followed the Bohemian crown'},
  [g('FED5PALBOH', 'Baja Lusacia', 1619, 1620, 'Margrave')]: {c: 'approximate', s: [{f: 'ndb:FED5PALBOH', q: [
    'Nach seiner Wahl zum böhmischen König siedelte F. im Oktober 1619 nach Prag über und blieb hier bis zum Zusammenbruch der pfälzischen Herrschaft im November 1620']}],
  nota: 'las Lusacias seguían a la corona de Bohemia', notaEn: 'the Lusatias followed the Bohemian crown'},

  // Felipe V (RAH)
  ...felipeV(),
  // Luis I (RAH): reinó de enero a agosto de 1724 en todas las coronas
  ...Object.fromEntries([['Castilla', 'Rey'], ['León', 'Rey'], ['Aragón', 'Rey'], ['Navarra', 'Rey'], ['Condado de Barcelona', 'Conde'], ['Valencia', 'Rey'], ['Mallorca', 'Rey']]
    .map(([t, titulo]) => [g('LUIS1ESP', t, 1724, 1724, titulo), {s: [{f: 'rah:LUIS1ESP', q: [
      'quien sorprendió a todos el 10 de enero de 1724 al abdicar a favor de su hijo primogénito',
      'Luis I de España. Madrid, 25.VIII.1707 – 31.VIII.1724. Rey de España.']}]}])),

  // Corona de Aragón (RAH)
  [g('PEDRO3AR', 'Condado de Barcelona', 1276, 1285, 'Conde')]: {s: [{f: 'rah:PEDRO3AR', q: [
    'Al morir Jaime I (1276) y tras su ascenso al Trono',
    'Villafranca del Panadés (Barcelona), 11.XI.1285. Rey de Aragón y de Valencia, conde de Barcelona.']}]},
  [g('JAIME1AR', 'Condado de Barcelona', 1213, 1276, 'Conde')]: {s: [{f: 'rah:JAIME1AR', q: [
    'donde Pedro II halló la muerte en la batalla de Muret (1213)',
    'Alcira (Valencia) 27.VII.1276. Rey de Aragón, de Mallorca y de Valencia, conde de Barcelona']}]},
  [g('JAIME1AR', 'Valencia', 1238, 1276, 'Rey')]: {s: [{f: 'rah:JAIME1AR', q: [
    'la segunda abarca la zona central con la conquista de Valencia (1238)',
    'Alcira (Valencia) 27.VII.1276. Rey de Aragón, de Mallorca y de Valencia']}]},
  [g('JAIME1AR', 'Mallorca', 1231, 1276, 'Rey')]: {c: 'approximate', s: [{f: 'rah:JAIME1AR', q: [
    'la ciudad de Palma se rindió el último día del año, y con ella el resto de la isla, que apenas ofreció resistencia. El Rey volvió en 1231 a la isla',
    'Alcira (Valencia) 27.VII.1276. Rey de Aragón, de Mallorca y de Valencia']}],
  nota: 'la conquista de Palma es de diciembre de 1229; 1231 es el sometimiento del resto', notaEn: 'Palma fell in December 1229; 1231 is the submission of the rest'},
  ...Object.fromEntries([['Aragón', 'Rey'], ['Condado de Barcelona', 'Conde'], ['Valencia', 'Rey'], ['Mallorca', 'Rey']]
    .map(([t, titulo]) => [g('FERN1ARAG', t, 1412, 1416, titulo), {s: [{f: 'rah:FERN1ARAG', q: [
      'se dio por válida la opción, que se proclamó solemnemente el 28 de junio de 1412 en la iglesia mayor de Caspe',
      'Igualada (Barcelona), 2.IV.1416. Regente de Castilla y rey de Aragón.']}]}])),
  ...Object.fromEntries(['Trinacria', 'Cerdeña'].map(t => [g('FERN1ARAG', t, 1412, 1416, 'Rey'), {c: 'approximate', s: [{f: 'rah:FERN1ARAG', q: [
    'se proclamó solemnemente el 28 de junio de 1412 en la iglesia mayor de Caspe',
    'Sujetó la isla de Sicilia que se hallaba en guerra civil permanente desde la muerte de Martín el Joven, y en cuanto a Cerdeña, isla siempre rebelde a la soberanía aragonesa']}],
    nota: 'las islas seguían a la Corona de Aragón; su control efectivo fue incompleto', notaEn: 'the islands followed the Crown of Aragon; effective control was incomplete'}])),

  // Pedro I de Castilla (RAH)
  ...Object.fromEntries(['Castilla', 'León'].flatMap(t => [
    [g('PEDRO1CAST', t, 1350, 1366, 'Rey'), {s: [{f: 'rah:PEDRO1CAST', q: [
      'Pedro I, que fue Rey de Castilla y León entre los años 1350 y 1369',
      'inició la ofensiva contra Pedro I en la primavera del año 1366',
      'En agosto del año 1366, Pedro I llegó a la ciudad de Bayona.']}]}],
    [g('PEDRO1CAST', t, 1367, 1369, 'Rey'), {s: [{f: 'rah:PEDRO1CAST', q: [
      'En la primavera de 1367 las tropas anglopetristas, a las que el rey de Navarra Carlos II permitió que pasaran por sus tierras, llegaron a la comarca de La Rioja.',
      'Montiel (Ciudad Real), 23.III.1369. Rey de Castilla y León.']}]}]])),

  // Albret (RAH)
  [g('ENRIQ2NAV', 'Navarra', 1517, 1555, 'Rey')]: {s: [{f: 'rah:JUANA3NAV', q: ['Juana de Albret fue hija y heredera de Enrique II, rey de Navarra (1517-1555)']},
    {f: 'rah:ENRIQ2NAV', q: ['Tras el fallecimiento de Juan de Albret en el año 1516 y de la reina Catalina en el año 1517, el joven príncipe de Viana tuvo que hacer frente como sucesor']}]},
  [g('ENRIQ2NAV', 'Bearne', 1517, 1555, 'Vizconde')]: {s: [{f: 'rah:ENRIQ2NAV', q: ['Enrique II de Navarra. Señor de Foix, Bearn y Albret.',
    'Tras el fallecimiento de Juan de Albret en el año 1516 y de la reina Catalina en el año 1517, el joven príncipe de Viana tuvo que hacer frente como sucesor', 'Hagetmau (Francia), 25.V.1555']}]},
  [g('JUANA3NAV', 'Bearne', 1555, 1572, 'Vizcondesa')]: {c: 'approximate', s: [{f: 'rah:JUANA3NAV', q: [
    'Juana de Albret fue hija y heredera de Enrique II, rey de Navarra (1517-1555)', 'París (Francia), 9.VI.1572. Reina de Navarra.']}],
  nota: 'heredó con Navarra los estados paternos, entre ellos el Bearne', notaEn: 'she inherited her father’s lands, Béarn among them, together with Navarre'},
// Fernando I (NDB y RAH)
  [g('FERN1EMP', 'Austria', 1521, 1564, 'Archiduque')]: {s: [
    {f: 'ndb:FERN1EMP', q: ['Auf Grund des Teilungsvertrages von Worms (21.4.1521) erhielt er Ober- und Niederösterreich, Steiermark, Kärnten und Krain']},
    {f: 'rah:FERN1EMP', q: ['Fernando I de Austria. Alcalá de Henares (Madrid), 10.III.1503 – Viena (Austria), 25.VII.1564.']}]},
  [g('FERN1EMP', 'Austria Anterior', 1522, 1564, 'Archiduque')]: {s: [
    {f: 'ndb:FERN1EMP', q: ['im (zunächst geheimgehaltenen) Teilungsvertrag von Brüssel (7.2.1522) außerdem Tirol, die österreichischen Vorlande und Württemberg']},
    {f: 'rah:FERN1EMP', q: ['Fernando I de Austria. Alcalá de Henares (Madrid), 10.III.1503 – Viena (Austria), 25.VII.1564.']}]},
  [g('FERN1EMP', 'Hungría', 1526, 1564, 'Rey')]: {c: 'disputed', s: [
    {f: 'ndb:FERN1EMP', q: ['Königswahl (Preßburg, 16.12.1526) und Krönung (Stuhlweißenburg, 3.11. 1527) begründeten gleichwohl auch in Ungarn den habsburg. Herrschaftsanspruch']},
    {f: 'rah:FERN1EMP', q: ['tenía que vencer la resistencia de otro rey electo, Juan Szapolyai (Zapolya), vaivoda de Transilvania, que había sido también coronado como rey de Hungría el 11 de noviembre de 1526']}],
    nota: 'corona disputada con Juan Zápolya', notaEn: 'crown disputed with John Zápolya'},
  ...Object.fromEntries(['Croacia', 'Eslavonia'].map(t => [g('FERN1EMP', t, 1527, 1564, 'Rey'), {c: 'disputed', s: [
    {f: 'ndb:FERN1EMP', q: ['Königswahl (Preßburg, 16.12.1526) und Krönung (Stuhlweißenburg, 3.11. 1527) begründeten gleichwohl auch in Ungarn den habsburg. Herrschaftsanspruch']},
    {f: 'rah:FERN1EMP', q: ['tenía que vencer la resistencia de otro rey electo, Juan Szapolyai (Zapolya)']}],
    nota: 'la corona seguía a la húngara, disputada con Juan Zápolya', notaEn: 'the crown followed the Hungarian one, disputed with John Zápolya'}])),
  [g('FERN1EMP', 'Silesia', 1526, 1564, 'Soberano')]: {s: [{f: 'ndb:FERN1EMP', q: ['Er trat ohne weiteres den Besitz von Böhmen, Mähren, Schlesien und Lausitz an.']},
    {f: 'rah:FERN1EMP', q: ['Viena (Austria), 25.VII.1564.']}]},
  [g('FERN1EMP', 'Alta Lusacia', 1526, 1564, 'Soberano')]: {s: [{f: 'ndb:FERN1EMP', q: ['Er trat ohne weiteres den Besitz von Böhmen, Mähren, Schlesien und Lausitz an.']},
    {f: 'rah:FERN1EMP', q: ['Viena (Austria), 25.VII.1564.']}]},
  [g('FERN1EMP', 'Baja Lusacia', 1526, 1564, 'Margrave')]: {s: [{f: 'ndb:FERN1EMP', q: ['Er trat ohne weiteres den Besitz von Böhmen, Mähren, Schlesien und Lausitz an.']},
    {f: 'rah:FERN1EMP', q: ['Viena (Austria), 25.VII.1564.']}]},
  [g('FERN1EMP', 'Alemania', 1531, 1556, 'Rey de Romanos')]: {s: [{f: 'ndb:FERN1EMP', q: [
    'zum römischen König wählen, am 5. Jan. 1531 in Köln; er erhob ihn dadurch gewissermaßen zum Gehülfen in der Regierung und sicherte ihm die Nachfolge nach seinem Scheiden.']}]},
  [g('FERN1EMP', 'Alemania', 1557, 1564, 'Rey de Romanos')]: {c: 'approximate', s: [{f: 'ndb:FERN1EMP', q: [
    'unmittelbar folgte darauf die Krönung des schon 1531 gewählten römischen Königs zum Kaiser (am 24. März 1558). Erst von da ab beginnt formell sein kaiserliches Amt, wenn er auch schon seit 1555 die Regierung vollständig geführt.']}],
    nota: 'gobierno pleno desde la abdicación de Carlos V; el comienzo exacto varía entre 1555 y 1558', notaEn: 'full rule from Charles V’s abdication; the exact start varies between 1555 and 1558'},
  // Carlos IV de Luxemburgo (NDB)
  [g('CARLOS4', 'Alemania', 1346, 1347, 'Rey de Romanos')]: {s: [{f: 'ndb:CARLOS4', q: [
    'Mit päpstlicher Hilfe wurde K. am 11.7.1346 in Rhense von fünf Kurfürsten gegen Ludwig „den Bayern“ zum deutschen König gewählt', 'Der Tod Ludwigs 1347']}],
    nota: 'rey elegido frente a Luis de Baviera hasta la muerte de este', notaEn: 'king elected against Louis of Bavaria until the latter’s death'},
  [g('CARLOS4', 'Alemania', 1348, 1378, 'Rey de Romanos')]: {c: 'approximate', s: [{f: 'ndb:CARLOS4', q: [
    'sicherten K. nach mühsamen Anfängen bis zum Sommer 1349 schließlich allgemeine Anerkennung. Er ließ sie durch eine neue einstimmige Wahl in Frankfurt (17.6.1349) und eine neue Krönung Aachen (25.7.1349) auch in den Formen der Rechtssymbolik sanktionieren.', '† 29.11.1378 Prag']}],
    nota: 'el reconocimiento general llegó en 1349', notaEn: 'general recognition came in 1349'},
  ...Object.fromEntries([['Silesia', 'Soberano'], ['Alta Lusacia', 'Soberano']].map(([t, titulo]) => [g('CARLOS4', t, 1346, 1378, titulo), {c: 'approximate', s: [{f: 'ndb:CARLOS4', q: [
    'V Kg. Johann v. Böhmen († 1346', 'Durch sie kam das luxemburgische Grafenhaus zu den reichen böhmischen Kronlanden', '† 29.11.1378 Prag']}],
    nota: 'tierra de la corona de Bohemia, heredada de su padre', notaEn: 'a land of the Bohemian crown, inherited from his father'}])),
  [g('CARLOS4', 'Baja Lusacia', 1367, 1378, 'Margrave')]: {s: [{f: 'ndb:CARLOS4', q: [
    'Die benachbarte Lausitz, welche 1360 von den Markgrafen von Brandenburg an Meißen verpfändet worden war, löste K. 1364 an sich und gewann sie dann 1367 durch Kauf dauernd für Böhmen.', '† 29.11.1378 Prag']}]},
  [g('CARLOS4', 'Brandeburgo', 1373, 1375, 'Regente')]: {c: 'approximate', s: [{f: 'ndb:CARLOS4', q: [
    'wurde nach Ludwigs Tode Otto im J. 1373 gezwungen, noch bei Lebzeiten gegen eine Entschädigung von 500000 Goldgulden auf d']}],
    nota: 'gobernó la Marca por sus hijos tras la renuncia de Otón en 1373', notaEn: 'he ruled the March for his sons after Otto’s renunciation in 1373'},
  // Segismundo (NDB)
  ...Object.fromEntries(['Croacia', 'Eslavonia'].flatMap(t => [
    [g('SEGIS1', t, 1387, 1395, 'Rey'), {c: 'approximate', s: [{f: 'ndb:SEGIS1', q: ['ungarischer König (1387)',
      'am 17. Mai 1395 Maria, der S. den Thron von Ungarn verdankte, ohne Kinder zu hinterlassen starb']}],
      nota: 'junto a la reina María; la corona seguía a la húngara', notaEn: 'jointly with Queen Mary; the crown followed the Hungarian one'}],
    [g('SEGIS1', t, 1395, 1437, 'Rey'), {c: 'approximate', s: [{f: 'ndb:SEGIS1', q: [
      'am 17. Mai 1395 Maria, der S. den Thron von Ungarn verdankte, ohne Kinder zu hinterlassen starb', '† 9. 12. 1437 Znaim (Mähren)']}],
      nota: 'la corona seguía a la húngara', notaEn: 'the crown followed the Hungarian one'}]])),
  ...Object.fromEntries([['Silesia', 'Soberano'], ['Alta Lusacia', 'Soberano'], ['Baja Lusacia', 'Margrave']].map(([t, titulo]) => [g('SEGIS1', t, 1420, 1437, titulo), {c: 'approximate', s: [{f: 'ndb:SEGIS1', q: [
    'S. erster Kreuzzug gegen die Hussiten im Juli 1420 ermöglichte ihm zwar eine Notkrönung zum böhm. König', '† 9. 12. 1437 Znaim (Mähren)']}],
    nota: 'tierra de la corona de Bohemia, disputada por los husitas', notaEn: 'a land of the Bohemian crown, contested by the Hussites'}])),
  // Carlos VI (NDB y RAH)
  [g('CARLOS6HRE', 'Alemania', 1711, 1740, 'Rey de Romanos')]: {s: [{f: 'rah:CARLOS6HRE', q: [
    'En septiembre de 1711, el archiduque abandonó Barcelona y se dirigió a Frankfurt para recibir la Corona imperial', 'falleció el 20 de octubre de 1740']}]},
  [g('CARLOS6HRE', 'Bohemia', 1711, 1740, 'Rey')]: {s: [{f: 'ndb:CARLOS6HRE', q: [
    'mit dem plötzlichen Tode Kaiser Josephs im April 1711 eine völlig neue Lage eintrat. Als einzigem noch lebenden männlichen Habsburger fielen K. nun Österreich-Böhmen-Ungarn zu.', '† 20.10.1740 Wien']}]},
  ...Object.fromEntries([['Croacia', 'Rey'], ['Eslavonia', 'Rey'], ['Moravia', 'Margrave'], ['Silesia', 'Soberano'], ['Transilvania habsbúrgica', 'Soberano'], ['Austria Anterior', 'Archiduque']]
    .map(([t, titulo]) => [g('CARLOS6HRE', t, 1711, 1740, titulo), {c: 'approximate', s: [{f: 'ndb:CARLOS6HRE', q: [
      'Als einzigem noch lebenden männlichen Habsburger fielen K. nun Österreich-Böhmen-Ungarn zu.', '† 20.10.1740 Wien']}],
      nota: 'parte de la herencia de Austria, Bohemia y Hungría recibida en 1711', notaEn: 'part of the Austrian, Bohemian and Hungarian inheritance received in 1711'}])),
  [g('CARLOS6HRE', 'Nápoles', 1707, 1734, 'Rey')]: {c: 'approximate', s: [
    {f: 'rah:CARLOS6HRE', q: ['En 1707, las tropas austríacas del conde Daun entraron en Nápoles.']},
    {f: 'ndb:CARLOS6HRE', q: ['so verzichtete er dafür auf Neapel und Sizilien']}],
    nota: 'la renuncia cerró la guerra de Sucesión de Polonia; 1734 es la conquista borbónica', notaEn: 'the renunciation closed the War of the Polish Succession; 1734 is the Bourbon conquest'},
  [g('CARLOS6HRE', 'Cerdeña', 1708, 1717, 'Rey')]: {s: [
    {f: 'rah:CARLOS6HRE', q: ['La flota inglesa logró la conquista de Cerdeña y Menorca (1708).']},
    {f: 'rah:FEL5ESP', q: ['la expedición a Cerdeña (invasión con un ejército de 40.000 hombres y derrota del cabo Passaro)']}]},
  [g('CARLOS6HRE', 'Trinacria', 1720, 1734, 'Rey')]: {c: 'approximate', s: [{f: 'ndb:CARLOS6HRE', q: [
    'K. konnte nämlich Sizilien gegen Sardinien von Savoyen eintauschen und mit Neapel vereinigen', 'so verzichtete er dafür auf Neapel und Sizilien']}],
    nota: '1734 es la conquista borbónica', notaEn: '1734 is the Bourbon conquest'},
  ...Object.fromEntries(['Norte de Serbia habsbúrgico', 'Oltenia habsbúrgica'].map(t => [g('CARLOS6HRE', t, 1718, 1739, 'Soberano'), {c: 'approximate', s: [{f: 'ndb:CARLOS6HRE', q: [
    'hat der 1718 geschlossene Friede von Passarowitz den Banat mit Temesvar, Belgrad mit dem nördlichen Serbien und die kleine Walachei an die Monarchie gebracht']}],
    nota: 'se perdieron en la paz de Belgrado', notaEn: 'they were lost at the peace of Belgrade'}])),
  // Maximiliano II, José I y Leopoldo I (NDB): coronados en vida del padre y reyes plenos a su muerte
  ...coronas('MAXIM2', 'ndb:MAXIM2', {
    corona: 'Am 20.9.1562 wurde M. in Prag zum böhm. König gekrönt, am 30.11.1562 zum röm.-deutschen, am 8.9.1563 in Preßburg zum ungarischen.',
    padre: 'V Kaiser Ferdinand I. († 1564', muerte: '† 12.10.1576 Regensburg',
    documentadas: [['Bohemia', 1562, 1564, 'Rey'], ['Alemania', 1562, 1564, 'Rey de Romanos'], ['Hungría', 1563, 1564, 'Rey']],
    aproximadas: [['Croacia', 1563, 1564, 'Rey'], ['Eslavonia', 1563, 1564, 'Rey']],
    plenas: [['Bohemia', 1565, 1576, 'Rey'], ['Alemania', 1565, 1576, 'Rey de Romanos'], ['Hungría', 1565, 1576, 'Rey'], ['Croacia', 1565, 1576, 'Rey'], ['Eslavonia', 1565, 1576, 'Rey'],
      ['Moravia', 1564, 1576, 'Margrave'], ['Silesia', 1564, 1576, 'Soberano'], ['Alta Lusacia', 1564, 1576, 'Soberano'], ['Baja Lusacia', 1564, 1576, 'Margrave']]}),
  ...coronas('JOSE1HRE', 'ndb:JOSE1HRE', {
    corona: 'empfing J. den 9. December 1687 die Krönung als König Ungarns',
    corona2: 'am 24./26.1.1690 auf einem Kurfürstentag in Augsburg die einstimmige Wahl und Krönung des 11- jährigen zum röm. König',
    padre: 'V Kaiser Leopold I. († 1705', muerte: '† 17.4.1711 Wien',
    documentadas: [['Hungría', 1687, 1705, 'Rey'], ['Alemania', 1690, 1705, 'Rey de Romanos']],
    aproximadas: [['Croacia', 1687, 1705, 'Rey'], ['Eslavonia', 1687, 1705, 'Rey']],
    plenasDocumentadas: [['Bohemia', 1705, 1711, 'Rey']],
    plenas: [['Hungría', 1706, 1711, 'Rey'], ['Alemania', 1706, 1711, 'Rey de Romanos'], ['Croacia', 1706, 1711, 'Rey'], ['Eslavonia', 1706, 1711, 'Rey'],
      ['Moravia', 1705, 1711, 'Margrave'], ['Silesia', 1705, 1711, 'Soberano'], ['Transilvania habsbúrgica', 1705, 1711, 'Soberano'], ['Austria Anterior', 1705, 1711, 'Archiduque']]}),
  ...coronas('LEOP1HRE', 'ndb:LEOP1HRE', {
    corona: '1655 wurde er in Ungarn, 1656 in Böhmen gekrönt.',
    padre: 'V Kaiser Ferdinand III. († 1657', muerte: '† 5.5.1705 Wien',
    documentadas: [['Hungría', 1655, 1657, 'Rey']],
    aproximadas: [['Croacia', 1655, 1657, 'Rey'], ['Eslavonia', 1655, 1657, 'Rey']],
    plenasDocumentadas: [['Bohemia', 1657, 1705, 'Rey']],
    plenas: [['Hungría', 1658, 1705, 'Rey'], ['Croacia', 1658, 1705, 'Rey'], ['Eslavonia', 1658, 1705, 'Rey'], ['Moravia', 1657, 1705, 'Margrave'], ['Silesia', 1657, 1705, 'Soberano']]}),
  [g('LEOP1HRE', 'Austria', 1657, 1705, 'Archiduque')]: {s: [{f: 'ndb:LEOP1HRE', q: [
    'Der jähe Tod seines Bruders Ferdinand IV., des erwählten Röm. Königs, machte L. 1654 zum alleinigen Erben der östlichen habsburg. Erblande', 'V Kaiser Ferdinand III. († 1657', '† 5.5.1705 Wien']}]},
  [g('LEOP1HRE', 'Alemania', 1658, 1705, 'Rey de Romanos')]: {s: [{f: 'ndb:LEOP1HRE', q: ['Nach der Wahl L.s am 1.8.1658', '† 5.5.1705 Wien']}]},
  // Fernando II, Fernando III, Rodolfo II y Matías (NDB)
  ...ferdinandoII(),
  ...coronas('FERN3HRE', 'ndb:FERN3HRE', {
    corona: 'Am 8. Decbr. 1626 wurde F. zum Könige von Ungarn, am 21. Novbr. 1627 zum Könige von Böhmen gekrönt.',
    padre: 'V Ferdinand II. († 1637)', muerte: '† 2.4.1657 Wien',
    plenasDocumentadas: [['Bohemia', 1637, 1657, 'Rey'], ['Hungría', 1637, 1657, 'Rey'], ['Austria', 1637, 1657, 'Archiduque']],
    plenas: [['Croacia', 1637, 1657, 'Rey'], ['Eslavonia', 1637, 1657, 'Rey'], ['Moravia', 1637, 1657, 'Margrave'], ['Silesia', 1637, 1657, 'Soberano'], ['Alemania', 1638, 1657, 'Rey de Romanos']]}),
  [g('FERN3HRE', 'Alemania', 1636, 1637, 'Rey de Romanos')]: {s: [
    {f: 'ndb:FERN2EMP', q: ['F. erlebte noch die Wahl seines ältesten Sohnes zum Röm. König. (22.12.1636)']},
    {f: 'ndb:FERN3HRE', q: ['V Ferdinand II. († 1637)']}]},
  ...rodolfoMatias(),
  // María Teresa, José II, Leopoldo II y Alberto II (NDB)
  ...sigueCorona('MARIATERESAHAB', 'ndb:MARIATERESAHAB', ['Königin von Ungarn und Böhmen (seit 1740)', '† 29.11.1780 Wien'],
    [['Croacia', 1740, 1780, 'Reina'], ['Eslavonia', 1740, 1780, 'Rey'], ['Moravia', 1740, 1780, 'Margrave'], ['Transilvania habsbúrgica', 1740, 1780, 'Soberano'], ['Austria Anterior', 1740, 1780, 'Archiduquesa']]),
  ...sigueCorona('JOSE2HRE', 'ndb:JOSE2HRE', ['M Maria Theresia († 1780)', '† 20.2.1790 Wien, Hofburg'],
    [['Moravia', 1780, 1790, 'Margrave'], ['Silesia', 1780, 1790, 'Soberano'], ['Transilvania habsbúrgica', 1780, 1790, 'Soberano'], ['Austria Anterior', 1780, 1790, 'Archiduque']]),
  ...sigueCorona('LEOP2HRE', 'ndb:LEOP2HRE', ['Leopold II., Kaiser (seit 1790)', '† 1.3.1792 Wien'],
    [['Moravia', 1790, 1792, 'Margrave'], ['Silesia', 1790, 1792, 'Soberano'], ['Transilvania habsbúrgica', 1790, 1792, 'Soberano'], ['Austria Anterior', 1790, 1792, 'Archiduque']]),
  ...sigueCorona('ALB2HABS', 'ndb:ALB2HABS', ['am 1.1.1438 zur Wahl zum König von Ungarn in Stuhlweissenburg', '† 27.10.1439 Neszmély'],
    [['Croacia', 1437, 1439, 'Rey'], ['Eslavonia', 1437, 1439, 'Rey']]),
  ...sigueCorona('ALB2HABS', 'ndb:ALB2HABS', ['am 6.5.1438 zur Anerkennung als König von Böhmen', '† 27.10.1439 Neszmély'],
    [['Silesia', 1438, 1439, 'Soberano'], ['Alta Lusacia', 1438, 1439, 'Soberano'], ['Baja Lusacia', 1438, 1439, 'Margrave']]),
  [g('MARIATERESAHAB', 'Silesia', 1740, 1740, 'Soberano')]: {c: 'approximate', s: [{f: 'ndb:MARIATERESAHAB', q: ['Königin von Ungarn und Böhmen (seit 1740)']}, {f: 'ndb:FRED2PRUSSIA', q: ['Durch den Einfall in Schlesien zog er sich die Todfeindschaft der Donaumonarchie zu.']}],
    nota: 'la invasión prusiana de diciembre de 1740 interrumpió su gobierno', notaEn: 'the Prussian invasion of December 1740 cut her rule short'},
  [g('MARIATERESAHAB', 'Silesia', 1742, 1780, 'Soberano')]: {c: 'approximate', s: [{f: 'ndb:MARIATERESAHAB', q: ['im Frieden von Breslau (11.6.1742) und Berlin (28.7.1742), der den „Ersten Schles. Krieg“ beendete', '† 29.11.1780 Wien']}],
    nota: 'la parte de Silesia que quedó a Austria tras la paz de 1742', notaEn: 'the part of Silesia left to Austria after the 1742 peace'},
  // Ladislao el Póstumo (NDB)
  ...Object.fromEntries(['Hungría', 'Croacia', 'Eslavonia'].flatMap(t => [
    [g('LADISLAOPOST', t, 1440, 1444, 'Rey'), {c: 'disputed', s: [{f: 'ndb:LADISLAOPOST', q: ['In Ungarn war L. auf Betreiben der Königin-Witwe am 15.5.1440 in Stuhlweißenburg zum König gekrönt worden.',
      'I. Jagiello (Krönung am 7.8.1440 in Stuhlweißenburg). Nach dem Tode Elisabeths behauptete Władysław das Feld, fiel aber im Türkenkampf bei Varna 1444.']}],
      nota: 'corona disputada con Vladislao Jagellón', notaEn: 'crown disputed with Władysław Jagiellon'}],
    [g('LADISLAOPOST', t, 1445, 1457, 'Rey'), {c: 'approximate', s: [{f: 'ndb:LADISLAOPOST', q: ['fiel aber im Türkenkampf bei Varna 1444. Wohl gewannen nun in Ungarn die Legitimisten die Oberhand', '† 23.11.1457 Prag']}],
      nota: 'menor de edad, bajo regencias', notaEn: 'a minor, under regencies'}]])),
  [g('LADISLAOPOST', 'Austria', 1440, 1452, 'Duque')]: {c: 'approximate', s: [{f: 'ndb:LADISLAOPOST', q: ['V Kg. Albrecht II. († 1439',
    'Nichtsdestoweniger konnte Friedrich bis 1452 die rege Agitation für eine vorzeitige Volljährigkeitserklärung neutralisieren']}],
    nota: 'duque bajo la tutela de Federico III', notaEn: 'duke under the guardianship of Frederick III'},
  [g('LADISLAOPOST', 'Austria', 1453, 1457, 'Archiduque')]: {c: 'approximate', s: [{f: 'ndb:LADISLAOPOST', q: [
    'Nach der Rückkehr zwang man ihn im Sept. 1452 während der Belagerung Wiener Neustadts zur Herausgabe L.s, führte diesen im Triumphzug nach Wien', '† 23.11.1457 Prag']}]},
  ...sigueCorona('LADISLAOPOST', 'ndb:LADISLAOPOST', ['(Regierungsantritt Ende 1452, Krönung zum König von Böhmen am 28.10.1453)', '† 23.11.1457 Prag'],
    [['Moravia', 1453, 1457, 'Margrave'], ['Silesia', 1453, 1457, 'Soberano'], ['Alta Lusacia', 1453, 1457, 'Soberano'], ['Baja Lusacia', 1453, 1457, 'Margrave']]),
  // Felipe IV, Carlos II, Fernando VI y Carlos III (RAH)
  ...reyesEspana(),
  // Electores de Brandeburgo y la herencia de Cléveris (NDB)
  [g('JOHNSIGBRAND', 'Brandeburgo', 1608, 1619, 'Elector')]: {s: [{f: 'ndb:JOHNSIGBRAND', q: ['Kurfürst von Brandenburg (seit 1608), * 8.11.1572 Halle, † 23.12.1619 (2.1.1620 neuenStils) Berlin']}]},
  [g('JOHNSIGBRAND', 'Prusia', 1618, 1619, 'Duque')]: {c: 'approximate', s: [{f: 'ndb:JOHNSIGBRAND', q: ['T d. Hzg. Albrecht Friedrich v. Preußen († 1618', '† 23.12.1619 (2.1.1620 neuenStils) Berlin']}],
    nota: 'heredó el ducado de su suegro', notaEn: 'he inherited the duchy from his father-in-law'},
  ...sigueCorona('JOHNSIGBRAND', 'ndb:JOHNSIGBRAND', ['Der Frieden von Xanten (1614) brachte die Teilung der Lande (Jülich-Berg an Pfalz-Neuburg).', '† 23.12.1619 (2.1.1620 neuenStils) Berlin'],
    [['Cléveris', 1614, 1619, 'Duque'], ['Mark', 1614, 1619, 'Conde'], ['Ravensberg', 1614, 1619, 'Conde']]),
  [g('GEORGEWILLIAMBRAND', 'Brandeburgo', 1619, 1640, 'Elector')]: {s: [{f: 'ndb:GEORGEWILLIAMBRAND', q: ['bei seinem Regierungsantritt (23. Decbr. 1619)', '† 1.12.1640 Königsberg (Preußen)']}]},
  ...sigueCorona('GEORGEWILLIAMBRAND', 'ndb:GEORGEWILLIAMBRAND', ['bei seinem Regierungsantritt (23. Decbr. 1619)', '† 1.12.1640 Königsberg (Preußen)'],
    [['Prusia', 1619, 1640, 'Duque'], ['Cléveris', 1619, 1640, 'Duque'], ['Mark', 1619, 1640, 'Conde'], ['Ravensberg', 1619, 1640, 'Conde']]),
  ...Object.fromEntries([['Cléveris', 'Duque'], ['Mark', 'Conde'], ['Ravensberg', 'Conde']].map(([t, titulo]) => [g('FREDWILGREAT', t, 1640, 1688, titulo), {s: [{f: 'ndb:FREDWILGREAT', q: [
    'V Kf. Georg Wilhelm v. B. († 1640)', 'die Politik der mit kaiserlichen, spanischen und holländischen Regimentern geplagten Territorien Kleve, Mark und Ravensberg lenkte', '† 9.5.1688 Potsdam']}]}])),
  ...sigueCorona('FRED1PRUSSIA', 'ndb:FRED1PRUSSIA', ['V Kf. Friedrich Wilhelm v. Brandenburg († 1688', '† 25.2.1713 Berlin'],
    [['Cléveris', 1688, 1713, 'Duque'], ['Mark', 1688, 1713, 'Conde'], ['Ravensberg', 1688, 1713, 'Conde']]),
  // Cléveris-Jülich, Federico II, Francisco I (NDB)
  ...Object.fromEntries([['Jülich', 'Duque'], ['Cléveris', 'Duque'], ['Berg', 'Duque'], ['Mark', 'Conde'], ['Ravensberg', 'Conde']].map(([t, titulo]) => [g('WILHELM5CLEVES', t, 1539, 1592, titulo), {s: [{f: 'ndb:WILHELM5CLEVES', q: [
    'Herzog von Jülich, Kleve und Berg, Graf von der Mark und Ravensberg', '5.1.1592 Düsseldorf', 'V Johann III. („der Friedfertige“) (1490–1539)']}]}])),
  ...Object.fromEntries([['Jülich', 1511, 'Duque'], ['Berg', 1511, 'Duque'], ['Cléveris', 1521, 'Duque'], ['Mark', 1521, 'Conde']].map(([t, d, titulo]) => [g('JOHN3CLEVES', t, d, 1539, titulo), {s: [{f: 'ndb:JOHN3CLEVES', q: [
    'Herzog von Kleve-Mark (seit 1521) und Jülich-Berg (seit 1511), * 10.11.1490, † 6.2.1539']}]}])),
  [g('JOHN3CLEVES', 'Ravensberg', 1511, 1539, 'Conde')]: {c: 'approximate', s: [{f: 'ndb:JOHN3CLEVES', q: ['Herzog von Kleve-Mark (seit 1521) und Jülich-Berg (seit 1511), * 10.11.1490, † 6.2.1539']}],
    nota: 'Ravensberg formaba parte de la herencia de Jülich-Berg', notaEn: 'Ravensberg was part of the Jülich-Berg inheritance'},
  [g('FED2HOH', 'Sicilia', 1198, 1250, 'Rey')]: {s: [{f: 'ndb:FED2HOH', q: ['M Konstanze († 1198), T d. Kg. Roger II. v. Sizilien', '† 13.12.1250 Castel Fiorentino bei Lucera']}]},
  [g('FED2HOH', 'Alemania', 1212, 1250, 'Rey de Romanos')]: {s: [{f: 'ndb:FED2HOH', q: ['nahm F. im Februar 1212 mit Zustimmung Innocenz\' III. die ihm von der deutschen Fürsten-Opposition angebotene Wahl zum König an', '† 13.12.1250 Castel Fiorentino bei Lucera']}]},
  [g('FED2HOH', 'Sacro Imperio', 1220, 1250, 'Emperador')]: {s: [{f: 'ndb:FED2HOH', q: ['wurde am 22.11. in der Peterskirche von Honorius III. zum Kaiser gekrönt', '† 13.12.1250 Castel Fiorentino bei Lucera']}]},
  [g('FED2HOH', 'Jerusalén', 1225, 1228, 'Rey')]: {s: [{f: 'ndb:FED2HOH', q: ['vermählte er sich im November 1225 mit Isabella von Brienne und erlangte damit den Anspruch auf das Königreich Jerusalem', 'Isabella (Jolanthe) (gestorben 1228)']}],
    nota: 'rey por su esposa hasta la muerte de esta', notaEn: 'king through his wife until her death'},
  [g('FRAN1HRE', 'Alemania', 1745, 1765, 'Rey de Romanos')]: {s: [{f: 'ndb:FRAN1HRE', q: ['Am 13.9.1745 zum Kaiser gewählt, wurde er am 4.10. zu Frankfurt gekrönt.', '† 18.8.1765 Innsbruck']}]},
  ...Object.fromEntries(['Lorena', 'Bar'].map(t => [g('FRAN1HRE', t, 1729, 1737, 'Duque'), {c: 'approximate', s: [{f: 'ndb:FRAN1HRE', q: [
    'V Hzg. Leopold v. Lothringen (1679–1729)', 'verzichtete 1736 nach langem Sträuben auf Lothringen, das an den entthronten Polenkönig Leszczynski']}],
    nota: 'la renuncia de 1736 se hizo efectiva en 1737', notaEn: 'the 1736 renunciation took effect in 1737'}])),
  // Baviera-Holanda, Alberto III, Guillermo de Holanda y reyes nórdicos (NDB)
  ...Object.fromEntries(['Holanda', 'Henao', 'Zelanda'].map(t => [g('ALB1BAV', t, 1358, 1389, 'Regente'), {c: 'approximate', s: [{f: 'ndb:ALB1BAV', q: [
    'übernahm A. zu Anfang des J. 1358 auch dort die Regierung mit dem Titel eines „Ruwaard“ (Ruhebewahrer, Regent); erst nach Wilhelms am 15. April 1388 erfolgten Tode nannte er sich Graf.']}],
    nota: 'la fuente da la muerte de Guillermo en abril de 1388', notaEn: 'the source dates William’s death to April 1388'}])),
  [g('ALB1BAV', 'Zelanda', 1389, 1404, 'Conde')]: {c: 'approximate', s: [{f: 'ndb:ALB1BAV', q: [
    'erst nach Wilhelms am 15. April 1388 erfolgten Tode nannte er sich Graf.', '† im Haag 13. Dec. 1404']}],
    nota: 'la fuente fecha el comienzo en 1388', notaEn: 'the source dates the start to 1388'},
  [g('ALB3AUST', 'Austria', 1365, 1395, 'Duque')]: {s: [{f: 'ndb:ALB3AUST', q: [
    'Nach dem Tode seines Bruders und Vormunds Rudolf IV. übernahm A. 1365 gemeinsam mit seinem jüngeren Bruder Leopold III. die Regierung.', '† 29.8.1395 Schloß Laxenburg']}]},
  [g('ALB3AUST', 'Tirol', 1365, 1378, 'Conde')]: {c: 'approximate', s: [{f: 'ndb:ALB3AUST', q: [
    'übernahm A. 1365 gemeinsam mit seinem jüngeren Bruder Leopold III. die Regierung',
    'kam es am 25.9.1379 zu einer Teilung, nach der Albrecht Nieder- und Oberösterreich, Leopold Steiermark, Kärnten, Krain, Tirol']}],
    nota: 'gobierno conjunto hasta la partición de Neuberg', notaEn: 'joint rule until the Neuberg partition'},
  [g('GUILLERMOHOLANDA', 'Alemania', 1247, 1254, 'Rey de Romanos')]: {s: [
    {f: 'ndb:GUILLERMOHOLANDA', q: ['erhoben die antistaufischen Fürsten am 3.10.1247 in Worringen (bei Köln) W. zum neuen König.']},
    {f: 'ndb:CONRADO4HOH', q: ['† 21.5.1254 bei Lavello (Provinz Potenza)']}], nota: 'antirrey frente a Conrado IV', notaEn: 'anti-king against Conrad IV'},
  [g('GUILLERMOHOLANDA', 'Alemania', 1255, 1256, 'Rey de Romanos')]: {s: [
    {f: 'ndb:CONRADO4HOH', q: ['† 21.5.1254 bei Lavello (Provinz Potenza)']}, {f: 'ndb:GUILLERMOHOLANDA', q: ['† 28.1.1256']}]},
  [g('ERICOPOMERANIA', 'Suecia', 1396, 1434, 'Rey')]: {c: 'approximate', s: [{f: 'ndb:ERICOPOMERANIA', q: [
    'daß ihm zunächst in Dänemark, und am 11. Juni 1396 auch in Schweden gehuldigt wurde. Am 13. Juli 1397 wurde durch den Vertrag zu Calmar die Union der drei nordischen Reic']}],
    nota: '1434 es la sublevación sueca contra su gobierno', notaEn: '1434 is the Swedish rising against his rule'},
  [g('ERICOPOMERANIA', 'Suecia', 1434, 1439, 'Rey')]: {c: 'approximate', s: [{f: 'ndb:ERICOPOMERANIA', q: [
    'erklärten E., der sich nach Gotland zurückgezogen hatte, für abgesetzt (1439). Schweden und Norwegen schlossen sich an.']}],
    nota: 'reinado contestado tras la sublevación sueca', notaEn: 'a contested reign after the Swedish rising'},
  [g('CRISTIAN1NORD', 'Noruega', 1450, 1481, 'Rey')]: {s: [{f: 'ndb:CRISTIAN1NORD', q: [
    'Es gelang ihm, seine Wahl und Krönung zum norwegischen (2.8.1450)', '† 21./22.5.1481 Kopenhagen']}]},
  [g('CHRISTIAN3DEN', 'Noruega', 1537, 1559, 'Rey')]: {c: 'approximate', s: [{f: 'ndb:CHRISTIAN3DEN', q: [
    'Am 12.8.1537 fand in der Marienkirche zu Kopenhagen die Königskrönung, die erste in evangelischer Form, durch Bugenhagen statt', '† 1.1.1559 Koldinghus']}],
    nota: 'Noruega quedó unida a la corona danesa', notaEn: 'Norway was tied to the Danish crown'},
  // Sajonia-Polonia, Enrique VII, Otakar I, Jorge II, Eugenio, Vladislao II (NDB)
  [g('AUGUST2SAXPOL', 'Polonia', 1697, 1704, 'Rey')]: {s: [{f: 'ndb:AUGUST2SAXPOL', q: ['König von Polen (als August II, 1697–1704, 1709-33)']}]},
  [g('AUGUST2SAXPOL', 'Lituania', 1697, 1704, 'Gran duque')]: {c: 'approximate', s: [{f: 'ndb:AUGUST2SAXPOL', q: ['König von Polen (als August II, 1697–1704, 1709-33)']}],
    nota: 'el gran ducado seguía a la corona polaca en la Mancomunidad', notaEn: 'the grand duchy followed the Polish crown in the Commonwealth'},
  [g('AUGUST3SAXPOL', 'Lituania', 1733, 1763, 'Gran duque')]: {c: 'approximate', s: [{f: 'ndb:AUGUST3SAXPOL', q: ['König von Polen (als August III.), * 17.10.1696 Dresden, † 5.10.1763 Dresden', 'V Frdr. Aug. I. († 1733']}],
    nota: 'el gran ducado seguía a la corona polaca en la Mancomunidad', notaEn: 'the grand duchy followed the Polish crown in the Commonwealth'},
  [g('ENRIQ7', 'Luxemburgo', 1288, 1313, 'Conde')]: {s: [{f: 'ndb:ENRIQ7', q: [
    'Die Schlacht von Wöringen (1288) entschied den limburger Erbfolgekrieg zu Ungunsten Heinrichs III. und kostete ihm das Leben.', '† 24.8.1313 Buonconvento bei Siena']}]},
  [g('OTAK1', 'Bohemia', 1198, 1230, 'Rey')]: {s: [{f: 'ndb:OTAK1', q: ['König von Böhmen (seit 1198)', '† 15.12.1230 vermutlich Prag']}]},
  [g('GEORGE2GB', 'Escocia', 1727, 1760, 'Rey')]: {s: [{f: 'ndb:GEORGE2GB', q: ['Kurfürst von Hannover, König von Großbritannien und Irland', '† 25.10.1760 London']}]},
  [g('EUGENIOSABOYA', 'Milán', 1706, 1716, 'Gobernador')]: {c: 'approximate', s: [{f: 'ndb:EUGENIOSABOYA', q: [
    'am 7.9.1706 wieder einen entscheidenden Sieg davonzutragen, der den Feind zur Räumung Oberitaliens zwang. Selbst zum Generalgouverneur Mailands']}],
    nota: 'el final del cargo no figura en el pasaje', notaEn: 'the end of the office is not in the passage'},
  ...sigueCorona('LADISLAO7HUN', 'ndb:LADISLAO7HUN', ['Als Matthias im April 1490 starb, trat auch W. mit Zustimmung seiner Unterthanen, die auf diesem Wege am leichtesten eine Vereinigung der verlorenen Nebenländer mit Böhmen ohne Geldzahlungen ermöglichen zu können meinten', 'am 13. März 1516, starb W.'],
    [['Moravia', 1490, 1516, 'Margrave'], ['Silesia', 1490, 1516, 'Soberano'], ['Alta Lusacia', 1490, 1516, 'Soberano'], ['Baja Lusacia', 1490, 1516, 'Margrave']]),
  [g('LADISLAO7HUN', 'Eslavonia', 1490, 1516, 'Rey')]: {c: 'approximate', s: [{f: 'ndb:LADISLAO7HUN', q: ['Am 11. Juni 1490 wurde er zu Ofen als König proclamirt.', 'am 13. März 1516, starb W.']}],
    nota: 'corona que seguía a la de Hungría', notaEn: 'a crown that followed the Hungarian one'},
  // Hungría (MedLands)
  [g('BELA4', 'Eslavonia', 1235, 1270, 'Rey')]: {c: 'approximate', s: [{f: 'fmg:HUNGARY', q: ['He succeeded his father in 1235 as BÉLA IV King of Hungary.', '(Nov 1206-Margaret Island, near Buda 2/3 May 1270']}], ...ESLAVONIA},
  [g('ESTEBV', 'Eslavonia', 1270, 1272, 'Rey')]: {c: 'approximate', s: [{f: 'fmg:HUNGARY', q: ['He succeeded his father in 1270 as ISTVÁN V King of Hungary.', 'ISTVÁN (Dec 1239-1 Aug 1272)']}], ...ESLAVONIA},
  [g('ANDRES2HUN', 'Eslavonia', 1205, 1235, 'Rey')]: {c: 'approximate', s: [{f: 'fmg:HUNGARY', q: ['He succeeded in 1205 as ANDRÁS II King of Hungary.', 'ANDRÁS (1176-21 Sep 1235']}], ...ESLAVONIA},
  [g('LADI3', 'Eslavonia', 1440, 1444, 'Rey')]: {c: 'disputed', s: [{f: 'fmg:HUNGARY', q: ['WŁADISŁAW (31 Oct 1424-killed in battle Varna 10 Nov 1444)',
    'He was elected ULÁSZLÓ I King of Hungary by a council of nobles at Buda in early 1440, before the birth of Ladislas [László], posthumous son of his predecessor']}],
    nota: 'corona húngara disputada con Ladislao el Póstumo', notaEn: 'Hungarian crown disputed with Ladislaus the Posthumous'},
  ...Object.fromEntries(['Croacia', 'Eslavonia'].map(t => [g('CARLOS1', t, 1308, 1342, 'Rey'), {c: 'approximate', s: [{f: 'fmg:HUNGARY', q: [
    'CHARLES ROBERT of Sicily (1288-Visegrad 16 Jul or 15 Aug 1342', 'He was recognised as King of Hungary after the death in 1301 of King András III and crowned KÁROLY I King of Hungary at Esztergom in Spring 1301.']}],
    nota: 'corona que seguía a la de Hungría; su reconocimiento general es de 1308', notaEn: 'a crown that followed the Hungarian one; general recognition dates from 1308'}])),
  [g('LUIS1', 'Eslavonia', 1342, 1382, 'Rey')]: {c: 'approximate', s: [{f: 'fmg:HUNGARY', q: ['CHARLES ROBERT of Sicily (1288-Visegrad 16 Jul or 15 Aug 1342',
    'LAJOS, son of KÁROLY I King of Hungary & his third wife Elźbieta of Poland (4/5 Mar 1326-Tarnow/Tyrnau 10/11 Sep 1382']}], ...ESLAVONIA},
  ...Object.fromEntries(['Hungría', 'Croacia', 'Eslavonia'].flatMap(t => [
    [g('MARIA1H', t, 1382, 1385, 'Reina'), {c: t === 'Hungría' ? 'documented' : 'approximate', s: [{f: 'fmg:HUNGARY', q: [
      'On the death of her father in 1382, she was declared heir to the throne and named King of Hungary, Dalmatia and Croatia, with her mother as regent. She was crowned at Székesfehérvár 17 Sep 1382.',
      'Queen Mária was forced to renounce her rights 31 Dec 1385, following the invasion of Hungary by King Charles, who was crowned king of Hungary at Buda.']}]}],
    [g('MARIA1H', t, 1386, 1395, 'Reina'), {c: t === 'Hungría' ? 'documented' : 'approximate', s: [{f: 'fmg:HUNGARY', q: [
      'She was restored in Feb 1386 after Charles was murdered.', '(1371-Buda 1395, bur Warasdin)']}]}]])),
  ...Object.fromEntries(['Hungría', 'Croacia', 'Eslavonia'].map(t => [g('WEN3', t, 1301, 1305, 'Rey'), {c: 'disputed', s: [{f: 'fmg:HUNGARY', q: [
    'He was chosen as king of Hungary in 1301 by part of the Hungarian nobility and crowned VENCEL/LÁSZLÓ King of Hungary. He succeeded his father in 1305 as WENZEL III King of Bohemia.']}],
    nota: 'elegido por una parte de la nobleza frente a Carlos Roberto', notaEn: 'chosen by part of the nobility against Charles Robert'}])),
  // Bohemia (MedLands BOHEMIA)
  [g('WEN2', 'Bohemia', 1278, 1305, 'Rey')]: {c: 'approximate', s: [{f: 'fmg:BOHEMIA', q: ['He succeeded in 1283 as WENZEL II King of Bohemia.', '17 Sep 1271-21 Jun 1305']}],
    nota: 'heredó en 1278 siendo menor; MedLands cuenta su gobierno desde 1283', notaEn: 'he inherited in 1278 as a minor; MedLands counts his rule from 1283'},
  ...sigueCorona('WEN2', 'fmg:BOHEMIA', ['He succeeded in 1283 as WENZEL II King of Bohemia.', '17 Sep 1271-21 Jun 1305'], [['Moravia', 1283, 1305, 'Margrave']]),
  ...sigueCorona('WEN3', 'fmg:BOHEMIA', ['He succeeded his father in 1305 as WENZEL III King of Bohemia.', '6 Oct 1289-murdered Olmütz [Olomouc] 4 Aug 1306'], [['Moravia', 1305, 1306, 'Margrave']]),
  [g('WEN3', 'Polonia', 1305, 1306, 'Rey')]: {c: 'disputed', s: [{f: 'fmg:BOHEMIA', q: ['He also claimed to succeed his father as king of Poland', '6 Oct 1289-murdered Olmütz [Olomouc] 4 Aug 1306']}],
    nota: 'corona polaca reclamada frente a Ladislao el Breve', notaEn: 'Polish crown claimed against Władysław the Short'},
  // Borgoña (MedLands BURGUNDY)
  ...Object.fromEntries([['Holanda', 1433], ['Auxerre', 1435], ['Ponthieu', 1435]].map(([t, d]) => [g('FEL3BORG', t, d, 1467, 'Conde'), {c: 'documented', s: [{f: 'fmg:BURGUNDY', q: [
    d === 1433 ? 'Comte de Hainaut, Count of Holland and Seeland, Mgf van Antwerpen 1433.' : "Comte d'Auxerre, de Mâcon, de Vermandois, d'Amiens, de Ponthieu, d'Eu et de Boulogne 1435.", 'Dijon 31 Jul 1396-Bruges 15 Jun 1467']}]}])),
  [g('FEL3BORG', 'Namur', 1429, 1467, 'Conde')]: {c: 'approximate', s: [{f: 'fmg:BURGUNDY', q: ['Marquis de Namur 1421, confirmed 1428.', 'Dijon 31 Jul 1396-Bruges 15 Jun 1467']}],
    nota: 'MedLands fecha la compra de Namur en 1421 (confirmada en 1428); la ficha empieza al tomar posesión', notaEn: 'MedLands dates the purchase of Namur to 1421 (confirmed 1428); the record starts when he took possession'},
  ...Object.fromEntries(['Flandes', 'Artois', 'Condado de Borgoña'].map(t => [g('JUAN1BORG', t, 1405, 1419, 'Conde'), {c: 'approximate', s: [{f: 'fmg:BURGUNDY', q: [
    'He succeeded his father in 1404 as JEAN "Sans Peur" Duke of Burgundy, first pair de France, Count of Flanders, Comte Palatin de Bourgogne.', 'Arras 16 or 20 Mar 1405', 'The Geste des Nobles records the murder 10 Sep 1419']}],
    nota: 'condados heredados de su madre, Margarita de Flandes, muerta en 1405', notaEn: 'counties inherited from his mother, Margaret of Flanders, who died in 1405'}])),
  // Francia (MedLands CAPET)
  [g('LUIS12FRA', 'Milán', 1499, 1499, 'Duque')]: {c: 'approximate', s: [{f: 'fmg:CAPET', q: ['He conquered Milan 6 Oct 1499, losing it shortly after']}]},
  [g('LUIS12FRA', 'Milán', 1500, 1512, 'Duque')]: {c: 'approximate', s: [{f: 'fmg:CAPET', q: ['but reconquering it in Spring 1501', 'He was invested as duke of Milan by the emperor 7 Apr 1505, confirmed at Trento 14 Jun 1509.']}],
    nota: 'MedLands fecha la reconquista en la primavera de 1501', notaEn: 'MedLands dates the reconquest to spring 1501'},
  [g('LUIS12FRA', 'Nápoles', 1501, 1504, 'Rey')]: {c: 'documented', s: [{f: 'fmg:CAPET', q: ['He entered Naples in Aug 1501', 'lost the kingdom under the Peace of Lyon 31 Mar 1504']}]},
  [g('FRAN1FRA', 'Milán', 1515, 1521, 'Duque')]: {c: 'documented', s: [{f: 'fmg:CAPET', q: ['defeated the Swiss at Marignano 13 Sep 1515 after which Lombardy submitted to him', 'He lost Milan 17 Nov 1521']}]},
  [g('FRAN1FRA', 'Saboya', 1536, 1547, 'Gobernante')]: {c: 'documented', s: [{f: 'fmg:CAPET', q: ['In 1536, he conquered the territory of the Duke of Savoy', 'Château de Rambouillet 31 Mar 1547']}]},
  [g('ENRIQ2FRA', 'Saboya', 1547, 1559, 'Gobernante')]: {c: 'approximate', s: [{f: 'fmg:CAPET', q: ['He succeeded his father in 1547 as HENRI II King of France', 'Paris 10 Jul 1559']}],
    nota: 'la ocupación francesa de Saboya siguió hasta la paz de Cateau-Cambrésis (1559)', notaEn: 'the French occupation of Savoy lasted until the Peace of Cateau-Cambrésis (1559)'},
  ...Object.fromEntries([[1610, 1620], [1620, 1643]].map(([d, h]) => [g('LUIS13FRA', 'Navarra', d, h, 'Rey'), {c: 'approximate', s: [{f: 'fmg:CAPET', q: ['He succeeded his father in 1610 as LOUIS XIII King of France and Navarre.', 'Saint-Germain-en-Laye 14 May 1643']}],
    nota: 'MedLands da el título navarro de 1610 a 1643; el corte de 1620 es la unión de Navarra a Francia', notaEn: 'MedLands gives the Navarrese title from 1610 to 1643; the 1620 break is the union of Navarre with France'}])),
  ...sigueCorona('LUIS14FRA', 'fmg:CAPET', ['He succeeded his father in 1643 as LOUIS XIV King of France.', 'Saint-Germain-en-Laye 5 Sep 1638-Versailles 1 Sep 1715'], [['Navarra', 1643, 1715, 'Rey']]),
  // Inglaterra (MedLands ENGLAND, NORMANDY, ANJOU)
  [g('RICARDO1ING', 'Aquitania', 1172, 1199, 'Duque')]: {c: 'documented', s: [{f: 'fmg:ENGLAND,%20Kings%201066-1603', q: ['Duke of Aquitaine in 1172.', 'Chalus 6 Apr 1199']}]},
  ...sigueCorona('RICARDO1ING', 'fmg:ENGLAND,%20Kings%201066-1603', ['He succeeded his father as RICHARD I', 'crowned 2 Sep 1189 at Westminster Abbey', 'Chalus 6 Apr 1199'], [['Anjou', 1189, 1199, 'Conde'], ['Maine', 1189, 1199, 'Conde']]),
  [g('ENRIQ6ING', 'Inglaterra', 1470, 1471, 'Rey')]: {c: 'documented', s: [{f: 'fmg:ENGLAND,%20Kings%201066-1603', q: ['He was restored to the throne 30 Oct 1470, but deposed again 11 Apr 1471.']}]},
  [g('HENRY2ING', 'Normandía', 1150, 1189, 'Duque')]: {c: 'documented', s: [{f: 'fmg:NORMANDY', q: ['but resigned the dukedom to his eldest son in 1150.', 'Château de Chinon 6 Jul 1189']}]},
  ...sigueCorona('HENRY2ING', 'fmg:ANJOU,%20MAINE', ['He succeeded his father in 1151 as HENRI Comte d’Anjou, Duke of Normandy.', 'Château de Chinon 6 Jul 1189'], [['Maine', 1151, 1189, 'Conde']]),
  // Anjou de Nápoles (MedLands SICILY, PROVENCE)
  [g('CARLOS1ANJ', 'Sicilia', 1266, 1282, 'Rey')]: {c: 'documented', s: [{f: 'fmg:PROVENCE', q: ['crowned at St Peter’s Rome 6 Jan 1266']}, {f: 'fmg:SICILY', q: ['The massacre of the French in Palermo 30 Mar 1282 led to general rebellion in Sicily against French rule']}]},
  [g('CARLOS1ANJ', 'Nápoles', 1282, 1285, 'Rey')]: {c: 'documented', s: [{f: 'fmg:SICILY', q: ['The massacre of the French in Palermo 30 Mar 1282 led to general rebellion in Sicily against French rule']}, {f: 'fmg:PROVENCE', q: ['Foggia 7 Jan 1285']}]},
  [g('CARLOS1ANJ', 'Provenza', 1246, 1267, 'Conde')]: {c: 'documented', s: [{f: 'fmg:PROVENCE', q: ['Marquis de Provence and Comte de Forcalquier 1246, by right of his wife.', 'Naples 23 Sep 1267']}]},
  [g('CARLOS1ANJ', 'Provenza', 1268, 1285, 'Conde')]: {c: 'approximate', s: [{f: 'fmg:SICILY', q: ['whom she designated as heir to Provence']}, {f: 'fmg:PROVENCE', q: ['Foggia 7 Jan 1285']}],
    nota: 'siguió gobernando Provenza tras la muerte de Beatriz, que la había legado a su hijo Carlos', notaEn: 'he kept ruling Provence after the death of Beatrice, who had left it to their son Charles'},
  [g('CARLOS2NAP', 'Nápoles', 1285, 1309, 'Rey')]: {c: 'documented', s: [{f: 'fmg:SICILY', q: ['He succeeded his father as CHARLES II "le Boiteux" King of Naples', 'He was released 8 Nov 1288', 'Palace of Poggioreale 5 May 1309']}]},
  [g('CARLOS2NAP', 'Provenza', 1285, 1309, 'Conde')]: {c: 'approximate', s: [{f: 'fmg:SICILY', q: ['whom she designated as heir to Provence', 'Palace of Poggioreale 5 May 1309']}],
    nota: 'heredero de Provenza por el testamento de su madre; sucedió a la muerte de su padre en 1285', notaEn: 'heir to Provence under his mother’s will; he succeeded on his father’s death in 1285'},
  // Saboya (MedLands SAVOY)
  [g('AMEDEO8SAB', 'Saboya', 1391, 1415, 'Conde')]: {c: 'approximate', s: [{f: 'fmg:SAVOY', q: ['He succeeded his father in 1391 as AMEDEE VIII Comte de Savoie, under the regency of his paternal grandmother.', 'He was created Duke of Savoy by Sigmund King of Germany in 1417']}],
    nota: 'MedLands fecha el título ducal en 1417', notaEn: 'MedLands dates the ducal title to 1417'},
  [g('AMEDEO8SAB', 'Piamonte', 1416, 1440, 'Príncipe')]: {c: 'approximate', s: [{f: 'fmg:SAVOY', q: ['Signore del Piemonte 1419.', 'He abdicated 7 Nov 1434', 'He was elected anti-pope Felix V 14 Dec 1439']}],
    nota: 'MedLands da el señorío del Piamonte desde 1419 y la abdicación en 1434', notaEn: 'MedLands gives the lordship of Piedmont from 1419 and the abdication in 1434'},
  [g('VICTORAMADEO2SAB', 'Piamonte', 1675, 1730, 'Príncipe')]: {c: 'approximate', s: [{f: 'fmg:SAVOY', q: ['He succeeded his father in 1675 as VICTOR AMEDEE II Duke of Savoy, minor until 1680.', 'He abdicated in favour of his son 3 Sep 1730.']}], nota: 'tierra que seguía a la corona o la herencia principal', notaEn: 'a land that followed the main crown or inheritance'},
  [g('VICTORAMADEO2SAB', 'Sicilia', 1713, 1720, 'Rey')]: {c: 'approximate', s: [{f: 'fmg:SAVOY', q: ['He was proclaimed King of Sicily 22 Sep 1713.', 'He exchanged Sicily for Sardinia, and was proclaimed VITTORIO AMEDEO II King of Sardinia 2 Aug 1718.']}],
    nota: 'MedLands fecha el canje de Sicilia por Cerdeña en 1718; la entrega se hizo en 1720', notaEn: 'MedLands dates the exchange of Sicily for Sardinia to 1718; the handover took place in 1720'},
  [g('VICTORAMADEO2SAB', 'Cerdeña', 1720, 1730, 'Rey')]: {c: 'approximate', s: [{f: 'fmg:SAVOY', q: ['He exchanged Sicily for Sardinia, and was proclaimed VITTORIO AMEDEO II King of Sardinia 2 Aug 1718.', 'He abdicated in favour of his son 3 Sep 1730.']}],
    nota: 'MedLands fecha el canje de Sicilia por Cerdeña en 1718; la entrega se hizo en 1720', notaEn: 'MedLands dates the exchange of Sicily for Sardinia to 1718; the handover took place in 1720'},
  // Castilla (MedLands CASTILE)
  ...Object.fromEntries(['Castilla', 'León'].map(t => [g('ENRIQ2CAST', t, 1366, 1367, 'Rey'), {c: 'disputed', s: [{f: 'fmg:CASTILE', q: ['Enrique was crowned King at Burgos 29 Mar 1366.', 'battle of Nájera 3 Apr 1367 defeated Enrique']}],
    nota: 'reinado disputado con Pedro I', notaEn: 'reign disputed with Peter I'}])),
  // Lorena (MedLands LORRAINE)
  ...sigueCorona('FRANCISCO1LORENA', 'fmg:LORRAINE', ['He succeeded his father in 1544 as FRANÇOIS I Duke of Lorraine.', 'Plombières 12 Jun 1545'], [['Bar', 1544, 1545, 'Duque']]),
  ...Object.fromEntries([[1704, 1709], [1733, 1736]].map(([d, h]) => [g('STAN1LESZ', 'Lituania', d, h, 'Gran duque'), {c: 'disputed', s: [{f: 'fmg:LORRAINE', q: ['He was elected STANISLAW King of Poland 1705-1709, 1733-1735.']}],
    nota: 'corona disputada con Augusto II y Augusto III', notaEn: 'crown disputed with Augustus II and Augustus III'}])),
  ...sigueCorona('STAN1LESZ', 'fmg:LORRAINE', ['installed him as STANISLAW Duke of Lorraine', 'François III finally signing the act of transfer of Lorraine to Stanislas 13 Feb 1737', '20 Oct 1677-23 Feb 1766'], [['Bar', 1737, 1766, 'Duque']]),
  // Polonia-Lituania (MedLands POLAND)
  ...Object.fromEntries([[1544, 1548], [1549, 1572]].map(([d, h]) => [g('SEGIS2JAG', 'Lituania', d, h, 'Gran duque'), {c: 'approximate', s: [{f: 'fmg:POLAND', q: ['He succeeded in 1522 as Grand Prince of Lithuania.', 'He succeeded his father in 1548 as ZYGMUNT II AUGUST King of Poland.', 'Knyszyn 7 Jul 1572']}],
    nota: 'MedLands fecha su elevación como gran príncipe en 1522, en vida de su padre', notaEn: 'MedLands dates his elevation as grand prince to 1522, in his father’s lifetime'}])),
  ...sigueCorona('SEGIS3VASA', 'fmg:POLAND', ['He succeeded in 1587 as ZYGMUNT III King of Poland.', 'Warsaw 30 Apr 1632'], [['Lituania', 1587, 1632, 'Gran duque']]),
  // Chipre y Jerusalén (MedLands CYPRUS)
  [g('HENRY2CYPRUS', 'Jerusalén', 1285, 1291, 'Rey')]: {c: 'documented', s: [{f: 'fmg:CYPRUS', q: ['He succeeded his brother in 1285 as HENRI II King of Cyprus, crowned 24 Jun 1285, and as King of Jerusalem.', 'the city fell 18 May 1291']}]},
  [g('HENRY2CYPRUS', 'Jerusalén', 1291, 1324, 'Rey')]: {c: 'approximate', s: [{f: 'fmg:CYPRUS', q: ['After the fall of Acre, the kingdom of Jerusalem continued to maintain a fictive separate existence', 'The Chronicle of Amadi records the death 31 Mar, in 1324']}],
    nota: 'título sin territorio tras la caída de Acre', notaEn: 'a title without territory after the fall of Acre'},
  [g('HENRY2CYPRUS', 'Chipre', 1285, 1306, 'Rey')]: {c: 'documented', s: [{f: 'fmg:CYPRUS', q: ['He succeeded his brother in 1285 as HENRI II King of Cyprus, crowned 24 Jun 1285', 'who seized power in 1306']}]},
  [g('HENRY2CYPRUS', 'Chipre', 1306, 1310, 'Rey')]: {c: 'disputed', s: [{f: 'fmg:CYPRUS', q: ['The Knights Templar conspired with the king\'s brother Amaury, who seized power in 1306.', 'After the assassination of Amaury in Jun 1310']}],
    nota: 'su hermano Amalarico gobernó en su lugar', notaEn: 'his brother Amalric ruled in his place'},
  [g('HENRY2CYPRUS', 'Chipre', 1310, 1324, 'Rey')]: {c: 'documented', s: [{f: 'fmg:CYPRUS', q: ['landed at Famagusta 27 Aug 1310', 'The Chronicle of Amadi records the death 31 Mar, in 1324']}]},
  // Inglaterra, Lorena (MedLands)
  [g('ENRIQ5ING', 'Inglaterra', 1413, 1422, 'Rey')]: {c: 'documented', s: [{f: 'fmg:ENGLAND,%20Kings%201066-1603', q: ['He succeeded his father in 1413 as HENRY V King of England.', 'Château du Bois de Vincennes 31 Aug 1422']}]},
  [g('CRISTINADIN', 'Lorena', 1545, 1552, 'Regente')]: {c: 'documented', s: [{f: 'fmg:LORRAINE', q: ['She was joint regent of Lorraine 1545-1552 for her son.']}]},
  [g('RENATOANJOU', 'Nápoles', 1435, 1442, 'Rey')]: {c: 'disputed', s: [{f: 'fmg:LORRAINE', q: ['Queen Giovanna having died 2 Feb 1435', 'He entered Naples 22 May 1438 as RENE King of Sicily and Jerusalem, but was expelled by Alfonso V King of Aragon 2 Jun 1442.']}],
    nota: 'reino disputado con Alfonso V de Aragón', notaEn: 'kingdom disputed with Alfonso V of Aragon'},
  [g('RENATOANJOU', 'Bar', 1430, 1480, 'Duque')]: {c: 'approximate', s: [{f: 'fmg:LORRAINE', q: ['Duc de Bar 3 Aug 1419, by cession of his great uncle Cardinal Louis Duc de Bar.', 'Aix-en-Provence 10 Aug 1480']}],
    nota: 'MedLands fecha la cesión de Bar en 1419; la ficha empieza a la muerte del cardenal Luis', notaEn: 'MedLands dates the cession of Bar to 1419; the record starts on Cardinal Louis’s death'},
  // Irlanda (MedLands ENGLAND)
  [g('ENRIQ8ING', 'Irlanda', 1542, 1547, 'Rey')]: {c: 'documented', s: [{f: 'fmg:ENGLAND,%20Kings%201066-1603', q: ['King of Ireland from 1542.', 'A manuscript calendar records the death “V Kal Feb” in 1546 (O.S.)']}]},
  ...sigueCorona('ISABEL1ING', 'fmg:ENGLAND,%20Kings%201066-1603', ['She succeeded her half-sister 1558 as ELIZABETH I Queen of England.', 'Richmond Palace, Surrey 24 Mar 1603'], [['Irlanda', 1558, 1603, 'Reina']]),
  // Felipe V en Italia (MedLands CAPET)
  ...Object.fromEntries([['Nápoles', 1707, 'Rey'], ['Milán', 1706, 'Duque'], ['Cerdeña', 1708, 'Rey']].map(([t, h, titulo]) => [g('FEL5ESP', t, 1700, h, titulo), {c: 'approximate', s: [{f: 'fmg:CAPET', q: [
    'declared FELIPE V King of Spain publicly at Versailles 16 Nov 1700', 'He also succeeded as FILIPPO IV King of Naples and Sicily.', 'After the war of Spanish succession, he was confirmed as King of Spain in 1713 by the Treaty of Utrecht']}],
    nota: 'posesión de la Monarquía Hispánica perdida durante la guerra de Sucesión', notaEn: 'a possession of the Spanish Monarchy lost during the War of the Spanish Succession'}])),
  // Italia (Treccani, Dizionario Biografico degli Italiani)
  [g('RANUCCIO2FARN', 'Parma', 1646, 1694, 'Duque')]: {c: 'documented', s: [{f: 'trec:ranuccio-ii-farnese-duca-di-parma-e-piacenza', q: ['nel 1646, alla morte del padre, ne divenne il successore come duca di Parma, Piacenza e Castro', 'L’11 dicembre 1694 Ranuccio morì a Parma']}]},
  [g('LORENZOMEDICI', 'Florencia', 1469, 1492, 'Gobernante')]: {c: 'documented', s: [{f: 'trec:lorenzo-de-medici', q: ['la morte lo colse il 2 dic. 1469 dopo una penosa agonia', 'il passaggio del potere da Piero ai figli', 'La morte lo colse l’8 apr. 1492 nella villa di Careggi']}]},
  [g('FRANCESCO2ROVERE', 'Urbino', 1574, 1621, 'Duque')]: {c: 'documented', s: [{f: 'trec:francesco-maria-ii-della-rovere-duca-di-urbino', q: ['Morto il 28 sett. 1574 il padre, F. esordisce come duca', 'F., il 3 novembre, delega a lui il governo']}]},
  [g('FRANCESCO2ROVERE', 'Urbino', 1623, 1631, 'Duque')]: {c: 'documented', s: [{f: 'trec:francesco-maria-ii-della-rovere-duca-di-urbino', q: ['il 29 giugno 1623, dalla repentina scomparsa di Federico Ubaldo', 'ripiglia nelle proprie mani il governo', 'spegnendosi a Casteldurante (oggi Urbania) il 28 apr. 1631']}]},
  [g('FERRANTEGONZAGA', 'Guastalla', 1539, 1557, 'Conde')]: {c: 'documented', s: [{f: 'trec:ferrante-gonzaga', q: ['che aveva acquistato dagli eredi di casa Torelli nel giugno 1539', 'dove morì il 16 nov. 1557']}]},
  [g('FERRANTEGONZAGA', 'Trinacria', 1535, 1546, 'Virrey')]: {c: 'documented', s: [{f: 'trec:ferrante-gonzaga', q: ['Carlo V ne nominò viceré il G. (2 nov. 1535)', 'nel maggio 1546, infatti, lasciò l\'isola essendo stato nominato governatore di Milano']}]},
  [g('FERRANTEGONZAGA', 'Milán', 1546, 1554, 'Gobernador')]: {c: 'documented', s: [{f: 'trec:ferrante-gonzaga', q: ['Il 19 giugno il G. fece il suo ingresso a Milano.', 'a fine gennaio 1554, col pretesto di trattare della guerra di Fiandra, il G. fu chiamato alla corte']}]},
  [g('CESARBORJA', 'Romaña', 1501, 1503, 'Duque')]: {c: 'approximate', s: [{f: 'trec:cesare-borgia', q: ['conferendogli il 15 maggio il titolo di duca di Romagna', 'dopo la morte di Alessandro VI, negli ultimi mesi del 1503']}],
    nota: 'perdió la Romaña tras la muerte de su padre, Alejandro VI', notaEn: 'he lost the Romagna after the death of his father, Alexander VI'},
  [g('CATAMEDICI', 'Francia', 1560, 1563, 'Regente')]: {c: 'documented', s: [{f: 'trec:caterina-de-medici-regina-di-francia', q: ['Il 5 dic. 1560 era morto Francesco II.', 'Come reggente per il figlio decenne Carlo IX, C. stessa assunse il governo del regno.',
    'Già nell\'agosto del 1563, dopo la cacciata degli Inglesi da Le Havre, davanti al Parlamento di Rouen aveva fatto dichiarare maggiorenne il figlio Carlo IX']}]},
  // Corona de Aragón (RAH)
  [g('PEDRO4ARAG', 'Valencia', 1336, 1387, 'Rey')]: {c: 'documented', s: [{f: 'rah:PEDRO4ARAG', q: ['Barcelona, 5.I.1387. Rey de Aragón (1336-1387), rey de Valencia (Pedro II), conde de Barcelona (Pedro III).']}]},
  [g('PEDRO4ARAG', 'Mallorca', 1343, 1387, 'Rey')]: {c: 'documented', s: [{f: 'rah:PEDRO4ARAG', q: ['El mismo año, el rey de Mallorca fue declarado culpable en un proceso y desposeído de sus bienes y estados.',
    'Pedro el Ceremonioso incorporaba a su Corona el Reino de Mallorca-Rosellón', 'Barcelona, 5.I.1387.']}]},
  [g('PEDRO4ARAG', 'Cerdeña', 1336, 1387, 'Rey')]: {c: 'approximate', s: [{f: 'rah:PEDRO4ARAG', q: ['Rey de Aragón (1336-1387)', 'cuyo epicentro era el control de la isla de Cerdeña']}],
    nota: 'reino de la Corona de Aragón, disputado en la isla con los Doria y Arborea', notaEn: 'a kingdom of the Crown of Aragon, contested on the island by the Doria and Arborea'},
  // Imperio (Deutsche Biographie)
  [g('CARLOS7HRE', 'Bohemia', 1741, 1743, 'Rey')]: {c: 'disputed', s: [{f: 'ndb:CARLOS7HRE', q: ['Dort wurde dem Kurfürsten am 19.12.1741 als böhmischem König gehuldigt.', 'während die Franzosen Prag aufgaben']}],
    nota: 'corona disputada con María Teresa', notaEn: 'crown disputed with Maria Theresa'},
  [g('FED5PALBOH', 'Palatinado', 1610, 1623, 'Elector')]: {c: 'documented', s: [{f: 'ndb:FED5PALBOH', q: ['und er selber noch in minderjährigem Alter stand (19. September 1610)', 'Bei dem Regensburger Fürstentag (1622—23) wurde seine Kurwürde an den Herzog von Baiern übertragen']}]},
  [g('CONRADINOHOH', 'Jerusalén', 1254, 1268, 'Rey')]: {c: 'approximate', s: [{f: 'ndb:CONRADINOHOH', q: ['Konrad (Konradin), König von Jerusalem und Sicilien und Herzog von Schwaben', 'am 20. Mai 1254 starb', 'enthauptet in Neapel am 29. Okt. 1268.']}],
    nota: 'rey titular: no llegó a gobernar en Oriente', notaEn: 'titular king: he never ruled in the East'},
  ...Object.fromEntries([['Tirol', 'Conde'], ['Austria Anterior', 'Archiduque']].map(([t, titulo]) => [g('LEOP1HRE', t, 1665, 1705, titulo), {c: 'documented', s: [{f: 'ndb:LEOP1HRE', q: ['Eine wichtige Voraussetzung hierfür war der Anfall Tirols und der Vorlande 1665.', '† 5.5.1705 Wien']}]}])),
  [g('LEOP1HRE', 'Transilvania habsbúrgica', 1699, 1705, 'Soberano')]: {c: 'documented', s: [{f: 'ndb:LEOP1HRE', q: ['Der Friede von Karlowitz (26.1.1699) brachte L. neben dem bisher türk. Ungarn Slawonien und Siebenbürgen ein', '† 5.5.1705 Wien']}]},
  // Juan I y Martín I de Aragón (RAH, biografía de Martín I)
  [g('JUAN1ARAG', 'Aragón', 1387, 1396, 'Rey')]: {c: 'documented', s: [{f: 'rah:MARTIN1ARAG', q: ['Su hermano, Juan I, nada más comenzó su reinado, en 1387', 'Tras la accidentada muerte de Juan I en mayo de 1396']}]},
  ...sigueCorona('JUAN1ARAG', 'rah:MARTIN1ARAG', ['Su hermano, Juan I, nada más comenzó su reinado, en 1387', 'Tras la accidentada muerte de Juan I en mayo de 1396'],
    [['Condado de Barcelona', 1387, 1396, 'Conde'], ['Valencia', 1387, 1396, 'Rey'], ['Mallorca', 1387, 1396, 'Rey'], ['Cerdeña', 1387, 1396, 'Rey']]),
  ...Object.fromEntries([['Condado de Barcelona', 'Conde'], ['Valencia', 'Rey'], ['Mallorca', 'Rey'], ['Cerdeña', 'Rey']].map(([t, titulo]) => [g('MARTIN1ARAG', t, 1396, 1410, titulo), {c: 'documented', s: [{f: 'rah:MARTIN1ARAG', q: [
    'Barcelona, 31.V.1410. Rey de Aragón, Valencia, Mallorca, Cerdeña, conde de Barcelona (1396-1410)']}]}])),
};

function felipeV() {
  const testamento = 'En el testamento se establecía que su sucesor debía ser Felipe, el duque de Anjou.';
  const abdica = 'Felipe V abdicó en marzo de 1724, en su hijo Luis I.';
  const vuelve = 'Su retiro en La Granja duró poco. Luis I murió de viruelas en agosto de 1724.';
  const muere = 'Felipe V. Versalles (Francia), 19.XII.1683 – Madrid, 9.VII.1746. Rey de España.';
  const out = {};
  for (const t of ['Castilla', 'León', 'Navarra']) {
    out[g('FEL5ESP', t, 1700, 1724, 'Rey')] = {s: [{f: 'rah:FEL5ESP', q: [testamento, abdica]}]};
    out[g('FEL5ESP', t, 1724, 1746, 'Rey')] = {s: [{f: 'rah:FEL5ESP', q: [abdica, vuelve, muere]}]};
  }
  const fueros = 'En junio de 1707 se abolieron los fueros de Valencia y Aragón, en noviembre de 1715 los de Mallorca y en enero de 1716, los de Cataluña.';
  const guerra = {nota: 'durante la guerra de Sucesión el archiduque Carlos dominó parte de estos reinos; la Nueva Planta fecha el pleno control', notaEn: 'during the War of the Spanish Succession Archduke Charles held part of these realms; the Nueva Planta decrees date full control'};
  for (const [t, titulo] of [['Aragón', 'Rey'], ['Condado de Barcelona', 'Conde'], ['Valencia', 'Rey'], ['Mallorca', 'Rey']]) {
    out[g('FEL5ESP', t, 1700, 1724, titulo)] = {c: 'approximate', s: [{f: 'rah:FEL5ESP', q: [testamento, fueros, abdica]}], ...guerra};
    out[g('FEL5ESP', t, 1724, 1746, titulo)] = {s: [{f: 'rah:FEL5ESP', q: [vuelve, muere]}]};
  }
  out[g('FEL5ESP', 'Cerdeña', 1717, 1720, 'Rey')] = {c: 'approximate', s: [{f: 'rah:FEL5ESP', q: [
    'El fracaso de Alberoni tras la expectativa inicial que había generado la expedición a Cerdeña (invasión con un ejército de 40.000 hombres y derrota del cabo Passaro), se reflejó en la formación de la Cuádruple Alianza']}],
    nota: 'la ocupación de 1717 terminó con la cesión de la isla tras la Cuádruple Alianza', notaEn: 'the 1717 occupation ended with the island’s cession after the Quadruple Alliance'};
  return out;
}

// Coronas de un rey coronado en vida de su padre. «documentadas»: la
// coronación y la muerte del padre fijan los límites; «aproximadas»: coronas que
// siguen a otra (Croacia y Eslavonia a Hungría); «plenas»: desde la muerte del
// padre hasta la propia, cuando el año de inicio de la ficha o la corona no
// salen literalmente del pasaje.
function coronas(id, f, {corona, corona2, padre, muerte, documentadas = [], aproximadas = [], plenasDocumentadas = [], plenas = []}) {
  const out = {};
  const coronacion = [corona, corona2].filter(Boolean);
  const sigue = {nota: 'corona que seguía a la de Hungría o Bohemia', notaEn: 'a crown that followed the Hungarian or Bohemian one'};
  for (const [t, d, h, titulo] of documentadas) out[g(id, t, d, h, titulo)] = {s: [{f, q: [...coronacion, padre]}]};
  for (const [t, d, h, titulo] of aproximadas) out[g(id, t, d, h, titulo)] = {c: 'approximate', s: [{f, q: [...coronacion, padre]}], ...sigue};
  for (const [t, d, h, titulo] of plenasDocumentadas) out[g(id, t, d, h, titulo)] = {s: [{f, q: [padre, muerte]}]};
  for (const [t, d, h, titulo] of plenas) out[g(id, t, d, h, titulo)] = {c: 'approximate', s: [{f, q: [...coronacion, padre, muerte]}],
    nota: 'reinado pleno desde la muerte de su padre; la corona o el año de inicio se deducen de ella', notaEn: 'full reign from his father’s death; the crown or the starting year follow from it'};
  return out;
}

function ferdinandoII() {
  const id = 'FERN2EMP';
  const f = 'ndb:FERN2EMP';
  const wahl = 'gelang F. die Wahl zum König von Böhmen (6.6.1617) und zum König von Ungarn (16.5.1618)';
  const kaiser = 'Trotz der böhmischen Rebellion wurde F. am 26.8.1619 zum Kaiser gewählt.';
  const muerte = '† 15.2.1637 Wien';
  const matias = {f: 'ndb:MATIAS1EMP', q: ['† 20.3.1619 Wien']};
  const praga = {f: 'ndb:FED5PALBOH', q: ['blieb hier bis zum Zusammenbruch der pfälzischen Herrschaft im November 1620']};
  const out = {};
  const corregente = {nota: 'elegido en vida de Matías', notaEn: 'elected in Matthias’s lifetime'};
  out[g(id, 'Bohemia', 1617, 1619, 'Rey')] = {s: [{f, q: [wahl]}, matias], ...corregente};
  out[g(id, 'Hungría', 1618, 1619, 'Rey')] = {s: [{f, q: [wahl]}, matias], ...corregente};
  for (const t of ['Croacia', 'Eslavonia']) out[g(id, t, 1618, 1619, 'Rey')] = {c: 'approximate', s: [{f, q: [wahl]}, matias], nota: 'corona que seguía a la de Hungría', notaEn: 'a crown that followed the Hungarian one'};
  out[g(id, 'Bohemia', 1620, 1637, 'Rey')] = {s: [praga, {f, q: [muerte]}]};
  out[g(id, 'Alemania', 1619, 1637, 'Rey de Romanos')] = {s: [{f, q: [kaiser, muerte]}]};
  for (const [t, d, titulo] of [['Hungría', 1620, 'Rey'], ['Croacia', 1620, 'Rey'], ['Eslavonia', 1620, 'Rey'], ['Silesia', 1620, 'Soberano'], ['Moravia', 1621, 'Margrave']])
    out[g(id, t, d, 1637, titulo)] = {c: 'approximate', s: [{f, q: [wahl, muerte]}, praga],
      nota: 'reinado pleno tras la derrota de la rebelión bohemia', notaEn: 'full reign after the defeat of the Bohemian rebellion'};
  return out;
}

function rodolfoMatias() {
  const out = {};
  const r = 'ndb:RODOLFO2HRE';
  const coronas = 'Am 26. September 1572 wurde er zum König von Ungarn und am 22. Sept. 1575 zum König von Böhmen gekrönt';
  const padre = {f: 'ndb:MAXIM2', q: ['† 12.10.1576 Regensburg']};
  const cesion1608 = 'ließen sie dem Kaiser Böhmen nebst Schlesien und Lausitz, wogegen an M. die Lande, die sich mit ihm erhoben hatten, abgetreten wurden';
  const cesion1611 = 'ihm noch gelassene Herrschaft über Böhmen, Schlesien und die Lausitz niederlegen, worauf M. am 23. Mai 1611 von den böhmischen Ständen als König angenommen und feierlich gekrönt wurde';
  const sigue = {nota: 'corona que seguía a la de Hungría', notaEn: 'a crown that followed the Hungarian one'};
  out[g('RODOLFO2HRE', 'Hungría', 1572, 1576, 'Rey')] = {s: [{f: r, q: [coronas]}, padre]};
  out[g('RODOLFO2HRE', 'Bohemia', 1575, 1576, 'Rey')] = {s: [{f: r, q: [coronas]}, padre]};
  for (const t of ['Croacia', 'Eslavonia']) out[g('RODOLFO2HRE', t, 1572, 1576, 'Rey')] = {c: 'approximate', s: [{f: r, q: [coronas]}, padre], ...sigue};
  for (const t of ['Hungría', 'Croacia', 'Eslavonia']) out[g('RODOLFO2HRE', t, 1577, 1608, 'Rey')] = {c: 'approximate', s: [padre, {f: 'ndb:MATIAS1EMP', q: [cesion1608]}],
    nota: 'cedida a su hermano Matías en 1608; el inicio pleno es la muerte de su padre en 1576', notaEn: 'ceded to his brother Matthias in 1608; full rule begins at his father’s death in 1576'};
  out[g('RODOLFO2HRE', 'Moravia', 1576, 1608, 'Margrave')] = {c: 'approximate', s: [padre, {f: 'ndb:MATIAS1EMP', q: [cesion1608]}],
    nota: 'Moravia se unió a Matías en 1608', notaEn: 'Moravia joined Matthias in 1608'};
  for (const [t, d, titulo] of [['Bohemia', 1577, 'Rey'], ['Silesia', 1576, 'Soberano'], ['Alta Lusacia', 1576, 'Soberano'], ['Baja Lusacia', 1576, 'Margrave']])
    out[g('RODOLFO2HRE', t, d, 1611, titulo)] = {c: 'approximate', s: [padre, {f: 'ndb:MATIAS1EMP', q: [cesion1611]}],
      nota: 'reinado pleno desde la muerte de su padre hasta la renuncia de 1611', notaEn: 'full reign from his father’s death to the 1611 renunciation'};
  const m = 'ndb:MATIAS1EMP';
  out[g('MATIAS1EMP', 'Bohemia', 1611, 1617, 'Rey')] = {c: 'approximate', s: [{f: m, q: [cesion1611]}, {f: 'ndb:FERN2EMP', q: ['gelang F. die Wahl zum König von Böhmen (6.6.1617)']}],
    nota: 'siguió siendo rey hasta 1619; 1617 es la elección de Fernando', notaEn: 'he remained king until 1619; 1617 is Ferdinand’s election'};
  for (const [t, titulo] of [['Silesia', 'Soberano'], ['Alta Lusacia', 'Soberano'], ['Baja Lusacia', 'Margrave']])
    out[g('MATIAS1EMP', t, 1611, 1619, titulo)] = {s: [{f: m, q: [cesion1611, '† 20.3.1619 Wien']}]};
  for (const t of ['Croacia', 'Eslavonia']) out[g('MATIAS1EMP', t, 1608, 1619, 'Rey')] = {c: 'approximate', s: [{f: m, q: [cesion1608, '† 20.3.1619 Wien']}], ...sigue};
  return out;
}

// Tierras que seguían a la corona principal durante todo el reinado.
function sigueCorona(id, f, q, tierras) {
  return Object.fromEntries(tierras.map(([t, d, h, titulo]) => [g(id, t, d, h, titulo), {c: 'approximate', s: [{f, q}],
    nota: 'tierra que seguía a la corona o la herencia principal', notaEn: 'a land that followed the main crown or inheritance'}]));
}

function reyesEspana() {
  const out = {};
  const coronas = [['Castilla', 'Rey'], ['León', 'Rey'], ['Aragón', 'Rey'], ['Navarra', 'Rey'], ['Condado de Barcelona', 'Conde'], ['Valencia', 'Rey'], ['Mallorca', 'Rey']];
  const f4 = {f: 'rah:FEL4ESP', q: ['Cayó de nuevo enfermo a comienzos del mes de marzo de 1621 y murió el 31 de ese mismo mes', 'Al Príncipe de Asturias, ya Felipe IV',
    'Felipe IV. Valladolid, 8.IV.1605 – Madrid, 17.IX.1665. Rey de España y Portugal.']};
  for (const [t, titulo] of coronas) {
    out[g('FEL4ESP', t, 1621, 1665, titulo)] = t === 'Condado de Barcelona'
      ? {c: 'approximate', s: [f4, {f: 'rah:CARLOS2ESP', q: ['Cataluña (1652)']}], nota: 'la sublevación catalana separó el Principado entre 1640 y 1652', notaEn: 'the Catalan revolt separated the Principality between 1640 and 1652'}
      : {s: [f4]};
  }
  out[g('FEL4ESP', 'Flandes', 1621, 1665, 'Conde')] = {c: 'approximate', s: [f4], nota: 'los Países Bajos volvieron a la Corona en 1621, con Isabel Clara Eugenia como gobernadora', notaEn: 'the Low Countries reverted to the Crown in 1621, with Isabella Clara Eugenia as governor'};
  out[g('FEL4ESP', 'Portugal', 1621, 1640, 'Rey')] = {c: 'approximate', s: [f4, {f: 'rah:FEL4ESP', q: ['la separación de Portugal, que era en ese momento un reino independiente gobernado por el antiguo duque de Braganza, proclamado Rey como João IV']}],
    nota: 'la restauración portuguesa de 1640 puso fin a su reinado allí', notaEn: 'the Portuguese Restoration of 1640 ended his reign there'};
  const c2 = {f: 'rah:CARLOS2ESP', q: ['Sólo tenía cuatro años cuando accedió al trono', 'Carlos II. El Hechizado. Madrid, 6.XI.1661 – 1.XI.1700. Rey de España.']};
  const muerteF4 = {f: 'rah:FEL4ESP', q: ['Madrid, 17.IX.1665.']};
  for (const [t, titulo] of coronas) out[g('CARLOS2ESP', t, 1665, 1700, titulo)] = {s: [c2, muerteF4]};
  out[g('CARLOS2ESP', 'Milán', 1665, 1700, 'Duque')] = {c: 'approximate', s: [c2, muerteF4], nota: 'el ducado formaba parte de la Monarquía hispánica', notaEn: 'the duchy was part of the Spanish Monarchy'};
  const f6 = {f: 'rah:FERN6ESP', q: ['Así llegó al fin, tras cuarenta y seis años de reinado, la muerte de Felipe V (9 de julio de 1746). Fernando VI, la “esperanza”, llegaba al trono',
    'Fernando VI. Madrid, 23.IX.1713 – Villaviciosa de Odón (Madrid), 10.VIII.1759. Rey de España.']};
  for (const [t, titulo] of coronas) out[g('FERN6ESP', t, 1746, 1759, titulo)] = {s: [f6]};
  const c3 = {f: 'rah:CARLOS3ESP', q: ['Durante los veinticinco años, entre 1734 y 1759, que Carlos fue rey de las Dos Sicilias', 'Carlos III. Madrid, 20.I.1716 – 14.XII.1788. Rey de Nápoles y de España.']};
  for (const [t, titulo] of coronas) out[g('CARLOS3ESP', t, 1759, 1788, titulo)] = {s: [c3, {f: 'rah:FERN6ESP', q: ['Villaviciosa de Odón (Madrid), 10.VIII.1759.']}]};
  return out;
}
