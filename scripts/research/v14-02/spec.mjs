// V14 · Auditoría de filiaciones entre hermanos: hijos sin padre o sin madre registrados cuyos hermanos sí los tenían.
// Cada vínculo cita el pasaje literal de su fuente (MedLands en pasajes.mjs; Treccani, ADB y RAH aquí).
//   node scripts/research/aplicar-lote.mjs scripts/research/v14-02/spec.mjs
// La búsqueda de candidatos y las ausencias justificadas están en scripts/audits/audit-siblings.mjs.
import {PASAJES} from './pasajes.mjs';

export const LOTE = {carpeta: 'v14-02-filiaciones-hermanos', titulo: 'V14 · Padres y madres que faltaban entre hermanos', grupoFuentes: 'Filiaciones completadas entre hermanos (V14)', revisado: '2026-12-25'};

const MED = 'https://fmg.ac/Projects/MedLands/';
const TRE = 'https://www.treccani.it/enciclopedia/';
const NAMES = {BYZANTIUM_12611453: 'Byzantium 1261–1453', 'NORTHERN_ITALY_1100-1400': 'Northern Italy 1100–1400', NORTHERN_ITALY_after_1400: 'Northern Italy after 1400'};
const pageName = page => NAMES[page] || page.replaceAll('_', ' ').toLowerCase().replace(/(^|[ -])\p{L}/gu, c => c.toUpperCase());
const source = (title, url, prefix, quotes, nota = '', notaEn = '') => [{title, url,
  locator: `${prefix}: ${quotes.map(q => `«${q}»`).join(' … ')}${nota && ` (${nota})`}`, locatorEn: `${prefix}: ${quotes.map(q => `“${q}”`).join(' … ')}${notaEn && ` (${notaEn})`}`}];
const medlands = (page, quotes, ...nota) => source(`Foundation for Medieval Genealogy · MedLands, ${pageName(page)}`, MED + page.replaceAll('_', '%20') + '.htm', 'MedLands', quotes, ...nota);
const treccani = (title, slug, ...quotes) => source(`Treccani · ${title}`, TRE + slug, 'Treccani', quotes);
const EI = 'Enciclopedia Italiana', DBI = 'Dizionario Biografico degli Italiani';
const rah = (name, slug, quotes, ...nota) => source(`Real Academia de la Historia · Historia Hispánica · ${name}`, `https://historia-hispanica.rah.es/biografias/${slug}`, 'RAH', quotes, ...nota);

// Fedosia aparece en MedLands como hija de Ígor de Riazán; la ficha del árbol conserva el patronímico Mstislavna.
const NOTAS = Object.fromEntries(['ALEXNEVSKY', 'ANDREI2VLAD', 'MIJAILJOROBRIT', 'YAROSLAV3VLAD', 'KONSTANTINGALICH', 'VASILIKOSTROMA'].map(id => [id,
  ['la fuente la da como hija de Ígor de Riazán; el matrimonio, el nombre y la muerte en 1244 coinciden', 'the source makes her a daughter of Igor of Ryazan; the marriage, the name and her death in 1244 agree']]));
