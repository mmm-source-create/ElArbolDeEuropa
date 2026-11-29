import {ARCHDUCAL_DEPENDENCY_638,archducalPhaseMatches} from './archducalDependency638.js';
import {ITALIAN_DEPENDENCIES_638} from './italianDependencies638.js';
import {DANISH_DEPENDENCIES_637} from './danishDependencies637.js';
import {MONGOL_DEPENDENCIES_637} from './mongolDependencies637.js';
import {LOUIS_HUNGARY_DEPENDENCIES} from './louisHungaryDependencies.js';
import {ANGEVIN_DEPENDENCIES} from './angevinDependencies.js';
import {EASTERN_EUROPE_DEPENDENCIES} from './easternEuropeDependencies.js';
// Dependencies are relationships between existing polities, never fabricated
// government records of the overlord. Regional geometry keeps its own identity.
import {gobiernosDe} from '../domain/genealogy/personAccessors.js';
import {gobiernoEfectivo} from '../data/territorios.js';
import {territorialIdentity, territorialLabel} from './territorialIdentity.js';
import {reviewedMapLayers, reviewedLayerLocations, reviewedLayerEvidence,reviewedLayerActive} from './locationMapPilot.js';
import {tributaryColor} from './mapColors.js';

const source = (title, url, locator) => ({title, url, locator});
const sources = {
  ragusa: source('Hrvatska enciklopedija · Dubrovačka Republika', 'https://enciklopedija.hr/clanak/dubrovacka-republika', 'Tributo al sultán desde 1458; interrupción durante la guerra de la Liga Santa y pago de atrasos en 1695. La república conserva rector, consejos y diplomacia.'),
  wallachia: source('Kemal H. Karpat · TDV · Eflak', 'https://islamansiklopedisi.org.tr/eflak', 'Aceptación de la superioridad otomana en 1417; ruptura de Vlad, gobierno tributario de Radu, rebelión de Mihai y continuación de la dependencia en los siglos XVII y XVIII.'),
  moldavia: source('Abdülkadir Özcan · TDV · Boğdan', 'https://islamansiklopedisi.org.tr/bogdan', 'Tributo de Petru Aron en 1455–1456, ruptura de Stefan, restablecimiento posterior, rebeliones del siglo XVI y ruptura de Cantemir en 1711; autonomía respecto de las provincias otomanas.'),
  transylvania: source('Kemal H. Karpat · TDV · Erdel', 'https://islamansiklopedisi.org.tr/erdel', 'Voivodato tributario desde 1541; intervención habsbúrgica de 1551; guerras de 1593–1606 y avance habsbúrgico en la década de 1680. El reconocimiento jurídico de 1699 no prolonga el control tributario efectivo.'),
  naxos: source('Sándor Papp · TDV · Vasal', 'https://islamansiklopedisi.org.tr/vasal', 'Berat de Giacomo IV Crispo de 20 de diciembre de 1564: tributo y obligaciones; José Nasi sucede bajo Selim II. Distingue Estados dependientes y administración provincial directa.'),
  naxosChronology: source('Fundación del Mundo Helénico · List of rulers', 'https://www.ime.gr/chronos/projects/fragokratia/en/pagia_pages/igemones.html', 'Sucesiones y conquistas insulares: la dependencia de Naxos desde 1537 no absorbe Tinos ni las islas conquistadas directamente; final del ducado de Nasi en 1579.'),
  granada: source('José María Alcántara Valle · El régimen feudal en la frontera de Granada', 'https://dialnet.unirioja.es/descarga/articulo/7954788.pdf', 'e-Stratégica 3 (2019), pp. 44–45: pacto de Jaén de 1246, tributo, auxilio militar y ruptura de 1264. No se proyecta un pago continuo hasta 1492.'),
  murcia: source('José María Alcántara Valle · El régimen feudal en la frontera de Granada', 'https://dialnet.unirioja.es/descarga/articulo/7954788.pdf', 'e-Stratégica 3 (2019), p. 44 y nota 33: pacto de Alcaraz de 1243, privilegios de 1253 y final de la superioridad tributaria en primavera de 1264; no administración directa uniforme.'),
  menorca: source('Gran Enciclopèdia Catalana · Els musulmans a les Balears', 'https://www.enciclopedia.cat/historia.-politica-societat-i-cultura-dels-paisos-catalans/els-musulmans-a-les-balears', 'Tratado de vasallaje menorquín de 1231, monarquía mallorquina y conquista de Alfonso III en 1287; gobierno musulmán conservado hasta la conquista.'),
  serbia: source('Mehmet Hacısalihoğlu · TDV · Sırbistan (Tarih)', 'https://islamansiklopedisi.org.tr/sirbistan', 'Tras las derrotas de 1371 y de Kosovo (1389) los serbios aceptan pagar tributo y envían tropas auxiliares; Stefan Lazarević es el vasallo más fiel de Bayezid I; el despotado desaparece con la toma de Smederevo en 1459.'),
  byzantium: source('Işın Demirkent · TDV · Bizans', 'https://islamansiklopedisi.org.tr/bizans', 'Tras Çirmen (1371) el Imperio bizantino y el zarato búlgaro reconocen la soberanía turca, pagan tributo y envían tropas; Juan V acompaña a Murad I como vasallo (1373); el tratado de 1403 con Süleyman Çelebi libra a Bizancio del tributo anual, que vuelve a aceptar tras el asedio de 1422.'),
  murad2: source('Halil İnalcık · TDV · Murad II', 'https://islamansiklopedisi.org.tr/murad-ii', 'Tratado del 22 de febrero de 1424: el emperador paga un tributo anual de 300.000 akçes.'),
  tarnovo: source('Yusuf Halaçoğlu · TDV · Bulgaristan (período otomano)', 'https://islamansiklopedisi.org.tr/bulgaristan', 'El zar queda sujeto a tributo; Süleyman Çelebi toma Tarnovo en 1393 y pone fin al reino búlgaro.'),
  morea: source('Machiel Kiel y John Alexander · TDV · Mora', 'https://islamansiklopedisi.org.tr/mora', 'Tras la nueva destrucción del Hexamilion por Murad II (1446), los déspotas Constantino y Tomás firman la paz a cambio de devolver lo conquistado y pagar tributo; en 1458 Tomás lo rehúsa y Mehmed II ocupa el norte; conquista en 1460.'),
  trebizond: source('Heath W. Lowry y Feridun Emecen · TDV · Trabzon', 'https://islamansiklopedisi.org.tr/trabzon', 'Tras la conquista de Estambul el emperador Juan IV de Trebisonda empieza a pagar tributo a Mehmed II; la ciudad se rinde en 1461.'),
  prussia: source('Gran Enciclopèdia Catalana · Prússia', 'https://www.enciclopedia.cat/gran-enciclopedia-catalana/prussia', 'Tras el segundo tratado de Toruń (1466) la Orden presta vasallaje al rey polaco por la Prusia oriental; el ducado laico de 1525 conserva el carácter de feudo polaco hasta el tratado de Wehlau (1657) y la paz de Oliva (1660).'),
  teutonicRefusal: source('Kurt Forstreuter · Neue Deutsche Biographie 5 (1961), p. 526 · Friedrich, Herzog von Sachsen', 'https://www.deutsche-biographie.de/sfz27778.html', 'Elegido gran maestre el 29 de septiembre de 1498, rehúsa reconocer la paz de Toruń de 1466.'),
  brittany: source('Larousse · Bretagne', 'https://www.larousse.fr/encyclopedie/autre-region/Bretagne/110138', 'Enrique II se convierte en guardián de Bretaña y casa a su hijo Godofredo con Constanza; afirma su autoridad tras la muerte de Godofredo (1186); Felipe Augusto libra a Bretaña de la tutela inglesa.'),
  mecca: source('Nebi Bozkurt y Mustafa Sabri Küçükaşcı · TDV · Mekke', 'https://islamansiklopedisi.org.tr/mekke', 'Tras la restauración del califato abasí en Egipto por Baybars, el emirato de La Meca queda ligado a los mamelucos. En 1517 el jerife Barakat viste el caftán enviado por Selim I y hace leer la jutba en su nombre: «Mekke’de Osmanlı hâkimiyeti fiilen başlamış oldu». La surre y otras asignaciones se envían a La Meca.'),
  mauclerc: source('Encyclopaedia Britannica · Peter I, duke of Brittany', 'https://www.britannica.com/EBchecked/topic/453628/Peter-I', 'Pedro Mauclerc pasa su fidelidad del rey de Francia al de Inglaterra de 1229 a 1234.'),
  mauclercSubmission: source('Presses universitaires de Rennes · Une charte inédite d’Henri III roi d’Angleterre (1216–1272)', 'https://books.openedition.org/pur/5317', 'Homenaje de Pedro de Dreux a Enrique III en 1229 y sumisión a Luis IX el 4 de noviembre de 1234.'),
  bretonSuccession: source('Encyclopaedia Britannica · War of the Breton Succession', 'https://www.britannica.com/event/War-of-the-Breton-Succession', 'Guerra de 1341–1364 entre Juan de Montfort, apoyado por Eduardo III, y Carlos de Blois, apoyado por Felipe VI; termina con la victoria de Montfort y sus aliados ingleses en 1364.'),
  bretonHomage1341: source('Camden Fourth Series · Some documents relating to the disputed succession to the duchy of Brittany, 1341', 'https://www.cambridge.org/core/journals/camden-fourth-series/article/i-some-documents-relating-to-the-disputed-succession-to-the-duchy-of-brittany-1341/6433ECAD827403B851586B90F576A15C', 'Documentos del pleito sucesorio de 1341 y de la alianza de Juan de Montfort con Eduardo III, a quien reconoce como rey de Francia.'),
  brittanyAngevin: source('J. A. Everard · Brittany and the Angevins: Province and Empire 1158–1203 (Cambridge University Press, 2000)', 'https://www.cambridge.org/core/books/brittany-and-the-angevins/introduction/A954BB7431A06D787E909EBE351F0037', 'Enrique II incorpora el ducado al «imperio angevino» y lo concede a su hijo Godofredo; capítulos sobre el gobierno de Enrique II, el duque Godofredo (1166–1186) y el final de la Bretaña angevina (1186–1203).'),
};

