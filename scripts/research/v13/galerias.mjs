// V13 · Writes the galleries of arms into the full profile of each house (field `armas`).
// Each entry has its years, blazon, history and source, and either a reviewed shield of the Atlas (`escudo`)
// or a drawing made from the blazon (`dibujo`).
import fs from 'node:fs';

const W1 = {titulo: 'J. Woodward y G. Burnett, A Treatise on Heraldry, British and Foreign, I', url: 'https://archive.org/details/treatiseonherald00wooduoft'};
const W2 = {titulo: 'J. Woodward y G. Burnett, A Treatise on Heraldry, British and Foreign, II', url: 'https://archive.org/details/treatiseonherald02wooduoft'};
const at = (source, pages) => ({...source, localizador: pages});

const FR_OLD = [['campo', 'azur'], ['sembrado', 'lis', 'oro']];
const FR_NEW = [['campo', 'azur'], ['figura', 'lis', 'oro', 'tres']];
const ENGLAND = [['campo', 'gules'], ['figura', 'leopardo', 'oro', 'tres-palo']];
const SCOTLAND = [['campo', 'oro'], ['figura', 'leon', 'gules'], ['trechor', 'gules']];
const IRELAND = [['campo', 'azur'], ['figura', 'arpa', 'oro']];
const CASTILE = [['campo', 'gules'], ['figura', 'castillo', 'oro']];
const LEON = [['campo', 'plata'], ['figura', 'leon', 'gules']];
const HABSBURG = [['campo', 'oro'], ['figura', 'leon', 'gules']];
const AUSTRIA = [['campo', 'gules'], ['faja', 'plata']];
const BAVARIA = [['fusado', 'plata', 'azur']];
const PALATINATE = [['campo', 'sable'], ['figura', 'leon', 'oro']];
const POLAND = [['campo', 'gules'], ['figura', 'aguila', 'plata']];
const LITHUANIA = [['campo', 'gules'], ['pieza', 'jinete', 'plata', [50, 58, .92]]];
const BOHEMIA = [['campo', 'gules'], ['figura', 'segunda-cola', 'plata'], ['figura', 'leon', 'plata']];
const LUXEMBOURG = [['fajado', 'plata', 'azur', 10], ['figura', 'leon', 'gules']];

const a = (periodo, period, titulo, title, blason, blazon, texto, text, shield, fuente) => ({periodo, period, titulo, title, blason, blazon, texto, text, ...(typeof shield === 'string' ? {escudo: shield} : {dibujo: shield}), fuente});