// hijo: [progenitores, IDs, fuente]
const OTRAS = {
  ALEJFARNESIOPR: ['M', 'MARGARITAMEDICIFARN', treccani(`Ranuccio II Farnese, ${DBI}`, 'ranuccio-ii-farnese-duca-di-parma-e-piacenza_(Dizionario-Biografico)/',
    'primogenito di Odoardo Farnese e di Margherita de’ Medici. Suoi fratelli minori furono Maria Maddalena, Alessandro, Orazio, Caterina e Pietro')],
  BEATEST: ['PM', 'HERC1ESTE LEONORNAP', treccani(`Beatrice d’Este, ${DBI}`, 'beatrice-d-este-duchessa-di-milano_(Dizionario-Biografico)/', "Figlia secondogenita di Ercole I d'Este e di Eleonora d'Aragona")],
  RINALDO1ESTE: ['M', 'LUCREZIABARBERINI', treccani(`Rinaldo I d’Este, ${DBI}`, 'rinaldo-i-d-este-duca-di-modena-e-reggio_(Dizionario-Biografico)/', 'Nacque a Modena il 25 aprile 1655 da Francesco I d’Este e dalla sua terza moglie Lucrezia Barberini')],
  HORTENSEBEAUHARNAIS: ['P', 'ALEJANDROBEAUHARNAIS', treccani(`Beauharnais, ${EI}`, 'beauharnais_(Enciclopedia-Italiana)/', 'Dal matrimonio con Giuseppina Tascher de la Pagerie, poi moglie di Napoleone I (v. giuseppina, imperatrice dei Francesi), ebbe due figli: Eugenio (v.) e Ortensia')],
  MARIOCHIGI: ['M', 'LAURAMARSILI', treccani(`Alessandro VII, ${DBI}`, 'papa-alessandro-vii_(Dizionario-Biografico)/',
    'Nacque Fabio Chigi a Siena il 13 febbr. 1599, da Flavio, discendente del "magnifico" Agostino, e da Laura Marsili', 'Il fratello di A., Mario, fu sovraintendente alla Annona e giudice di Borgo')],
  CHARLESEGMOND: ['M', 'CATALINABORBGELD', source('Allgemeine Deutsche Biographie · Karl von Egmond', 'https://www.deutsche-biographie.de/sfz39910.html', 'ADB', ["Sohn des Herzogs Adolf (s. d.) und Catharina's von Bourbon"])],
  JUANJOSEAUST: ['M', 'MARIACALDERON', rah('Juan José de Austria', '5243-juan-jose-de-austria', ['Hijo bastardo de Felipe IV. Nacido fruto de los amores secretos del rey y de la comedianta María Calderón, la Calderona'],
    'la misma academia advierte que la partida de bautismo no nombra a los padres', 'the same academy warns that the baptismal record does not name the parents')],
  MUSTAFA1OSM: ['P', 'MEHMED3OSM', treccani(`Muṣṭafà I, ${EI}`, 'mustafa-i_(Enciclopedia-Italiana)/', 'figlio di Maometto III; salì al trono nel 1617')],
  OSMAN2OSM: ['P', 'AHMED1OSM', treccani('Othmān II', 'othman-ii/', 'Sultano ottomano (İstanbul 1603 - ivi 1622), figlio di Aḥmed I')],
  MURAD4OSM: ['P', 'AHMED1OSM', treccani(`Murād IV, ${EI}`, 'murad-iv_(Enciclopedia-Italiana)/', 'figlio di Aḥmed I; nacque il 27 luglio 1612')],
  SULEIMAN2OSM: ['P', 'IBRAHIM1OSM', treccani(`Solimano II, ${EI}`, 'solimano-ii_(Enciclopedia-Italiana)/', 'Nacque nel 1642; era figlio di Ibrāhīm I')],
  AHMED2OSM: ['P', 'IBRAHIM1OSM', treccani(`Aḥmed II, ${EI}`, 'ahmed-ii_(Enciclopedia-Italiana)/', 'Figlio del sultano Ibrāhīm (1640-1649), nacque il 26 gennaio 1643')],
  MUSTAFA2OSM: ['P', 'MEHMED4OSM', treccani(`Muṣṭafà II, ${EI}`, 'mustafa-ii_(Enciclopedia-Italiana)/', 'figlio di Maometto IV')],
  AHMED3OSM: ['P', 'MEHMED4OSM', treccani(`Aḥmed III, ${EI}`, 'ahmed-iii_(Enciclopedia-Italiana)/', 'Figlio del sultano Meḥmed IV (1649-1687), salì al trono il 21 agosto 1703')],
  MAHMUD1OSM: ['P', 'MUSTAFA2OSM', treccani(`Maḥmūd I, ${EI}`, 'mahmud-i_(Enciclopedia-Italiana)/', 'figlio di Muṣṭafa II. Nato nel 1696')],
  MUSTAFA3OSM: ['P', 'AHMED3OSM', treccani('Muṣṭafà III', 'mustafa-iii/', 'Sultano ottomano (Costantinopoli 1717 - ivi 1774), figlio di Aḥmed III')],
  ABDULHAMID1OSM: ['P', 'AHMED3OSM', treccani(`ʿAbd ul-Ḥamīd I, ${EI}`, 'abd-ul-hamid-i_(Enciclopedia-Italiana)/', 'figlio di Aḥmed III (1703-1730); nacque nel mese di marzo dell\'anno 1725')],
  SELIM3OSM: ['P', 'MUSTAFA3OSM', treccani('Selīm III', 'selim-iii/', 'Sultano ottomano (Costantinopoli 1761 - ivi 1808); figlio di Muṣṭafà III')],
};
export const FILIACIONES = Object.fromEntries([
  ...Object.entries(PASAJES).map(([id, [which, ids, page, quotes]]) => [id, [which, ids, medlands(page, quotes, ...(NOTAS[id] || []))]]),
  ...Object.entries(OTRAS)]);

/** The passage that marries the new parent, from the child's entry. */
const marriage = child => { const [, , page, quotes] = PASAJES[child]; return medlands(page, [quotes[0]]); };
const consort = (nombre, extra) => ({nombre, titulo: 'Consorte', gobiernos: [], ...extra});
const lover = (nombre, extra) => ({nombre, titulo: 'Noble', gobiernos: [], ...extra});