export const TRIBUTARY_RELATIONS = Object.freeze([
  {id:'tunis-hafsid-spain',subject:'Sultanato hafsí',subjectLabel:'Túnez hafsí · protectorado hispánico',overlord:'Castilla',overlordLabel:'la Monarquía Hispánica',
    periods:[[1535,1568]],ids:['Tunis'],
    sources:[source('Erudition and the Republic of Letters 9 (2024) · The Circulation of Arabic Books from Ifrīqiya','https://brill.com/view/journals/erl/9/3/article-p281_002.pdf','Página 283: Carlos V restaura al sultán hafsí como vasallo en 1535, con tributo anual y guarnición española en La Goleta; conquista otomana de Túnez en 1569.')],
    note:'Protectorado establecido tras la expedición de Carlos V de 1535. El sultán conserva su gobierno y paga tributo; la guarnición española ocupa La Goleta. La trama se limita a la celda urbana de Túnez y termina con la conquista otomana de 1569.'},
  // 6.3.4 · Dependencias de la Monarquía Hispánica en el Magreb y en Italia.
  {id:'tlemcen-zayyanid-spain',subject:'Reino de Tremecén',subjectLabel:'Reino de Tremecén · vasallo de la Monarquía Hispánica',overlord:'Castilla',overlordLabel:'la Monarquía Hispánica',
    periods:[[1518,1528],[1543,1550]],
    sources:[source('Erdoğan Merçil · TDV · Abdülvâdîler','https://islamansiklopedisi.org.tr/abdulvadiler','Los últimos emires abdalwadíes quedan sujetos a los españoles de Orán; tras la muerte de Aruj (1518) el emir Musa III, refugiado junto a ellos, recupera Tremecén con fuerzas españolas. Fin de la dinastía en 1550.'),
      source('Ahmet Kavas · TDV · Tilimsan','https://islamansiklopedisi.org.tr/tilimsan','La dinastía colabora con los españoles; Hızır Reis toma la ciudad en 1529; en 1543 el ejército español de Orán ocupa Tremecén salvo la ciudadela; conquista otomana de Salih Reis en 1553.')],
    note:'Los últimos emires abdalwadíes gobiernan Tremecén como vasallos de los españoles de Orán: tras la restauración de 1518 hasta la toma de Hızır Reis en 1529, y de nuevo desde la expedición de 1543 hasta el fin de la dinastía. Las fuentes no fijan un tributo anual; la trama indica la dependencia, no administración española.'},
  {id:'piombino-spain',subject:'Piombino',subjectLabel:'Piombino · feudo de la Monarquía Hispánica',overlord:'Castilla',overlordLabel:'la Monarquía Hispánica',
    type:'feudo',periods:[[1634,1645],[1650,1700]],
    sources:[source('Attilio Mori y Gino Scaramella · Enciclopedia Italiana (1935) · Piombino','https://www.treccani.it/enciclopedia/piombino_(Enciclopedia-Italiana)/','Iacopo IV se pone bajo la garantía de España; los Ludovisi reciben Piombino en feudo de España (1634) con un presidio español; ocupación francesa de 1646 y recuperación por don Juan José de Austria en 1650.')],
    note:'Los Ludovisi tienen el principado en feudo de la Corona española desde 1634, con presidio español. La ocupación francesa (1646–1650) interrumpe la relación; la trama termina con la muerte de Carlos II, sin decidir la guerra de Sucesión.'},
  ...LOUIS_HUNGARY_DEPENDENCIES,
  ...EASTERN_EUROPE_DEPENDENCIES,
  ...MONGOL_DEPENDENCIES_637,
  ARCHDUCAL_DEPENDENCY_638,
  ...ITALIAN_DEPENDENCIES_638,
  ...DANISH_DEPENDENCIES_637,
  ...ANGEVIN_DEPENDENCIES,
  {id: 'ragusa-ottoman', subject: 'República de Ragusa', overlord: 'Imperio otomano',
    periods: [[1458, 1683], [1695, 1800]], sources: [sources.ragusa],
    note: 'República tributaria con gobierno propio. El pago se interrumpe durante la guerra de la Liga Santa y se reanuda en 1695; no es una provincia del sultán.'},
  {id: 'wallachia-ottoman', subject: 'Principado de Valaquia', overlord: 'Imperio otomano',
    periods: [[1417, 1458], [1462, 1593], [1601, 1800]], sources: [sources.wallachia],
    note: 'Dependencia tributaria del voivodato, con interrupciones en las rebeliones de Vlad y Mihai. Los príncipes y las instituciones locales se conservan. La trama expresa la relación jurídica; no certifica cada pago ni elimina las ocupaciones militares.'},
  {id: 'moldavia-ottoman', subject: 'Principado de Moldavia', overlord: 'Imperio otomano',
    periods: [[1456, 1472], [1487, 1573], [1575, 1593], [1601, 1710], [1712, 1800]], sources: [sources.moldavia],
    note: 'Voivodato tributario con autonomía. Se excluyen las principales rupturas documentadas; 1456 y 1487 son cortes anuales conservadores. Las plazas conquistadas directamente y Bucovina cedida a Austria quedan fuera por su cronología territorial.'},
  {id: 'transylvania-ottoman', subject: 'Transilvania', overlord: 'Imperio otomano',
    periods: [[1541, 1550], [1556, 1594], [1606, 1686]], sources: [sources.transylvania],
    note: 'Voivodato y después principado tributario, con instituciones propias. Se interrumpe durante la administración habsbúrgica y la guerra larga; el avance habsbúrgico posterior no se pinta como dependencia efectiva hasta 1699.'},
  {id: 'archipelago-ottoman', subject: 'Ducado del Archipiélago', overlord: 'Imperio otomano',
    periods: [[1537, 1578]], sources: [sources.naxos, sources.naxosChronology],
    note: 'El ducado conserva un gobierno propio bajo tributo. Sólo se marcan las islas que pertenecen al ducado en este año; Tinos continúa veneciana y las conquistas directas se representan como provincias. Desde 1579 termina esta relación ducal.'},
  {id: 'granada-castile-jaen', subject: 'Granada', overlord: 'Castilla',
    periods: [[1246, 1263]], sources: [sources.granada],
    note: 'El pacto de Jaén impone vasallaje, tributo y auxilio militar a Muhammad I, conservando el emirato nazarí. La rebelión de 1264 interrumpe esta fase; no se confunde con la conquista de 1492.'},
  {id: 'murcia-castile-alcaraz', subject: 'Emirato de Murcia', overlord: 'Castilla',
    periods: [[1243, 1263]], sources: [sources.murcia],
    note: 'Protectorado de Alcaraz con pago de rentas y presencia castellana en fortalezas, conservando las autoridades musulmanas. Se excluyen las plazas conquistadas directamente y la ruptura de 1264; la incorporación de 1266 sigue su propia cronología.'},
  // V5.33 · Byzantine and Bulgarian tributaries of the fourteenth and fifteenth
  // centuries, cut to complete years. The Morea's own agreement of 1446 comes
  // first, so that the empire's relation covers the despotate only before it.
  {id: 'morea-ottoman', subject: 'Morea', overlord: 'Imperio otomano',
    periods: [[1447, 1457]], sources: [sources.morea],
    note: 'Después de que Murad II forzara el Hexamilion (diciembre de 1446), los déspotas Constantino y Tomás Paleólogo pagan tributo. En 1458 Tomás lo rehúsa y Mehmed II ocupa el norte de la península; la conquista se completa en 1460.'},
  {id: 'byzantium-ottoman', subject: 'Bizancio', aliases: ['Morea'], overlord: 'Imperio otomano',
    periods: [[1372, 1402], [1424, 1452]], sources: [sources.byzantium, sources.murad2],
    note: 'Desde la derrota serbia de Çirmen (1371) el emperador paga tributo y envía tropas al sultán. El tratado de 1403 con Süleyman Çelebi suprime el tributo; el de 1424 con Murad II lo restablece (300.000 akçes al año) hasta la caída de Constantinopla en 1453. El gobierno imperial se mantiene, también en el despotado de Morea hasta su propio acuerdo de 1446.'},
  {id: 'tarnovo-ottoman', subject: 'Zarato de Tarnovo', aliases: ['Tarnovo'], overlord: 'Imperio otomano',
    periods: [[1372, 1392]], sources: [sources.byzantium, sources.tarnovo],
    note: 'Iván Šišman reconoce la soberanía otomana y paga tributo desde Çirmen (1371); tras la campaña de 1388 conserva el trono como tributario. Süleyman Çelebi toma Tarnovo en 1393. El zarato de Vidin no se marca, porque no se ha encontrado una cronología fechada de su dependencia.'},
  {id: 'trebizond-ottoman', subject: 'Trebisonda', overlord: 'Imperio otomano',
    periods: [[1454, 1460]], sources: [sources.trebizond],
    note: 'Tras la conquista de Constantinopla, Juan IV de Trebisonda paga tributo a Mehmed II; el imperio de los Comnenos conserva su gobierno hasta la rendición de 1461.'},
  {id: 'serbia-ottoman', subject: 'Serbia', overlord: 'Imperio otomano',
    periods: [[1390, 1402]], sources: [sources.serbia],
    note: 'Desde Kosovo (1389) la princesa Milica y su hijo Stefan Lazarević pagan tributo y envían tropas al sultán, como en Nicópolis (1396) y Ankara (1402). Después de Ankara el despotado se apoya en Hungría; las fases posteriores de tributo no se marcan porque falta una cronología anual revisada.'},
  // Fiefs keep their own prince and owe homage; the map marks the dependency
  // only while the overlord's superiority was recognised.
  {id: 'prussia-order-poland', subject: 'Prusia de la Orden', overlord: 'Polonia', type: 'feudo',
    periods: [[1467, 1497]], sources: [sources.prussia, sources.teutonicRefusal],
    note: 'La segunda paz de Toruń (octubre de 1466) obliga a la Orden a prestar vasallaje al rey de Polonia por la Prusia oriental; el gran maestre conserva el gobierno. Desde la elección de Federico de Sajonia (1498) los maestres rehúsan reconocer la paz y el mapa deja de marcar la dependencia.'},
  {id: 'prussia-poland', subject: 'Prusia', overlord: 'Polonia', type: 'feudo',
    periods: [[1525, 1656]], sources: [sources.prussia],
    note: 'Ducado laico y hereditario de los Hohenzollern, feudo de la Corona polaca desde el homenaje de Alberto en Cracovia (1525). Conserva sus instituciones; la unión con Brandeburgo (1618) no cambia el vínculo, que termina con el tratado de Wehlau (septiembre de 1657).'},
  // 6.3.0: the sharifs of Mecca kept their emirate under the sultan's
  // sovereignty and received payments from him rather than paying tribute, so
  // the Hejaz is marked as a dependency with its own government, not a tributary.
  {id: 'hejaz-mamluk', subject: 'Jerifato de La Meca', subjectLabel: 'Jerifato de La Meca · bajo soberanía mameluca', overlord: 'Sultanato mameluco', type: 'feudo',
    periods: [[1261, 1516]], sources: [sources.mecca],
    note: 'Tras la restauración del califato abasí en El Cairo (1261), el emirato de La Meca queda ligado a los sultanes mamelucos. Los jerifes conservan el gobierno de La Meca y Medina y reciben cada año envíos del sultán.'},
  {id: 'hejaz-ottoman', subject: 'Jerifato de La Meca', subjectLabel: 'Jerifato de La Meca · bajo soberanía otomana', overlord: 'Imperio otomano', type: 'feudo',
    periods: [[1517, 1800]], sources: [sources.mecca],
    note: 'En 1517 el jerife Barakat viste el caftán enviado por Selim I y hace leer la jutba en su nombre: empieza la soberanía otomana. Los jerifes conservan el gobierno del Hiyaz junto a un sanjak otomano en Yeda; no pagan tributo, sino que reciben del sultán la surre y otras asignaciones.'},
  {id: 'brittany-angevin', subject: 'Bretaña', overlord: 'Normandía', overlordLabel: 'los reyes angevinos de Inglaterra', type: 'feudo',
    periods: [[1166, 1195], [1200, 1201]], sources: [sources.brittany, sources.brittanyAngevin],
    note: 'El ducado entra en el «imperio angevino»: Enrique II lo gobierna como guardián de la duquesa Constanza desde 1166 y lo concede a su hijo Godofredo. Sigue dentro del reino de Francia. Se excluyen 1196–1199, cuando Constanza y Arturo se apoyan en Felipe II frente a Ricardo, y desde 1202, cuando Arturo rinde homenaje directamente al rey de Francia.'},
  // 6.3.10: Pedro Mauclerc, baile del ducado por su hijo, rinde homenaje a Enrique III.
  {id: 'brittany-mauclerc', subject: 'Bretaña', overlord: 'Inglaterra', overlordLabel: 'Enrique III de Inglaterra', type: 'feudo',
    periods: [[1229, 1234]], sources: [sources.mauclerc, sources.mauclercSubmission],
    note: 'Pedro Mauclerc, que gobierna Bretaña por su hijo Juan, rinde homenaje a Enrique III de Inglaterra en 1229 y recupera el condado de Richmond. Sigue dentro del reino de Francia; la relación termina con su sumisión a Luis IX en noviembre de 1234.'},
  // 6.3.10: in the Breton succession war the Montfort party holds the duchy as
  // a fief of Edward III, whom it recognises as king of France; the Blois party
  // stays the French king's vassal, so the two sides can be told apart. Only the
  // western places held by the Montfortists; Brest is an English garrison.
  {id: 'brittany-montfort', subject: 'Bretaña', subjectLabel: 'Bretaña · partido de Montfort', subjectTerritory: 'Bretaña', subjectPeople: ['JOHNMONTPRET', 'JOHN4BRET'],
    overlord: 'Inglaterra', overlordLabel: 'Eduardo III, como pretendiente a la corona de Francia', type: 'feudo',
    ids: ['St_Pol_de_Leon', 'Le_Faou', 'Chateaulin', 'Carhaix', 'Quimperle', 'Hennebont', 'Vannes', 'Ploermel'],
    periods: [[1342, 1364]], sources: [sources.bretonSuccession, sources.bretonHomage1341],
    note: 'Guerra de sucesión de Bretaña. Juan de Montfort reconoce a Eduardo III como rey de Francia y le rinde homenaje por el ducado (1345); la intervención inglesa empieza en 1342 y su hijo Juan IV crece bajo protección inglesa. Se marcan las plazas occidentales del partido de Montfort (Léon, el Vannetais, Hennebont, Quimperlé, Ploërmel); Carlos de Blois conserva el este, Penthièvre y Quimper como vasallo de Felipe VI. Contorno aproximado de un frente cambiante; termina con la victoria de Auray (1364).'},
  {id: 'menorca-mallorca-capdepera', subject: 'Emirato de Menorca', overlord: 'Mallorca',
    periods: [[1231, 1286]], sources: [sources.menorca],
    note: 'Vínculo tributario establecido por Jaime I en Capdepera, dentro de la monarquía mallorquina y sus sucesores efectivos. Menorca conserva gobierno musulmán; la conquista de 1287 pone fin a esta relación. El tributo no acredita una administración cristiana directa.'},
]);