const GALLERIES = {
  estuardo: [
    a('Desde 1190', 'From 1190', 'La faja jaquelada', 'The chequered fess', 'De oro, una faja jaquelada de azur y plata.', 'Or, a fess chequy azure and argent.',
      'El sello del senescal Alan no llevaba armas en 1170. En 1190 su escudo muestra por primera vez la faja jaquelada. La costumbre de ver en ella el tablero con el que los senescales hacían las cuentas no tiene pruebas.',
      'The seal of the steward Alan bore no arms in 1170. In 1190 his shield shows the chequered fess for the first time. The popular idea that it stands for the board on which stewards kept accounts has no proof.',
      [['campo', 'oro'], ['faja-jaquelada', 'azur', 'plata']], at(W1, 'pp. 49 y 124')),
    a('Desde finales del siglo XIII', 'From the late 13th century', 'La rama de Bonkyl', 'The Bonkyl branch', 'De oro, una faja jaquelada de azur y plata y, brochante, una banda de gules cargada de tres hebillas de oro.', 'Or, a fess chequy azure and argent, surmounted by a bend gules charged with three buckles or.',
      'Un hijo menor del cuarto senescal, John, se casó con la heredera de Bonkyl. La mayor parte de sus descendientes puso desde entonces sobre la faja de la familia una banda con las tres hebillas de Bonkyl. Entre ellos están los condes de Angus.',
      'John, a younger son of the fourth steward, married the heiress of Bonkyl. Most of his descendants placed a bend with the three buckles of Bonkyl over the family fess from then on. The earls of Angus were among them.',
      [['campo', 'oro'], ['faja-jaquelada', 'azur', 'plata'], ['banda', 'gules'], ...[[26, 27], [50, 56], [74, 85]].map(([x, y]) => ['pieza', 'hebilla', 'oro', [x, y, .15]])], at(W2, 'pp. 458–459')),
    a('1371–1603', '1371–1603', 'Reyes de Escocia', 'Kings of Scots', 'De oro, un león rampante de gules dentro de un doble trechor flordelisado y contraflordelisado de lo mismo.', 'Or, a lion rampant within a double tressure flory-counterflory gules.',
      'Al llegar al trono con Roberto II de Escocia, los Estuardo tomaron las armas reales del país. Las ramas que no reinaban conservaron la faja jaquelada.',
      'When they came to the throne with Robert II of Scotland, the Stewarts took the royal arms of the country. The branches that did not reign kept the chequered fess.',
      'Estuardo', at(W2, 'pp. 661–662')),
    a('1603–1689 y 1702–1707', '1603–1689 and 1702–1707', 'Las tres coronas', 'The three crowns', 'Cuartelado: 1.º y 4.º, contracuartelado de Francia e Inglaterra; 2.º, Escocia; 3.º, de azur, un arpa de oro (Irlanda).', 'Quarterly: 1 and 4, France and England quarterly; 2, Scotland; 3, azure, a harp or (Ireland).',
      'Jacobo I de Inglaterra reunió en 1603 las armas de los reinos que gobernaba. El arpa de Irlanda entró entonces en el escudo real. Todos los soberanos de la casa llevaron esta composición.',
      'In 1603 James I of England brought together the arms of the kingdoms he ruled. The harp of Ireland entered the royal shield at that point. Every sovereign of the house bore this arrangement.',
      [['cuartelado', [[['cuartelado', [FR_NEW, ENGLAND, ENGLAND, FR_NEW]]], SCOTLAND, IRELAND, [['cuartelado', [FR_NEW, ENGLAND, ENGLAND, FR_NEW]]]]]], at(W2, 'p. 662')),
    a('1707–1714', '1707–1714', 'Gran Bretaña', 'Great Britain', 'Cuartelado: 1.º y 4.º, partido de Inglaterra y Escocia; 2.º, Francia; 3.º, Irlanda.', 'Quarterly: 1 and 4, England impaling Scotland; 2, France; 3, Ireland.',
      'La unión de 1707 juntó Inglaterra y Escocia en un mismo cuartel. Ana Estuardo fue la única soberana de la casa que usó este escudo.',
      'The union of 1707 placed England and Scotland side by side in one quarter. Anne was the only sovereign of the house to use this shield.',
      [['cuartelado', [[['partido', [ENGLAND, SCOTLAND]]], FR_NEW, IRELAND, [['partido', [ENGLAND, SCOTLAND]]]]]], at(W2, 'p. 663')),
  ],
  habsburgo: [
    a('Hasta el siglo XIII', 'Until the 13th century', 'Condes de Habsburgo', 'Counts of Habsburg', 'De oro, un león rampante de gules, coronado de azur.', 'Or, a lion rampant gules, crowned azure.',
      'Es el escudo de los condes, anterior a Austria. Nunca desapareció del todo: volvió a los grandes escudos de la casa junto a la faja austriaca.',
      'This is the shield of the counts, older than their rule in Austria. It never vanished altogether: it returned to the great shields of the house beside the Austrian fess.',
      'Habsburgo', at(W1, 'p. 212')),
    a('Desde 1282', 'From 1282', 'La faja de Austria', 'The fess of Austria', 'De gules, una faja de plata.', 'Gules, a fess argent.',
      'Los hijos de Rodolfo I recibieron Austria y tomaron las armas del ducado, que habían llevado los Babenberg. En 1348 el sello de Alberto II de Austria las pone en primer lugar, delante de Estiria y Carintia.',
      'The sons of Rudolf I received Austria and took the arms of the duchy, which the Babenbergs had borne. On his seal of 1348, Albert II of Austria sets them first, ahead of Styria and Carinthia.',
      AUSTRIA, at(W2, 'p. 456')),
    a('Siglo XVI', '16th century', 'Austria y Borgoña', 'Austria and Burgundy', 'Partido: 1.º, de gules, una faja de plata (Austria); 2.º, bandado de oro y azur, con bordura de gules (Borgoña antigua).', 'Per pale: 1, gules, a fess argent (Austria); 2, bendy or and azure, a border gules (Burgundy ancient).',
      'La boda de Maximiliano I con María de Borgoña sumó la herencia borgoñona. Los sellos imperiales unen a menudo las dos armas en un mismo cuartel. También las llevó Margarita de Parma, hija de Carlos V.',
      'The marriage of Maximilian I and Mary of Burgundy added the Burgundian inheritance. Imperial seals often join the two coats in one quarter. Margaret of Parma, daughter of Charles V, bore them as well.',
      [['partido', [AUSTRIA, [['bandado', 'oro', 'azur', 6], ['bordura', 'gules']]]]], at(W2, 'pp. 472 y 508–509')),
    a('Desde el siglo XVIII', 'From the 18th century', 'Habsburgo-Lorena', 'Habsburg-Lorraine', 'Terciado en palo: 1.º, Habsburgo; 2.º, Austria; 3.º, de oro, una banda de gules cargada de tres aleriones de plata (Lorena).', 'Tierced in pale: 1, Habsburg; 2, Austria; 3, or, on a bend gules three alerions argent (Lorraine).',
      'El matrimonio de María Teresa de Austria con Francisco I Esteban del Sacro Imperio dio origen a la casa de Habsburgo-Lorena. El escudo cuenta su genealogía: el condado de origen, el ducado y la herencia lorenesa.',
      'The marriage of Maria Theresa of Austria and Francis I Stephen, Holy Roman Emperor, began the house of Habsburg-Lorraine. The shield tells its genealogy: the county of origin, the duchy and the inheritance of Lorraine.',
      'Habsburgo-Lorena', at(W2, 'pp. 471 y 501')),
    a('1804–1918', '1804–1918', 'Imperio austriaco', 'Austrian Empire', 'De oro, un águila bicéfala de sable, con las armas de Habsburgo, Austria y Lorena en el pecho.', 'Or, a double-headed eagle sable, on its breast the arms of Habsburg, Austria and Lorraine.',
      'El águila de dos cabezas del Sacro Imperio pasó al nuevo Imperio austriaco. En las alas y la cola llevaba once escudos más con los reinos y países de la corona, que el dibujo omite.',
      'The double-headed eagle of the Holy Roman Empire passed to the new Austrian Empire. Its wings and tail carried eleven more shields for the kingdoms and lands of the crown, which the drawing leaves out.',
      [['campo', 'oro'], ['pieza', 'aguila-bicefala', 'sable', [50, 54, .92]], ['escuson', [['partido', [HABSBURG, AUSTRIA, [['campo', 'oro'], ['banda', 'gules']]]]], [26, 37, 38]]], at(W2, 'pp. 664–665')),
  ],
  borbon: [
    a('Siglo XIII', '13th century', 'Los primeros señores de Borbón', 'The first lords of Bourbon', 'De oro, un león de gules acompañado de ocho veneras de azur puestas en orla.', 'Or, a lion rampant gules within an orle of eight escallops azure.',
      'Era el escudo de la primera casa de Borbón, los Archambault. Roberto de Clermont se casó con la heredera, pero sus descendientes llevaron las flores de lis de su padre, Luis IX de Francia.',
      'This was the shield of the first house of Bourbon, the Archambaults. Robert of Clermont married the heiress, but their descendants bore the fleurs-de-lis of his father, Louis IX of France.',
      [['campo', 'oro'], ['figura', 'concha', 'azur', 'ocho-orla'], ['pieza', 'leon', 'gules', [50, 57, .52]]], at(W1, 'p. 57')),
    a('Siglos XIII y XIV', '13th and 14th centuries', 'Duques de Borbón', 'Dukes of Bourbon', 'De azur, sembrado de flores de lis de oro, una banda de gules.', 'Azure semé-de-lis or, a bend gules.',
      'La banda roja distinguía a esta rama menor de los reyes de Francia. Los Vendôme pusieron sobre ella tres leones de plata.',
      'The red bend set this younger branch apart from the kings of France. The Vendôme line placed three silver lions on it.',
      'Borbón', at(W2, 'pp. 428–429 y 570')),
    a('Siglos XVI a XVIII', '16th to 18th centuries', 'Príncipes de Condé', 'Princes of Condé', 'De azur, tres flores de lis de oro; bastón de gules recortado en banda.', 'Azure, three fleurs-de-lis or, a baton couped in bend gules.',
      'Cuando las armas reales se redujeron a tres flores, la banda de los Borbones se acortó hasta quedar en un bastón. Los príncipes de Conti añadieron a este escudo una bordura roja.',
      'When the royal arms were reduced to three flowers, the Bourbon bend was cut down to a short baton. The princes of Conti added a red border to this shield.',
      'Borbón-Condé', at(W2, 'pp. 429 y 571')),
    a('1589–1792 y 1814–1830', '1589–1792 and 1814–1830', 'Reyes de Francia', 'Kings of France', 'De azur, tres flores de lis de oro.', 'Azure, three fleurs-de-lis or.',
      'Enrique IV de Francia heredó el trono y dejó la brisura de su rama: las armas plenas correspondían solo al rey. Los hijos legitimados de Luis XIV de Francia llevaron las mismas flores con un bastón en barra.',
      'Henry IV of France inherited the throne and dropped the difference of his branch: the plain arms belonged to the king alone. The legitimated children of Louis XIV of France bore the same flowers with a baton sinister.',
      FR_NEW, at(W2, 'p. 571')),
    a('Desde 1700', 'From 1700', 'Reyes de España', 'Kings of Spain', 'Cuartelado de Castilla y León, entado en punta de Granada; sobre el todo, de azur, tres flores de lis de oro y bordura de gules (Anjou).', 'Quarterly Castile and León, enté en point of Granada; over all, azure, three fleurs-de-lis or, a border gules (Anjou).',
      'Felipe V de España era duque de Anjou antes de reinar. Puso las armas de ese título en el centro del escudo español, donde siguen. Es la forma abreviada; el escudo grande reunía muchos más cuarteles.',
      'Philip V of Spain was duke of Anjou before he reigned. He set the arms of that title at the centre of the Spanish shield, where they remain. This is the short form; the great shield gathered many more quarters.',
      [['cuartelado', [CASTILE, LEON, LEON, CASTILE]], ['entado', 'plata', 'granada', 'gules'], ['escuson', [...FR_NEW, ['bordura', 'gules']], [30, 35, 38]]], at(W2, 'pp. 487–488')),
  ],
  anjou: [
    a('Desde 1246', 'From 1246', 'Conde de Anjou', 'Count of Anjou', 'De azur, sembrado de flores de lis de oro; bordura de gules cargada de castillos de oro.', 'Azure semé-de-lis or, a border gules charged with castles or.',
      'En su gran sello como conde, Carlos I de Anjou rodeó las flores de lis de su familia con los castillos de su madre, Blanca de Castilla.',
      'On his great seal as count, Charles I of Anjou surrounded his family’s fleurs-de-lis with the castles of his mother, Blanche of Castile.',
      [...FR_OLD, ['bordura', 'gules'], ['castillos-bordura']], at(W1, 'p. 329')),
    a('Desde 1266', 'From 1266', 'Reyes de Sicilia y Nápoles', 'Kings of Sicily and Naples', 'De azur, sembrado de flores de lis de oro, un lambel de gules.', 'Azure semé-de-lis or, a label gules.',
      'El lambel, una barra con colgantes, señalaba a la rama menor. El escudo quedó unido al reino: los Habsburgo-Lorena lo conservaban aún en el siglo XIX entre sus cuarteles como armas de Nápoles.',
      'The label, a bar with pendants, marked the younger branch. The shield became tied to the kingdom: the Habsburg-Lorraines still kept it among their quarters in the 19th century as the arms of Naples.',
      'Anjou', at(W2, 'pp. 416 y 502')),
    a('Siglos XIII y XIV', '13th and 14th centuries', 'El jefe de los güelfos', 'The chief of the Guelphs', 'De azur, un lambel de gules de cuatro pendientes y, entre ellos, tres flores de lis de oro.', 'Azure, a label of four points gules, between them three fleurs-de-lis or.',
      'Las familias y ciudades italianas del partido güelfo, aliado de los Anjou, añadieron las armas de la casa en la parte alta de sus escudos. Se ve todavía en Florencia y Bolonia.',
      'Italian families and cities of the Guelph party, allied with the Angevins, added the arms of the house across the top of their shields. It can still be seen in Florence and Bologna.',
      [['campo', 'plata'], ['jefe', [['campo', 'azur'], ['lambel-cuatro', 'gules'], ...[28, 50, 72].map(x => ['pieza', 'lis', 'oro', [x, 72, .38]])], 44]], at(W2, 'pp. 538–539')),
    a('Siglo XIV', '14th century', 'Reyes de Hungría', 'Kings of Hungary', 'Partido: 1.º, fajado de gules y plata (Hungría); 2.º, de azur, sembrado de flores de lis de oro, un lambel de gules (Anjou).', 'Per pale: 1, barry gules and argent (Hungary); 2, azure semé-de-lis or, a label gules (Anjou).',
      'Carlos Roberto de Hungría unió las fajas de los Árpád con las flores de su familia paterna. La combinación mostraba de un vistazo los dos linajes en que se apoyaba su derecho al trono.',
      'Charles Robert of Hungary joined the bars of the Árpáds with the flowers of his father’s family. The combination showed at a glance the two lineages behind his claim to the throne.',
      'Anjou-Hungría', at(W2, 'pp. 498–499')),
  ],
  plantagenet: [
    a('1198–1340', '1198–1340', 'Los tres leones', 'The three lions', 'De gules, tres leopardos de oro.', 'Gules, three lions passant guardant or.',
      'Los leones aparecen en los sellos de Ricardo I de Inglaterra. Su hermano Juan llevaba dos cuando era príncipe y tres como rey. Desde Enrique III de Inglaterra se los llamó leopardos durante dos siglos.',
      'The lions appear on the seals of Richard I of England. His brother John bore two as a prince and three as king. From Henry III of England onwards they were called leopards for two centuries.',
      'Plantagenet', at(W1, 'pp. 208–209')),
    a('1340–1405', '1340–1405', 'La pretensión a Francia', 'The claim to France', 'Cuartelado: 1.º y 4.º, de azur, sembrado de flores de lis de oro (Francia); 2.º y 3.º, Inglaterra.', 'Quarterly: 1 and 4, azure semé-de-lis or (France); 2 and 3, England.',
      'Eduardo III de Inglaterra puso las armas de Francia en el lugar de honor de su cuarto gran sello, usado de febrero a junio de 1340. Así reclamaba la corona francesa. El cuartel de Francia no desapareció del escudo inglés hasta 1801.',
      'Edward III of England set the arms of France in the place of honour on his fourth great seal, used from February to June 1340. In this way he claimed the French crown. The French quarter did not leave the English shield until 1801.',
      [['cuartelado', [FR_OLD, ENGLAND, ENGLAND, FR_OLD]]], at(W1, 'p. 330')),
    a('1377–1399', '1377–1399', 'Ricardo II y san Eduardo', 'Richard II and Saint Edward', 'Partido: 1.º, de azur, una cruz flordelisada entre cinco aves de oro (Eduardo el Confesor); 2.º, cuartelado de Francia e Inglaterra.', 'Per pale: 1, azure, a cross flory between five birds or (Edward the Confessor); 2, France and England quarterly.',
      'Ricardo II de Inglaterra añadió a su escudo las armas que la heráldica atribuía al rey santo Eduardo el Confesor, muerto un siglo antes de que existieran los escudos hereditarios.',
      'Richard II of England added to his shield the arms that heralds ascribed to the royal saint Edward the Confessor, who died a century before hereditary arms existed.',
      [['partido', [[['campo', 'azur'], ['pieza', 'cruz-flor', 'oro', [50, 56, .74]], ...[[22, 24], [78, 24], [22, 84], [78, 84], [50, 108]].map(([x, y]) => ['pieza', 'ave', 'oro', [x, y, .2]])], [['cuartelado', [FR_OLD, ENGLAND, ENGLAND, FR_OLD]]]]]], at(W2, 'p. 661')),
    a('Desde 1405', 'From 1405', 'Lancaster y York', 'Lancaster and York', 'Cuartelado: 1.º y 4.º, de azur, tres flores de lis de oro; 2.º y 3.º, Inglaterra.', 'Quarterly: 1 and 4, azure, three fleurs-de-lis or; 2 and 3, England.',
      'Enrique IV de Inglaterra siguió el cambio de los reyes franceses y dejó las flores en tres. Lo usaron los reyes de las dos ramas y, después, los Tudor hasta 1603.',
      'Henry IV of England followed the change made by the French kings and reduced the flowers to three. The kings of both branches used it, and the Tudors after them until 1603.',
      'Plantagenet-Lancaster', at(W2, 'p. 661')),
    a('Hasta 1460', 'Until 1460', 'Duques de York', 'Dukes of York', 'Cuartelado de Francia e Inglaterra, con un lambel de plata cargado de tres roeles de gules en cada pendiente.', 'France and England quarterly, a label argent, on each point three torteaux.',
      'El lambel con roeles rojos distinguía a los duques de York de los reyes de Lancaster. Lo llevó Edmundo de Langley y lo conservó Ricardo de York, padre de Eduardo IV de Inglaterra.',
      'The label with red roundels set the dukes of York apart from the Lancastrian kings. Edmund of Langley bore it, and Richard of York, father of Edward IV of England, kept it.',
      [['cuartelado', [FR_NEW, ENGLAND, ENGLAND, FR_NEW]], ['lambel', 'plata'], ...[26.5, 50, 73.5].flatMap(x => [19, 23.4, 27.8].map(y => ['pieza', 'roel', 'gules', [x, y, .036]]))], at(W2, 'pp. 420 y 485')),
  ],
  wittelsbach: [
    a('Desde el siglo XIII', 'From the 13th century', 'Los fusos de Baviera', 'The lozenges of Bavaria', 'Fusado en banda de plata y azur.', 'Fusilly in bend argent and azure.',
      'Las armas de Baviera se describen unas veces como fusos y otras como losanges. Van inclinadas, no en columnas rectas.',
      'The arms of Bavaria are described sometimes as fusils and sometimes as lozenges. They slant across the shield instead of standing in straight columns.',
      'Wittelsbach', at(W1, 'p. 100')),
    a('Desde 1348', 'From 1348', 'Baviera y el Palatinado', 'Bavaria and the Palatinate', 'Partido: 1.º, fusado en banda de plata y azur (Baviera); 2.º, de sable, un león de oro coronado de gules (Palatinado).', 'Per pale: 1, fusilly in bend argent and azure (Bavaria); 2, sable, a lion rampant or crowned gules (Palatinate).',
      'En 1348 el sello de un conde palatino y duque de Baviera muestra los dos escudos por separado. En 1353 otro sello de la familia los junta ya en uno partido.',
      'In 1348 the seal of a count palatine and duke of Bavaria shows the two shields separately. By 1353 another seal of the family joins them in one shield parted per pale.',
      [['partido', [BAVARIA, PALATINATE]]], at(W2, 'pp. 456 y 472')),
    a('Siglo XIV', '14th century', 'Baviera, Henao y Holanda', 'Bavaria, Hainaut and Holland', 'Cuartelado: 1.º y 4.º, Baviera; 2.º y 3.º, contracuartelado de Flandes (de oro, un león de sable) y Holanda (de oro, un león de gules).', 'Quarterly: 1 and 4, Bavaria; 2 and 3, Flanders (or, a lion sable) and Holland (or, a lion gules) quarterly.',
      'Margarita de Henao, esposa de Luis IV de Baviera, llevó a la familia sus condados. Hacia 1350 los sellos de sus hijos, Guillermo y Alberto, reúnen las armas del padre y las de la madre sobre un águila bicéfala.',
      'Margaret of Hainaut, wife of Louis IV of Bavaria, brought her counties to the family. Around 1350 the seals of her sons, William and Albert, join their father’s arms and their mother’s on a double-headed eagle.',
      [['cuartelado', [BAVARIA, [['cuartelado', [[['campo', 'oro'], ['figura', 'leon', 'sable']], [['campo', 'oro'], ['figura', 'leon', 'gules']], [['campo', 'oro'], ['figura', 'leon', 'gules']], [['campo', 'oro'], ['figura', 'leon', 'sable']]]]], [['cuartelado', [[['campo', 'oro'], ['figura', 'leon', 'sable']], [['campo', 'oro'], ['figura', 'leon', 'gules']], [['campo', 'oro'], ['figura', 'leon', 'gules']], [['campo', 'oro'], ['figura', 'leon', 'sable']]]]], BAVARIA]]], at(W1, 'p. 251')),
    a('Siglo XVII', '17th century', 'Condes de Wartenberg', 'Counts of Wartenberg', 'Fusado en banda de plata y azur, un león de oro brochante.', 'Fusilly in bend argent and azure, over all a lion rampant or.',
      'Fernando de Baviera se casó con una mujer de rango menor y sus hijos no podían suceder en el ducado. Llevaron los fusos de Baviera con el león del Palatinado encima.',
      'Ferdinand of Bavaria married a woman of lower rank, and his children could not succeed to the duchy. They bore the lozenges of Bavaria with the lion of the Palatinate over them.',
      [...BAVARIA, ['figura', 'leon', 'oro']], at(W2, 'p. 525')),
  ],
  valois: [
    a('1328–1376', '1328–1376', 'Francia antigua', 'France ancient', 'De azur, sembrado de flores de lis de oro.', 'Azure semé-de-lis or.',
      'Los Valois heredaron el campo sembrado de flores de los Capeto directos. Con él reinaron Felipe VI de Francia y Juan II de Francia.',
      'The Valois inherited the field strewn with flowers from the direct Capetians. Philip VI of France and John II of France reigned with it.',
      'Capeto', at(W1, 'p. 329')),
    a('Desde 1376', 'From 1376', 'Francia moderna', 'France modern', 'De azur, tres flores de lis de oro.', 'Azure, three fleurs-de-lis or.',
      'Un edicto de 1376 dejó las flores en tres. Carlos V de Francia lo explicó como un símbolo de la Trinidad.',
      'An edict of 1376 reduced the flowers to three. Charles V of France explained it as a symbol of the Trinity.',
      'Valois', at(W1, 'p. 329')),
    a('Desde 1370', 'From 1370', 'Duques de Anjou', 'Dukes of Anjou', 'De azur, sembrado de flores de lis de oro, bordura de gules.', 'Azure semé-de-lis or, a border gules.',
      'Cada hijo de Juan II de Francia rodeó las armas reales con una bordura distinta. La de Luis I de Anjou era roja y lisa; la de los duques de Berry, roja y angrelada.',
      'Each son of John II of France surrounded the royal arms with a different border. That of Louis I of Anjou was plain red; that of the dukes of Berry, red and engrailed.',
      'Valois-Anjou', at(W2, 'pp. 439 y 631')),
    a('Siglos XIV a XVI', '14th to 16th centuries', 'Duques de Alençon', 'Dukes of Alençon', 'De azur, sembrado de flores de lis de oro, bordura de gules cargada de ocho besantes de plata.', 'Azure semé-de-lis or, a border gules charged with eight plates.',
      'Los besantes de plata sobre la bordura roja distinguían a los Alençon de los Anjou.',
      'The silver roundels on the red border told the Alençon line apart from the Anjou.',
      'Valois-Alençon', at(W2, 'p. 439')),
    a('1404–1430', '1404–1430', 'Duques de Borgoña', 'Dukes of Burgundy', 'Cuartelado: 1.º y 4.º, de azur, sembrado de flores de lis de oro, bordura componada de plata y gules; 2.º y 3.º, bandado de oro y azur, bordura de gules; sobre el todo, de oro, un león de sable (Flandes).', 'Quarterly: 1 and 4, azure semé-de-lis or, a border compony argent and gules; 2 and 3, bendy or and azure, a border gules; over all, or, a lion sable (Flanders).',
      'Juan I de Borgoña puso el león de Flandes, herencia de su madre, sobre las armas borgoñonas nuevas y antiguas.',
      'John I of Burgundy set the lion of Flanders, his mother’s inheritance, over the new and the old arms of Burgundy.',
      [['cuartelado', [[...FR_OLD, ['bordura-componada', 'plata', 'gules']], [['bandado', 'oro', 'azur', 6], ['bordura', 'gules']], [['bandado', 'oro', 'azur', 6], ['bordura', 'gules']], [...FR_OLD, ['bordura-componada', 'plata', 'gules']]]], ['escuson', [['campo', 'oro'], ['figura', 'leon', 'sable']], [28, 36, 42]]], at(W2, 'p. 484')),
    a('1430–1477', '1430–1477', 'Borgoña con Brabante y Limburgo', 'Burgundy with Brabant and Limburg', 'Cuartelado: 1.º y 4.º, Borgoña moderna; 2.º, partido de Borgoña antigua y Brabante; 3.º, partido de Borgoña antigua y Limburgo; sobre el todo, Flandes.', 'Quarterly: 1 and 4, Burgundy modern; 2, Burgundy ancient impaling Brabant; 3, Burgundy ancient impaling Limburg; over all, Flanders.',
      'Felipe III de Borgoña heredó Brabante y Limburgo en 1430 y encajó sus leones junto a las bandas borgoñonas. Los duques usaron este escudo hasta la boda de María de Borgoña.',
      'Philip III of Burgundy inherited Brabant and Limburg in 1430 and fitted their lions beside the Burgundian bends. The dukes used this shield until the marriage of Mary of Burgundy.',
      'Valois-Borgoña', at(W2, 'pp. 484–485')),
  ],
  piast: [
    a('Siglo XIII', '13th century', 'El águila en los sellos', 'The eagle on the seals', 'De gules, un águila de plata.', 'Gules, an eagle displayed argent.',
      'El águila de un solo cuerpo y una cabeza entra en los sellos de los duques durante el siglo XIII. En uno de 1255, el caballero que representa al príncipe la lleva en el escudo.',
      'The eagle with one body and one head enters the seals of the dukes during the 13th century. On one of 1255, the knight who stands for the prince carries it on his shield.',
      POLAND, at(W1, 'p. 254')),
    a('Desde 1295', 'From 1295', 'El águila coronada', 'The crowned eagle', 'De gules, un águila de plata coronada de oro.', 'Gules, an eagle displayed argent, crowned or.',
      'Premislao II de Polonia recuperó el título de rey en 1295. Su sello de coronación muestra el águila con corona, que pasó a ser el escudo del reino.',
      'Przemysł II of Poland recovered the title of king in 1295. His coronation seal shows the eagle with a crown, which became the shield of the kingdom.',
      'Piast', {titulo: 'Biuro Bezpieczeństwa Narodowego, Duma i szacunek', url: 'https://www.bbn.gov.pl/download/1/13458/Duma_i_szacunek_tekst__2_maja__PDF.pdf', localizador: 'p. 19'}),
    a('Siglos XIII y XIV', '13th and 14th centuries', 'Medio águila y medio león', 'Half eagle, half lion', 'Un águila y un león unidos por la mitad bajo una sola corona.', 'An eagle and a lion dimidiated and conjoined under one crown.',
      'La figura aparece en los sellos de Leszek II de Cracovia y de Ladislao I de Polonia. Los sellos no muestran los colores: el dibujo usa los que la figura tuvo después en Cuyavia.',
      'The figure appears on the seals of Leszek II of Kraków and of Władysław I of Poland. Seals show no colours: the drawing uses those the figure later had in Kuyavia.',
      [['campo', 'oro'], ['mitades', 'aguila', 'sable', 'leon', 'gules', [50, 64, .84]], ['pieza', 'corona', 'oro', [50, 17, .3]]], at(W2, 'p. 468')),
    a('Siglos XIII a XVII', '13th to 17th centuries', 'Duques de Silesia', 'Dukes of Silesia', 'De oro, un águila de sable con un creciente de plata sobre el pecho y las alas, sumado de una cruz.', 'Or, an eagle displayed sable, on its breast and wings a crescent argent, a cross between its horns.',
      'La rama silesia cambió los colores: águila negra sobre oro. Los duques de Głogów quitaron la cruz del creciente.',
      'The Silesian branch changed the colours: a black eagle on gold. The dukes of Głogów left out the cross on the crescent.',
      [['campo', 'oro'], ['pieza', 'aguila', 'sable', [50, 56, .86]], ['pieza', 'creciente-silesia', 'plata', [50, 48, .5]]], at(W1, 'p. 255')),
  ],
  luxemburgo: [
    a('Desde el siglo XIII', 'From the 13th century', 'Condes de Luxemburgo', 'Counts of Luxembourg', 'Burelado de plata y azur, un león de gules coronado de oro.', 'Barry of ten argent and azure, a lion rampant gules crowned or.',
      'Las burelas y el león rojo siguen siendo las armas del Gran Ducado de Luxemburgo.',
      'The bars and the red lion are still the arms of the Grand Duchy of Luxembourg.',
      'Luxemburgo', at(W2, 'p. 667')),
    a('1310–1437', '1310–1437', 'Reyes de Bohemia', 'Kings of Bohemia', 'De gules, un león de plata de cola doble, coronado de oro.', 'Gules, a lion rampant double-queued argent, crowned or.',
      'Juan I de Luxemburgo ganó Bohemia por matrimonio. Su hijo Carlos IV de Luxemburgo aparece en el gran sello sentado entre dos escudos: el águila de rey de romanos y el león checo.',
      'John of Luxembourg won Bohemia by marriage. On his great seal his son Charles IV sits between two shields: the eagle of the king of the Romans and the Bohemian lion.',
      BOHEMIA, at(W1, 'pp. 217 y 247–248')),
    a('Siglo XV', '15th century', 'Ligny y Saint-Pol', 'Ligny and Saint-Pol', 'De plata, un león de gules de cola doble, coronado de oro; un lambel de azur.', 'Argent, a lion rampant double-queued gules, crowned or; a label azure.',
      'La rama francesa dejó las burelas y conservó el león. Juan de Luxemburgo, conde de Ligny y caballero del Toisón de Oro, añadió un lambel azul porque era el hermano menor del conde de Saint-Pol.',
      'The French branch dropped the bars and kept the lion. John of Luxembourg, count of Ligny and knight of the Golden Fleece, added a blue label because he was the younger brother of the count of Saint-Pol.',
      [['campo', 'plata'], ['figura', 'segunda-cola', 'gules'], ['pieza', 'leon', 'gules', [50, 62, .7]], ['lambel', 'azur']], at(W2, 'p. 415')),
    a('1433–1437', '1433–1437', 'El águila de dos cabezas', 'The double-headed eagle', 'De oro, un águila bicéfala de sable.', 'Or, a double-headed eagle displayed sable.',
      'Segismundo de Luxemburgo fue el primero en llevar el águila bicéfala en el escudo de su sello imperial. Las dos cabezas van rodeadas de un nimbo. Sus sucesores la mantuvieron hasta el final del Sacro Imperio.',
      'Sigismund of Luxembourg was the first to bear the double-headed eagle on the shield of his imperial seal. Each head has a halo. His successors kept it until the end of the Holy Roman Empire.',
      [['campo', 'oro'], ['pieza', 'aguila-bicefala', 'sable', [50, 56, .92]]], at(W1, 'pp. 252–253')),
  ],
  jagellon: [
    a('Desde 1386', 'From 1386', 'La doble cruz', 'The double cross', 'De azur, una cruz patriarcal de oro.', 'Azure, a patriarchal cross or.',
      'Es la señal personal de la dinastía. En las armas de Lituania aparece en el escudo pequeño que sujeta el jinete.',
      'This is the personal sign of the dynasty. In the arms of Lithuania it appears on the small shield held by the horseman.',
      'Jagellón', at(W1, 'pp. 199–200 y 254–255')),
    a('Desde 1386', 'From 1386', 'Polonia y Lituania', 'Poland and Lithuania', 'Cuartelado: 1.º y 4.º, de gules, un águila de plata coronada de oro (Polonia); 2.º y 3.º, de gules, un jinete armado de plata, con un escudo de azur (Lituania).', 'Quarterly: 1 and 4, gules, an eagle displayed argent crowned or (Poland); 2 and 3, gules, an armed horseman argent, with a shield azure (Lithuania).',
      'La unión de los dos países puso juntos el águila y el jinete, llamado Pogoń en polaco y Vytis en lituano. El escudo duró tanto como la unión.',
      'The union of the two countries brought together the eagle and the horseman, called Pogoń in Polish and Vytis in Lithuanian. The shield lasted as long as the union.',
      [['cuartelado', [POLAND, LITHUANIA, LITHUANIA, POLAND]]], at(W1, 'pp. 254–255')),
    a('Siglos XV y XVI', '15th and 16th centuries', 'Medio águila y medio león', 'Half eagle, half lion', 'Un águila y un león unidos por la mitad bajo una sola corona.', 'An eagle and a lion dimidiated and conjoined under one crown.',
      'Ladislao II de Polonia y Ladislao III de Polonia mantuvieron en sus sellos la figura que habían usado los Piast. Los sellos no muestran los colores: el dibujo usa los que tuvo después.',
      'Władysław II of Poland and Władysław III of Poland kept on their seals the figure the Piasts had used. Seals show no colours: the drawing uses those it had later.',
      [['campo', 'oro'], ['mitades', 'aguila', 'sable', 'leon', 'gules', [50, 64, .84]], ['pieza', 'corona', 'oro', [50, 17, .3]]], at(W2, 'p. 468')),
    a('1512', '1512', 'El águila con tréboles', 'The eagle with trefoils', 'De gules, un águila de plata, picada y armada de oro, con tallos de trébol de oro en las alas.', 'Gules, an eagle displayed argent, beaked and armed or, on its wings trefoil stems or.',
      'Segismundo I Jagellón concedió en 1512 estas armas del reino a una familia que las cuarteló con las suyas. Los tallos de trébol son un adorno frecuente de las águilas centroeuropeas.',
      'In 1512 Sigismund I the Old granted these arms of the kingdom to a family that quartered them with its own. Trefoil stems are a common ornament of eagles in central Europe.',
      [...POLAND, ['pieza', 'tallos-trebol', 'oro', [50, 56, .7]]], at(W2, 'p. 540')),
  ],
};

for (const [house, armas] of Object.entries(GALLERIES)) {
  const file = `src/content/dinastias/fichas/${house}.json`;
  // Only this field changes; the rest of the file keeps its own layout.
  const text = fs.readFileSync(file, 'utf8').replace(/\n "armas": \[[\s\S]*?\n \],/, '');
  const block = JSON.stringify({armas}, null, 1).slice(1, -2);
  const next = text.replace(/\n "conEnlace"/, () => `${block},\n "conEnlace"`);
  if (JSON.stringify(JSON.parse(next).armas) !== JSON.stringify(armas)) throw new Error(`No se ha podido escribir ${file}`);
  fs.writeFileSync(file, next);
  console.log(house, armas.length);
}