// [id, persona, en, fuentes, resumen, summary, parts]
const raw = [
 ['SOFIATURBRAB', consort('Sofía de Turingia', {dinastia: 'Ludovingios', reinos: ['Brabante', 'Hesse', 'Turingia'], padre: 'LUDWIG4THUR', madre: 'ISABELHUNSANTA', conyuges: ['ENRIQ2BR'], nac: 1224, muer: 1275, nacFecha: '1224-03-20', muerFecha: '1275-05-29', aliases: ['Sophie von Thüringen', 'Sofía de Brabante', 'Sophie of Thuringia']}),
  {name: 'Sophie of Thuringia', role: 'Duchess consort of Brabant'}, marriage('HEINRICH1HESSE'),
  'Hija de santa Isabel de Hungría y segunda esposa de Enrique II de Brabante, transmitió a su hijo Enrique la herencia de Hesse.',
  'The daughter of Saint Elizabeth of Hungary and second wife of Henry II of Brabant, she passed the inheritance of Hesse to her son Henry.',
  [['La heredera de Hesse', 'The heiress of Hesse',
   'Nació en el castillo de Wartburg el 20 de marzo de 1224, hija de Luis IV de Turingia y de Isabel de Hungría. En 1241 se casó con Enrique II de Brabante, viudo de María de Suabia, y tuvo dos hijos: Enrique, nacido en 1244, e Isabel, duquesa de Brunswick. Era heredera de Hesse, que heredó su hijo, Enrique I de Hesse, llamado «el Niño». Murió el 29 de mayo de 1275 y fue enterrada en Villers.',
   'She was born at Wartburg Castle on 20 March 1224, the daughter of Louis IV of Thuringia and Elizabeth of Hungary. In 1241 she married Henry II of Brabant, the widower of Mary of Swabia, and had two children: Henry, born in 1244, and Elizabeth, duchess of Brunswick. She was the heiress of Hesse, which her son Henry I of Hesse, known as “the Child”, inherited. She died on 29 May 1275 and was buried at Villers.']]],
 ['RICCIARDASALESTE', consort('Ricciarda de Saluzzo', {dinastia: 'Saluzzo', reinos: ['Ferrara', 'Módena', 'Saluzzo'], conyuges: ['NICCOLO3ESTE'], muer: 1474, muerFecha: '1474-08-16', aliases: ['Ricciarda di Saluzzo', 'Rizzarda di Saluzzo']}),
  {name: 'Ricciarda of Saluzzo', role: 'Marchioness consort of Ferrara'}, marriage('HERC1ESTE'),
  'Hija del marqués Tomás III de Saluzzo, fue la tercera esposa de Nicolás III de Este y madre de Hércules I, duque de Ferrara.',
  'The daughter of Marquess Thomas III of Saluzzo, she was the third wife of Niccolò III d’Este and the mother of Ercole I, duke of Ferrara.',
  [['La tercera esposa del marqués', 'The marquess’s third wife',
   'Era hija de Tomás III, marqués de Saluzzo, y de Margarita de Roucy. El 2 de diciembre de 1430 Nicolás III de Este dio poderes para negociar su matrimonio con «Rizarda, hija del difunto marqués de Saluzzo». Su hijo Hércules I de Este nació el 26 de octubre de 1431. No heredó enseguida: gobernó Ferrara desde 1471, después de su medio hermano. Ricciarda vivió para verlo duque. Murió en Ferrara el 16 de agosto de 1474 y fue enterrada en Santa Maria degli Angeli.',
   'She was the daughter of Thomas III, marquess of Saluzzo, and Margaret of Roucy. On 2 December 1430 Niccolò III d’Este issued a proxy to negotiate his marriage to “Rizarda, daughter of the late marquess of Saluzzo”. Her son Ercole I d’Este was born on 26 October 1431. He did not inherit at once: he ruled Ferrara from 1471, after his half-brother. Ricciarda lived to see him duke. She died in Ferrara on 16 August 1474 and was buried in Santa Maria degli Angeli.']]],
 ['MARIACALDERON', lover('María Calderón', {titulo: 'Actriz', reinos: ['España'], nac: 1611, nacAprox: true, amantes: ['FEL4ESP'], sobrenombre: 'la Calderona', aliases: ['La Calderona']}),
  {name: 'María Calderón', nickname: 'La Calderona', role: 'Actress'}, rah('María Calderón', '9069-maria-calderon', ['Fue amante de Felipe IV y madre de su hijo Juan José de Austria, nacido el 7 de abril de 1629']),
  'Actriz de los corrales de Madrid, fue amante de Felipe IV y madre de Juan José de Austria, nacido en 1629.',
  'An actress of the Madrid playhouses, she was a mistress of Philip IV and the mother of John Joseph of Austria, born in 1629.',
  [['La Calderona', 'La Calderona',
   'Según la tradición tenía dieciséis años en 1627, cuando empezó su relación con Felipe IV de España. En junio de 1628 Lope de Vega la menciona en los autos del Corpus de Madrid. El 7 de abril de 1629 nació su hijo, Juan José de Austria, al que el rey reconoció en 1642. Varias fuentes cuentan que después ingresó en el convento benedictino de Valfermoso de las Monjas.',
   'Tradition makes her sixteen in 1627, when her relationship with Philip IV of Spain began. In June 1628 Lope de Vega mentions her in the Corpus Christi plays of Madrid. Her son, John Joseph of Austria, was born on 7 April 1629, and the king acknowledged him in 1642. Several sources say that she then entered the Benedictine convent of Valfermoso de las Monjas.'],
  ['Un nombre con dudas', 'A name open to doubt',
   'La Real Academia de la Historia advierte que casi todo lo que se cuenta de ella procede de sátiras y rumores de la corte. La partida de bautismo de Juan José no nombra a los padres: lo llama «hijo de la tierra». Un repertorio de comediantes escrito entre 1700 y 1721 distingue incluso a la Calderona de otra actriz llamada María Calderón, que habría sido su hermana. La identificación tradicional se mantiene, pero no tiene una prueba definitiva.',
   'The Real Academia de la Historia warns that almost everything told about her comes from satires and court rumours. The baptismal record of John Joseph does not name the parents: it calls him a “child of the land”. A register of players written between 1700 and 1721 even separates la Calderona from another actress called María Calderón, said to be her sister. The traditional identification stands, but it has no final proof.']]],
 ['EREMBURGAMAINE', consort('Eremburga de Maine', {titulo: 'Condesa', reinos: ['Maine', 'Anjou'], conyuges: ['FULK5JER'], nac: 1096, nacAprox: true, muer: 1126, muerFecha: '1126-01-14', aliases: ['Erembourg du Maine', 'Ermengarda de Maine', 'Erembourg of Maine']}),
  {name: 'Erembourg of Maine', role: 'Countess of Maine'}, marriage('GODOFREDO5ANJ'),
  'Heredera del condado de Maine, lo unió al de Anjou por su matrimonio con Fulco V y fue madre de Godofredo Plantagenet.',
  'The heiress of the county of Maine, she joined it to Anjou by marrying Fulk V and was the mother of Geoffrey Plantagenet.',
  [['La heredera de Maine', 'The heiress of Maine',
   'Era hija y heredera de Elías de la Flèche, conde de Maine, y de Matilde de Château-du-Loir. Se casó con Fulco V de Anjou, a quien llevó el condado de Maine, y tuvo cuatro hijos. El segundo, nacido el 24 de agosto de 1113, fue Godofredo V de Anjou. Murió el 14 de enero de 1126. Fulco se casó después con Melisenda y fue rey de Jerusalén, y Godofredo heredó Anjou y Maine en 1129.',
   'She was the daughter and heiress of Elias of La Flèche, count of Maine, and of Matilda of Château-du-Loir. She married Fulk V of Anjou, to whom she brought the county of Maine, and had four children. The second, born on 24 August 1113, was Geoffrey V of Anjou. She died on 14 January 1126. Fulk later married Melisende and became king of Jerusalem, and Geoffrey inherited Anjou and Maine in 1129.']]],
 ['GERTRUDISAUSBOH', consort('Gertrudis de Austria', {dinastia: 'Babenberg', reinos: ['Bohemia', 'Austria'], conyuges: ['VLAD2BOH'], nac: 1120, nacAprox: true, muer: 1150, aliases: ['Gertrud von Österreich', 'Gertrudis de Babenberg', 'Gertrude of Austria']}),
  {name: 'Gertrude of Austria', role: 'Duchess consort of Bohemia'}, marriage('FEDERICOBOH'),
  'Hija del margrave san Leopoldo III de Austria, fue la primera esposa de Vladislav II de Bohemia y madre del duque Federico.',
  'The daughter of Margrave Saint Leopold III of Austria, she was the first wife of Vladislaus II of Bohemia and the mother of Duke Frederick.',
  [['Una Babenberg en Bohemia', 'A Babenberg in Bohemia',
   'Era la tercera hija de Leopoldo III, margrave de Austria, y de Inés, hija del emperador Enrique IV. En 1140 se casó con Vladislav II de Bohemia, entonces duque, y tuvo cinco hijos; el mayor fue Federico de Bohemia. En 1143 fundó el convento de Doksany. Murió el 4 o el 5 de agosto de 1150, antes de que su marido fuera rey. Vladislav se casó después con Judit de Turingia.',
   'She was the third daughter of Leopold III, margrave of Austria, and of Agnes, daughter of Emperor Henry IV. In 1140 she married Vladislaus II of Bohemia, then duke, and had five children; the eldest was Frederick of Bohemia. In 1143 she founded the convent of Doksany. She died on 4 or 5 August 1150, before her husband became king. Vladislaus later married Judith of Thuringia.']]],
 ['JUANAISABBADANSB', consort('Juana Isabel de Baden-Durlach', {dinastia: 'Zähringen-Baden', reinos: ['Ansbach'], padre: 'FRED6BADEN', conyuges: ['JUANFEDANSB'], nac: 1651, muer: 1680, nacFecha: '1651-11-16', muerFecha: '1680-10-08', calendario: 'gregoriano', aliases: ['Johanna Elisabeth von Baden-Durlach', 'Joanna Elisabeth of Baden-Durlach']}),
  {name: 'Joanna Elisabeth of Baden-Durlach', role: 'Margravine consort of Ansbach'}, marriage('CRISALBANSB'),
  'Hija de Federico VI de Baden-Durlach, fue la primera esposa de Juan Federico de Ansbach y madre de los margraves Cristián Alberto y Jorge Federico II.',
  'The daughter of Frederick VI of Baden-Durlach, she was the first wife of John Frederick of Ansbach and the mother of Margraves Christian Albert and George Frederick II.',
  [['Madre de dos margraves', 'Mother of two margraves',
   'Nació en Karlsburg el 16 de noviembre de 1651, hija de Federico VI de Baden-Durlach y de la condesa palatina Cristina Magdalena de Zweibrücken. El 5 de febrero de 1673 se casó en Durlach con Juan Federico de Brandeburgo-Ansbach. De sus cinco hijos, dos gobernaron Ansbach: Cristián Alberto y Jorge Federico II. Murió en Ansbach el 8 de octubre de 1680, con veintiocho años. Su viudo se casó después con Leonor Erdmuthe de Sajonia-Eisenach.',
   'She was born at Karlsburg on 16 November 1651, the daughter of Frederick VI of Baden-Durlach and the Countess Palatine Christina Magdalena of Zweibrücken. On 5 February 1673 she married John Frederick of Brandenburg-Ansbach at Durlach. Two of her five children ruled Ansbach: Christian Albert and George Frederick II. She died in Ansbach on 8 October 1680, aged twenty-eight. Her widower later married Eleonore Erdmuthe of Saxe-Eisenach.']]],
 ['JOHANNETTESAYNNASSAU', consort('Johannette de Sayn-Wittgenstein', {reinos: ['Nassau'], conyuges: ['JOHN6NASSAU'], nac: 1561, muer: 1622, nacFecha: '1561-02-01', muerFecha: '1622-04-13', aliases: ['Johannetta zu Sayn-Wittgenstein', 'Juana de Sayn-Wittgenstein']}),
  {name: 'Johannetta of Sayn-Wittgenstein', role: 'Countess consort of Nassau-Dillenburg'}, marriage('JOHNLUDWIGHAD'),
  'Hija del conde Luis I de Sayn-Wittgenstein, fue la tercera esposa de Juan VI de Nassau-Dillenburg y madre de Juan Luis, primer príncipe de Nassau-Hadamar.',
  'The daughter of Count Louis I of Sayn-Wittgenstein, she was the third wife of John VI of Nassau-Dillenburg and the mother of John Louis, first prince of Nassau-Hadamar.',
  [['La tercera condesa', 'The third countess',
   'Nació el 1 de febrero de 1561, hija de Luis I, conde de Sayn-Wittgenstein. El 14 de junio de 1586 se casó en Berleburg con Juan VI de Nassau-Dillenburg, hermano de Guillermo de Orange, que había enviudado dos veces. Tuvieron siete hijos. Uno de ellos, Juan Luis de Nassau-Hadamar, nació en Dillenburg en 1590 y fundó la línea de Hadamar. Johannette murió en Dillenburg el 13 de abril de 1622.',
   'She was born on 1 February 1561, the daughter of Louis I, count of Sayn-Wittgenstein. On 14 June 1586, at Berleburg, she married John VI of Nassau-Dillenburg, a brother of William of Orange who had been widowed twice. They had seven children. One of them, John Louis of Nassau-Hadamar, was born in Dillenburg in 1590 and founded the Hadamar line. Johannetta died in Dillenburg on 13 April 1622.']]],
 ['LUCREZIABARBERINI', consort('Lucrecia Barberini', {dinastia: 'Barberini', reinos: ['Módena'], padre: 'TADDEOBARBERINI', madre: 'ANNACOLONNA', conyuges: ['FRANCESCO1ESTE'], aliases: ['Lucrezia Barberini']}),
  {name: 'Lucrezia Barberini', role: 'Duchess consort of Modena'}, treccani(`Taddeo Barberini, ${DBI}`, 'taddeo-barberini_(Dizionario-Biografico)/', 'Il 24 ott. 1627 il B. sposò Anna Colonna', 'Lucrezia, che divenne nel 1654 la terza moglie del duca di Modena Francesco I'),
  'Sobrina nieta de Urbano VIII, fue la tercera esposa de Francisco I de Este, duque de Módena, y madre del duque Reinaldo.',
  'A great-niece of Urban VIII, she was the third wife of Francesco I d’Este, duke of Modena, and the mother of Duke Rinaldo.',
  [['Una boda con el papado en mente', 'A wedding with the papacy in mind',
   'Era hija de Taddeo Barberini y de Anna Colonna, casados en 1627, y sobrina nieta de Urbano VIII. En 1654 se casó con Francisco I de Este, duque de Módena, que buscaba el apoyo de su familia en los cónclaves; el cardenal Mazarino vio mal la boda. Su hijo, Reinaldo de Este, nació en Módena el 25 de abril de 1655. Fue cardenal y heredó el ducado en 1694, a la muerte de su sobrino Francisco II.',
   'She was the daughter of Taddeo Barberini and Anna Colonna, who had married in 1627, and a great-niece of Urban VIII. In 1654 she married Francesco I d’Este, duke of Modena, who wanted her family’s support in papal conclaves; Cardinal Mazarin disliked the match. Her son, Rinaldo d’Este, was born in Modena on 25 April 1655. He became a cardinal and inherited the duchy in 1694, on the death of his nephew Francesco II.']]],
 ['ADELACHAMPFRA', consort('Adela de Champaña', {titulo: 'Reina consorte', reinos: ['Francia'], dinastia: 'Champaña', conyuges: ['LUIS7FRA'], nac: 1140, nacAprox: true, muer: 1206, aliases: ['Adèle de Champagne', 'Alix de Champagne', 'Adela de Blois', 'Adela of Champagne']}),
  {name: 'Adela of Champagne', role: 'Queen consort of France'}, marriage('FEL2FRA'),
  'Tercera esposa de Luis VII de Francia, le dio en 1165 el heredero que esperaba desde hacía casi treinta años: Felipe II.',
  'The third wife of Louis VII of France, in 1165 she gave him the heir he had awaited for almost thirty years: Philip II.',
  [['La madre de Felipe Augusto', 'The mother of Philip Augustus',
   'Era la menor de las hijas de Teobaldo, conde de Blois y de Champaña. El 13 de noviembre de 1160 se casó en Notre-Dame de París con Luis VII de Francia, que solo tenía hijas de sus dos primeros matrimonios. El 21 de agosto de 1165 nació en Gonesse el heredero, Felipe II de Francia, coronado en vida de su padre en 1179. Adela murió en París en junio de 1206; las fuentes dan el día 4 o el 13. Fue enterrada en la abadía de Pontigny.',
   'She was the youngest daughter of Theobald, count of Blois and Champagne. On 13 November 1160, at Notre-Dame in Paris, she married Louis VII of France, who had only daughters from his first two marriages. On 21 August 1165 the heir, Philip II of France, was born at Gonesse; he was crowned in his father’s lifetime, in 1179. Adela died in Paris in June 1206; the sources give the 4th or the 13th. She was buried at Pontigny Abbey.']]],
 ['ISABELBAVWURTT', consort('Isabel de Baviera, condesa de Württemberg', {dinastia: 'Wittelsbach', reinos: ['Württemberg', 'Baviera'], padre: 'ENRIQ16BAV', madre: 'MARGAUTLAND', conyuges: ['ULRICH5WURTT'], nac: 1419, muer: 1451, muerAprox: true, aliases: ['Elisabeth von Bayern-Landshut', 'Elisabeth of Bavaria-Landshut', 'Isabel de Baviera-Landshut (1419–1451)']}),
  {name: 'Elisabeth of Bavaria, countess of Württemberg', role: 'Countess consort of Württemberg'}, marriage('HENRYWURTT'),
  'Hija de Enrique XVI de Baviera-Landshut, fue la segunda esposa de Ulrich V de Württemberg y madre de Enrique, conde en Montbéliard.',
  'The daughter of Henry XVI of Bavaria-Landshut, she was the second wife of Ulrich V of Württemberg and the mother of Henry, count at Montbéliard.',
  [['De Landshut a Stuttgart', 'From Landshut to Stuttgart',
   'Nació en 1419, hija de Enrique XVI de Baviera-Landshut, llamado el Rico, y de Margarita de Austria. El 8 de febrero de 1445 se casó en Stuttgart con Ulrich V de Württemberg y tuvo cuatro hijos, entre ellos Enrique de Württemberg. Murió en Landshut: un necrologio da el 9 de diciembre de 1450 y otro los primeros días de enero de 1451. Fue enterrada en Stuttgart, y Ulrich se casó por tercera vez con Margarita de Saboya.',
   'She was born in 1419, the daughter of Henry XVI of Bavaria-Landshut, known as the Rich, and Margaret of Austria. On 8 February 1445 she married Ulrich V of Württemberg in Stuttgart and had four children, among them Henry of Württemberg. She died in Landshut: one necrology gives 9 December 1450 and another the first days of January 1451. She was buried in Stuttgart, and Ulrich took Margaret of Savoy as his third wife.']]],
 ['CUNEGUNDASTERNBERG', consort('Cunegunda de Sternberg', {reinos: ['Bohemia'], conyuges: ['JORGEPODE'], nac: 1422, muer: 1449, nacFecha: '1422-11-18', muerFecha: '1449-11-19', aliases: ['Kunhuta ze Šternberka', 'Kunigunde von Sternberg', 'Kunigunde of Sternberg']}),
  {name: 'Kunigunde of Sternberg', role: 'Noblewoman of Bohemia'}, marriage('SIDONIEBOH'),
  'Primera esposa del noble Jorge de Poděbrady, murió ocho días después de dar a luz a su hija Sidonia y nueve años antes de que él fuera rey de Bohemia.',
  'The first wife of the nobleman George of Poděbrady, she died eight days after giving birth to her daughter Sidonie and nine years before he became king of Bohemia.',
  [['Antes de la corona', 'Before the crown',
   'Nació el 18 de noviembre de 1422, hija del barón Smil de Sternberg y de Barbara de Pardubice. Se casó hacia 1440 con Jorge de Poděbrady y tuvo seis hijos. La última, Sidonia de Bohemia, nació en Poděbrady el 11 de noviembre de 1449. Cunegunda murió el día 19 y fue enterrada allí. Jorge se casó al año siguiente con Juana de Rožmitál y fue elegido rey en 1458.',
   'She was born on 18 November 1422, the daughter of the baron Smil of Sternberg and Barbara of Pardubice. Around 1440 she married George of Poděbrady and had six children. The last, Sidonie of Bohemia, was born at Poděbrady on 11 November 1449. Kunigunde died on the 19th and was buried there. The following year George married Joanna of Rožmitál, and he was elected king in 1458.']]],
 ['MARIETAPATRAS', lover('Marieta de Patras', {reinos: ['Chipre'], amantes: ['JOHN2CYPRUS'], muer: 1503, muerFecha: '1503-04-12', aliases: ['Marietta da Patras', 'Marietta of Patras']}),
  {name: 'Marietta of Patras', role: 'Royal mistress'}, medlands(PASAJES.JAMES2CYPRUS[2], PASAJES.JAMES2CYPRUS[3].slice(0, 2)),
  'Griega de Patras, fue amante de Juan II de Chipre y madre de Jacobo II, el último Lusignan que gobernó la isla.',
  'A Greek woman from Patras, she was the mistress of John II of Cyprus and the mother of James II, the last Lusignan man to rule the island.',
  [['Madre de un rey', 'Mother of a king',
   'El cronista Florio Bustron la llama «mujer bellísima y sabia» y cuenta que la reina Helena Paleóloga mandó cortarle la nariz al llegar a Chipre. Su hijo con Juan II de Chipre nació hacia 1440, fue arzobispo de Nicosia a los quince años y tomó el trono como Jacobo II de Chipre. Tras la muerte de su hijo en 1473, los venecianos la llevaron a Venecia y la tuvieron vigilada. Murió en Padua el 12 de abril de 1503 y fue enterrada en San Agustín.',
   'The chronicler Florio Bustron calls her a “most beautiful and wise woman” and says that Queen Helena Palaiologina had her nose cut off on arriving in Cyprus. Her son by John II of Cyprus was born around 1440, became archbishop of Nicosia at fifteen and took the throne as James II of Cyprus. After his death in 1473 the Venetians took her to Venice and kept her under watch. She died in Padua on 12 April 1503 and was buried in Sant’Agostino.']]],
 ['MARGGONZAGALOR', consort('Margarita Gonzaga, duquesa de Lorena', {dinastia: 'Gonzaga', reinos: ['Lorena', 'Bar', 'Mantua'], padre: 'VICENTE1GONZAGA', madre: 'LEONORMEDICI', conyuges: ['ENRIQUE2LORENA'], nac: 1591, muer: 1632, nacFecha: '1591-10-02', muerFecha: '1632-02-07', calendario: 'gregoriano', aliases: ['Margherita Gonzaga', 'Marguerite de Gonzague', 'Margherita Gonzaga, duchess of Lorraine']}),
  {name: 'Margherita Gonzaga, duchess of Lorraine', role: 'Duchess consort of Lorraine'}, marriage('NICOLALORENA'),
  'Hija de Vicente I de Mantua y segunda esposa de Enrique II de Lorena, fue madre de Nicolasa, heredera del ducado.',
  'The daughter of Vincenzo I of Mantua and second wife of Henry II of Lorraine, she was the mother of Nicole, heiress to the duchy.',
  [['De Mantua a Nancy', 'From Mantua to Nancy',
   'Nació el 2 de octubre de 1591, hija de Vicente I Gonzaga, duque de Mantua, y de Leonor de Médici. El 24 de abril de 1606, con catorce años, se casó en Mantua con Enrique II de Lorena, viudo de Catalina de Borbón. Tuvieron cuatro hijas; dos llegaron a adultas: Nicolasa de Lorena, nacida en 1608, y Claudia, nacida en 1612. La falta de un hijo varón abrió la disputa por el ducado cuando Enrique murió en 1624. Margarita murió el 7 de febrero de 1632.',
   'She was born on 2 October 1591, the daughter of Vincenzo I Gonzaga, duke of Mantua, and Eleonora de’ Medici. On 24 April 1606, aged fourteen, she married Henry II of Lorraine, the widower of Catherine of Bourbon, in Mantua. They had four daughters, two of whom reached adulthood: Nicole of Lorraine, born in 1608, and Claude, born in 1612. The lack of a son opened the dispute over the duchy when Henry died in 1624. Margherita died on 7 February 1632.']]],
 ['ALEJANDROBEAUHARNAIS', {nombre: 'Alejandro de Beauharnais', titulo: 'Vizconde', reinos: ['Francia'], conyuges: ['JOSEFINABEAUHARNAIS'], nac: 1760, muer: 1794, gobiernos: [], aliases: ['Alexandre de Beauharnais']},
  {name: 'Alexandre de Beauharnais', role: 'Viscount'}, treccani(`Beauharnais, ${EI}`, 'beauharnais_(Enciclopedia-Italiana)/', 'Nato alla Martinica nel 1760, sposò nel 1779 Giuseppina Tascher de la Pagerie'),
  'General de la Revolución y presidente de la Asamblea Nacional, fue el primer marido de Josefina y padre de Eugenio y Hortensia de Beauharnais.',
  'A general of the Revolution and president of the National Assembly, he was Josephine’s first husband and the father of Eugène and Hortense de Beauharnais.',
  [['De la Asamblea al cadalso', 'From the Assembly to the scaffold',
   'Nació en Martinica en 1760 y en 1779 se casó con Josefina de Beauharnais, entonces Joséphine Tascher de la Pagerie. Tuvieron dos hijos: Eugenio y Hortensia de Beauharnais. Combatió en la guerra de independencia de Estados Unidos, fue diputado de la nobleza en los Estados Generales, apoyó la Revolución y presidió la Asamblea Nacional en 1791. En 1793 mandó el ejército del Rin, que no pudo impedir la caída de Maguncia. Acusado de traición, fue guillotinado en 1794. Dos años después su viuda se casó con Napoleón.',
   'He was born in Martinique in 1760 and in 1779 married Joséphine de Beauharnais, then Joséphine Tascher de la Pagerie. They had two children: Eugène and Hortense de Beauharnais. He fought in the American War of Independence, sat for the nobility in the Estates General, supported the Revolution and presided over the National Assembly in 1791. In 1793 he commanded the army of the Rhine, which could not prevent the fall of Mainz. Accused of treason, he was guillotined in 1794. Two years later his widow married Napoleon.']]],
];