// The relation in force for a reviewed regional phase, decided by its
// territorial identity. The panorama paints the subject in a tint of its
// overlord with the dependency pattern.
// A relation may name the subject's other regional identities as aliases.
const coversSubject = (relation, identity) => territorialIdentity(relation.subject) === identity || Boolean(relation.aliases?.some(alias=>territorialIdentity(alias)===identity));
const coversLayer=(r,name,year=null)=>r.scope==='archducal-1598'?archducalPhaseMatches(name,year):coversSubject(r,territorialIdentity(name));
export const dependencyKind=r=>r.type==='dependencia'?'dependency':r.type==='feudo'?'fief':'tributary';
export const relationCoversLocation=(relation,id)=>!relation.ids||relation.ids.includes(id);
export function tributaryLayerRelations(name,year,relations=TRIBUTARY_RELATIONS){
 const subject=territorialIdentity(name);
 return relations.flatMap(relation=>{if(!coversLayer(relation,name,year))return [];const period=relation.periods.find(([from,through])=>from<=year&&year<=through);return period?[{...relation,from:period[0],through:period[1]}]:[];});
}
export function tributaryLayerRelation(name,year,relations=TRIBUTARY_RELATIONS,locationId){
 return tributaryLayerRelations(name,year,relations).find(r=>!locationId||relationCoversLocation(r,locationId))||null;
}