export const PEOPLE = raw.map(([id, persona, en, sources, resumen, summary, parts]) => {
  const reviews = {};
  if (persona.nac) reviews.birth = sources;
  if (persona.muer) reviews.death = sources;
  if (persona.padre) reviews.father = sources;
  if (persona.madre) reviews.mother = sources;
  for (const spouse of persona.conyuges || []) reviews[`spouse:${spouse}`] = sources;
  if (id === 'MARIACALDERON') delete reviews.birth;
  return {id, persona, en, resumen, summary, parts, reviews, notesEn: {}, refs: sources.map(({title, url}) => ({title, url}))};
});

const children = Object.entries(FILIACIONES).map(([id, [which, ids, sources]]) => { const parents = ids.split(' ');
  const set = {}, reviews = {};
  for (const letter of which) { set[letter === 'P' ? 'padre' : 'madre'] = parents.shift(); reviews[letter === 'P' ? 'father' : 'mother'] = sources; }
  return {id, set, reviews}; });
// Los primeros matrimonios van delante de los que ya estaban.
const partners = [
  {id: 'ENRIQ2BR', add: {conyuges: ['SOFIATURBRAB']}}, {id: 'NICCOLO3ESTE', add: {conyuges: ['RICCIARDASALESTE']}}, {id: 'FEL4ESP', add: {amantes: ['MARIACALDERON']}},
  {id: 'ENRIQUE2LORENA', add: {conyuges: ['MARGGONZAGALOR']}}, {id: 'FULK5JER', set: {conyuges: ['EREMBURGAMAINE', 'MELISENDEJER']}}, {id: 'VLAD2BOH', set: {conyuges: ['GERTRUDISAUSBOH', 'JUTTATURBOH']}},
  {id: 'JUANFEDANSB', set: {conyuges: ['JUANAISABBADANSB', 'LEONORERDMUTHE']}}, {id: 'JOHN6NASSAU', add: {conyuges: ['JOHANNETTESAYNNASSAU']}},
  {id: 'FRANCESCO1ESTE', add: {conyuges: ['LUCREZIABARBERINI']}}, {id: 'LUIS7FRA', add: {conyuges: ['ADELACHAMPFRA']}},
  {id: 'ULRICH5WURTT', set: {conyuges: ['ISABELBAVWURTT', 'MARGSABANJOU']}}, {id: 'JORGEPODE', set: {conyuges: ['CUNEGUNDASTERNBERG', 'JOANAROZ']}},
  {id: 'JOHN2CYPRUS', add: {amantes: ['MARIETAPATRAS']}}, {id: 'JOSEFINABEAUHARNAIS', set: {conyuges: ['ALEJANDROBEAUHARNAIS', 'NAPOLEON1']}},
].map(link => { const [id] = [...(link.add?.conyuges || []), ...(link.set?.conyuges || [])].filter(x => PEOPLE.some(p => p.id === x));
  return id ? {...link, reviews: {[`spouse:${id}`]: PEOPLE.find(p => p.id === id).reviews[`spouse:${link.id}`]}} : link; });
// Con el nacimiento en 1244 habría tenido once años al nacer Jelisaveta (1255); la fuente da 1240.
const dates = [{id: 'ISABELC', set: {nac: 1240}, reviews: {birth: marriage('JELISAVETAHUNSER')}}];
const merge = list => [...list.reduce((m, l) => { const o = m.get(l.id) || {id: l.id};
  return m.set(l.id, {...o, ...l, ...(l.set || o.set ? {set: {...o.set, ...l.set}} : {}), ...(l.add || o.add ? {add: {...o.add, ...l.add}} : {}), reviews: {...o.reviews, ...l.reviews}}); }, new Map()).values()];
export const LINKS = merge([...children, ...partners, ...dates]);