// 6.0.14: a tributary or vassal state keeps its own ruler; the map names him
// beside the overlord (Transylvania under John Sigismund, Wallachia under
// Michael the Brave…). Effective, non-delegated governments of the subject.
export function subjectRulers(relation, year, people) {
  if (!relation || !Number.isInteger(year) || !people) return [];
  const subject = territorialIdentity(relation.subject);
  return people.filter(person => (!relation.subjectPeople||relation.subjectPeople.includes(person.id)) && gobiernosDe(person).some(g => (relation.subjectPeople?g.territorio===(relation.subjectTerritory||'Países Bajos'):territorialIdentity(g.territorio) === subject) && g.desde <= year && year <= g.hasta
    // A relation that names its subjects (the Montfort party) admits their rival title.
    && (gobiernoEfectivo(g,year) || relation.subjectPeople && g.condicion === 'rival') && !['regencia', 'gobierno delegado', 'titular', 'pretensión'].includes(g.condicion) && !g.ambito));
}

export function tributaryEntriesFor(person, year, data, ownEntries = [], relations = TRIBUTARY_RELATIONS) {
  if (!person || !data || !Number.isInteger(year)) return [];
  const ownIds = new Set(ownEntries.filter(entry => entry.paint).flatMap(entry => entry.ids));
  return relations.flatMap(relation => {
    const period = relation.periods.find(([from, through]) => from <= year && year <= through);
    if (!period) return [];
    const offices = relation.overlordOffices || [{territory:relation.overlord}];
    const office = gobiernosDe(person).find(g => offices.some(o => o.territory === g.territorio && (!o.people || o.people.includes(person.id)))
      && gobiernoEfectivo(g,year) && g.desde <= year && year <= g.hasta
      && !['regencia', 'gobierno delegado', 'rival', 'disputado', 'ocupación'].includes(g.condicion)
      && !g.ambito && (relation.overlord !== 'Imperio otomano' || g.titulo === 'Sultán'));
    if (!office) return [];
    const layers = reviewedMapLayers(data).filter(layer => coversLayer(relation,layer.name,year));
    const ids = [...new Set(layers.flatMap(layer => reviewedLayerLocations(data, layer, year)))].filter(id => !ownIds.has(id)&&relationCoversLocation(relation,id));
    if (!ids.length) return [];
    return [{person, government: null, claim: null, territory: relation.subject,
      colorTerritory: relation.overlord, kind: dependencyKind(relation), paint: true, ids,
      // A fief takes the same tint of its overlord as in the panorama.
      ...(['feudo','dependencia'].includes(relation.type) ? {color: tributaryColor({...relation}, year)} : {}),
      relationship: {...relation, from: period[0], through: period[1],
        subjectLabel: relation.subjectLabel||territorialLabel(relation.subject, year), overlordOffice: office},
      mapSources: relation.sources, mapNote: relation.note,
      mapScopes: layers.map(layer => ({ids: reviewedLayerLocations(data, layer, year).filter(id=>relationCoversLocation(relation,id)), ...reviewedLayerEvidence(layer, year)}))}];
  });
}

// Only candidate dependency layers need an annual institutional-overlord row.
const dependencyLayers=new WeakMap();
export function dependencyLayersAt(data,year){
 if(!data)return [];
 if(!dependencyLayers.has(data))dependencyLayers.set(data,reviewedMapLayers(data).flatMap(layer=>{
  const identity=territorialIdentity(layer.name),relations=TRIBUTARY_RELATIONS.filter(r=>coversLayer(r,layer.name));
  return relations.length?[{layer,relations}]:[];
 }));
 return dependencyLayers.get(data).flatMap(({layer,relations})=>{
  const active=relations.flatMap(r=>{if(!coversLayer(r,layer.name,year))return [];const period=r.periods.find(([a,b])=>a<=year&&year<=b);return period?[{...r,from:period[0],through:period[1]}]:[];});
  return active.length&&reviewedLayerActive(data,layer,year)?[{layer,relations:active}]:[];
 });
}
