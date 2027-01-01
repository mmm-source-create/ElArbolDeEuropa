import {completeStories606} from './historias606.js';
import {STORIES_607_ES} from './historias607.js';
import {STORIES_612_ES} from './historias612.js';
import {STORIES_613_ES} from './historias613.js';
import {STORIES_V10_ES} from './historiasV10.js';
import {STORIES_V17_ES} from './historiasV17.js';
import {STORIES_751_ES} from './historias751.js';
import {applyStoryFocus607} from './storyFocus607.js';
import {STORIES_605_ES} from './historias605.js';
import {reviseStories604} from './historias604.js';
import {STORIES_603_ES} from './historias603.js';
import {WAR_OF_ROSES_STORY} from './historiaDosRosas.js';
import {HISTORIAS_TEMATICAS, CONTEXTO_HISTORIAS} from './historiasTematicas.js';
import {storyCollections} from '../features/stories/storyThemes.js';
import {HERITAGE_STORIES,reviseBurgundy} from './historiasHerencias.js';
// Eventos generales y pasos de las historias conservadas.
export const EVENTOS_HISTORICOS = [
  {
    "id": "MAGNA_CARTA",
    "timeline": "principal",
    "anio": 1215,
    "titulo": "Magna Carta",
    "categoria": "politica",
    "descripcion": "Juan de Inglaterra acepta la Magna Carta, un hito en la limitación pactada del poder regio."
  },
  {
    "id": "CONSTANTINOPLA_1261",
    "timeline": "principal",
    "anio": 1261,
    "titulo": "Restauración bizantina de Constantinopla",
    "categoria": "politica",
    "descripcion": "Miguel VIII Paleólogo recupera Constantinopla y restaura el Imperio bizantino bajo la dinastía Paleólogo."
  },
  {
    "id": "VISPERAS_SICILIANAS",
    "timeline": "principal",
    "anio": 1282,
    "titulo": "Vísperas Sicilianas",
    "categoria": "guerra",
    "descripcion": "La rebelión siciliana rompe el dominio angevino de la isla y abre una larga disputa mediterránea con la Corona de Aragón."
  },
  {
    "id": "AVINON",
    "timeline": "principal",
    "desde": 1309,
    "hasta": 1377,
    "titulo": "Papado de Aviñón",
    "categoria": "religion",
    "descripcion": "La residencia pontificia se establece en Aviñón durante gran parte del siglo XIV."
  },
  {
    "id": "CRISIS_CAPETA_1328",
    "anio": 1328,
    "titulo": "Crisis sucesoria de Francia",
    "categoria": "dinastia",
    "personas": [
      "FEL6FRA",
      "EDUARDO3ING",
      "ISABFRAING"
    ],
    "descripcion": "La extinción de la línea capeta directa abre una disputa sucesoria: Felipe de Valois es coronado como Felipe VI, mientras Eduardo III conserva una reclamación dinástica por su madre Isabel de Francia."
  },
  {
    "id": "CRECY_1346",
    "anio": 1346,
    "titulo": "Batalla de Crécy",
    "categoria": "guerra",
    "personas": [
      "EDUARDO3ING",
      "EDUNEGRO",
      "FEL6FRA"
    ],
    "descripcion": "La victoria inglesa de Crécy confirma la eficacia de sus ejércitos combinados y da a Eduardo III una posición dominante en la primera fase de la guerra."
  },
  {
    "id": "POITIERS_1356",
    "anio": 1356,
    "titulo": "Batalla de Poitiers",
    "categoria": "guerra",
    "personas": [
      "EDUNEGRO",
      "JUANCHANDOS",
      "JUAN2FRA"
    ],
    "descripcion": "El ejército del Príncipe Negro derrota a Juan II de Francia y captura al rey, llevando la monarquía francesa a una crisis política y financiera."
  },
  {
    "id": "BRETIGNY_1360",
    "anio": 1360,
    "titulo": "Tratado de Brétigny",
    "categoria": "politica",
    "personas": [
      "EDUARDO3ING",
      "JUAN2FRA",
      "EDUNEGRO"
    ],
    "descripcion": "El acuerdo reconoce una enorme expansión de los dominios ingleses en Francia a cambio de importantes concesiones dinásticas."
  },
  {
    "id": "RECONQUISTA_CARLOS5_1369",
    "desde": 1369,
    "hasta": 1380,
    "titulo": "La recuperación de Carlos V",
    "categoria": "guerra",
    "personas": [
      "CARLOS5FRA",
      "BERTRANDGUESCLIN",
      "EDUNEGRO"
    ],
    "descripcion": "Carlos V y Bertrand du Guesclin evitan las grandes batallas campales y recuperan gran parte de los territorios perdidos por Francia."
  },
  {
    "id": "CIEN_ANOS",
    "timeline": "principal",
    "desde": 1337,
    "hasta": 1453,
    "titulo": "Guerra de los Cien Años",
    "categoria": "guerra",
    "descripcion": "Conflicto dinástico y territorial prolongado entre las coronas de Inglaterra y Francia."
  },
  {
    "id": "PESTE_NEGRA",
    "timeline": "principal",
    "desde": 1347,
    "hasta": 1351,
    "titulo": "Peste Negra en Europa",
    "categoria": "sociedad",
    "descripcion": "La gran epidemia de peste transforma profundamente la demografía, la economía y la sociedad europeas."
  },
  {
    "id": "BULA_ORO",
    "timeline": "principal",
    "anio": 1356,
    "titulo": "Bula de Oro",
    "categoria": "politica",
    "descripcion": "Carlos IV fija principios duraderos para la elección del rey de Romanos dentro del Sacro Imperio."
  },
  {
    "id": "BORGO_1363",
    "anio": 1363,
    "titulo": "Felipe el Atrevido recibe Borgoña",
    "categoria": "dinastia",
    "personas": [
      "FEL2BORG",
      "JUAN2FRA"
    ],
    "descripcion": "Juan II de Francia entrega el ducado de Borgoña a su hijo Felipe, origen de la rama Valois-Borgoña."
  },
  {
    "id": "BORGO_1369",
    "anio": 1369,
    "titulo": "Matrimonio de Felipe y Margarita de Flandes",
    "categoria": "dinastia",
    "personas": [
      "FEL2BORG",
      "MARGFLAN"
    ],
    "descripcion": "El matrimonio con Margarita de Flandes prepara la unión de Borgoña con ricos territorios flamencos y borgoñones."
  },
  {
    "id": "CISMA_OCCIDENTE",
    "timeline": "principal",
    "desde": 1378,
    "hasta": 1417,
    "titulo": "Cisma de Occidente",
    "categoria": "religion",
    "descripcion": "Distintos obediencias papales compiten por la legitimidad de la Iglesia latina."
  },
  {
    "id": "ALJUBARROTA",
    "timeline": "principal",
    "anio": 1385,
    "titulo": "Batalla de Aljubarrota",
    "categoria": "guerra",
    "descripcion": "La victoria portuguesa consolida la dinastía de Avís y la independencia del reino frente a Castilla."
  },
  {
    "id": "NICOPOLIS",
    "timeline": "principal",
    "anio": 1396,
    "titulo": "Batalla de Nicópolis",
    "categoria": "guerra",
    "descripcion": "Una gran cruzada europea es derrotada por el Imperio otomano en los Balcanes."
  },
  {
    "id": "AGINCOURT",
    "timeline": "principal",
    "anio": 1415,
    "titulo": "Batalla de Agincourt",
    "categoria": "guerra",
    "descripcion": "Enrique V de Inglaterra obtiene una gran victoria sobre el ejército francés durante la Guerra de los Cien Años."
  },
  {
    "id": "MONTEREAU",
    "anio": 1419,
    "titulo": "Asesinato de Juan Sin Miedo",
    "categoria": "dinastia",
    "personas": [
      "JUAN1BORG",
      "FEL3BORG"
    ],
    "descripcion": "Juan Sin Miedo es asesinado en Montereau. Felipe el Bueno hereda Borgoña y se acerca al bando inglés."
  },
  {
    "id": "TROYES",
    "anio": 1420,
    "titulo": "Tratado de Troyes",
    "categoria": "politica",
    "descripcion": "El tratado reconoce a Enrique V y a sus herederos como sucesores de Carlos VI de Francia."
  },
  {
    "id": "ORLEANS",
    "anio": 1429,
    "titulo": "Liberación de Orleans",
    "categoria": "guerra",
    "descripcion": "La intervención de Juana de Arco contribuye al giro de la guerra a favor de Carlos VII de Francia."
  },
  {
    "id": "REIMS_1429",
    "anio": 1429,
    "titulo": "Coronación de Carlos VII en Reims",
    "categoria": "dinastia",
    "personas": [
      "CARLOS7FRA",
      "JUANAARCO"
    ],
    "descripcion": "Tras la campaña del Loira, Carlos VII alcanza Reims y es coronado, reforzando decisivamente su legitimidad frente a la monarquía anglo-francesa de Enrique VI."
  },
  {
    "id": "CAPTURA_JUANA_1430",
    "anio": 1430,
    "titulo": "Captura de Juana de Arco",
    "categoria": "guerra",
    "personas": [
      "JUANAARCO",
      "FEL3BORG"
    ],
    "descripcion": "Juana es capturada por fuerzas borgoñonas cerca de Compiègne y termina en manos inglesas; será ejecutada en Rouen en 1431."
  },
  {
    "id": "TOISON_ORO",
    "anio": 1430,
    "titulo": "Fundación de la Orden del Toisón de Oro",
    "categoria": "dinastia",
    "personas": [
      "FEL3BORG",
      "ISABPORTBORG"
    ],
    "descripcion": "Felipe el Bueno funda la Orden del Toisón de Oro en el contexto de su matrimonio con Isabel de Portugal."
  },
  {
    "id": "ARRAS_1435",
    "anio": 1435,
    "titulo": "Tratado de Arras",
    "categoria": "politica",
    "personas": [
      "FEL3BORG",
      "CARLOS7FRA"
    ],
    "descripcion": "Felipe el Bueno se reconcilia con Carlos VII y rompe su alianza con Inglaterra."
  },
  {
    "id": "FORMIGNY_1450",
    "anio": 1450,
    "titulo": "Batalla de Formigny",
    "categoria": "guerra",
    "personas": [
      "ARTURO3BRET",
      "CARLOS7FRA"
    ],
    "descripcion": "La victoria francesa en Normandía acelera la expulsión inglesa del norte de Francia y muestra una monarquía francesa militarmente reorganizada."
  },
  {
    "id": "CASTILLON_1453",
    "anio": 1453,
    "titulo": "Batalla de Castillon",
    "categoria": "guerra",
    "personas": [
      "JUANTALBOT",
      "JEANBUREAU",
      "CARLOS7FRA"
    ],
    "descripcion": "La artillería francesa derrota al ejército de John Talbot en Castillon. La pérdida de Guyena cierra convencionalmente la Guerra de los Cien Años."
  },
  {
    "id": "VARNA",
    "anio": 1444,
    "titulo": "Batalla de Varna",
    "categoria": "guerra",
    "personas": [
      "MURAD2OSM"
    ],
    "descripcion": "La cruzada de Varna termina con una victoria otomana y la muerte del rey Vladislao III."
  },
  {
    "id": "CONSTANTINOPLA_1453",
    "timeline": "principal",
    "anio": 1453,
    "titulo": "Caída de Constantinopla",
    "categoria": "guerra",
    "personas": [
      "MEHMED2OSM",
      "CONSTANTINE11PALA"
    ],
    "descripcion": "Mehmed II conquista Constantinopla; Constantino XI muere durante la defensa y el Imperio bizantino llega a su fin."
  },
  {
    "id": "ROSAS",
    "timeline": "principal",
    "desde": 1455,
    "hasta": 1487,
    "titulo": "Guerra de las Dos Rosas",
    "categoria": "guerra",
    "descripcion": "Las ramas de Lancaster y York disputan la corona inglesa en una larga sucesión de conflictos dinásticos."
  },
  {
    "id": "BORGO_1467",
    "anio": 1467,
    "titulo": "Carlos el Temerario hereda Borgoña",
    "categoria": "dinastia",
    "personas": [
      "CAR1BORG",
      "FEL3BORG"
    ],
    "descripcion": "Carlos el Temerario sucede a Felipe el Bueno e intenta consolidar un bloque territorial borgoñón entre Francia y el Imperio."
  },
  {
    "id": "REYES_CATOLICOS",
    "timeline": "principal",
    "anio": 1469,
    "titulo": "Matrimonio de Isabel de Castilla y Fernando de Aragón",
    "categoria": "dinastia",
    "personas": [
      "ISAB1CAST",
      "FERN2ARAG"
    ],
    "descripcion": "La unión matrimonial enlaza las dos principales coronas de la península ibérica sin fusionarlas jurídicamente en un único reino."
  },
  {
    "id": "NANCY_1477",
    "anio": 1477,
    "titulo": "Batalla de Nancy y muerte de Carlos el Temerario",
    "categoria": "guerra",
    "personas": [
      "CAR1BORG",
      "MARIABORG"
    ],
    "descripcion": "Carlos muere sin heredero varón. Su hija María recibe una herencia disputada inmediatamente por Luis XI de Francia."
  },
  {
    "id": "BODA_MARIA_MAX",
    "anio": 1477,
    "titulo": "María de Borgoña se casa con Maximiliano",
    "categoria": "dinastia",
    "personas": [
      "MARIABORG",
      "MAXIM1"
    ],
    "descripcion": "El matrimonio vincula la herencia borgoñona con los Habsburgo y cambia el equilibrio político de Europa occidental."
  },
  {
    "id": "BOSWORTH",
    "timeline": "principal",
    "anio": 1485,
    "titulo": "Batalla de Bosworth",
    "categoria": "guerra",
    "descripcion": "La derrota y muerte de Ricardo III abre el camino al reinado de Enrique VII Tudor."
  },
  {
    "id": "GRANADA_1492",
    "timeline": "principal",
    "anio": 1492,
    "titulo": "Conquista de Granada",
    "categoria": "guerra",
    "personas": [
      "ISAB1CAST",
      "FERN2ARAG",
      "MUHAMMAD12BOABDIL"
    ],
    "descripcion": "La capitulación de Granada ante Isabel I y Fernando II pone fin al emirato nazarí; Muhammad XII, Boabdil, entrega la ciudad."
  },
  {
    "id": "SENLIS_1493",
    "anio": 1493,
    "titulo": "Tratado de Senlis",
    "categoria": "politica",
    "personas": [
      "MAXIM1",
      "FEL1CAST"
    ],
    "descripcion": "El acuerdo devuelve Artois y el Franco Condado a la herencia de María de Borgoña, mientras el ducado de Borgoña permanece en manos francesas."
  },
  {
    "id": "GUERRAS_ITALIA",
    "timeline": "principal",
    "desde": 1494,
    "hasta": 1559,
    "titulo": "Guerras Italianas",
    "categoria": "guerra",
    "descripcion": "Francia, España, el Imperio y numerosos estados italianos compiten por el control político de la península."
  },
  {
    "id": "LUTERO_1517",
    "timeline": "principal",
    "anio": 1517,
    "titulo": "Inicio simbólico de la Reforma luterana",
    "categoria": "religion",
    "personas": [
      "LUTERO",
      "TETZEL",
      "PAPA_LEON10",
      "FRED3SAX"
    ],
    "descripcion": "La controversia sobre las indulgencias convierte a Martín Lutero en el centro de una disputa que pronto desborda el debate académico y cuestiona autoridad, doctrina y obediencia."
  },
  {
    "id": "WORMS_1521",
    "timeline": "principal",
    "anio": 1521,
    "titulo": "Dieta de Worms",
    "categoria": "religion",
    "personas": [
      "CARLOS5",
      "LUTERO",
      "FRED3SAX"
    ],
    "descripcion": "Carlos V exige a Lutero que se retracte. La negativa del reformador y la protección política de Federico el Sabio transforman una disputa teológica en un problema constitucional del Imperio."
  },
  {
    "id": "PAVIA_1525",
    "timeline": "principal",
    "anio": 1525,
    "titulo": "Batalla de Pavía",
    "categoria": "guerra",
    "personas": [
      "CARLOS5"
    ],
    "descripcion": "Las fuerzas imperiales derrotan al ejército francés y capturan al rey Francisco I."
  },
  {
    "id": "SACO_ROMA_1527",
    "timeline": "principal",
    "anio": 1527,
    "titulo": "Saco de Roma",
    "categoria": "guerra",
    "personas": [
      "CARLOS5"
    ],
    "descripcion": "Tropas imperiales amotinadas saquean Roma durante las Guerras Italianas."
  },
  {
    "id": "AUGSBURGO_1555",
    "timeline": "principal",
    "anio": 1555,
    "titulo": "Paz de Augsburgo",
    "categoria": "religion",
    "personas": [
      "CARLOS5",
      "FERN1EMP",
      "JUANFED1SAX",
      "FELIPEHESSE"
    ],
    "descripcion": "El acuerdo acepta jurídicamente la coexistencia de territorios católicos y luteranos dentro del Imperio y reconoce que la unidad religiosa ya no puede restaurarse por simple imposición imperial."
  },
  {
    "id": "ABDICACION_CARLOS",
    "desde": 1555,
    "hasta": 1556,
    "titulo": "Abdicaciones de Carlos V",
    "categoria": "dinastia",
    "personas": [
      "CARLOS5",
      "FEL2ESP"
    ],
    "descripcion": "Carlos V reparte progresivamente sus dominios entre la rama española y la rama austríaca de los Habsburgo."
  },
  {
    "id": "LEPANTO",
    "timeline": "principal",
    "anio": 1571,
    "titulo": "Batalla de Lepanto",
    "categoria": "guerra",
    "personas": [
      "DONJUANAUST",
      "MARCANTONIO2COL",
      "SEBASTIANOVENIER",
      "GIANANDREADORIA",
      "AGOSTINOBARBARIGO",
      "ALVAROBAZAN",
      "ALIPASHALEPANTO",
      "ULUCALI",
      "SELIM2OSM",
      "CERVANTES"
    ],
    "descripcion": "La flota de la Liga Santa, dirigida por don Juan de Austria y compuesta principalmente por fuerzas de la Monarquía Hispánica, Venecia y los Estados Pontificios, derrota a la armada otomana de Alí Bajá tras horas de combate de galera contra galera. El centro otomano se derrumba, Uluç Alí consigue salvar parte de su ala y miles de combatientes quedan muertos, heridos o cautivos. La victoria no expulsa al Imperio otomano del Mediterráneo, pero destruye gran parte de su flota de combate y se convierte en un enorme triunfo político y simbólico de la coalición."
  },
  {
    "id": "ARMADA_1588",
    "timeline": "principal",
    "anio": 1588,
    "titulo": "Armada de 1588",
    "categoria": "guerra",
    "personas": [
      "FEL2ESP"
    ],
    "descripcion": "La expedición naval de Felipe II contra Inglaterra fracasa tras combates, problemas logísticos y temporales adversos."
  },
  {
    "id": "TREINTA_ANOS",
    "timeline": "principal",
    "desde": 1618,
    "hasta": 1648,
    "titulo": "Guerra de los Treinta Años",
    "categoria": "guerra",
    "descripcion": "Una guerra inicialmente imperial y confesional se convierte en un conflicto europeo de gran escala."
  },
  {
    "id": "WESTFALIA",
    "timeline": "principal",
    "anio": 1648,
    "titulo": "Paz de Westfalia",
    "categoria": "politica",
    "descripcion": "Los tratados de 1648 ponen fin a la Guerra de los Treinta Años y reordenan múltiples relaciones políticas europeas."
  },
  {
    "id": "COMPANIA_BLANCA_1363",
    "anio": 1363,
    "titulo": "La Compañía Blanca entra en la política italiana",
    "categoria": "guerra",
    "personas": [
      "HAWKWOOD"
    ],
    "descripcion": "Compañías de veteranos de la Guerra de los Cien Años, entre ellas la asociada a John Hawkwood, convierten la condotta mercenaria en una fuerza decisiva de la política italiana."
  },
  {
    "id": "BARBIANO_1379",
    "anio": 1379,
    "titulo": "Alberico da Barbiano y la Compañía de San Jorge",
    "categoria": "guerra",
    "personas": [
      "ALBERICOBARB"
    ],
    "descripcion": "Alberico da Barbiano simboliza la consolidación de compañías de armas dirigidas por capitanes italianos, capaces de competir con las grandes compañías extranjeras."
  },
  {
    "id": "LAQUILA_1424",
    "anio": 1424,
    "titulo": "L'Aquila: caída de Braccio da Montone",
    "categoria": "guerra",
    "personas": [
      "BRACCIOMONT",
      "FRAN1SFOR",
      "NICCPICC",
      "MUZIOSFOR"
    ],
    "descripcion": "La guerra de L'Aquila destruye el poder de Braccio da Montone y acelera el ascenso de una nueva generación de capitanes, entre ellos Francesco Sforza y Niccolò Piccinino."
  },
  {
    "id": "CARMAGNOLA_1432",
    "anio": 1432,
    "titulo": "Venecia ejecuta a Carmagnola",
    "categoria": "politica",
    "personas": [
      "CARMAGNOLA"
    ],
    "descripcion": "La ejecución de Carmagnola muestra la tensión esencial del sistema: los estados necesitaban grandes capitanes, pero temían que sus intereses privados acabasen imponiéndose a los del empleador."
  },
  {
    "id": "BODA_SFORZA_VISCONTI_1441",
    "anio": 1441,
    "titulo": "Francesco Sforza se casa con Bianca Maria Visconti",
    "categoria": "dinastia",
    "personas": [
      "FRAN1SFOR",
      "BLANMARVISC",
      "FELMARVISC"
    ],
    "descripcion": "El matrimonio introduce a un condotiero en la sucesión del ducado de Milán y demuestra hasta qué punto la fuerza militar podía transformarse en legitimidad dinástica."
  },
  {
    "id": "SFORZA_DUQUE_1450",
    "anio": 1450,
    "titulo": "Francesco Sforza, duque de Milán",
    "categoria": "dinastia",
    "personas": [
      "FRAN1SFOR",
      "BLANMARVISC"
    ],
    "descripcion": "Francesco Sforza culmina la trayectoria más extraordinaria de un condotiero: de capitán mercenario a fundador de una dinastía ducal."
  },
  {
    "id": "LODI_1454",
    "anio": 1454,
    "titulo": "Paz de Lodi",
    "categoria": "politica",
    "personas": [
      "FRAN1SFOR"
    ],
    "descripcion": "La paz entre Milán y Venecia inaugura un equilibrio italiano que reduce el espacio político para los grandes capitanes independientes y favorece ejércitos más controlados por los estados."
  },
  {
    "id": "SENIGALLIA_1502",
    "anio": 1502,
    "titulo": "La trampa de Senigallia",
    "categoria": "politica",
    "personas": [
      "CESARBORJA",
      "VITELLOZZO",
      "NICCOLOMACHIAVELLI"
    ],
    "descripcion": "César Borja elimina en Senigallia a varios capitanes que se habían rebelado contra él. El episodio, observado por Maquiavelo, resume el conflicto entre el príncipe territorial y los condotieros autónomos."
  },
  {
    "id": "AGNADELLO_1509",
    "anio": 1509,
    "titulo": "Batalla de Agnadello",
    "categoria": "guerra",
    "personas": [
      "BARTALVIANO",
      "TRIVULZIO"
    ],
    "descripcion": "La derrota veneciana de Agnadello muestra a los condotieros dentro de guerras ya dominadas por grandes coaliciones internacionales y ejércitos de escala mucho mayor."
  },
  {
    "id": "BANDENERE_1526",
    "anio": 1526,
    "titulo": "Muere Giovanni dalle Bande Nere",
    "categoria": "guerra",
    "personas": [
      "GIOVBANDENERE"
    ],
    "descripcion": "La muerte de Giovanni de' Medici tras ser herido por artillería se convirtió en un símbolo tardío del mundo de los grandes capitanes de ventura frente a una guerra cada vez más transformada por las armas de fuego."
  },
  {
    "id": "LEONARDO_MILAN_1482",
    "timeline": "historia",
    "anio": 1482,
    "titulo": "Leonardo entra al servicio de los Sforza",
    "categoria": "cultura",
    "personas": [
      "LEONARDODAVINCI",
      "LUDOVSFOR"
    ],
    "descripcion": "Leonardo se instala en Milán y desarrolla durante años una carrera al servicio de la corte de Ludovico Sforza."
  },
  {
    "id": "DAMA_ARMINO_1490",
    "timeline": "historia",
    "anio": 1490,
    "titulo": "La Dama del armiño",
    "categoria": "cultura",
    "personas": [
      "LEONARDODAVINCI",
      "CECIGALL",
      "LUDOVSFOR"
    ],
    "descripcion": "Leonardo retrata a Cecilia Gallerani, amante de Ludovico Sforza. En 1491 Cecilia dará a Ludovico un hijo, Cesare."
  },
  {
    "id": "BIANCA_SFORZA_1496",
    "timeline": "historia",
    "anio": 1496,
    "titulo": "Bianca Giovanna Sforza",
    "categoria": "dinastia",
    "personas": [
      "BIANSFOR",
      "LUDOVSFOR",
      "BERNACORR"
    ],
    "descripcion": "Bianca Giovanna Sforza pertenece al círculo milanés en el que se formó la primera gran etapa cortesana de Leonardo. Una hipótesis moderna y minoritaria la ha propuesto como modelo de la Gioconda."
  },
  {
    "id": "LEONARDO_BORJA_1502",
    "timeline": "historia",
    "anio": 1502,
    "titulo": "Leonardo al servicio de César Borja",
    "categoria": "politica",
    "personas": [
      "LEONARDODAVINCI",
      "CESARBORJA"
    ],
    "descripcion": "Leonardo trabaja como ingeniero militar para César Borja durante sus campañas en Italia central."
  },
  {
    "id": "GIOCONDA_1503",
    "timeline": "historia",
    "anio": 1503,
    "titulo": "Comienza la historia de la Gioconda",
    "categoria": "cultura",
    "personas": [
      "LEONARDODAVINCI",
      "LISAGHERARDINI",
      "FRANCESCOGIOCONDO"
    ],
    "descripcion": "La identificación tradicional y hoy dominante relaciona el retrato con Lisa Gherardini, esposa del mercader florentino Francesco del Giocondo."
  },
  {
    "id": "LEONARDO_MILAN_1506",
    "timeline": "historia",
    "anio": 1506,
    "titulo": "Leonardo regresa a Milán",
    "categoria": "cultura",
    "personas": [
      "LEONARDODAVINCI",
      "CHARLES2AMBOISE"
    ],
    "descripcion": "Leonardo vuelve a Milán bajo la protección del gobernador francés Charles II d'Amboise."
  },
  {
    "id": "LEONARDO_ROMA_1513",
    "timeline": "historia",
    "anio": 1513,
    "titulo": "Leonardo en la Roma de los Médici",
    "categoria": "cultura",
    "personas": [
      "LEONARDODAVINCI",
      "GIULIANOMEDICI",
      "PAPA_LEON10"
    ],
    "descripcion": "Leonardo se instala en Roma bajo la protección de Giuliano de' Medici durante el pontificado de León X."
  },
  {
    "id": "LEONARDO_FRANCIA_1516",
    "timeline": "historia",
    "anio": 1516,
    "titulo": "Francisco I llama a Leonardo a Francia",
    "categoria": "cultura",
    "personas": [
      "LEONARDODAVINCI",
      "FRAN1FRA",
      "FRANCESCOMELZI"
    ],
    "descripcion": "Leonardo se traslada a Francia acompañado por Francesco Melzi y entra en la órbita de Francisco I."
  },
  {
    "id": "LEONARDO_MUERTE_1519",
    "timeline": "historia",
    "anio": 1519,
    "titulo": "Muere Leonardo",
    "categoria": "cultura",
    "personas": [
      "LEONARDODAVINCI",
      "FRAN1FRA",
      "FRANCESCOMELZI"
    ],
    "descripcion": "Leonardo muere en Francia. La Gioconda permaneció con él hasta sus últimos años y acabó incorporándose a la colección real francesa."
  },
  {
    "id": "INTERREGNO_IMPERIAL_1250",
    "desde": 1250,
    "hasta": 1273,
    "titulo": "El Gran Interregno imperial",
    "categoria": "politica",
    "personas": [
      "FED2HOH",
      "CONRADO4HOH",
      "GUILLERMOHOLANDA",
      "RICARDOCORNUALLES",
      "ALF10"
    ],
    "descripcion": "Tras el derrumbe de la autoridad Hohenstaufen, varios reyes rivales disputan una corona imperial cuya capacidad de imponer obediencia se debilita profundamente."
  },
  {
    "id": "RODOLFO_1273",
    "anio": 1273,
    "titulo": "Rodolfo de Habsburgo es elegido rey de Romanos",
    "categoria": "dinastia",
    "personas": [
      "ROD1HAB",
      "OTAK2"
    ],
    "descripcion": "La elección de Rodolfo I cierra el Gran Interregno y coloca por primera vez a los Habsburgo en el centro de la política imperial."
  },
  {
    "id": "MARCHFELD_1278",
    "anio": 1278,
    "titulo": "Marchfeld y la base austríaca de los Habsburgo",
    "categoria": "guerra",
    "personas": [
      "ROD1HAB",
      "OTAK2"
    ],
    "descripcion": "La derrota y muerte de Otakar II permite consolidar la apropiación habsbúrgica de Austria y Estiria, base territorial de una dinastía que aún tardará generaciones en monopolizar la corona imperial."
  },
  {
    "id": "HABSBURGO_1452",
    "anio": 1452,
    "titulo": "Federico III, emperador Habsburgo",
    "categoria": "dinastia",
    "personas": [
      "FED3HAB"
    ],
    "descripcion": "La coronación de Federico III inaugura una continuidad dinástica extraordinaria: salvo una breve interrupción en el siglo XVIII, la dignidad imperial permanecerá ligada a los Habsburgo y luego a los Habsburgo-Lorena."
  },
  {
    "id": "REFORMA_IMPERIAL_1495",
    "anio": 1495,
    "titulo": "Reforma imperial de Maximiliano I",
    "categoria": "politica",
    "personas": [
      "MAXIM1"
    ],
    "descripcion": "La Dieta de Worms impulsa mecanismos comunes de justicia, paz pública y organización política que intentan hacer gobernable un Imperio compuesto por centenares de poderes territoriales."
  },
  {
    "id": "ELECCION_CARLOS5_1519",
    "anio": 1519,
    "titulo": "Carlos V es elegido rey de Romanos",
    "categoria": "dinastia",
    "personas": [
      "CARLOS5",
      "MAXIM1",
      "FRED3SAX"
    ],
    "descripcion": "La sucesión de Maximiliano I convierte la elección imperial en una competición europea. Carlos reúne la corona imperial con una herencia dinástica que se extiende desde los Países Bajos hasta España y América."
  },
  {
    "id": "PRAGMATICA_1713",
    "anio": 1713,
    "titulo": "Pragmática Sanción de Carlos VI",
    "categoria": "dinastia",
    "personas": [
      "CARLOS6HRE",
      "MARIATERESAHAB"
    ],
    "descripcion": "Ante la ausencia de un heredero varón, Carlos VI intenta asegurar la indivisibilidad de los dominios Habsburgo y la sucesión de su futura hija María Teresa."
  },
  {
    "id": "CARLOS7_1742",
    "anio": 1742,
    "titulo": "Carlos VII rompe la continuidad Habsburgo",
    "categoria": "dinastia",
    "personas": [
      "CARLOS7HRE",
      "MARIAAMALIAHAB1701",
      "MARIATERESAHAB"
    ],
    "descripcion": "En plena Guerra de Sucesión Austríaca, el elector Wittelsbach Carlos Alberto obtiene la corona imperial y demuestra que la dignidad sigue siendo electiva, incluso tras siglos de predominio Habsburgo."
  },
  {
    "id": "FRANCISCO1_1745",
    "anio": 1745,
    "titulo": "Francisco I inaugura la casa Habsburgo-Lorena",
    "categoria": "dinastia",
    "personas": [
      "FRAN1HRE",
      "MARIATERESAHAB"
    ],
    "descripcion": "La elección de Francisco Esteban devuelve la corona al entorno dinástico de María Teresa y crea la línea Habsburgo-Lorena."
  },
  {
    "id": "JOSE2_1765",
    "anio": 1765,
    "titulo": "José II, emperador reformista",
    "categoria": "politica",
    "personas": [
      "JOSE2HRE",
      "MARIATERESAHAB",
      "FRAN1HRE"
    ],
    "descripcion": "José II sucede a su padre como emperador y, tras 1780, intenta reformar con rapidez los dominios Habsburgo, chocando repetidamente con privilegios territoriales y corporativos."
  },
  {
    "id": "REVOLUCION_FRANCESA_1789",
    "timeline": "principal",
    "anio": 1789,
    "titulo": "Revolución francesa",
    "categoria": "politica",
    "personas": [
      "MARIAANTONIETA",
      "JOSE2HRE",
      "LEOP2HRE"
    ],
    "descripcion": "La revolución en Francia altera el equilibrio político europeo y convierte la suerte de María Antonieta, hermana de José II y Leopoldo II, en un problema dinástico internacional."
  },
  {
    "id": "FRANCISCO2_1792",
    "anio": 1792,
    "titulo": "Francisco II ante la Europa revolucionaria",
    "categoria": "dinastia",
    "personas": [
      "FRAN2HRE",
      "LEOP2HRE"
    ],
    "descripcion": "Francisco II hereda la corona imperial en plena guerra revolucionaria. Al llegar 1800, el viejo Imperio sigue existiendo, pero se enfrenta a una transformación que culminará pocos años después."
  },
  {
    "id": "ERASMO_1516",
    "anio": 1516,
    "titulo": "Erasmo publica su Nuevo Testamento",
    "categoria": "religion",
    "personas": [
      "ERASMOROT"
    ],
    "descripcion": "La edición griega y latina de Erasmo representa el programa humanista de volver a las fuentes y someter los textos a examen filológico, un clima intelectual decisivo para las controversias religiosas del siglo XVI."
  },
  {
    "id": "LEIPZIG_1519",
    "anio": 1519,
    "titulo": "Disputa de Leipzig",
    "categoria": "religion",
    "personas": [
      "LUTERO",
      "JOHANNECK"
    ],
    "descripcion": "El enfrentamiento con Johann Eck empuja a Lutero más allá de la cuestión de las indulgencias: la discusión alcanza la autoridad papal, los concilios y la primacía de la Escritura."
  },
  {
    "id": "ZURICH_1523",
    "anio": 1523,
    "titulo": "La Reforma se consolida en Zúrich",
    "categoria": "religion",
    "personas": [
      "ZWINGLI"
    ],
    "descripcion": "Las disputas públicas de Zúrich respaldan el programa de Ulrico Zuinglio. La Reforma deja de ser únicamente un fenómeno sajón y adopta una trayectoria suiza propia."
  },
  {
    "id": "SPEYER_1529",
    "anio": 1529,
    "titulo": "La Protesta de Espira",
    "categoria": "religion",
    "personas": [
      "JUANSAX",
      "FELIPEHESSE"
    ],
    "descripcion": "Príncipes y ciudades reformistas protestan contra la reversión de concesiones religiosas. De esta protesta política nace el nombre que acabará identificando a las iglesias protestantes."
  },
  {
    "id": "CONFESION_AUGSBURGO_1530",
    "timeline": "principal",
    "anio": 1530,
    "titulo": "Confesión de Augsburgo",
    "categoria": "religion",
    "personas": [
      "MELANCHTHON",
      "CARLOS5",
      "JUANSAX",
      "FELIPEHESSE"
    ],
    "descripcion": "Felipe Melanchthon presenta ante Carlos V una exposición sistemática de la fe luterana, respaldada por varios príncipes y ciudades del Imperio."
  },
  {
    "id": "SUPREMACIA_1534",
    "timeline": "principal",
    "anio": 1534,
    "titulo": "Enrique VIII rompe jurídicamente con Roma",
    "categoria": "religion",
    "personas": [
      "ENRIQ8ING",
      "THOMASCROMWELL",
      "THOMASCRANMER",
      "TOMASMORO",
      "ANABOLENA"
    ],
    "descripcion": "La supremacía real sobre la Iglesia de Inglaterra convierte una crisis matrimonial y política en una ruptura eclesiástica de consecuencias duraderas."
  },
  {
    "id": "CALVINO_1536",
    "anio": 1536,
    "titulo": "Calvino publica la primera Institución",
    "categoria": "religion",
    "personas": [
      "CALVINO"
    ],
    "descripcion": "Juan Calvino sistematiza una teología reformada que tendrá enorme influencia en Suiza, Francia, los Países Bajos, Escocia y otros espacios europeos."
  },
  {
    "id": "JESUITAS_1540",
    "anio": 1540,
    "titulo": "Paulo III aprueba la Compañía de Jesús",
    "categoria": "religion",
    "personas": [
      "IGNACIOLOYOLA",
      "DIEGOLAIN",
      "PAPA_PAULO3"
    ],
    "descripcion": "La aprobación de la Compañía de Jesús da forma institucional a una de las fuerzas más dinámicas de la renovación católica, activa en educación, misiones y controversia teológica."
  },
  {
    "id": "TRENTO_1545",
    "timeline": "principal",
    "desde": 1545,
    "hasta": 1563,
    "titulo": "Concilio de Trento",
    "categoria": "religion",
    "personas": [
      "PAPA_PAULO3",
      "PAPA_JULIO3",
      "PAPA_PIO4",
      "SERIPANDO",
      "DOMINGOSOTO",
      "DIEGOLAIN",
      "ALFONSOSALMERON",
      "GIOVANNIMORONE"
    ],
    "descripcion": "El concilio clarifica doctrina católica y aprueba reformas disciplinares en tres grandes fases, bajo tres pontificados, mientras la división confesional de Europa se vuelve permanente."
  },
  {
    "id": "MUHLBERG_1547",
    "anio": 1547,
    "titulo": "Batalla de Mühlberg",
    "categoria": "guerra",
    "personas": [
      "CARLOS5",
      "JUANFED1SAX",
      "FELIPEHESSE"
    ],
    "descripcion": "Carlos V derrota a la Liga de Esmalcalda y captura a sus dos grandes dirigentes, pero la victoria militar no consigue restaurar la unidad religiosa del Imperio."
  },
  {
    "id": "ELIZABETH_SETTLEMENT_1559",
    "timeline": "principal",
    "anio": 1559,
    "titulo": "Acuerdo religioso isabelino",
    "categoria": "religion",
    "personas": [
      "ISABEL1ING",
      "THOMASCRANMER",
      "MARIA1ING"
    ],
    "descripcion": "Tras los giros confesionales de Enrique VIII, Eduardo VI y María I, Isabel I consolida una Iglesia de Inglaterra separada de Roma con una identidad protestante propia."
  },
  {
    "id": "TRENTO_CIERRE_1563",
    "anio": 1563,
    "titulo": "Trento concluye",
    "categoria": "religion",
    "personas": [
      "PAPA_PIO4",
      "GIOVANNIMORONE",
      "DIEGOLAIN",
      "ALFONSOSALMERON",
      "SERIPANDO"
    ],
    "descripcion": "La última fase del Concilio culmina un programa de definición doctrinal y reforma eclesiástica que dará forma al catolicismo de la Edad Moderna."
  },
  {
    "id": "PAPA_ORSINI_1277",
    "anio": 1277,
    "titulo": "Nicolás III y el ascenso de los Orsini",
    "categoria": "dinastia",
    "personas": [
      "PAPA_NICOLAS3",
      "MATTEOROSSOCARD"
    ],
    "descripcion": "La elección de Giovanni Gaetano Orsini como Nicolás III sitúa a una de las grandes familias baroniales romanas en el centro del gobierno pontificio y favorece una amplia red de parientes y clientes."
  },
  {
    "id": "CAETANI_COLONNA_1297",
    "anio": 1297,
    "titulo": "Bonifacio VIII contra los Colonna",
    "categoria": "politica",
    "personas": [
      "PAPA_BONIFACIO8",
      "PIETROCOLONNACARD",
      "SCIARRACOLONNA"
    ],
    "descripcion": "El conflicto entre Bonifacio VIII y los Colonna convierte una rivalidad de familias romanas en una crisis política y eclesiástica de alcance europeo."
  },
  {
    "id": "MARTIN5_1417",
    "anio": 1417,
    "titulo": "Martín V y el regreso de los Colonna",
    "categoria": "religion",
    "personas": [
      "PAPA_MARTIN5"
    ],
    "descripcion": "El Concilio de Constanza elige a Oddone Colonna como Martín V, cerrando el Cisma de Occidente y devolviendo a Roma una cabeza pontificia reconocida."
  },
  {
    "id": "SIXTO4_1471",
    "anio": 1471,
    "titulo": "Sixto IV y la red Della Rovere-Riario",
    "categoria": "dinastia",
    "personas": [
      "PAPA_SIXTO4",
      "PIETRORIARIO",
      "GIROLAMORIARIO",
      "PAPA_JULIO2"
    ],
    "descripcion": "Sixto IV convierte a sobrinos Della Rovere y Riario en cardenales, gobernantes y piezas de una nueva política familiar dentro de los Estados Pontificios."
  },
  {
    "id": "ALEJANDRO6_1492",
    "anio": 1492,
    "titulo": "Alejandro VI y los Borgia",
    "categoria": "dinastia",
    "personas": [
      "RODRIGOBORJA",
      "CESARBORJA",
      "LUCRECIABORJA",
      "JUANBORJACATT",
      "GOFFREDOBORJA"
    ],
    "descripcion": "Rodrigo Borja asciende al pontificado como Alejandro VI y la carrera de sus hijos convierte a la familia Borgia en una potencia política italiana."
  },
  {
    "id": "JULIO2_1503",
    "anio": 1503,
    "titulo": "Julio II y la restauración Della Rovere",
    "categoria": "politica",
    "personas": [
      "PAPA_JULIO2",
      "GIOVANNIDELLAROVERE",
      "FRANCESCOROVEREURBINO"
    ],
    "descripcion": "Giuliano della Rovere se convierte en Julio II y combina la recuperación territorial del papado con una red familiar vinculada a Senigallia y Urbino."
  },
  {
    "id": "MEDICI_PAPAS_1513",
    "anio": 1513,
    "titulo": "Los Médici llegan al papado",
    "categoria": "dinastia",
    "personas": [
      "PAPA_LEON10",
      "LORENZOMEDICI",
      "PAPA_CLEMENTE7"
    ],
    "descripcion": "León X lleva la casa Médici al trono pontificio; una década después su primo Giulio de’ Medici será Clemente VII."
  },
  {
    "id": "FARNESE_1534",
    "anio": 1534,
    "titulo": "Paulo III y la construcción de una dinastía Farnese",
    "categoria": "dinastia",
    "personas": [
      "PAPA_PAULO3",
      "PIERLUIGIFARNESE_DUCA",
      "OCTFARNESIO",
      "GIULIAFARNESE"
    ],
    "descripcion": "El pontificado de Paulo III combina reforma católica con una política dinástica que prepara el ascenso territorial de sus descendientes en Parma y Piacenza."
  },
  {
    "id": "BORGHESE_1605",
    "anio": 1605,
    "titulo": "Paulo V y el ascenso de los Borghese",
    "categoria": "dinastia",
    "personas": [
      "PAPA_PAULO5",
      "SCIPIONEBORGHESE"
    ],
    "descripcion": "La elección de Camillo Borghese como Paulo V convierte al cardenal-nepote Scipione en uno de los grandes beneficiarios políticos, patrimoniales y artísticos de la Roma barroca."
  },
  {
    "id": "BARBERINI_1623",
    "anio": 1623,
    "titulo": "Urbano VIII y los Barberini",
    "categoria": "dinastia",
    "personas": [
      "PAPA_URBANO8",
      "FRANCESCOBARBERINI",
      "TADDEOBARBERINI",
      "ANTONIOBARBERINI",
      "ANNACOLONNA"
    ],
    "descripcion": "Urbano VIII eleva a sus sobrinos Francesco y Antonio al cardenalato y a Taddeo a la jefatura secular de la familia, enlazada además con los Colonna."
  },
  {
    "id": "PAMPHILJ_1644",
    "anio": 1644,
    "titulo": "Inocencio X, los Pamphilj y Donna Olimpia",
    "categoria": "dinastia",
    "personas": [
      "PAPA_INOCENCIO10",
      "OLIMPIAMAIDALCHINI",
      "CAMILLOPAMPHILJ",
      "OLIMPIAALDOBRANDINI"
    ],
    "descripcion": "El pontificado de Inocencio X sitúa a Olimpia Maidalchini en el centro de la corte y enlaza el patrimonio Pamphilj con la herencia Aldobrandini."
  },
  {
    "id": "CHIGI_1655",
    "anio": 1655,
    "titulo": "Alejandro VII y los Chigi",
    "categoria": "dinastia",
    "personas": [
      "PAPA_ALEJANDRO7",
      "FLAVIOCHIGI_CARD"
    ],
    "descripcion": "Fabio Chigi se convierte en Alejandro VII y llama a Roma a su familia; su sobrino Flavio ocupa el lugar tradicional del cardenal-nepote."
  },
  {
    "id": "ODESCALCHI_1676",
    "anio": 1676,
    "titulo": "Inocencio XI: un papa contra el modelo nepotista",
    "categoria": "religion",
    "personas": [
      "PAPA_INOCENCIO11",
      "LIVIOODESCALCHI"
    ],
    "descripcion": "Inocencio XI evita conceder a su sobrino Livio el cardenalato y limita conscientemente los privilegios familiares que habían marcado tantos pontificados anteriores."
  },
  {
    "id": "ROMANUM_DECET_1692",
    "anio": 1692,
    "titulo": "Romanum decet Pontificem",
    "categoria": "religion",
    "personas": [
      "PAPA_INOCENCIO12"
    ],
    "descripcion": "Inocencio XII promulga la constitución Romanum decet Pontificem, que restringe formalmente el nepotismo papal y cierra una larga etapa de gobierno familiar de la corte romana."
  },
  {
    "id": "MACHIAVELLI_FORLI_1499",
    "timeline": "historia",
    "anio": 1499,
    "titulo": "Maquiavelo ante Caterina Sforza",
    "categoria": "politica",
    "personas": [
      "NICCOLOMACHIAVELLI",
      "CATASFOR"
    ],
    "descripcion": "La joven cancillería florentina envía a Nicolás Maquiavelo a negociar con Caterina Sforza en Forlì. La misión lo sitúa ante una gobernante cuya resistencia y caída reaparecerán después en sus reflexiones sobre fortalezas, apoyo popular y poder."
  },
  {
    "id": "PRINCIPE_DEDICACION_1516",
    "timeline": "historia",
    "anio": 1516,
    "titulo": "El príncipe llega a Lorenzo de’ Medici",
    "categoria": "cultura",
    "personas": [
      "NICCOLOMACHIAVELLI",
      "GIULIANOMEDICI",
      "LORENZO2MEDICI"
    ],
    "descripcion": "El tratado redactado por Maquiavelo tras la caída de la república florentina queda dedicado finalmente a Lorenzo de’ Medici el Joven, duque de Urbino y señor de Florencia."
  },
  {
    "id": "LUBLIN_1569",
    "timeline": "principal",
    "anio": 1569,
    "titulo": "La Unión de Lublin crea la Mancomunidad",
    "categoria": "politica",
    "personas": [
      "SEGIS2JAG",
      "ANAJAG"
    ],
    "descripcion": "Polonia y Lituania pasan de una unión dinástica a una comunidad política más estrecha. La nueva estructura sobrevivirá a la extinción masculina de los Jagellón y hará posible una monarquía electiva común."
  },
  {
    "id": "ELECCION_1573",
    "anio": 1573,
    "titulo": "La primera elección libre",
    "categoria": "politica",
    "personas": [
      "ENRIQ3FRA",
      "ANAJAG"
    ],
    "descripcion": "Tras la muerte sin herederos de Segismundo II Augusto, la nobleza elige a Enrique de Valois y fija límites permanentes al poder real mediante los Artículos Henricianos."
  },
  {
    "id": "BATHORY_1576",
    "anio": 1576,
    "titulo": "Ana Jagellón y Esteban Báthory comparten la corona",
    "categoria": "dinastia",
    "personas": [
      "ANAJAG",
      "ESTEBANBATHORY"
    ],
    "descripcion": "La elección de Esteban Báthory junto a Ana Jagellón muestra que la legitimidad dinástica sigue importando, pero ya no basta por sí sola: la corona depende de la elección de la nobleza."
  },
  {
    "id": "VASA_POLONIA_1587",
    "anio": 1587,
    "titulo": "Un Vasa es elegido rey de Polonia",
    "categoria": "dinastia",
    "personas": [
      "SEGIS3VASA",
      "CATALINAJAG",
      "JUAN3SUECIA"
    ],
    "descripcion": "Segismundo III Vasa llega a la corona polaco-lituana como nieto de Segismundo I y príncipe sueco. La elección abre una etapa en la que la Mancomunidad se cruza directamente con las luchas dinásticas del Báltico."
  },
  {
    "id": "ABDICACION_1668",
    "anio": 1668,
    "titulo": "Juan II Casimiro abdica",
    "categoria": "politica",
    "personas": [
      "JUAN2CASIVASA",
      "MIGUELKORYBUT"
    ],
    "descripcion": "Tras décadas de guerras y crisis, Juan II Casimiro abandona el trono. La nobleza puede volver a elegir desde cero y se inclina por un candidato nacido dentro de la propia Mancomunidad."
  },
  {
    "id": "VIENA_1683",
    "timeline": "principal",
    "anio": 1683,
    "titulo": "Socorro y batalla de Viena",
    "categoria": "guerra",
    "personas": [
      "JUAN3SOBIESKI",
      "LEOP1HRE",
      "CHARLES5LOR",
      "STARHEMBERG",
      "MAX2EMANBAV",
      "JOHANNGEORG3SAX",
      "KARAMUSTAFA",
      "MEHMED4OSM"
    ],
    "descripcion": "El ejército de socorro dirigido por Juan III Sobieski, con fuerzas polacas, habsbúrgicas y del Sacro Imperio, rompe el sitio otomano de Viena el 12 de septiembre de 1683. La victoria abre una nueva fase de la guerra en Hungría y refuerza el ascenso de la monarquía de los Habsburgo en Europa central."
  },
  {
    "id": "WETTIN_POLONIA_1697",
    "anio": 1697,
    "titulo": "Augusto el Fuerte consigue la corona",
    "categoria": "dinastia",
    "personas": [
      "AUGUST2SAXPOL"
    ],
    "descripcion": "El elector de Sajonia se convierte al catolicismo y logra ser elegido rey. Polonia-Lituania queda unida personalmente a Sajonia y su elección vuelve a convertir la corona en una cuestión europea."
  },
  {
    "id": "DOBLE_ELECCION_1733",
    "anio": 1733,
    "titulo": "Dos elecciones para una sola corona",
    "categoria": "politica",
    "personas": [
      "STAN1LESZ",
      "AUGUST3SAXPOL"
    ],
    "descripcion": "Estanislao Leszczyński y Augusto III son proclamados por facciones rivales. La disputa desemboca en una guerra europea y muestra hasta qué punto las potencias vecinas pueden condicionar la libertad electoral."
  },
  {
    "id": "PONIATOWSKI_1764",
    "anio": 1764,
    "titulo": "El último rey de la República",
    "categoria": "politica",
    "personas": [
      "STAN2PONIAT"
    ],
    "descripcion": "Estanislao Augusto Poniatowski es elegido rey con un programa reformista, pero bajo la sombra decisiva de Rusia. La tensión entre libertad nobiliaria, reforma e intervención exterior entra en su fase final."
  },
  {
    "id": "CONSTITUCION_1791",
    "timeline": "principal",
    "anio": 1791,
    "titulo": "La Constitución del 3 de Mayo intenta cambiar el sistema",
    "categoria": "politica",
    "personas": [
      "STAN2PONIAT",
      "FREDAUGUST3SAX"
    ],
    "descripcion": "La nueva constitución elimina el liberum veto y sustituye la monarquía electiva por una sucesión hereditaria prevista en la casa de Sajonia. Es el intento más ambicioso de reformar la República desde dentro."
  },
  {
    "id": "FIN_POLONIA_1795",
    "timeline": "principal",
    "anio": 1795,
    "titulo": "La tercera partición termina con la Mancomunidad",
    "categoria": "politica",
    "personas": [
      "STAN2PONIAT",
      "FREDWIL2PRU",
      "CATHERINE2RUS"
    ],
    "descripcion": "La tercera partición borra del mapa político a la Mancomunidad polaco-lituana y obliga a Estanislao Augusto a abdicar. El experimento de la corona elegida concluye bajo la presión de las monarquías vecinas."
  },
  {
    "id": "MUERTE_ENRIQUE2_1559",
    "anio": 1559,
    "titulo": "Muere Enrique II de Francia",
    "categoria": "dinastia",
    "personas": [
      "ENRIQ2FRA",
      "FRANC2FRA",
      "CATAMEDICI",
      "FRAN1GUISA"
    ],
    "descripcion": "La muerte accidental de Enrique II deja la corona a Francisco II. La juventud del nuevo rey eleva la influencia de los Guisa y sitúa a Catalina de Médici ante una crisis dinástica y confesional creciente."
  },
  {
    "id": "REGENCIA_CATALINA_1560",
    "anio": 1560,
    "titulo": "Catalina de Médici dirige la monarquía",
    "categoria": "politica",
    "personas": [
      "CATAMEDICI",
      "CARLOS9FRA",
      "LUIS1CONDE",
      "FRAN1GUISA"
    ],
    "descripcion": "Tras la muerte de Francisco II, Carlos IX sube al trono siendo menor de edad. Catalina intenta sostener la autoridad real entre el partido católico de los Guisa y una nobleza protestante cada vez más organizada."
  },
  {
    "id": "WASSY_1562",
    "anio": 1562,
    "titulo": "Wassy: comienza la guerra abierta",
    "categoria": "guerra",
    "personas": [
      "FRAN1GUISA",
      "LUIS1CONDE",
      "CATAMEDICI"
    ],
    "descripcion": "La matanza de protestantes en Wassy por hombres del duque de Guisa acelera el levantamiento encabezado por Luis de Condé y abre la primera de las Guerras de Religión francesas."
  },
  {
    "id": "JARNAC_1569",
    "anio": 1569,
    "titulo": "Jarnac: muere Condé",
    "categoria": "guerra",
    "personas": [
      "LUIS1CONDE",
      "GASPARD2COLIGNY",
      "ENRIQ3FRA"
    ],
    "descripcion": "Luis de Condé muere tras la batalla de Jarnac. Gaspar de Coligny queda como el principal jefe militar hugonote mientras el duque de Anjou, futuro Enrique III, gana prestigio en el campo católico."
  },
  {
    "id": "SAN_BARTOLOME_1572",
    "timeline": "principal",
    "anio": 1572,
    "titulo": "La noche de San Bartolomé",
    "categoria": "religion",
    "personas": [
      "CATAMEDICI",
      "CARLOS9FRA",
      "GASPARD2COLIGNY",
      "ENRIQ4FRA",
      "MARGVALOIS"
    ],
    "descripcion": "Pocos días después de la boda de Margarita de Valois y Enrique de Navarra, el intento de asesinato de Coligny desemboca en la matanza de dirigentes hugonotes en París y en una nueva oleada de violencia por el reino."
  },
  {
    "id": "LIGA_CATOLICA_1585",
    "anio": 1585,
    "titulo": "La Liga Católica desafía la sucesión",
    "categoria": "politica",
    "personas": [
      "ENRIQ3FRA",
      "HENRI1GUISE",
      "ENRIQ4FRA",
      "FEL2ESP",
      "CHARLESMAYENNE"
    ],
    "descripcion": "La muerte de Francisco de Anjou convierte a Enrique de Navarra en heredero presunto. Enrique de Guisa reorganiza la Liga Católica, respaldada desde España, para impedir que un protestante herede la corona francesa."
  },
  {
    "id": "BARRICADAS_1588",
    "anio": 1588,
    "titulo": "París se levanta por la Liga",
    "categoria": "politica",
    "personas": [
      "ENRIQ3FRA",
      "HENRI1GUISE"
    ],
    "descripcion": "La Jornada de las Barricadas obliga a Enrique III a abandonar París y demuestra que la Liga y Enrique de Guisa pueden desafiar directamente al rey en su propia capital."
  },
  {
    "id": "ASESINATO_GUISA_1588",
    "anio": 1588,
    "titulo": "Enrique III hace matar al duque de Guisa",
    "categoria": "politica",
    "personas": [
      "ENRIQ3FRA",
      "HENRI1GUISE",
      "CHARLESMAYENNE"
    ],
    "descripcion": "Temiendo perder el control de la monarquía, Enrique III ordena la muerte de Enrique de Guisa en Blois. Carlos de Mayenne recoge la jefatura militar de la Liga y la guerra entra en su fase final."
  },
  {
    "id": "ASESINATO_ENRIQUE3_1589",
    "anio": 1589,
    "titulo": "Muere el último Valois",
    "categoria": "dinastia",
    "personas": [
      "ENRIQ3FRA",
      "ENRIQ4FRA",
      "CHARLESMAYENNE"
    ],
    "descripcion": "Enrique III es asesinado después de haberse aliado con Enrique de Navarra contra la Liga. Con su muerte se extingue la línea Valois-Angulema en el trono y Enrique de Navarra reclama la corona como Enrique IV."
  },
  {
    "id": "CONVERSION_ENRIQUE4_1593",
    "anio": 1593,
    "titulo": "Enrique IV abraza el catolicismo",
    "categoria": "religion",
    "personas": [
      "ENRIQ4FRA",
      "CHARLESMAYENNE",
      "MARGVALOIS"
    ],
    "descripcion": "La conversión de Enrique IV elimina uno de los mayores obstáculos a su aceptación como rey. La Liga pierde progresivamente apoyos y la guerra deja de ser una simple alternativa entre un rey católico y uno protestante."
  },
  {
    "id": "EDICTO_NANTES_1598",
    "timeline": "principal",
    "anio": 1598,
    "titulo": "Edicto de Nantes",
    "categoria": "religion",
    "personas": [
      "ENRIQ4FRA"
    ],
    "descripcion": "Enrique IV promulga el Edicto de Nantes y concede a los protestantes derechos civiles y un marco limitado de culto y seguridad. La monarquía borbónica cierra la gran fase de las Guerras de Religión sin imponer una uniformidad confesional completa."
  },
  {
    "id": "MUERTE_FED2_SICILIA_1250",
    "timeline": "historia",
    "anio": 1250,
    "titulo": "Muere Federico II",
    "categoria": "dinastia",
    "personas": [
      "FED2HOH",
      "CONRADO4HOH",
      "MANFSIC"
    ],
    "descripcion": "La muerte de Federico II deja su reino de Sicilia en manos de una dinastía Hohenstaufen enfrentada al papado. Conrado IV hereda la corona, mientras Manfredo mantiene la posición familiar en Italia."
  },
  {
    "id": "BENEVENTO_1266",
    "anio": 1266,
    "titulo": "Benevento: los Anjou toman el reino",
    "categoria": "guerra",
    "personas": [
      "MANFSIC",
      "CARLOS1ANJ",
      "PAPA_CLEMENTE4"
    ],
    "descripcion": "Carlos de Anjou, respaldado por el papado, derrota y mata a Manfredo en Benevento. La monarquía Hohenstaufen pierde el control efectivo de Sicilia y Nápoles."
  },
  {
    "id": "TAGLIACOZZO_1268",
    "timeline": "historia",
    "anio": 1268,
    "titulo": "Conradino: el último intento Hohenstaufen",
    "categoria": "guerra",
    "personas": [
      "CONRADINOHOH",
      "CARLOS1ANJ"
    ],
    "descripcion": "Conradino invade Italia para recuperar la herencia de su familia, pero es derrotado en Tagliacozzo y ejecutado en Nápoles. Carlos de Anjou queda como dueño del antiguo reino Hohenstaufen."
  },
  {
    "id": "FEDERICO_SICILIA_1296",
    "timeline": "historia",
    "anio": 1296,
    "titulo": "Sicilia elige a Federico",
    "categoria": "dinastia",
    "personas": [
      "FEDERICO2SIC",
      "PEDRO3AR",
      "BEATCONST",
      "CARLOS2NAP"
    ],
    "descripcion": "Tras años de guerra, los sicilianos sostienen a Federico, hijo de Pedro III y Constanza de Hohenstaufen. La isla desarrolla una línea política propia frente al Nápoles angevino."
  },
  {
    "id": "CALTABELLOTTA_1302",
    "anio": 1302,
    "titulo": "Caltabellotta reconoce dos Sicilias",
    "categoria": "politica",
    "personas": [
      "FEDERICO2SIC",
      "CARLOS2NAP"
    ],
    "descripcion": "La paz de Caltabellotta reconoce a Federico en la isla y a los Anjou en el territorio continental. La vieja monarquía siciliana queda políticamente partida entre Trinacria y el reino que la historiografía llamará Nápoles."
  },
  {
    "id": "ALFONSO_NAPOLES_1442",
    "anio": 1442,
    "titulo": "Alfonso V conquista Nápoles",
    "categoria": "guerra",
    "personas": [
      "ALF5ARAG",
      "RENATOANJOU"
    ],
    "descripcion": "Alfonso V de Aragón derrota la resistencia angevina y entra en Nápoles. Por primera vez desde las Vísperas, un mismo monarca controla Aragón, Trinacria y el reino continental, aunque las coronas conservan identidades separadas."
  },
  {
    "id": "SUCESION_NAPOLES_1458",
    "timeline": "historia",
    "anio": 1458,
    "titulo": "La herencia de Alfonso vuelve a separarse",
    "categoria": "dinastia",
    "personas": [
      "ALF5ARAG",
      "FERN1NAP",
      "JUAN2ARAG"
    ],
    "descripcion": "A la muerte de Alfonso V, Aragón y Trinacria pasan a su hermano Juan II, mientras Nápoles queda para su hijo Fernando. La unión personal no se convierte en una fusión estable de las coronas."
  },
  {
    "id": "TRATADO_GRANADA_1500",
    "anio": 1500,
    "titulo": "Francia y Aragón se reparten Nápoles",
    "categoria": "politica",
    "personas": [
      "LUIS12FRA",
      "FERN2ARAG",
      "FED1NAP"
    ],
    "descripcion": "Luis XII y Fernando el Católico acuerdan repartirse el reino de Federico I. La cooperación dura poco: las disputas sobre los límites de la partición convierten a los antiguos aliados en enemigos."
  },
  {
    "id": "CERIGNOLA_1503",
    "anio": 1503,
    "titulo": "Cerignola: el Gran Capitán cambia la guerra",
    "categoria": "guerra",
    "personas": [
      "GRANCAPITAN",
      "FERN2ARAG",
      "LUIS12FRA"
    ],
    "descripcion": "Las fuerzas de Gonzalo Fernández de Córdoba derrotan a los franceses en Cerignola. El empleo combinado de infantería, fortificación de campaña y armas de fuego consolida la posición aragonesa en el sur de Italia."
  },
  {
    "id": "GARIGLIANO_1503",
    "anio": 1503,
    "titulo": "El Garigliano decide Nápoles",
    "categoria": "guerra",
    "personas": [
      "GRANCAPITAN",
      "FERN2ARAG",
      "LUIS12FRA"
    ],
    "descripcion": "Una segunda gran victoria del Gran Capitán obliga a las fuerzas francesas a retirarse. El equilibrio nacido del reparto de 1500 se rompe definitivamente a favor de Fernando."
  },
  {
    "id": "NAPOLES_FERNANDO_1504",
    "timeline": "historia",
    "anio": 1504,
    "titulo": "Fernando reúne Nápoles y Trinacria bajo su corona",
    "categoria": "dinastia",
    "personas": [
      "FERN2ARAG",
      "GRANCAPITAN",
      "LUIS12FRA"
    ],
    "descripcion": "La derrota francesa deja a Fernando el Católico como rey de Nápoles además de Trinacria. Las dos partes de la antigua monarquía siciliana vuelven a compartir soberano, aunque seguirán administrándose como reinos distintos."
  },
  {
    "id": "SOLIMAN_1520",
    "anio": 1520,
    "titulo": "Solimán y el gran avance otomano",
    "categoria": "guerra",
    "personas": [
      "SULEIMAN1OSM"
    ],
    "descripcion": "El largo reinado de Solimán I lleva el poder otomano a una de sus mayores expansiones. El Mediterráneo oriental y Europa central quedan convertidos en frentes permanentes de competencia con las potencias cristianas."
  },
  {
    "id": "SELIM2_1566",
    "timeline": "historia",
    "anio": 1566,
    "titulo": "Selim II hereda el Imperio otomano",
    "categoria": "dinastia",
    "personas": [
      "SULEIMAN1OSM",
      "SELIM2OSM"
    ],
    "descripcion": "La muerte de Solimán lleva al trono a Selim II. El nuevo reinado mantiene la presión sobre los dominios venecianos y españoles del Mediterráneo."
  },
  {
    "id": "CHIPRE_1570",
    "anio": 1570,
    "titulo": "La invasión de Chipre fuerza a Venecia a buscar aliados",
    "categoria": "guerra",
    "personas": [
      "SELIM2OSM",
      "SEBASTIANOVENIER",
      "ALIPASHALEPANTO"
    ],
    "descripcion": "La ofensiva otomana contra Chipre amenaza una de las grandes posesiones venecianas del Levante. Venecia necesita convertir su guerra particular en una coalición más amplia."
  },
  {
    "id": "LIGA_SANTA_1571",
    "anio": 1571,
    "titulo": "Pío V consigue la Liga Santa",
    "categoria": "politica",
    "personas": [
      "PAPA_PIO5",
      "FEL2ESP",
      "DONJUANAUST",
      "MARCANTONIO2COL",
      "SEBASTIANOVENIER"
    ],
    "descripcion": "Pío V logra un acuerdo entre la Monarquía Hispánica, Venecia y los Estados Pontificios. Felipe II aporta una parte esencial de los recursos y su hermanastro don Juan de Austria recibe el mando supremo de la flota aliada."
  },
  {
    "id": "MESINA_1571",
    "timeline": "historia",
    "anio": 1571,
    "titulo": "Una flota hecha de rivales",
    "categoria": "guerra",
    "personas": [
      "DONJUANAUST",
      "SEBASTIANOVENIER",
      "MARCANTONIO2COL",
      "GIANANDREADORIA",
      "AGOSTINOBARBARIGO",
      "ALVAROBAZAN"
    ],
    "descripcion": "En Mesina se concentra una armada heterogénea de españoles, venecianos, pontificios, genoveses y otros contingentes italianos. Coordinar intereses distintos es casi tan importante como reunir los barcos."
  },
  {
    "id": "PIOV_ROGATIVAS_1571",
    "timeline": "historia",
    "anio": 1571,
    "titulo": "Roma reza por la expedición",
    "categoria": "religion",
    "personas": [
      "PAPA_PIO5",
      "DONJUANAUST"
    ],
    "descripcion": "Pío V acompaña la coalición con rogativas públicas, bendice la empresa y envía a don Juan un estandarte pontificio. La memoria católica asociará después la victoria a las oraciones y al Rosario; la tradición de que el papa conoció el triunfo antes de recibir la noticia pertenece a la tradición devocional, no a un hecho demostrable por sí solo."
  },
  {
    "id": "FORMACION_LEPANTO_1571",
    "timeline": "historia",
    "anio": 1571,
    "titulo": "Dos flotas forman sus líneas",
    "categoria": "guerra",
    "personas": [
      "DONJUANAUST",
      "MARCANTONIO2COL",
      "AGOSTINOBARBARIGO",
      "GIANANDREADORIA",
      "ALVAROBAZAN",
      "ALIPASHALEPANTO",
      "ULUCALI"
    ],
    "descripcion": "La Liga dispone a Barbarigo en el ala izquierda, a don Juan y Colonna en el centro, a Gianandrea Doria en la derecha y a Álvaro de Bazán al frente de la reserva. Frente a ellos, Alí Bajá dirige el centro otomano y Uluç Alí manda el ala que se enfrenta a Doria."
  },
  {
    "id": "CENTRO_LEPANTO_1571",
    "timeline": "historia",
    "anio": 1571,
    "titulo": "La Real contra la Sultana",
    "categoria": "guerra",
    "personas": [
      "DONJUANAUST",
      "ALIPASHALEPANTO",
      "MARCANTONIO2COL",
      "SEBASTIANOVENIER"
    ],
    "descripcion": "En el centro, la galera Real de don Juan y la Sultana de Alí Bajá quedan trabadas en una lucha de abordajes, arcabuces y refuerzos sucesivos. La caída de Alí Bajá y la toma de su nave desorganizan el centro otomano y convierten el combate central en el núcleo simbólico de la victoria."
  },
  {
    "id": "ALAS_LEPANTO_1571",
    "timeline": "historia",
    "anio": 1571,
    "titulo": "Las alas casi cambian el resultado",
    "categoria": "guerra",
    "personas": [
      "AGOSTINOBARBARIGO",
      "GIANANDREADORIA",
      "ALVAROBAZAN",
      "ULUCALI"
    ],
    "descripcion": "Barbarigo resulta mortalmente herido en el ala izquierda cristiana. En el extremo opuesto, Uluç Alí aprovecha el espacio abierto durante la maniobra de Doria y golpea varias galeras de la Liga. La reserva de Álvaro de Bazán acude a cerrar la brecha, mientras Uluç Alí consigue retirarse con parte de sus barcos."
  },
  {
    "id": "CERVANTES_LEPANTO_1571",
    "timeline": "historia",
    "anio": 1571,
    "titulo": "Cervantes combate en Lepanto",
    "categoria": "guerra",
    "personas": [
      "CERVANTES",
      "DONJUANAUST"
    ],
    "descripcion": "Miguel de Cervantes combate como soldado en la galera Marquesa. Resulta herido durante la jornada y pierde el uso de la mano izquierda, experiencia que recordará durante toda su vida como una de las grandes ocasiones de su tiempo."
  },
  {
    "id": "RECONSTRUCCION_OTOMANA_1572",
    "anio": 1572,
    "titulo": "Uluç Alí reconstruye la armada otomana",
    "categoria": "guerra",
    "personas": [
      "ULUCALI",
      "SELIM2OSM"
    ],
    "descripcion": "Uluç Alí, uno de los pocos grandes comandantes otomanos que logra salvar su escuadra en Lepanto, es elevado al mando naval. Los arsenales imperiales reconstruyen con enorme rapidez una flota capaz de volver al Mediterráneo al año siguiente."
  },
  {
    "id": "PAZ_VENECIA_1573",
    "anio": 1573,
    "titulo": "La victoria no devuelve Chipre",
    "categoria": "politica",
    "personas": [
      "SELIM2OSM",
      "SEBASTIANOVENIER"
    ],
    "descripcion": "Venecia firma la paz con el Imperio otomano y renuncia a Chipre. Lepanto ha sido una victoria naval extraordinaria, pero no una expulsión otomana del Mediterráneo: el equilibrio estratégico continúa."
  },
  {
    "id": "THOKOLY_1682",
    "anio": 1682,
    "titulo": "La rebelión húngara abre una puerta al sultán",
    "categoria": "politica",
    "personas": [
      "IMRETHOKOLY",
      "LEOP1HRE",
      "MEHMED4OSM",
      "KARAMUSTAFA"
    ],
    "descripcion": "Imre Thököly encabeza una oposición húngara a los Habsburgo y busca apoyo otomano. El conflicto interno de la monarquía de Leopoldo I se mezcla con la rivalidad imperial en Europa central."
  },
  {
    "id": "ALIANZA_VIENA_1683",
    "anio": 1683,
    "titulo": "Leopoldo y Sobieski pactan el socorro mutuo",
    "categoria": "politica",
    "personas": [
      "LEOP1HRE",
      "JUAN3SOBIESKI",
      "PAPA_INOCENCIO11"
    ],
    "descripcion": "Con mediación papal, Leopoldo I y Juan III Sobieski acuerdan una alianza defensiva. Si Viena o Cracovia son atacadas, el otro soberano deberá acudir en ayuda del aliado."
  },
  {
    "id": "SITIO_VIENA_1683",
    "anio": 1683,
    "titulo": "Kara Mustafa cerca Viena",
    "categoria": "guerra",
    "personas": [
      "KARAMUSTAFA",
      "MEHMED4OSM",
      "LEOP1HRE",
      "STARHEMBERG"
    ],
    "descripcion": "El gran visir Kara Mustafa conduce el ejército otomano hasta Viena. Leopoldo abandona la capital y Ernst Rüdiger von Starhemberg organiza la defensa mientras las fortificaciones sufren semanas de asedio y trabajos de mina."
  },
  {
    "id": "EJERCITO_SOCORRO_1683",
    "timeline": "historia",
    "anio": 1683,
    "titulo": "Polacos, imperiales y príncipes alemanes se reúnen",
    "categoria": "guerra",
    "personas": [
      "JUAN3SOBIESKI",
      "CHARLES5LOR",
      "MAX2EMANBAV",
      "JOHANNGEORG3SAX",
      "LEOP1HRE"
    ],
    "descripcion": "Carlos V de Lorena coordina las fuerzas imperiales y se unen contingentes de Baviera, Sajonia y otros territorios del Imperio. Sobieski llega con el ejército polaco y asume el mando de la operación de socorro."
  },
  {
    "id": "LIGA_SANTA_1684",
    "anio": 1684,
    "titulo": "De salvar Viena a pasar a la ofensiva",
    "categoria": "politica",
    "personas": [
      "LEOP1HRE",
      "JUAN3SOBIESKI",
      "PAPA_INOCENCIO11",
      "CHARLES5LOR"
    ],
    "descripcion": "Tras la victoria se forma una nueva Liga Santa. Los Habsburgo, Polonia y Venecia transforman una defensa de emergencia en una guerra prolongada contra el Imperio otomano."
  },
  {
    "id": "BUDA_1686",
    "anio": 1686,
    "titulo": "Buda cae ante la coalición",
    "categoria": "guerra",
    "personas": [
      "LEOP1HRE",
      "CHARLES5LOR",
      "MAX2EMANBAV",
      "MEHMED4OSM"
    ],
    "descripcion": "La conquista de Buda muestra que Viena no fue un episodio aislado. La guerra iniciada en 1683 se convierte en una expansión habsbúrgica por Hungría y altera de forma duradera el equilibrio de Europa central."
  },
  {
    "id": "MUERTE_ALEJANDRO3_1286",
    "timeline": "secundario",
    "anio": 1286,
    "titulo": "Muere Alejandro III de Escocia",
    "categoria": "dinastia",
    "personas": [
      "ALEXANDER3SCOT",
      "MAIDNORWAY"
    ],
    "descripcion": "La muerte accidental de Alejandro III deja a su nieta Margarita de Noruega como heredera y abre una crisis sucesoria decisiva para Escocia."
  },
  {
    "id": "STIRLING_BRIDGE_1297",
    "timeline": "principal",
    "anio": 1297,
    "titulo": "Batalla de Stirling Bridge",
    "categoria": "guerra",
    "personas": [
      "WILLIAMWALLACE",
      "ANDREWMORAY",
      "EDUARDO1ING"
    ],
    "descripcion": "Las fuerzas de William Wallace y Andrew Moray derrotan a un ejército inglés en Stirling Bridge, uno de los grandes hitos de la primera guerra de independencia escocesa."
  },
  {
    "id": "BRUCE_CORONA_1306",
    "timeline": "secundario",
    "anio": 1306,
    "titulo": "Robert Bruce es coronado rey de Escocia",
    "categoria": "dinastia",
    "personas": [
      "ROBERT1BRUCE",
      "JOHNCOMYN3",
      "EDUARDO1ING"
    ],
    "descripcion": "Tras la muerte de John Comyn, Robert Bruce reclama la corona y es coronado en Scone como Roberto I."
  },
  {
    "id": "BANNOCKBURN_1314",
    "timeline": "principal",
    "anio": 1314,
    "titulo": "Batalla de Bannockburn",
    "categoria": "guerra",
    "personas": [
      "ROBERT1BRUCE",
      "EDUARDO2ING"
    ],
    "descripcion": "La gran victoria de Roberto I frente al ejército de Eduardo II consolida la recuperación política y militar de la monarquía escocesa."
  },
  {
    "id": "STEWART_1371",
    "timeline": "secundario",
    "anio": 1371,
    "titulo": "Comienza la dinastía Stewart en Escocia",
    "categoria": "dinastia",
    "personas": [
      "ROBERT2SCOT",
      "DAVID2SCOT",
      "MARJORIEBRUCE"
    ],
    "descripcion": "Roberto II sucede a David II y convierte a la casa Stewart en dinastía reinante."
  },
  {
    "id": "MONTGISARD_1177",
    "timeline": "historia",
    "anio": 1177,
    "titulo": "Balduino IV vence en Montgisard",
    "categoria": "guerra",
    "personas": [
      "BALDWIN4JER",
      "SALADIN",
      "REYNALDCHATILLON"
    ],
    "descripcion": "El joven Balduino IV obtiene una victoria inesperada sobre Saladino cerca de Montgisard."
  },
  {
    "id": "HATTIN_1187",
    "timeline": "historia",
    "anio": 1187,
    "titulo": "Batalla de Hattin",
    "categoria": "guerra",
    "personas": [
      "GUYLUSIGNANJER",
      "SALADIN",
      "REYNALDCHATILLON",
      "RAYMOND3TRIPOLI"
    ],
    "descripcion": "Saladino destruye el principal ejército del Reino de Jerusalén en Hattin, dejando a la capital prácticamente indefensa."
  },
  {
    "id": "JERUSALEM_1187",
    "timeline": "historia",
    "anio": 1187,
    "titulo": "Jerusalén se rinde ante Saladino",
    "categoria": "guerra",
    "personas": [
      "BALIANIBELIN",
      "SALADIN",
      "MARIAKOMNENEJER"
    ],
    "descripcion": "Balian de Ibelin negocia la rendición de Jerusalén ante Saladino después de organizar la defensa de la ciudad."
  },
  {
    "id": "SEXTA_CRUZADA_1229",
    "timeline": "secundario",
    "anio": 1229,
    "titulo": "Federico II recupera Jerusalén por tratado",
    "categoria": "politica",
    "personas": [
      "FED2HOH",
      "ISABELLA2JER",
      "CONRADO4HOH"
    ],
    "descripcion": "La Sexta Cruzada devuelve Jerusalén temporalmente al control franco mediante negociación, reforzando el vínculo de la corona jerosolimitana con los Hohenstaufen."
  },
  {
    "id": "KLOKOTNITSA_1230",
    "timeline": "secundario",
    "anio": 1230,
    "titulo": "Victoria búlgara de Klokotnitsa",
    "categoria": "guerra",
    "personas": [
      "IVANASEN2BUL"
    ],
    "descripcion": "Iván Asen II derrota al Despotado de Epiro y lleva al Segundo Imperio búlgaro a uno de sus momentos de máxima influencia balcánica."
  },
  {
    "id": "DUSAN_EMPERADOR_1346",
    "timeline": "secundario",
    "anio": 1346,
    "titulo": "Stefan Dušan es coronado emperador",
    "categoria": "dinastia",
    "personas": [
      "STEFANDUSAN",
      "HELENABULSER"
    ],
    "descripcion": "El rey serbio Stefan Dušan adopta el título imperial en Skopie, expresión del extraordinario crecimiento territorial de Serbia en el siglo XIV."
  },
  {
    "id": "KOSOVO_1389",
    "timeline": "principal",
    "anio": 1389,
    "titulo": "Batalla de Kosovo",
    "categoria": "guerra",
    "personas": [
      "LAZARHREB",
      "MILICASER"
    ],
    "descripcion": "La batalla de Kosovo causa la muerte del príncipe Lazar y se convierte en un hito decisivo de la penetración otomana y de la memoria histórica serbia."
  },
  {
    "id": "VLAD_MEHMED_1462",
    "timeline": "historia",
    "anio": 1462,
    "titulo": "Vlad III desafía a Mehmed II",
    "categoria": "guerra",
    "personas": [
      "VLAD3DRACULA",
      "MEHMED2OSM",
      "RADU3FRUMOS"
    ],
    "descripcion": "La campaña de 1462 enfrenta a Vlad III con Mehmed II y abre una nueva lucha por el trono valaco, en la que Radu el Hermoso recibe apoyo otomano."
  },
  {
    "id": "BOSNIA_1463",
    "timeline": "secundario",
    "anio": 1463,
    "titulo": "Conquista otomana de Bosnia",
    "categoria": "guerra",
    "personas": [
      "STEPHENTOMASEVICBOS",
      "MEHMED2OSM"
    ],
    "descripcion": "Las fuerzas de Mehmed II conquistan el reino de Bosnia; el último rey, Esteban Tomašević, es capturado y ejecutado."
  },
  {
    "id": "ACRE_1291",
    "timeline": "principal",
    "anio": 1291,
    "titulo": "Caída de Acre",
    "categoria": "guerra",
    "personas": [
      "HENRY2CYPRUS"
    ],
    "descripcion": "La caída de Acre elimina el último gran centro territorial del Reino de Jerusalén en Tierra Santa; la corona sobrevive desde entonces como título dinástico ligado a Chipre."
  },
  {
    "id": "ANAGNI_1295",
    "anio": 1295,
    "titulo": "La renuncia del rey no obliga a la isla",
    "categoria": "dinastia",
    "personas": [
      "JAIME2AR",
      "FEDERICO2SIC"
    ],
    "descripcion": "Jaime II pactó abandonar su pretensión siciliana en Anagni, pero los sicilianos no aceptaron volver al dominio angevino. Eligieron a su hermano Federico y obligaron a la Casa de Barcelona a dividirse sobre el futuro de la isla.",
    "timeline": "historia"
  },
  {
    "id": "PEDRO_SIC_1321",
    "anio": 1321,
    "titulo": "La sucesión contradice la paz",
    "categoria": "dinastia",
    "personas": [
      "PEDRO2SIC",
      "FEDERICO2SIC",
      "LEONORANJOU"
    ],
    "descripcion": "Caltabellotta había previsto el gobierno vitalicio de Federico y una solución posterior favorable a los Anjou. Al asociar a Pedro al trono, la casa insular defendió una transmisión hereditaria propia. La paz de 1302 no había cerrado la disputa.",
    "timeline": "historia"
  },
  {
    "id": "JUANA_NAP_1343",
    "anio": 1343,
    "titulo": "La muerte del heredero deja la corona a una nieta",
    "categoria": "dinastia",
    "personas": [
      "JUANA1NAP",
      "ROB1NAP",
      "CARLOSCAL"
    ],
    "descripcion": "Carlos de Calabria murió antes que Roberto. Juana heredó la corona y tuvo que afirmar su autoridad frente a ramas de su propia familia. El asesinato de Andrés de Anjou desencadenó después las invasiones de Luis de Hungría.",
    "timeline": "historia"
  },
  {
    "id": "AVINON_SIC_1372",
    "anio": 1372,
    "titulo": "Otra paz vuelve a definir las dos Sicilias",
    "categoria": "politica",
    "personas": [
      "FEDERICO3SIC",
      "JUANA1NAP"
    ],
    "descripcion": "La mediación papal dio un nuevo marco al reconocimiento de Federico como rey de Trinacria, con obligaciones hacia Juana. Los nombres de Sicilia y Trinacria expresaban derechos discutidos además de una separación geográfica.",
    "timeline": "historia"
  },
  {
    "id": "DURAZZO_NAP_1382",
    "anio": 1382,
    "titulo": "Dos ramas disputan una herencia",
    "categoria": "dinastia",
    "personas": [
      "CARLOS3NAP",
      "JUANA1NAP",
      "LUIS1ANJOU"
    ],
    "descripcion": "Juana había elegido como heredero a Luis de Anjou, pero Carlos de Durazzo conquistó el reino. Su muerte y la de Juana dejaron a la siguiente generación una guerra entre Anjou y Durazzo, no una sucesión pacífica.",
    "timeline": "historia"
  },
  {
    "id": "MARIA_MARTIN_1392",
    "anio": 1392,
    "titulo": "Un matrimonio necesita una expedición",
    "categoria": "dinastia",
    "personas": [
      "MARIA1SIC",
      "MARTINJOVENSIC",
      "MARTIN1ARAG"
    ],
    "descripcion": "María y Martín llegaron a Sicilia con apoyo aragonés para imponerse a los barones. La legitimidad hereditaria de la reina no bastaba sin capacidad militar. El gobierno de la isla volvió a vincularse estrechamente con la Corona de Aragón.",
    "timeline": "historia"
  },
  {
    "id": "MAGNUS_UNION_1319",
    "timeline": "principal",
    "anio": 1319,
    "titulo": "Magnus reúne Suecia y Noruega",
    "categoria": "politica",
    "descripcion": "La herencia noruega por Ingeborg y la elección sueca convergen en Magnus Eriksson, todavía un niño. Cada reino conserva su consejo y sus leyes.",
    "personas": [
      "INGEBORGNORUEGA",
      "MAGNUS4SUE",
      "HAAKON5NOR"
    ],
    "territorios": [
      "Suecia",
      "Noruega"
    ]
  },
  {
    "id": "OLAF_UNION_1380",
    "timeline": "principal",
    "anio": 1380,
    "titulo": "Olaf hereda Noruega",
    "categoria": "politica",
    "descripcion": "El hijo de Margarita, ya rey de Dinamarca, hereda la corona noruega de Haakon VI. El gobierno de la minoría queda en manos de Margarita.",
    "personas": [
      "OLAF2NORD",
      "MARGARITA1NORD",
      "HAAKON6NOR"
    ],
    "territorios": [
      "Dinamarca",
      "Noruega"
    ]
  },
  {
    "id": "KALMAR_1397",
    "timeline": "principal",
    "anio": 1397,
    "titulo": "Coronación de Kalmar",
    "categoria": "politica",
    "descripcion": "La coronación de Erik expresa el proyecto de un monarca común para Dinamarca, Noruega y Suecia. Margarita mantiene una autoridad decisiva y los reinos conservan instituciones propias.",
    "personas": [
      "ERICOPOMERANIA",
      "MARGARITA1NORD"
    ],
    "territorios": [
      "Dinamarca",
      "Noruega",
      "Suecia"
    ]
  },
  {
    "id": "REBELION_SUECA_1434",
    "timeline": "principal",
    "anio": 1434,
    "titulo": "Rebelión contra Erik de Pomerania",
    "categoria": "politica",
    "descripcion": "La revuelta sueca encabezada por Engelbrekt Engelbrektsson abre una fase de regencias, restauraciones y deposiciones. El gobierno de la unión deja de ser continuo.",
    "personas": [
      "ERICOPOMERANIA",
      "CARLOS8SUE"
    ],
    "territorios": [
      "Suecia"
    ]
  },
  {
    "id": "BRUNKEBERG_1471",
    "timeline": "principal",
    "anio": 1471,
    "titulo": "La batalla de Brunkeberg",
    "categoria": "politica",
    "descripcion": "La victoria de Sten Sture el Viejo frente a Cristian I afianza la autonomía política sueca dentro de la crisis de la unión.",
    "personas": [
      "ESTENSTUREVIEJO",
      "CRISTIAN1NORD"
    ],
    "territorios": [
      "Suecia",
      "Dinamarca"
    ]
  },
  {
    "id": "ESTOCOLMO_1520",
    "timeline": "principal",
    "anio": 1520,
    "titulo": "Conquista y baño de sangre de Estocolmo",
    "categoria": "politica",
    "descripcion": "Tras la muerte de Sten Sture el Joven, Cristina Gyllenstierna sostiene la resistencia de Estocolmo. La capitulación, la coronación de Cristian II y las ejecuciones precipitan una nueva rebelión.",
    "personas": [
      "ESTENSTUREJOVEN",
      "CHRISTINAGYLLEN",
      "CRISTIAN2DIN",
      "ERIKJOHVASA",
      "GUSTAV1VASA"
    ],
    "territorios": [
      "Suecia",
      "Dinamarca"
    ]
  },
  {
    "id": "VASA_ELECCION_1523",
    "timeline": "principal",
    "anio": 1523,
    "titulo": "Gustavo Vasa es elegido rey",
    "categoria": "politica",
    "descripcion": "La elección de Gustavo consolida la ruptura sueca con Kalmar. Dinamarca y Noruega siguen vinculadas, ahora bajo Federico I tras la deposición de Cristian II.",
    "personas": [
      "GUSTAV1VASA",
      "FRED1DEN",
      "CRISTIAN2DIN"
    ],
    "territorios": [
      "Suecia",
      "Dinamarca",
      "Noruega"
    ]
  },
  // 7.0.2 · The Coalition Wars (Napoléon & Empire; Larousse gives the alternative dates noted).
  {
    "id": "COALICION_1_1792",
    "timeline": "principal",
    "desde": 1792,
    "hasta": 1797,
    "titulo": "Primera Coalición",
    "categoria": "guerra",
    "descripcion": "Las monarquías europeas se coaligan contra la Francia revolucionaria. La paz de Campoformio (18 de octubre de 1797) cierra la guerra con Austria. Larousse la data en 1793–1797.",
    "personas": [
      "FRAN2HRE",
      "FREDWIL2PRU"
    ],
    "fuentes": [
      {
        "titulo": "Napoléon & Empire · European coalitions from 1792 to 1815",
        "url": "https://napoleon-empire.org/en/coalitions.php"
      },
      {
        "titulo": "Larousse · Encyclopédie · coalition",
        "url": "https://www.larousse.fr/encyclopedie/divers/coalition/34726"
      }
    ]
  },
  {
    "id": "COALICION_2_1798",
    "timeline": "principal",
    "desde": 1798,
    "hasta": 1802,
    "titulo": "Segunda Coalición",
    "categoria": "guerra",
    "descripcion": "Una nueva coalición combate a Francia mientras Bonaparte está en Egipto. Austria firma la paz de Lunéville (9 de febrero de 1801) y Gran Bretaña la de Amiens (25 de marzo de 1802). Larousse la data en 1799–1802.",
    "personas": [
      "FRAN2HRE",
      "PAUL1RUS",
      "NAPOLEON1"
    ],
    "fuentes": [
      {
        "titulo": "Napoléon & Empire · European coalitions from 1792 to 1815",
        "url": "https://napoleon-empire.org/en/coalitions.php"
      },
      {
        "titulo": "Larousse · Encyclopédie · coalition",
        "url": "https://www.larousse.fr/encyclopedie/divers/coalition/34726"
      }
    ]
  },
  {
    "id": "COALICION_3_1805",
    "timeline": "principal",
    "anio": 1805,
    "titulo": "Tercera Coalición",
    "categoria": "guerra",
    "descripcion": "Formada en julio y agosto de 1805 contra el Imperio francés. Tras Austerlitz, la paz de Presburgo (26 de diciembre de 1805) obliga a Austria a ceder Venecia, el Tirol y sus posesiones de Suabia.",
    "personas": [
      "NAPOLEON1",
      "FRAN2HRE",
      "ALEXANDER1RUS"
    ],
    "fuentes": [
      {
        "titulo": "Napoléon & Empire · European coalitions from 1792 to 1815",
        "url": "https://napoleon-empire.org/en/coalitions.php"
      },
      {
        "titulo": "Larousse · Encyclopédie · coalition",
        "url": "https://www.larousse.fr/encyclopedie/divers/coalition/34726"
      }
    ]
  },
  {
    "id": "COALICION_4_1806",
    "timeline": "principal",
    "desde": 1806,
    "hasta": 1807,
    "titulo": "Cuarta Coalición",
    "categoria": "guerra",
    "descripcion": "Prusia y Rusia combaten a Napoleón. Los tratados de Tilsit (7 y 9 de julio de 1807) quitan a Prusia sus tierras al oeste del Elba y la mayor parte de sus provincias polacas, y crean el reino de Westfalia y el Ducado de Varsovia.",
    "personas": [
      "NAPOLEON1",
      "FREDWIL3PRU",
      "ALEXANDER1RUS"
    ],
    "fuentes": [
      {
        "titulo": "Napoléon & Empire · European coalitions from 1792 to 1815",
        "url": "https://napoleon-empire.org/en/coalitions.php"
      },
      {
        "titulo": "Larousse · Encyclopédie · coalition",
        "url": "https://www.larousse.fr/encyclopedie/divers/coalition/34726"
      }
    ]
  },
  {
    "id": "COALICION_5_1809",
    "timeline": "principal",
    "anio": 1809,
    "titulo": "Quinta Coalición",
    "categoria": "guerra",
    "descripcion": "Austria reanuda la guerra en abril de 1809. La paz de Viena (14 de octubre de 1809) le quita Salzburgo, Galitzia occidental y las tierras que forman las Provincias Ilirias. Larousse la data en abril–octubre de 1809.",
    "personas": [
      "NAPOLEON1",
      "FRAN2HRE"
    ],
    "fuentes": [
      {
        "titulo": "Napoléon & Empire · European coalitions from 1792 to 1815",
        "url": "https://napoleon-empire.org/en/coalitions.php"
      },
      {
        "titulo": "Larousse · Encyclopédie · coalition",
        "url": "https://www.larousse.fr/encyclopedie/divers/coalition/34726"
      }
    ]
  },
  {
    "id": "COALICION_6_1813",
    "timeline": "principal",
    "desde": 1813,
    "hasta": 1814,
    "titulo": "Sexta Coalición",
    "categoria": "guerra",
    "descripcion": "Tras la retirada de Rusia, los aliados derrotan a Napoleón. El tratado de París del 30 de mayo de 1814 devuelve Francia a sus fronteras de 1792. Larousse la da por terminada con la abdicación del 6 de abril de 1814.",
    "personas": [
      "NAPOLEON1",
      "ALEXANDER1RUS",
      "FREDWIL3PRU",
      "FRAN2HRE"
    ],
    "fuentes": [
      {
        "titulo": "Napoléon & Empire · European coalitions from 1792 to 1815",
        "url": "https://napoleon-empire.org/en/coalitions.php"
      },
      {
        "titulo": "Larousse · Encyclopédie · coalition",
        "url": "https://www.larousse.fr/encyclopedie/divers/coalition/34726"
      }
    ]
  },
  {
    "id": "COALICION_7_1815",
    "timeline": "principal",
    "anio": 1815,
    "titulo": "Séptima Coalición",
    "categoria": "guerra",
    "descripcion": "Las potencias se coaligan de nuevo cuando Napoleón regresa de Elba en marzo de 1815. Tras su derrota, el segundo tratado de París (20 de noviembre de 1815) cierra la guerra.",
    "personas": [
      "NAPOLEON1",
      "LUIS18FRA"
    ],
    "fuentes": [
      {
        "titulo": "Napoléon & Empire · European coalitions from 1792 to 1815",
        "url": "https://napoleon-empire.org/en/coalitions.php"
      },
      {
        "titulo": "Larousse · Encyclopédie · coalition",
        "url": "https://www.larousse.fr/encyclopedie/divers/coalition/34726"
      }
    ]
  },
  {
    "id": "NORUEGA_1814",
    "timeline": "principal",
    "anio": 1814,
    "titulo": "Noruega cambia de unión",
    "categoria": "politica",
    "descripcion": "La cesión pactada en Kiel es seguida por un proceso constitucional noruego y una guerra con Suecia. La nueva unión mantiene la constitución noruega con modificaciones.",
    "personas": [
      "FRED6DEN",
      "CARLOS13SUE",
      "CARLOS14JUAN"
    ],
    "territorios": [
      "Noruega",
      "Dinamarca",
      "Suecia"
    ]
  }
];

const HISTORIAS_EXISTENTES = [
  {
    "id": "borgona",
    "titulo": "Borgoña: el reino que no fue",
    "disponible": true,
    "subtitulo": "De apanage francés a herencia Habsburgo",
    "descripcion": "Un recorrido por cuatro generaciones Valois-Borgoña y el matrimonio que trasladó gran parte de su herencia a los Habsburgo.",
    "pasos": [
      {
        "anio": 1363,
        "persona": "FEL2BORG",
        "personas": [
          "FEL2BORG",
          "JUAN2FRA"
        ],
        "eventoId": "BORGO_1363",
        "titulo": "Una nueva Borgoña Valois",
        "texto": "En Poitiers, en 1356, el joven Felipe permanece junto a su padre, Juan II de Francia, durante la derrota frente a los ingleses. Ambos caen prisioneros. Su valor en aquella jornada le gana el sobrenombre de «el Atrevido» y una posición especial en la confianza del rey. En 1363, Juan le entrega el ducado de Borgoña como apanage: una dotación territorial para un hijo menor de la familia real.\n\nEl ducado había vuelto a manos de Juan tras la muerte del último duque de la rama capeta. Confiárselo a Felipe recompensa su fidelidad y sitúa a un hijo del rey al frente de una región estratégica. La nueva rama Valois-Borgoña dispone desde entonces de una base propia desde la que negociar matrimonios, reunir rentas y extender su influencia."
      },
      {
        "anio": 1369,
        "persona": "MARGFLAN",
        "personas": [
          "FEL2BORG",
          "MARGFLAN"
        ],
        "eventoId": "BORGO_1369",
        "titulo": "La expansión empieza con un matrimonio",
        "texto": "Felipe se casa en 1369 con Margarita, heredera del conde de Flandes. La elección une el ducado con una sucesión que puede aportar ciudades textiles, puertos, rutas comerciales y rentas muy superiores a las de un dominio centrado en Dijon. Cuando Margarita hereda en 1384, Flandes, Artois y el Condado de Borgoña pasan a formar parte del patrimonio de la pareja.\n\nLa expansión da a los duques recursos para intervenir en la política francesa y convierte la defensa de sus posesiones septentrionales en una prioridad. También introduce una dificultad duradera: las tierras del norte y las Borgoñas del sur forman bloques separados, con privilegios e instituciones que cada sucesor tendrá que negociar."
      },
      {
        "anio": 1404,
        "persona": "JUAN1BORG",
        "personas": [
          "JUAN1BORG",
          "FEL2BORG",
          "MARGFLAN"
        ],
        "titulo": "Juan Sin Miedo hereda el proyecto",
        "texto": "Juan Sin Miedo sucede a Felipe el Atrevido en 1404. Hereda territorios ricos y una posición influyente en Francia, donde las crisis de salud de Carlos VI han abierto una lucha por dirigir el gobierno real. Quien controle al rey y a sus consejeros puede decidir nombramientos, acceder a las rentas de la Corona y orientar la guerra.\n\nLa competencia enfrenta a Juan con Luis de Orleans, hermano de Carlos VI. En 1407, Juan hace asesinar a su rival. La familia de Orleans y sus aliados buscan venganza; el enfrentamiento entre borgoñones y armagnacs se extiende por la corte y las ciudades. La defensa de los intereses ducales queda ligada a una guerra civil que debilita a Francia frente a Inglaterra."
      },
      {
        "anio": 1419,
        "persona": "FEL3BORG",
        "personas": [
          "JUAN1BORG",
          "FEL3BORG"
        ],
        "eventoId": "MONTEREAU",
        "titulo": "Montereau cambia el equilibrio",
        "texto": "En septiembre de 1419, Juan Sin Miedo acude al puente de Montereau para negociar con el delfín Carlos. Los hombres del entorno del delfín lo matan durante la entrevista. Su hijo Felipe el Bueno hereda el ducado y atribuye al partido de Carlos la responsabilidad de la muerte de su padre. Vengarlo y obtener reparación se convierten en objetivos centrales de su política.\n\nEnrique V de Inglaterra ofrece un aliado contra ese mismo adversario. Felipe se acerca a él y respalda el acuerdo de Troyes de 1420, que aparta al delfín de la sucesión francesa en favor de Enrique. La alianza permite al duque combatir al partido al que responsabiliza del asesinato y proteger sus propios dominios; proporciona a los ingleses apoyos y posiciones decisivos dentro de Francia."
      },
      {
        "anio": 1430,
        "persona": "FEL3BORG",
        "personas": [
          "FEL3BORG",
          "ISABPORTBORG"
        ],
        "eventoId": "TOISON_ORO",
        "titulo": "Una corte que quiere parecer una monarquía",
        "texto": "En 1430, al casarse con Isabel de Portugal, Felipe el Bueno funda la Orden del Toisón de Oro. La orden vincula a grandes nobles con la persona del duque mediante un honor compartido, ceremonias y obligaciones de fidelidad. En un conjunto de principados con leyes y privilegios diferentes, esos vínculos ayudan a dar cohesión a la corte y al servicio ducal.\n\nFelipe utiliza también la pintura, los manuscritos, las fiestas y la diplomacia para afirmar su rango. Sus encargos atraen a artistas como Jan van Eyck, que viaja a Portugal para retratar a su futura esposa. La riqueza de los Países Bajos sostiene una corte capaz de tratar con los reyes y de presentar la expansión familiar como un proyecto político común."
      },
      {
        "anio": 1435,
        "persona": "FEL3BORG",
        "personas": [
          "FEL3BORG",
          "CARLOS7FRA"
        ],
        "eventoId": "ARRAS_1435",
        "titulo": "Borgoña cambia de aliado",
        "texto": "En 1435, Felipe el Bueno negocia con Carlos VII una salida a la guerra que los enfrenta desde Montereau. La alianza inglesa ha servido a la venganza ducal, pero prolongar el conflicto consume recursos y amenaza la seguridad de sus tierras. Carlos necesita separar a Borgoña de Inglaterra para recuperar posiciones en Francia. Ambos tienen motivos para pactar.\n\nEl tratado de Arras ofrece a Felipe reparación por la muerte de su padre, concesiones territoriales y una exención personal del homenaje al rey. El duque puede reconciliarse con su primo sin renunciar a su honor ni al poder adquirido. Inglaterra pierde a su principal aliado francés; Borgoña gana margen para concentrarse en sus propios territorios y en su expansión hacia los Países Bajos."
      },
      {
        "anio": 1467,
        "persona": "CAR1BORG",
        "personas": [
          "CAR1BORG",
          "FEL3BORG"
        ],
        "eventoId": "BORGO_1467",
        "titulo": "Carlos el Temerario y la obsesión territorial",
        "texto": "Carlos el Temerario hereda uno de los estados más ricos de Europa. Su gran problema es geográfico: sus posesiones forman dos grandes bloques separados. Su política intenta unirlos y elevar su rango hasta crear, de hecho o de derecho, un reino borgoñón independiente."
      },
      {
        "anio": 1477,
        "persona": "CAR1BORG",
        "personas": [
          "CAR1BORG",
          "MARIABORG",
          "LUIS11FRA"
        ],
        "eventoId": "NANCY_1477",
        "titulo": "Nancy: el proyecto se rompe",
        "texto": "Carlos muere en la batalla de Nancy sin heredero varón. Luis XI ocupa el ducado de Borgoña y otros territorios franceses, mientras María, hija única de Carlos, debe defender el resto de la herencia de su padre."
      },
      {
        "anio": 1477,
        "persona": "MARIABORG",
        "personas": [
          "MARIABORG",
          "MAXIM1"
        ],
        "eventoId": "BODA_MARIA_MAX",
        "titulo": "La herencia cambia de dinastía",
        "texto": "María de Borgoña se casa con Maximiliano de Habsburgo. El matrimonio salva buena parte de los Países Bajos borgoñones y convierte una crisis sucesoria en el punto de partida de la gran rivalidad entre Francia y los Habsburgo."
      },
      {
        "anio": 1493,
        "persona": "MAXIM1",
        "personas": [
          "MAXIM1",
          "FEL1CAST"
        ],
        "eventoId": "SENLIS_1493",
        "titulo": "Lo que queda de Borgoña",
        "texto": "El Tratado de Senlis devuelve Artois y el Franco Condado a la herencia borgoñona de los Habsburgo. El antiguo ducado de Borgoña, sin embargo, permanece en Francia. El sueño territorial de Carlos ya no puede reconstruirse en su forma original."
      },
      {
        "anio": 1506,
        "persona": "CARLOS5",
        "personas": [
          "FEL1CAST",
          "CARLOS5"
        ],
        "titulo": "De Borgoña a Carlos V",
        "texto": "Felipe el Hermoso transmite la herencia borgoñona a su hijo Carlos. Para Carlos V, los Países Bajos y la tradición cortesana borgoñona serán una parte esencial de su identidad política. El reino que Carlos el Temerario no consiguió fundar termina convertido en una de las bases del poder Habsburgo."
      }
    ]
  },
  {
    "id": "emperadores",
    "titulo": "Emperadores",
    "subtitulo": "De los Hohenstaufen a la Europa revolucionaria",
    "disponible": true,
    "descripcion": "La elección imperial, las rivalidades entre casas y las reformas del Sacro Imperio, desde Federico II hasta Francisco II.",
    "pasos": [
      {
        "anio": 1220,
        "persona": "FED2HOH",
        "personas": [
          "FED2HOH",
          "OTTO4HRE"
        ],
        "titulo": "Federico II: un emperador que aún piensa en términos universales",
        "texto": "A comienzos del siglo XIII, el título imperial conserva una ambición universal vinculada al legado romano. Federico II reúne la dignidad imperial con la corona de Sicilia y mantiene un conflicto prolongado con el papado. El ejercicio de su autoridad en Alemania e Italia depende de acuerdos con príncipes y ciudades, de derechos locales y de los recursos que puede movilizar para sus campañas."
      },
      {
        "anio": 1254,
        "persona": "CONRADO4HOH",
        "personas": [
          "FED2HOH",
          "CONRADO4HOH",
          "GUILLERMOHOLANDA",
          "RICARDOCORNUALLES",
          "ALF10"
        ],
        "eventoId": "INTERREGNO_IMPERIAL_1250",
        "titulo": "El interregno y las elecciones rivales",
        "texto": "La caída de los Hohenstaufen abre décadas de elecciones rivales. Los príncipes pueden elegir candidatos de distintas casas y reinos, como Guillermo de Holanda, Ricardo de Cornualles y Alfonso X de Castilla. El Gran Interregno hace visible la debilidad del poder central."
      },
      {
        "anio": 1273,
        "persona": "ROD1HAB",
        "personas": [
          "ROD1HAB",
          "OTAK2"
        ],
        "eventoId": "RODOLFO_1273",
        "titulo": "Rodolfo I: los Habsburgo entran en escena",
        "texto": "Los electores escogen a Rodolfo de Habsburgo. El nuevo rey derrota a Otakar II de Bohemia y coloca Austria y Estiria en manos de su familia. Esos territorios proporcionan a los Habsburgo rentas, posiciones y una base hereditaria desde la que intervendrán en las siguientes elecciones imperiales."
      },
      {
        "anio": 1312,
        "persona": "ENRIQ7",
        "personas": [
          "ENRIQ7",
          "LUIS4"
        ],
        "titulo": "Luxemburgos y Wittelsbach: el trono sigue abierto",
        "texto": "Enrique VII de Luxemburgo obtiene la coronación imperial. Después de su muerte, la elección de Luis IV de Baviera lleva a los Wittelsbach al trono. Las casas principescas buscan el apoyo de los electores mediante alianzas, promesas y sus propios recursos territoriales."
      },
      {
        "anio": 1356,
        "persona": "CARLOS4",
        "personas": [
          "CARLOS4",
          "WEN4LUX",
          "SEGIS1"
        ],
        "eventoId": "BULA_ORO",
        "titulo": "Carlos IV convierte la elección en una constitución",
        "texto": "La Bula de Oro fija quiénes son los siete grandes electores y cómo debe producirse la elección del rey de Romanos. La Bula de Oro reconoce y ordena las atribuciones de los príncipes electores. Esa decisión dará al Imperio una estructura extraordinariamente duradera."
      },
      {
        "anio": 1433,
        "persona": "SEGIS1",
        "personas": [
          "SEGIS1",
          "ALB2HABS"
        ],
        "titulo": "Segismundo: el último gran emperador Luxemburgo",
        "texto": "Segismundo combina las coronas de Hungría, Bohemia y Alemania y recibe la coronación imperial en 1433. Su hija Isabel se casa con Alberto de Habsburgo, que hereda las expectativas de la familia sobre Hungría y Bohemia y es elegido rey de Romanos. El matrimonio y la elección refuerzan juntos la posición de la casa austríaca."
      },
      {
        "anio": 1452,
        "persona": "FED3HAB",
        "personas": [
          "FED3HAB",
          "MAXIM1"
        ],
        "eventoId": "HABSBURGO_1452",
        "titulo": "Federico III: la paciencia Habsburgo",
        "texto": "Federico III consolida la posición de los Habsburgo mediante una política de continuidad dinástica y alianzas matrimoniales. Desde su coronación, la corona queda prácticamente unida a los Habsburgo. La continuidad de su gobierno, las herencias y las alianzas matrimoniales refuerzan la posición de su casa."
      },
      {
        "anio": 1495,
        "persona": "MAXIM1",
        "personas": [
          "MAXIM1",
          "MARIABORG"
        ],
        "eventoId": "REFORMA_IMPERIAL_1495",
        "titulo": "Maximiliano I: reformar el Imperio y multiplicar herencias",
        "texto": "Maximiliano impulsa reformas de la justicia y del gobierno imperial. Su matrimonio con María de Borgoña enlaza a los Habsburgo con los Países Bajos y con la herencia borgoñona. La negociación con los estados imperiales acompaña la expansión de los recursos y las alianzas de su familia."
      },
      {
        "anio": 1519,
        "persona": "CARLOS5",
        "personas": [
          "CARLOS5",
          "MAXIM1",
          "FRED3SAX"
        ],
        "eventoId": "ELECCION_CARLOS5_1519",
        "titulo": "Carlos V reúne varias herencias y gana la elección",
        "texto": "Nieto de Maximiliano y heredero de las coronas hispánicas y los territorios borgoñones, Carlos compite por la dignidad imperial y vence en 1519. Sus dominios conservan instituciones, recursos y obligaciones diferentes. Las guerras con Francia, el conflicto religioso alemán y la defensa mediterránea lo obligan a negociar continuamente hombres, dinero y prioridades entre sus gobiernos."
      },
      {
        "anio": 1556,
        "persona": "FERN1EMP",
        "personas": [
          "CARLOS5",
          "FERN1EMP",
          "FEL2ESP"
        ],
        "eventoId": "ABDICACION_CARLOS",
        "titulo": "La herencia de Carlos se divide",
        "texto": "Las abdicaciones de Carlos entregan a Felipe II las coronas hispánicas y los territorios borgoñones. Fernando, que ya gobierna los dominios austríacos, lo sucede en la dignidad imperial. Las dos ramas conservan vínculos familiares y alianzas, con cortes y recursos propios en Madrid y Viena."
      },
      {
        "anio": 1619,
        "persona": "FERN2EMP",
        "personas": [
          "FERN2EMP",
          "FED5PALBOH"
        ],
        "eventoId": "TREINTA_ANOS",
        "titulo": "Fernando II intenta reforzar corona y confesión",
        "texto": "La rebelión bohemia y la elección rival de Federico V del Palatinado desencadenan una guerra que pronto supera el conflicto religioso inicial. Fernando II vence en Bohemia, pero el intento de recomponer la autoridad imperial acaba atrayendo a media Europa al campo de batalla."
      },
      {
        "anio": 1648,
        "persona": "FERN3HRE",
        "personas": [
          "FERN3HRE",
          "LEOP1HRE"
        ],
        "eventoId": "WESTFALIA",
        "titulo": "Westfalia: el emperador sigue, pero el Imperio cambia",
        "texto": "La Paz de Westfalia confirma la continuidad del Sacro Imperio y modifica el equilibrio entre el emperador y los estados imperiales. Lo hace más explícitamente plural: sus estados conservan amplias competencias y la política imperial depende todavía más de negociación, derecho y equilibrio entre príncipes. Los Habsburgo conservan sus dominios hereditarios y la dignidad imperial, sujetos a los acuerdos y competencias del orden imperial."
      },
      {
        "anio": 1711,
        "persona": "CARLOS6HRE",
        "personas": [
          "LEOP1HRE",
          "JOSE1HRE",
          "CARLOS6HRE"
        ],
        "titulo": "Dos hermanos y un problema: la sucesión",
        "texto": "Leopoldo I deja dos hijos varones que alcanzan el trono imperial. José I muere en 1711 sin un heredero masculino y los electores eligen a su hermano Carlos. La muerte de José coincide con la guerra por la sucesión española, en la que Carlos reclama la corona de Madrid. Reunir esa candidatura con la dignidad imperial modifica el equilibrio entre sus aliados."
      },
      {
        "anio": 1713,
        "persona": "CARLOS6HRE",
        "personas": [
          "CARLOS6HRE",
          "MARIATERESAHAB"
        ],
        "eventoId": "PRAGMATICA_1713",
        "titulo": "La Pragmática Sanción y la herencia austríaca",
        "texto": "La Pragmática Sanción intenta garantizar que una mujer pueda heredar los dominios Habsburgo. María Teresa podrá gobernar Austria, Bohemia y Hungría, pero la corona imperial sigue reservada a un varón elegido. Esa diferencia abrirá una crisis enorme en 1740."
      },
      {
        "anio": 1742,
        "persona": "CARLOS7HRE",
        "personas": [
          "CARLOS7HRE",
          "MARIAAMALIAHAB1701",
          "MARIATERESAHAB"
        ],
        "eventoId": "CARLOS7_1742",
        "titulo": "Carlos VII: un Wittelsbach alcanza la dignidad imperial",
        "texto": "Carlos Alberto de Baviera, casado con una hija de José I, aprovecha la crisis sucesoria y reúne apoyos para su elección imperial. Reina como Carlos VII durante tres años, mientras sus adversarios ocupan Baviera y la guerra amenaza sus recursos. La disputa por los dominios de María Teresa y la elección del emperador enfrentan a varias casas principescas."
      },
      {
        "anio": 1745,
        "persona": "FRAN1HRE",
        "personas": [
          "FRAN1HRE",
          "MARIATERESAHAB",
          "CARLOS7HRE"
        ],
        "eventoId": "FRANCISCO1_1745",
        "titulo": "Habsburgo-Lorena: una dinastía nueva con un nombre antiguo",
        "texto": "Tras la muerte de Carlos VII, Francisco Esteban de Lorena, esposo de María Teresa, es elegido emperador. La herencia Habsburgo continúa por vía femenina mientras la dignidad imperial pasa al marido: de esa combinación nace la casa Habsburgo-Lorena."
      },
      {
        "anio": 1765,
        "persona": "JOSE2HRE",
        "personas": [
          "JOSE2HRE",
          "MARIATERESAHAB",
          "FRAN1HRE"
        ],
        "eventoId": "JOSE2_1765",
        "titulo": "José II quiere gobernar más deprisa que el Imperio",
        "texto": "José II, elegido rey de Romanos, sucede a su padre en la dignidad imperial en 1765. En 1780 recibe los dominios de María Teresa. Su programa busca uniformidad administrativa, tolerancia religiosa y subordinación de corporaciones eclesiásticas. Las medidas provocan resistencias en territorios que defienden sus derechos e instituciones."
      },
      {
        "anio": 1790,
        "persona": "LEOP2HRE",
        "personas": [
          "JOSE2HRE",
          "LEOP2HRE",
          "MARIAANTONIETA"
        ],
        "eventoId": "REVOLUCION_FRANCESA_1789",
        "titulo": "Leopoldo II ante la Revolución francesa",
        "texto": "Leopoldo sucede a su hermano en 1790 mientras la Revolución francesa amenaza el orden dinástico europeo y su hermana María Antonieta permanece en Francia. Debe atender los conflictos de los dominios Habsburgo, negociar con los príncipes del Imperio y decidir su respuesta a las transformaciones políticas francesas."
      },
      {
        "anio": 1792,
        "persona": "FRAN2HRE",
        "personas": [
          "FRAN2HRE",
          "LEOP2HRE",
          "MARIAANTONIETA"
        ],
        "eventoId": "FRANCISCO2_1792",
        "titulo": "Francisco II y las guerras revolucionarias",
        "texto": "Francisco II accede al trono en 1792 y su gobierno participa en las guerras contra la Francia revolucionaria. En 1800 el Sacro Imperio conserva sus instituciones, mientras las campañas francesas alteran el equilibrio de los territorios alemanes. La defensa de los dominios Habsburgo y los acuerdos con los demás estados imperiales condicionan sus decisiones."
      }
    ]
  },
  {
    "id": "habsburgo-capetos",
    "titulo": "Habsburgo y Capetos",
    "subtitulo": "Dos redes dinásticas que moldearon Europa",
    "disponible": false
  },
  {
    "id": "iberia",
    "titulo": "España y Portugal",
    "subtitulo": "Castilla, Aragón, Portugal y sus uniones",
    "disponible": false
  },
  {
    "id": "papales",
    "titulo": "Las familias papales",
    "subtitulo": "Orsini, Colonna, Borgia, Della Rovere, Médici y la Roma de los cardenales-nepotes",
    "disponible": true,
    "descripcion": "Parentesco, cargos, señoríos y mecenazgo en las familias de los papas, desde Nicolás III hasta la reforma del nepotismo de 1692.",
    "pasos": [
      {
        "anio": 1277,
        "persona": "PAPA_NICOLAS3",
        "personas": [
          "PAPA_NICOLAS3",
          "MATTEOROSSOORS_GRANDE",
          "MATTEOROSSOCARD"
        ],
        "eventoId": "PAPA_ORSINI_1277",
        "titulo": "Nicolás III: gobernar Roma con una familia detrás",
        "texto": "Giovanni Gaetano Orsini llega al papado desde una de las grandes casas baroniales de Roma. Su familia ya tiene senadores, castillos y cardenales. Como pontífice refuerza esa red: sus parientes ocupan cargos y acumulan recursos con los que pueden sostener los intereses de la casa durante su pontificado y después del siguiente cónclave."
      },
      {
        "anio": 1297,
        "persona": "PAPA_BONIFACIO8",
        "personas": [
          "PAPA_BONIFACIO8",
          "PIETROCOLONNACARD",
          "SCIARRACOLONNA"
        ],
        "eventoId": "CAETANI_COLONNA_1297",
        "titulo": "Caetani contra Colonna: cuando una pelea familiar se convierte en guerra papal",
        "texto": "Bonifacio VIII utiliza el pontificado para consolidar a los Caetani; los Colonna, una de las familias rivales de Roma, se resisten. Dos cardenales Colonna pierden la púrpura y los feudos familiares son atacados. La rivalidad alcanza su imagen más dramática en 1303, cuando Sciarra Colonna participa en la acción de Anagni contra el propio papa. El papado gobierna Roma en estrecha relación con sus clanes nobiliarios."
      },
      {
        "anio": 1417,
        "persona": "PAPA_MARTIN5",
        "personas": [
          "PAPA_MARTIN5",
          "AGAPITOCOLONNA",
          "CATERINACONTI"
        ],
        "eventoId": "MARTIN5_1417",
        "titulo": "Martín V Colonna: una familia romana cierra el Cisma",
        "texto": "Después de décadas con obediencias rivales, el Concilio de Constanza elige a Oddone Colonna como Martín V. El papa restaura una autoridad reconocida en Occidente y devuelve progresivamente el centro de gobierno a Roma. Los Colonna refuerzan sus vínculos con la Curia y recuperan influencia en los cargos, los recursos y la política de la ciudad."
      },
      {
        "anio": 1458,
        "persona": "PAPA_PIO2",
        "personas": [
          "PAPA_PIO2",
          "PAPA_PIO3",
          "LAUDOMIAPICCOLOMINI"
        ],
        "titulo": "Piccolomini: el apellido que también se hereda en la Curia",
        "texto": "Enea Silvio Piccolomini, humanista y diplomático, se convierte en Pío II. Su sobrino Francesco Todeschini adopta el apellido Piccolomini y asciende dentro de la Iglesia. Será elegido como Pío III en 1503, aunque su pontificado dura pocas semanas. Los cargos curiales y el patronazgo de ambos pontífices afianzan la posición de la familia."
      },
      {
        "anio": 1455,
        "persona": "ALFONSOBORJA",
        "personas": [
          "ALFONSOBORJA",
          "RODRIGOBORJA",
          "ISABBORJA"
        ],
        "titulo": "Calixto III abre la puerta de Roma a los Borja",
        "texto": "Alfonso de Borja llega a Roma desde la Corona de Aragón y, ya como Calixto III, eleva a dos sobrinos al cardenalato. Uno de ellos es Rodrigo Borja. Calixto III instala en Roma la red familiar que favorecerá más tarde la elección de Rodrigo Borja como Alejandro VI."
      },
      {
        "anio": 1471,
        "persona": "PAPA_SIXTO4",
        "personas": [
          "PAPA_SIXTO4",
          "PIETRORIARIO",
          "GIROLAMORIARIO",
          "PAPA_JULIO2"
        ],
        "eventoId": "SIXTO4_1471",
        "titulo": "Sixto IV: cardenales, señoríos y una generación entera de sobrinos",
        "texto": "Francesco della Rovere utiliza a sus sobrinos en el gobierno pontificio. Pietro Riario y Giuliano della Rovere reciben la púrpura; Girolamo Riario interviene en la política territorial de Romaña. La distribución de cargos, rentas y misiones diplomáticas refuerza una red familiar que participa en las decisiones de la corte y en los proyectos del papa."
      },
      {
        "anio": 1492,
        "persona": "RODRIGOBORJA",
        "personas": [
          "RODRIGOBORJA",
          "CESARBORJA",
          "LUCRECIABORJA",
          "JUANBORJACATT",
          "GOFFREDOBORJA",
          "GIULIAFARNESE"
        ],
        "eventoId": "ALEJANDRO6_1492",
        "titulo": "Alejandro VI: los Borja en la política italiana",
        "texto": "Rodrigo Borja es elegido como Alejandro VI. Sus hijos ocupan posiciones destacadas en su política familiar: César pasa del cardenalato a la guerra y al proyecto territorial; Lucrecia establece alianzas matrimoniales; Juan recibe Gandía y Jofré enlaza con Nápoles. La relación de Alejandro con Giulia Farnese, hermana del futuro Paulo III, conecta también a las dos familias."
      },
      {
        "anio": 1503,
        "persona": "PAPA_JULIO2",
        "personas": [
          "PAPA_JULIO2",
          "GIOVANNIDELLAROVERE",
          "GIOVANNAMONTEFELTRO",
          "FRANCESCOROVEREURBINO"
        ],
        "eventoId": "JULIO2_1503",
        "titulo": "Julio II: el sobrino de Sixto IV vuelve convertido en “papa guerrero”",
        "texto": "Giuliano della Rovere había aprendido la política romana dentro de la red de Sixto IV. Como Julio II utiliza la guerra, la diplomacia y el mecenazgo para reforzar los Estados Pontificios. El matrimonio de Giovanni della Rovere con Giovanna da Montefeltro enlaza a ambas familias. Sus descendientes heredan Urbino y consolidan una rama territorial de los Della Rovere."
      },
      {
        "anio": 1513,
        "persona": "PAPA_LEON10",
        "personas": [
          "PAPA_LEON10",
          "LORENZOMEDICI",
          "CLARICEORSINI",
          "PAPA_CLEMENTE7",
          "GIULIANOMEDICI1453"
        ],
        "eventoId": "MEDICI_PAPAS_1513",
        "titulo": "León X y Clemente VII: dos papas dentro de la misma familia Médici",
        "texto": "León X es hijo de Lorenzo el Magnífico y Clarice Orsini. Su primo Giulio, hijo de Giuliano de’ Medici, llegará después como Clemente VII. Los Médici enlazan su gobierno de Florencia con la autoridad pontificia y emplean los cargos, las rentas y las alianzas de ambos espacios para sostener su posición italiana."
      },
      {
        "anio": 1527,
        "persona": "PAPA_CLEMENTE7",
        "personas": [
          "PAPA_CLEMENTE7",
          "CARLOS5"
        ],
        "eventoId": "SACO_ROMA_1527",
        "titulo": "Clemente VII y el Saco de Roma",
        "texto": "Clemente VII se alía con Francia contra Carlos V. En 1527 las tropas imperiales llegan a Roma y saquean la ciudad. El papa se refugia en el castillo de Sant’Angelo y queda obligado a negociar. La violencia y la ocupación debilitan a la corte pontificia, mientras los adversarios de los Médici aprovechan la crisis para expulsarlos de Florencia."
      },
      {
        "anio": 1534,
        "persona": "PAPA_PAULO3",
        "personas": [
          "PAPA_PAULO3",
          "GIULIAFARNESE",
          "PIERLUIGIFARNESE_DUCA",
          "OCTFARNESIO",
          "MARGPARMA"
        ],
        "eventoId": "FARNESE_1534",
        "titulo": "Paulo III: del parentesco Borgia al ducado de Parma",
        "texto": "Alessandro Farnese asciende como Paulo III después de una carrera favorecida, entre otras cosas, por el ascenso de su hermana Giulia en la Roma de Alejandro VI. Ya papa, legitima y promociona a sus descendientes. Su hijo Pier Luigi recibe Parma y Piacenza; su nieto Ottavio se casa con Margarita de Austria, hija de Carlos V. En una generación, una familia papal se convierte en una dinastía europea."
      },
      {
        "anio": 1592,
        "persona": "PAPA_CLEMENTE8",
        "personas": [
          "PAPA_CLEMENTE8",
          "PIETROALDOBRANDINI_CARD"
        ],
        "titulo": "Clemente VIII: el cardenal-nepote como oficina de gobierno",
        "texto": "Con los Aldobrandini el nepotismo se vuelve cada vez más institucional. Pietro Aldobrandini, sobrino del papa, acumula misiones, rentas y responsabilidades diplomáticas. El cardenal-nepote ocupa una posición reconocible dentro de la corte romana."
      },
      {
        "anio": 1605,
        "persona": "PAPA_PAULO5",
        "personas": [
          "PAPA_PAULO5",
          "SCIPIONEBORGHESE",
          "ORTENSIABORGHESE"
        ],
        "eventoId": "BORGHESE_1605",
        "titulo": "Paulo V y Scipione: poder, riqueza y una colección que sobrevivirá al pontificado",
        "texto": "Paulo V eleva rápidamente a su sobrino Scipione Caffarelli, que adopta el apellido Borghese. Scipione concentra cargos y patrimonio, pero también utiliza esa fortuna para construir una de las grandes colecciones artísticas de Roma. El favor papal se convierte en capital político, inmobiliario y cultural duradero."
      },
      {
        "anio": 1623,
        "persona": "PAPA_URBANO8",
        "personas": [
          "PAPA_URBANO8",
          "CARLOBARBERINI",
          "FRANCESCOBARBERINI",
          "TADDEOBARBERINI",
          "ANTONIOBARBERINI",
          "ANNACOLONNA"
        ],
        "eventoId": "BARBERINI_1623",
        "titulo": "Urbano VIII: los Barberini ocupan todas las casillas",
        "texto": "Urbano VIII promociona a su hermano Carlo y a los tres hijos de este. Francesco y Antonio son cardenales; Taddeo concentra las funciones seculares y se casa con Anna Colonna. La boda enlaza dos casas que siglos antes competían por las calles de Roma. En el Barroco, el parentesco papal ya produce príncipes, palacios, ejércitos y alianzas aristocráticas."
      },
      {
        "anio": 1644,
        "persona": "PAPA_INOCENCIO10",
        "personas": [
          "PAPA_INOCENCIO10",
          "OLIMPIAMAIDALCHINI",
          "PAMPHILIOPAMPHILJ",
          "CAMILLOPAMPHILJ",
          "OLIMPIAALDOBRANDINI"
        ],
        "eventoId": "PAMPHILJ_1644",
        "titulo": "Inocencio X: Donna Olimpia y la fusión Pamphilj-Aldobrandini",
        "texto": "Olimpia Maidalchini, cuñada de Inocencio X, ejerce una gran influencia en la corte. Su hijo Camillo es creado cardenal-nepote, pero abandona la púrpura para casarse con Olimpia Aldobrandini. La unión incorpora a los Pamphilj una extensa herencia y enlaza los patrimonios y las alianzas de ambas casas."
      },
      {
        "anio": 1655,
        "persona": "PAPA_ALEJANDRO7",
        "personas": [
          "PAPA_ALEJANDRO7",
          "MARIOCHIGI",
          "FLAVIOCHIGI_CARD"
        ],
        "eventoId": "CHIGI_1655",
        "titulo": "Alejandro VII: los Chigi llegan a Roma",
        "texto": "Fabio Chigi había construido una carrera diplomática antes de ser papa. Tras la elección llama a Roma a su hermano Mario y a sus sobrinos. Flavio Chigi se convierte en cardenal-nepote. La familia, hasta entonces esencialmente sienesa, se instala entre la gran aristocracia romana y conserva esa posición después del pontificado."
      },
      {
        "anio": 1676,
        "persona": "PAPA_INOCENCIO11",
        "personas": [
          "PAPA_INOCENCIO11",
          "CARLOODESCALCHI",
          "LIVIOODESCALCHI"
        ],
        "eventoId": "ODESCALCHI_1676",
        "titulo": "Inocencio XI y la oposición al nepotismo",
        "texto": "Benedetto Odescalchi representa un giro. Cede a su sobrino Livio el patrimonio privado de la familia, pero se niega a darle el cardenalato y limita los favores curiales. El apellido Odescalchi prospera, pero el papa intenta separar de forma más clara la fortuna familiar de los recursos institucionales de la Iglesia."
      },
      {
        "anio": 1692,
        "persona": "PAPA_INOCENCIO12",
        "personas": [
          "PAPA_INOCENCIO12",
          "PAPA_INOCENCIO11",
          "PAPA_URBANO8",
          "PAPA_INOCENCIO10"
        ],
        "eventoId": "ROMANUM_DECET_1692",
        "titulo": "Inocencio XII restringe el nepotismo",
        "texto": "La constitución Romanum decet Pontificem de 1692 restringe el nepotismo y limita los favores que un papa puede conceder a sus parientes. Las familias consolidadas durante los pontificados anteriores conservan palacios, propiedades y alianzas dentro de la aristocracia romana. La reforma cambia las condiciones de acceso de los nuevos parientes pontificios a los recursos y oficios de la Iglesia."
      }
    ]
  },
  {
    "id": "condotieros",
    "titulo": "Los condotieros",
    "subtitulo": "De las compañías de ventura al ducado de Milán",
    "disponible": true,
    "descripcion": "Los contratos de guerra y las alianzas de los capitanes italianos explican cómo los Sforza pasaron del servicio militar al gobierno de Milán.",
    "pasos": [
      {
        "anio": 1363,
        "persona": "HAWKWOOD",
        "personas": [
          "HAWKWOOD"
        ],
        "eventoId": "COMPANIA_BLANCA_1363",
        "titulo": "La guerra se convierte en un mercado",
        "texto": "Tras las grandes campañas de la Guerra de los Cien Años, compañías de veteranos cruzan los Alpes y venden su experiencia a ciudades y príncipes italianos. John Hawkwood, conocido en Italia como Giovanni Acuto, se convierte en uno de los capitanes extranjeros más célebres y en un modelo de condotiero político además de militar."
      },
      {
        "anio": 1379,
        "persona": "ALBERICOBARB",
        "personas": [
          "ALBERICOBARB",
          "HAWKWOOD"
        ],
        "eventoId": "BARBIANO_1379",
        "titulo": "Los italianos aprenden el oficio",
        "texto": "Alberico da Barbiano dirige una compañía que reúne a capitanes italianos. A su alrededor se forman vínculos profesionales, clientelas y lealtades que ayudan a obtener contratos y a sostener el mando. Sus discípulos y servidores transmitirán esas relaciones a la siguiente generación de comandantes."
      },
      {
        "anio": 1416,
        "persona": "BRACCIOMONT",
        "personas": [
          "BRACCIOMONT",
          "MUZIOSFOR"
        ],
        "titulo": "Bracceschi contra Sforzeschi",
        "texto": "Braccio da Montone y Muzio Attendolo Sforza encarnan dos redes rivales de capitanes. Sus hombres aprenden tácticas, heredan contactos y forman redes profesionales que seguirán enfrentándose bajo sus discípulos."
      },
      {
        "anio": 1424,
        "persona": "BRACCIOMONT",
        "personas": [
          "BRACCIOMONT",
          "MUZIOSFOR",
          "FRAN1SFOR",
          "NICCPICC"
        ],
        "eventoId": "LAQUILA_1424",
        "titulo": "1424: cambia una generación",
        "texto": "Muzio Attendolo muere ahogado durante la campaña y Braccio cae en la guerra de L'Aquila. El relevo pasa a hombres como Francesco Sforza y Niccolò Piccinino. El sistema sobrevive a sus fundadores porque sus compañías, discípulos y alianzas ya forman parte estable de la política italiana."
      },
      {
        "anio": 1432,
        "persona": "CARMAGNOLA",
        "personas": [
          "CARMAGNOLA",
          "FELMARVISC"
        ],
        "eventoId": "CARMAGNOLA_1432",
        "titulo": "El empleador también teme a su general",
        "texto": "Carmagnola sirve primero a Milán y después a Venecia. Sus victorias y sus contactos lo convierten en un comandante influyente, mientras el gobierno veneciano recela de sus negociaciones y de su conducta militar. En 1432 lo acusa de traición y lo ejecuta."
      },
      {
        "anio": 1438,
        "persona": "NICCPICC",
        "personas": [
          "NICCPICC",
          "FRAN1SFOR"
        ],
        "titulo": "Piccinino y Sforza: la guerra como carrera",
        "texto": "Niccolò Piccinino, heredero militar de Braccio, y Francesco Sforza compiten al servicio de potencias que cambian de aliados con rapidez. La guerra lombarda convierte sus reputaciones, tropas y contratos en recursos políticos tan importantes como un título nobiliario."
      },
      {
        "anio": 1441,
        "persona": "FRAN1SFOR",
        "personas": [
          "FRAN1SFOR",
          "BLANMARVISC",
          "FELMARVISC"
        ],
        "eventoId": "BODA_SFORZA_VISCONTI_1441",
        "titulo": "El matrimonio de Francisco y Blanca María",
        "texto": "Francisco Sforza se casa en 1441 con Blanca María Visconti, hija de Felipe María. El matrimonio enlaza al capitán con la familia ducal y refuerza sus expectativas sobre la sucesión de Milán. La defensa de ese vínculo se combina con sus ejércitos y con los acuerdos que negocia dentro del ducado."
      },
      {
        "anio": 1450,
        "persona": "FRAN1SFOR",
        "personas": [
          "FRAN1SFOR",
          "BLANMARVISC"
        ],
        "eventoId": "SFORZA_DUQUE_1450",
        "titulo": "El condotiero que se convierte en príncipe",
        "texto": "En 1450 Francisco Sforza entra en Milán y recibe el reconocimiento de la ciudad como duque. La nueva dinastía reúne sus fuerzas militares, la herencia Visconti de Blanca María y acuerdos con las élites locales. La pareja conserva servidores e instituciones del ducado y busca aliados para defender su gobierno."
      },
      {
        "anio": 1454,
        "persona": "FRAN1SFOR",
        "personas": [
          "FRAN1SFOR",
          "BARTCOLLEONI",
          "GATTAMELATA"
        ],
        "eventoId": "LODI_1454",
        "titulo": "El éxito de Sforza cambia las reglas",
        "texto": "La paz de Lodi estabiliza en 1454 las relaciones entre Milán y Venecia. Sforza sostiene su gobierno mediante alianzas, recursos fiscales y tropas al servicio del ducado. La posterior Liga Italiana reúne a los principales estados en un acuerdo de defensa que busca contener nuevas guerras y conservar el equilibrio territorial."
      },
      {
        "anio": 1474,
        "persona": "FEDMONTE",
        "personas": [
          "FEDMONTE",
          "SIGISMALAT",
          "BATTISTASFORZA"
        ],
        "titulo": "El condotiero renacentista",
        "texto": "Federico da Montefeltro combina la profesión militar con el gobierno de Urbino y un amplio mecenazgo. Sus campañas, su rivalidad con Sigismondo Pandolfo Malatesta y sus alianzas diplomáticas sostienen la posición del ducado. Los encargos artísticos y arquitectónicos hacen visible su prestigio y los recursos obtenidos al servicio de otras potencias."
      },
      {
        "anio": 1502,
        "persona": "CESARBORJA",
        "personas": [
          "CESARBORJA",
          "VITELLOZZO"
        ],
        "eventoId": "SENIGALLIA_1502",
        "titulo": "Senigallia: el príncipe contra sus capitanes",
        "texto": "Vitellozzo Vitelli y otros capitanes se rebelan contra César Borja, que amenaza su autonomía y sus territorios. El duque aparenta reconciliarse con ellos y los atrae a Senigallia en 1502. Allí detiene a los dirigentes y hace ejecutar a varios. La eliminación de sus antiguos aliados refuerza su mando sobre las fuerzas y las plazas conquistadas."
      },
      {
        "anio": 1509,
        "persona": "BARTALVIANO",
        "personas": [
          "BARTALVIANO",
          "TRIVULZIO"
        ],
        "eventoId": "AGNADELLO_1509",
        "titulo": "Las Guerras Italianas cambian la escala",
        "texto": "En Agnadello, Bartolomeo d’Alviano combate para Venecia frente a un ejército francés que emplea también a capitanes italianos como Gian Giacomo Trivulzio. Las grandes monarquías aportan contingentes de infantería y artillería y contratan a los comandantes de la península. Sus campañas se extienden por los estados italianos desde 1494."
      },
      {
        "anio": 1526,
        "persona": "GIOVBANDENERE",
        "personas": [
          "GIOVBANDENERE",
          "CATASFOR",
          "GIOVPOPOLANO"
        ],
        "eventoId": "BANDENERE_1526",
        "titulo": "Giovanni dalle Bande Nere muere en campaña",
        "texto": "Giovanni de’ Medici, hijo de Caterina Sforza y Giovanni il Popolano, dirige fuerzas que combaten en las guerras de Italia. Muere en 1526 después de ser herido por artillería. Su prestigio militar y sus vínculos familiares forman parte del patrimonio que recibe su hijo Cosme, futuro duque de Florencia."
      },
      {
        "anio": 1535,
        "persona": "FERRANTEGONZAGA",
        "personas": [
          "FERRANTEGONZAGA",
          "FRAN2GONZAGA",
          "GIOVBANDENERE"
        ],
        "titulo": "Del capitán de ventura al servidor de una monarquía",
        "texto": "Ferrante Gonzaga sirve como comandante de Carlos V y ocupa gobiernos territoriales al servicio de los Habsburgo. Sus vínculos con la corte imperial y con su familia de Mantua acompañan el mando de tropas y la administración de recursos. Las carreras de estos capitanes se desarrollan dentro de ejércitos, gobernaciones y redes de patronazgo que conectan Italia con la monarquía imperial."
      }
    ]
  },
  {
    "id": "cien-anos",
    "titulo": "La Guerra de los Cien Años",
    "subtitulo": "Una disputa dinástica que transformó Francia e Inglaterra",
    "disponible": true,
    "descripcion": "La disputa sucesoria de 1328 y los conflictos por los feudos franceses de los reyes ingleses abren una guerra de conquistas, rescates y alianzas. La recuperación francesa se afianza con Carlos VII y termina con las campañas de Normandía y Guyena.",
    "fuentes": [{"titulo":"Luxembourg · Juan el Ciego y la batalla de Crécy","url":"https://luxembourg.public.lu/en/society-and-culture/history/helm-holy-roman-empire.html"}],
    "pasos": [
      {
        "anio": 1328,
        "persona": "FEL6FRA",
        "personas": [
          "CARLOS4FRA",
          "FEL6FRA",
          "ISABFRAING",
          "EDUARDO3ING"
        ],
        "eventoId": "CRISIS_CAPETA_1328",
        "titulo": "1328: una corona sin heredero varón",
        "texto": "Carlos IV muere sin un hijo varón superviviente y se extingue la línea directa de los Capetos. Felipe de Valois recibe la corona como Felipe VI. Eduardo III de Inglaterra es nieto de Felipe IV por su madre, Isabel de Francia, y esa ascendencia sostendrá su reclamación al trono francés."
      },
      {
        "anio": 1337,
        "persona": "EDUARDO3ING",
        "personas": [
          "EDUARDO3ING",
          "FEL6FRA"
        ],
        "eventoId": "CIEN_ANOS",
        "titulo": "1337: la disputa dinástica se convierte en guerra",
        "texto": "Aquitania, los homenajes feudales y las relaciones entre Francia, Inglaterra y Escocia convierten la rivalidad en una guerra abierta. Eduardo III eleva su reclamación a la corona francesa. Las dos monarquías reúnen impuestos, ejércitos y alianzas para defender sus posiciones y conquistar territorios."
      },
      {
        "anio": 1346,
        "persona": "EDUNEGRO",
        "personas": [
          "EDUARDO3ING",
          "EDUNEGRO",
          "FEL6FRA",
          "JUAN1B",
          "CARLOS4"
        ],
        "eventoId": "CRECY_1346",
        "titulo": "Crécy: el gran golpe inglés",
        "texto": "El 26 de agosto de 1346, Eduardo III y su hijo Eduardo de Woodstock, el Príncipe Negro, derrotan al ejército de Felipe VI en Crécy. Entre los aliados franceses combate Juan de Luxemburgo, rey de Bohemia, que ha perdido la vista. Juan entra en la lucha acompañado por sus caballeros y muere en la batalla. Su hijo Carlos, elegido rey de romanos pocas semanas antes, hereda la corona bohemia. La guerra conecta así la sucesión francesa con las familias que gobiernan Europa central.\n\nLa victoria refuerza el prestigio militar de los ingleses. Eduardo III puede emprender el sitio de Calais, que caerá en 1347 y se convertirá en una cabeza de puente duradera en el continente. El cuadro de Julian Russell Story recreará siglos después el encuentro del Príncipe Negro con el cuerpo de Juan de Bohemia."
      },
      {
        "anio": 1356,
        "persona": "JUAN2FRA",
        "personas": [
          "JUAN2FRA",
          "EDUNEGRO",
          "JUANCHANDOS"
        ],
        "eventoId": "POITIERS_1356",
        "titulo": "Poitiers: un rey de Francia prisionero",
        "texto": "El Príncipe Negro y John Chandos derrotan al ejército de Juan II. El propio rey francés es capturado. La derrota es militar, pero también dinástica y fiscal: el reino debe gobernar mientras su monarca está en manos inglesas y negociar un rescate gigantesco."
      },
      {
        "anio": 1360,
        "persona": "EDUARDO3ING",
        "personas": [
          "EDUARDO3ING",
          "EDUNEGRO",
          "JUAN2FRA"
        ],
        "eventoId": "BRETIGNY_1360",
        "titulo": "Brétigny: Inglaterra parece haber ganado",
        "texto": "El tratado de Brétigny concede a Eduardo III amplios territorios en Francia y organiza el rescate de Juan II. Su aplicación deja pendientes renuncias y obligaciones feudales que seguirán enfrentando a ambos gobiernos. La financiación de la guerra y el control de las plazas recuperadas ocuparán a sus sucesores."
      },
      {
        "anio": 1370,
        "persona": "CARLOS5FRA",
        "personas": [
          "CARLOS5FRA",
          "BERTRANDGUESCLIN",
          "EDUNEGRO"
        ],
        "eventoId": "RECONQUISTA_CARLOS5_1369",
        "titulo": "Carlos V cambia la guerra",
        "texto": "Carlos V de Francia y su condestable Bertrand du Guesclin recuperan territorios mediante campañas, asedios y el desgaste de las posiciones inglesas. La cooperación con aliados y capitanes locales permite sostener las operaciones. Cuando Carlos muere en 1380, la monarquía francesa ha recobrado buena parte de las tierras cedidas después de Poitiers."
      },
      {
        "anio": 1407,
        "persona": "CARLOS6FRA",
        "personas": [
          "CARLOS6FRA",
          "JUAN1BORG",
          "LUISORLEANS",
          "FEL3BORG"
        ],
        "titulo": "Francia se rompe por dentro",
        "texto": "La enfermedad de Carlos VI abre una lucha por controlar el gobierno. Borgoñones y Armagnacs convierten la corte francesa en una guerra civil. El asesinato de Luis de Orleans en 1407 y, más tarde, el de Juan Sin Miedo en 1419 harán posible algo decisivo: que el rey de Inglaterra vuelva a intervenir en una Francia dividida."
      },
      {
        "anio": 1415,
        "persona": "ENRIQ5ING",
        "personas": [
          "ENRIQ5ING",
          "CHARLESDALBRET",
          "BOUCICAUT",
          "CARLOS6FRA"
        ],
        "eventoId": "AGINCOURT",
        "titulo": "Agincourt: Enrique V vuelve a poner Francia contra las cuerdas",
        "texto": "Enrique V invade Francia y obtiene en Agincourt una de las victorias más famosas de la guerra. Entre los mandos franceses están el condestable Carlos d'Albret y el mariscal Boucicaut. La derrota llega cuando la monarquía francesa sigue desgarrada por su conflicto interno."
      },
      {
        "anio": 1419,
        "persona": "FEL3BORG",
        "personas": [
          "JUAN1BORG",
          "FEL3BORG",
          "CARLOS7FRA",
          "ENRIQ5ING"
        ],
        "eventoId": "MONTEREAU",
        "titulo": "Montereau: Borgoña se inclina hacia Inglaterra",
        "texto": "Juan Sin Miedo es asesinado durante una entrevista con el entorno del delfín Carlos. Su hijo Felipe el Bueno hereda Borgoña y responsabiliza de la muerte de su padre al partido del delfín. Busca venganza y reparación; Enrique V le ofrece apoyo contra ese mismo adversario. La alianza anglo-borgoñona une la ofensiva inglesa con una disputa entre ramas de los Valois y proporciona a Inglaterra recursos, posiciones y aliados dentro de Francia."
      },
      {
        "anio": 1420,
        "persona": "ENRIQ5ING",
        "personas": [
          "ENRIQ5ING",
          "CATALINAVAL",
          "CARLOS6FRA",
          "CARLOS7FRA",
          "FEL3BORG"
        ],
        "eventoId": "TROYES",
        "titulo": "Troyes: un Plantagenet heredará Francia",
        "texto": "El Tratado de Troyes reconoce a Enrique V como heredero de Carlos VI y sella su matrimonio con Catalina de Valois. El delfín Carlos queda desplazado. Durante un instante parece posible una unión dinástica de Inglaterra y Francia bajo los descendientes de Enrique."
      },
      {
        "anio": 1422,
        "persona": "ENRIQ6ING",
        "personas": [
          "ENRIQ6ING",
          "JUANBEDFORD",
          "CARLOS7FRA",
          "FEL3BORG"
        ],
        "titulo": "1422: dos reyes para una Francia dividida",
        "texto": "Enrique V y Carlos VI mueren con pocas semanas de diferencia. El bebé Enrique VI es proclamado rey en el sistema anglo-francés y su tío Bedford gobierna como regente en Francia. Al sur del Loira, el delfín se mantiene como Carlos VII. La disputa sucesoria de 1328 ha producido ahora dos legitimidades rivales."
      },
      {
        "anio": 1429,
        "persona": "JUANAARCO",
        "personas": [
          "JUANAARCO",
          "CARLOS7FRA",
          "JEANDUNOIS",
          "LAHIRE",
          "JUANBEDFORD"
        ],
        "eventoId": "ORLEANS",
        "titulo": "Orleans: aparece Juana de Arco",
        "texto": "Con Orleans sitiada, Juana de Arco llega al campo de Carlos VII. Junto a comandantes como Jean de Dunois y La Hire participa en el levantamiento del sitio y en una rápida campaña por el Loira. El efecto político es tan importante como el militar: la iniciativa cambia de manos."
      },
      {
        "anio": 1429,
        "persona": "CARLOS7FRA",
        "personas": [
          "CARLOS7FRA",
          "JUANAARCO"
        ],
        "eventoId": "REIMS_1429",
        "titulo": "Reims: la guerra vuelve a ser una cuestión de legitimidad",
        "texto": "Juana impulsa la marcha de Carlos VII hacia Reims, lugar tradicional de coronación de los reyes franceses. La ceremonia reúne la unción religiosa, el reconocimiento público y los apoyos obtenidos durante la campaña del Loira. Carlos puede sostener con esos recursos su rivalidad con Enrique VI y con el gobierno inglés establecido en el norte."
      },
      {
        "anio": 1431,
        "persona": "JUANAARCO",
        "personas": [
          "JUANAARCO",
          "FEL3BORG",
          "JUANBEDFORD",
          "CARLOS7FRA"
        ],
        "eventoId": "CAPTURA_JUANA_1430",
        "titulo": "El proceso y la ejecución de Juana",
        "texto": "Juana es capturada por los borgoñones en 1430, entregada a los ingleses y ejecutada en Rouen en 1431 tras un proceso eclesiástico. Carlos VII conserva los apoyos reunidos durante la campaña y reconstruye los recursos de su monarquía. La guerra continúa mediante asedios, acuerdos y disputas por la obediencia de ciudades y señores."
      },
      {
        "anio": 1435,
        "persona": "FEL3BORG",
        "personas": [
          "FEL3BORG",
          "CARLOS7FRA",
          "JUANBEDFORD"
        ],
        "eventoId": "ARRAS_1435",
        "titulo": "Arras: Inglaterra pierde a Borgoña",
        "texto": "Felipe el Bueno se reconcilia con Carlos VII mediante el tratado de Arras. La reparación del asesinato de Juan Sin Miedo y las concesiones territoriales permiten al duque cerrar la venganza familiar y proteger los intereses de sus dominios. Carlos VII obtiene la ruptura de la alianza anglo-borgoñona: Inglaterra pierde un apoyo esencial para conservar sus posiciones en Francia. Poco después muere Bedford, que había sostenido el gobierno inglés durante la minoría de Enrique VI. La doble pérdida dificulta coordinar la defensa de los territorios conquistados."
      },
      {
        "anio": 1450,
        "persona": "ARTURO3BRET",
        "personas": [
          "CARLOS7FRA",
          "ARTURO3BRET",
          "JEANBUREAU"
        ],
        "eventoId": "FORMIGNY_1450",
        "titulo": "Una monarquía francesa distinta recupera Normandía",
        "texto": "Francia ya no depende únicamente de la nobleza convocada para una campaña. Reformas fiscales, compañías permanentes y una artillería cada vez más importante permiten a Carlos VII sostener la guerra de otra manera. Formigny acelera la recuperación de Normandía."
      },
      {
        "anio": 1453,
        "persona": "JUANTALBOT",
        "personas": [
          "JUANTALBOT",
          "JEANBUREAU",
          "CARLOS7FRA",
          "ENRIQ6ING"
        ],
        "eventoId": "CASTILLON_1453",
        "titulo": "Castillon: el final convencional de 116 años de guerra",
        "texto": "John Talbot intenta recuperar la situación inglesa en Guyena y muere en Castillon frente a un ejército francés apoyado por una poderosa artillería organizada por los hermanos Bureau. Inglaterra conserva Calais, pero pierde casi todas sus posesiones francesas. La guerra que empezó por feudos y derechos dinásticos termina dejando una monarquía francesa mucho más fuerte y una Inglaterra que pronto se hundirá en la Guerra de las Dos Rosas."
      }
    ]
  },
  {
    "id": "gioconda",
    "titulo": "En busca de la Gioconda",
    "subtitulo": "Un viaje por la vida de Leonardo y las mujeres detrás del enigma",
    "disponible": true,
    "descripcion": "Los encargos de Leonardo en Milán, Florencia y Francia permiten seguir la trayectoria de sus retratos y la identificación de Lisa Gherardini.",
    "pasos": [
      {
        "anio": 1482,
        "persona": "LEONARDODAVINCI",
        "personas": [
          "LEONARDODAVINCI",
          "LUDOVSFOR"
        ],
        "eventoId": "LEONARDO_MILAN_1482",
        "titulo": "Milán: Leonardo entra en una corte de imágenes y poder",
        "texto": "Leonardo deja Florencia y entra al servicio de Ludovico Sforza en Milán. Trabaja en pinturas, máquinas, fiestas, fortificaciones y proyectos monumentales. Los encargos de la corte lo ponen en contacto con modelos y mecenas interesados en representar su rango. Sus retratos exploran el gesto, la mirada y la relación entre la figura y el espacio que la rodea."
      },
      {
        "anio": 1490,
        "persona": "CECIGALL",
        "personas": [
          "LEONARDODAVINCI",
          "CECIGALL",
          "LUDOVSFOR"
        ],
        "eventoId": "DAMA_ARMINO_1490",
        "titulo": "La Dama del armiño: Cecilia Gallerani",
        "texto": "Cecilia Gallerani, joven culta de la corte y amante de Ludovico Sforza, posa para Leonardo hacia 1490. La identificación de la Dama del armiño con Cecilia está sólidamente establecida. La figura gira el rostro y sostiene al animal en una composición que combina la representación cortesana con la impresión de un movimiento interrumpido."
      },
      {
        "anio": 1499,
        "persona": "ISABELLAESTE",
        "personas": [
          "LEONARDODAVINCI",
          "ISABELLAESTE",
          "LUDOVSFOR"
        ],
        "titulo": "Mantua: Isabella d'Este quiere un Leonardo",
        "texto": "Cuando los franceses derriban el poder de Ludovico, Leonardo abandona Milán. En Mantua retrata sobre papel a Isabella d'Este. El dibujo se conserva y demuestra una relación artística directa entre ambos. Precisamente por esa cercanía y por su enorme prestigio, Isabella ha aparecido en algunas teorías sobre la Gioconda, aunque el retrato del Louvre apunta en otra dirección."
      },
      {
        "anio": 1500,
        "persona": "CATASFOR",
        "personas": [
          "LEONARDODAVINCI",
          "CATASFOR",
          "CESARBORJA"
        ],
        "titulo": "La Italia de Caterina Sforza",
        "texto": "Leonardo recorre una Italia convulsa en la que las mismas familias aparecen una y otra vez alrededor del arte y de la guerra. Caterina Sforza, señora de Forlì e hija de Galeazzo Maria, también ha sido propuesta como identidad del retrato. La relación de Leonardo con ese entorno ha sustentado la propuesta de Caterina como modelo, aunque su identificación carece de apoyo documental directo."
      },
      {
        "anio": 1502,
        "persona": "CESARBORJA",
        "personas": [
          "LEONARDODAVINCI",
          "CESARBORJA"
        ],
        "eventoId": "LEONARDO_BORJA_1502",
        "titulo": "Con César Borja: Leonardo, ingeniero y cartógrafo",
        "texto": "Durante unos meses Leonardo trabaja para César Borja como ingeniero militar. Recorre fortalezas y ciudades, estudia ríos, caminos y defensas y elabora planos para el servicio del duque. La observación del terreno y la representación precisa de distancias, recorridos y construcciones ocupan un lugar central en esos trabajos."
      },
      {
        "anio": 1503,
        "persona": "LISAGHERARDINI",
        "personas": [
          "LEONARDODAVINCI",
          "LISAGHERARDINI",
          "FRANCESCOGIOCONDO"
        ],
        "eventoId": "GIOCONDA_1503",
        "titulo": "Lisa Gherardini y el encargo florentino",
        "texto": "Leonardo comienza en Florencia el retrato de Lisa Gherardini, esposa del mercader Francesco del Giocondo, hacia 1503. El apellido de la familia da nombre a la Gioconda. La anotación de Agostino Vespucci de octubre de ese año documenta el trabajo sobre Lisa. El Louvre acepta esta identificación, apoyada también en la tradición textual sobre el cuadro."
      },
      {
        "anio": 1504,
        "persona": "ISABNAP",
        "personas": [
          "ISABNAP",
          "COSTANZADAVALOS",
          "BIANSFOR",
          "CATASFOR",
          "ISABELLAESTE",
          "LISAGHERARDINI"
        ],
        "titulo": "Las propuestas de otras modelos",
        "texto": "La actividad de Leonardo entre varias cortes y la dispersión de noticias sobre sus obras han dado lugar a propuestas de otras modelos. Isabel de Aragón, Costanza d’Avalos, Bianca Giovanna Sforza, Caterina Sforza e Isabella d’Este aparecen en esas hipótesis. Sus vínculos con los lugares y las personas de la trayectoria del artista han sostenido las propuestas. La documentación que identifica el trabajo sobre Lisa en 1503 sigue siendo la base de la atribución aceptada por el Louvre."
      },
      {
        "anio": 1506,
        "persona": "CHARLES2AMBOISE",
        "personas": [
          "LEONARDODAVINCI",
          "CHARLES2AMBOISE"
        ],
        "eventoId": "LEONARDO_MILAN_1506",
        "titulo": "Leonardo vuelve a Milán, pero el retrato viaja con él",
        "texto": "Leonardo regresa a un Milán controlado por Francia y encuentra un protector en Charles II d’Amboise. Conserva la Gioconda y continúa trabajando en ella durante años. Los desplazamientos del artista llevan consigo la pintura y permiten que su elaboración se prolongue entre distintas etapas de su vida."
      },
      {
        "anio": 1513,
        "persona": "GIULIANOMEDICI",
        "personas": [
          "LEONARDODAVINCI",
          "GIULIANOMEDICI",
          "PAPA_LEON10"
        ],
        "eventoId": "LEONARDO_ROMA_1513",
        "titulo": "Roma: una última pista italiana",
        "texto": "Leonardo se instala en Roma bajo la protección de Giuliano de' Medici, hermano de León X. Un testimonio posterior hablará de un retrato de una dama florentina realizado a petición de Giuliano. El Louvre interpreta la noticia como una posible confusión del testigo entre distintas obras de Leonardo y mantiene la identificación de Lisa Gherardini."
      },
      {
        "anio": 1516,
        "persona": "FRAN1FRA",
        "personas": [
          "LEONARDODAVINCI",
          "FRAN1FRA",
          "FRANCESCOMELZI"
        ],
        "eventoId": "LEONARDO_FRANCIA_1516",
        "titulo": "Francia: el cuadro abandona Italia con Leonardo",
        "texto": "Francisco I llama a Leonardo a Francia. El artista cruza los Alpes acompañado por Francesco Melzi y lleva varias pinturas en las que todavía trabaja, entre ellas la Gioconda. La protección del rey le proporciona residencia y medios para sus últimos proyectos. El cuadro permanece en Francia y acaba incorporándose a la colección real."
      },
      {
        "anio": 1519,
        "persona": "LEONARDODAVINCI",
        "personas": [
          "LEONARDODAVINCI",
          "LISAGHERARDINI",
          "CECIGALL",
          "ISABELLAESTE",
          "FRAN1FRA"
        ],
        "eventoId": "LEONARDO_MUERTE_1519",
        "titulo": "Los últimos años y la colección francesa",
        "texto": "Leonardo muere en Francia en 1519. La Gioconda conserva el resultado de años de trabajo sobre la figura, la expresión y el paisaje. Su paso a las colecciones francesas da continuidad a una obra que el artista había llevado entre varias cortes. El Louvre la identifica como el retrato de Lisa Gherardini, esposa de Francesco del Giocondo, y estudia su ejecución prolongada y su posterior historia material."
      }
    ]
  },
  {
    "id": "revolucion-protestante",
    "titulo": "La Reforma protestante",
    "subtitulo": "Humanismo, Reforma, política imperial y la respuesta de Trento",
    "disponible": true,
    "descripcion": "Humanistas, teólogos, príncipes y reformadores transforman la vida religiosa europea en el siglo XVI. La ruptura con Roma, las nuevas iglesias y las reformas católicas enfrentan doctrinas, jurisdicciones y proyectos de gobierno.",
    "pasos": [
      {
        "anio": 1516,
        "persona": "ERASMOROT",
        "personas": [
          "ERASMOROT"
        ],
        "eventoId": "ERASMO_1516",
        "titulo": "Antes de Lutero: reformar mediante el saber",
        "texto": "Erasmo de Róterdam promueve el estudio de las fuentes cristianas y la renovación moral y educativa de la Iglesia. Su edición del Nuevo Testamento en griego y latín de 1516 permite comparar textos y traducciones. Su trabajo circula entre humanistas, eclesiásticos y futuros reformadores, mientras él mantiene su pertenencia a la Iglesia católica."
      },
      {
        "anio": 1517,
        "persona": "LUTERO",
        "personas": [
          "LUTERO",
          "TETZEL",
          "PAPA_LEON10",
          "FRED3SAX"
        ],
        "eventoId": "LUTERO_1517",
        "titulo": "1517: una controversia local encuentra una imprenta",
        "texto": "La predicación de indulgencias asociada a Johann Tetzel provoca la protesta académica de Martín Lutero. Lo que podría haber sido una disputa universitaria circula con extraordinaria rapidez. León X ve un problema de obediencia; Lutero empieza pensando en un problema de penitencia y acaba cuestionando la forma misma en que se define la autoridad cristiana."
      },
      {
        "anio": 1519,
        "persona": "JOHANNECK",
        "personas": [
          "JOHANNECK",
          "LUTERO",
          "MELANCHTHON"
        ],
        "eventoId": "LEIPZIG_1519",
        "titulo": "Leipzig: la discusión ya no trata solo de indulgencias",
        "texto": "Johann Eck obliga a Lutero a llevar sus argumentos hasta el fondo. Si papas y concilios pueden equivocarse, ¿dónde descansa la autoridad final? La respuesta de Lutero se desplaza hacia la Escritura. Alrededor de él, jóvenes humanistas como Felipe Melanchthon convierten la protesta en un programa intelectual cada vez más coherente."
      },
      {
        "anio": 1521,
        "persona": "CARLOS5",
        "personas": [
          "CARLOS5",
          "LUTERO",
          "FRED3SAX"
        ],
        "eventoId": "WORMS_1521",
        "titulo": "Worms: el teólogo se convierte en problema imperial",
        "texto": "Carlos V debe negociar con los príncipes y las instituciones del Imperio para afrontar la disputa religiosa. Lutero se niega a retractarse en Worms y Federico el Sabio lo protege en Wartburg. La jurisdicción del príncipe permite mantenerlo fuera del alcance de sus perseguidores y facilita la continuidad de su trabajo teológico."
      },
      {
        "anio": 1523,
        "persona": "ZWINGLI",
        "personas": [
          "ZWINGLI",
          "LUTERO"
        ],
        "eventoId": "ZURICH_1523",
        "titulo": "Las distintas corrientes de la Reforma",
        "texto": "En Zúrich, Ulrico Zuinglio desarrolla un programa reformador independiente. Coincide con Lutero en romper con numerosos elementos de la tradición medieval, pero discrepa en cuestiones centrales como la Eucaristía. Las corrientes protestantes desarrollan doctrinas y formas de organización diferentes."
      },
      {
        "anio": 1529,
        "persona": "JUANSAX",
        "personas": [
          "JUANSAX",
          "FELIPEHESSE",
          "CARLOS5"
        ],
        "eventoId": "SPEYER_1529",
        "titulo": "De una protesta política nace un nombre",
        "texto": "Cuando la Dieta de Espira intenta limitar la expansión de la Reforma, varios príncipes y ciudades protestan formalmente. Juan de Sajonia y Felipe de Hesse representan una realidad decisiva: las nuevas confesiones sobreviven porque existen poderes territoriales dispuestos a protegerlas."
      },
      {
        "anio": 1530,
        "persona": "MELANCHTHON",
        "personas": [
          "MELANCHTHON",
          "CARLOS5",
          "JUANSAX",
          "FELIPEHESSE"
        ],
        "eventoId": "CONFESION_AUGSBURGO_1530",
        "titulo": "Augsburgo: la Reforma escribe quién es",
        "texto": "Melanchthon presenta la Confesión de Augsburgo ante Carlos V. El documento expone sistemáticamente la fe luterana y señala los puntos compartidos con la tradición cristiana. Los príncipes y las ciudades que lo respaldan dan una representación política común a sus iglesias y negocian su reconocimiento dentro del Imperio."
      },
      {
        "anio": 1534,
        "persona": "ENRIQ8ING",
        "personas": [
          "ENRIQ8ING",
          "CATARAG",
          "ANABOLENA",
          "THOMASCROMWELL",
          "THOMASCRANMER",
          "TOMASMORO"
        ],
        "eventoId": "SUPREMACIA_1534",
        "titulo": "Inglaterra: una Reforma que empieza por la corona",
        "texto": "El problema matrimonial de Enrique VIII con Catalina de Aragón desemboca en una ruptura jurisdiccional con Roma. Thomas Cromwell y Thomas Cranmer construyen el nuevo orden; Tomás Moro se niega a reconocer la supremacía religiosa del rey y es ejecutado. Inglaterra entra en la Reforma por una puerta distinta a Wittenberg."
      },
      {
        "anio": 1536,
        "persona": "CALVINO",
        "personas": [
          "CALVINO",
          "ZWINGLI",
          "LUTERO"
        ],
        "eventoId": "CALVINO_1536",
        "titulo": "Calvino: la segunda generación organiza una revolución",
        "texto": "Juan Calvino publica la primera edición de la Institución de la religión cristiana. Su obra sistematiza una tradición reformada que no es luterana y que acabará proyectándose desde Ginebra hacia Francia, los Países Bajos, Escocia y otros territorios."
      },
      {
        "anio": 1540,
        "persona": "IGNACIOLOYOLA",
        "personas": [
          "IGNACIOLOYOLA",
          "DIEGOLAIN",
          "PAPA_PAULO3"
        ],
        "eventoId": "JESUITAS_1540",
        "titulo": "La Iglesia católica también está cambiando",
        "texto": "Paulo III aprueba la Compañía de Jesús, fundada por Ignacio de Loyola y sus compañeros. La reforma católica reúne la respuesta a Lutero y corrientes internas de educación, disciplina y renovación espiritual."
      },
      {
        "anio": 1545,
        "persona": "PAPA_PAULO3",
        "personas": [
          "PAPA_PAULO3",
          "SERIPANDO",
          "DOMINGOSOTO",
          "DIEGOLAIN",
          "ALFONSOSALMERON"
        ],
        "eventoId": "TRENTO_1545",
        "titulo": "Trento: responder, reformar y definir",
        "texto": "El Concilio de Trento se abre bajo Paulo III. Girolamo Seripando, Domingo de Soto, Diego Laínez, Alfonso Salmerón y muchos otros discuten cuestiones que la Reforma ha vuelto imposibles de aplazar: justificación, sacramentos, autoridad, formación del clero y disciplina eclesiástica."
      },
      {
        "anio": 1547,
        "persona": "JUANFED1SAX",
        "personas": [
          "CARLOS5",
          "JUANFED1SAX",
          "FELIPEHESSE"
        ],
        "eventoId": "MUHLBERG_1547",
        "titulo": "Mühlberg: victoria militar y conflicto religioso",
        "texto": "Carlos V derrota a la Liga de Esmalcalda en 1547 y captura a Juan Federico de Sajonia y Felipe de Hesse. La victoria refuerza su posición frente a los príncipes, pero las iglesias reformadas conservan sus instituciones y apoyos sociales. Sus intentos de establecer un acuerdo religioso provocan nuevas resistencias y negociaciones entre los estados del Imperio."
      },
      {
        "anio": 1555,
        "persona": "FERN1EMP",
        "personas": [
          "CARLOS5",
          "FERN1EMP",
          "JUANFED1SAX",
          "FELIPEHESSE"
        ],
        "eventoId": "AUGSBURGO_1555",
        "titulo": "Augsburgo reconoce dos confesiones",
        "texto": "Fernando negocia en nombre de Carlos una paz que reconoce legalmente el luteranismo junto al catolicismo en el marco imperial. Los gobernantes territoriales obtienen facultades para ordenar la confesión de sus dominios y se regulan condiciones para la emigración religiosa. Las comunidades reformadas ajenas a la Confesión de Augsburgo quedan fuera del reconocimiento. El acuerdo permite una convivencia jurídica entre dos confesiones y deja cuestiones que volverán a provocar conflictos."
      },
      {
        "anio": 1559,
        "persona": "ISABEL1ING",
        "personas": [
          "ENRIQ8ING",
          "EDUARDO6ING",
          "MARIA1ING",
          "ISABEL1ING",
          "THOMASCRANMER"
        ],
        "eventoId": "ELIZABETH_SETTLEMENT_1559",
        "titulo": "Inglaterra después de tres cambios de rumbo",
        "texto": "Tras Enrique VIII, el protestantismo avanza con Eduardo VI y retrocede bajo María I. Isabel I establece en 1559 un nuevo equilibrio eclesiástico separado de Roma. La Reforma inglesa deja de ser únicamente la decisión matrimonial de Enrique y se convierte en una identidad confesional duradera."
      },
      {
        "anio": 1563,
        "persona": "GIOVANNIMORONE",
        "personas": [
          "PAPA_PIO4",
          "GIOVANNIMORONE",
          "SERIPANDO",
          "DIEGOLAIN",
          "ALFONSOSALMERON"
        ],
        "eventoId": "TRENTO_CIERRE_1563",
        "titulo": "Trento termina; la Reforma continúa",
        "texto": "En la fase final, Giovanni Morone ayuda a sacar al concilio de una grave crisis y Pío IV confirma sus decretos. La Iglesia católica sale de Trento más definida doctrinalmente y con un programa de reforma institucional. Europa ya no volverá a la unidad religiosa de 1500: del conflicto han nacido varias Europas cristianas que seguirán compitiendo durante generaciones."
      }
    ]
  },
  {
    "id": "favoritos-maquiavelo",
    "titulo": "Los favoritos de Maquiavelo",
    "subtitulo": "Modelos, contraejemplos y lecciones de poder en El príncipe",
    "disponible": true,
    "descripcion": "Maquiavelo analiza las decisiones de gobernantes y contemporáneos en El príncipe. La conquista, las alianzas, las armas y la reputación aparecen en su estudio de la adquisición y conservación del poder.",
    "pasos": [
      {
        "anio": 1450,
        "persona": "FRAN1SFOR",
        "personas": [
          "NICCOLOMACHIAVELLI",
          "FRAN1SFOR",
          "BLANMARVISC"
        ],
        "eventoId": "SFORZA_DUQUE_1450",
        "titulo": "Francesco Sforza: hacerse príncipe con armas propias",
        "texto": "Maquiavelo necesita ejemplos de hombres que hayan llegado al poder sin heredarlo. Francesco Sforza le ofrece uno excepcional: un condotiero que convierte capacidad militar, alianzas y matrimonio en un ducado. En El príncipe aparece como contraste con quienes deben su ascenso sobre todo a la fortuna ajena."
      },
      {
        "anio": 1492,
        "persona": "RODRIGOBORJA",
        "personas": [
          "NICCOLOMACHIAVELLI",
          "RODRIGOBORJA",
          "CESARBORJA"
        ],
        "eventoId": "ALEJANDRO6_1492",
        "titulo": "Alejandro VI: promesas, apariencia y oportunidad",
        "texto": "Rodrigo Borja llega al papado como Alejandro VI y convierte la política familiar en política territorial. Maquiavelo estudia su capacidad para prometer, negociar y cambiar de posición, y examina el papel de la reputación y el engaño en el ejercicio del poder."
      },
      {
        "anio": 1498,
        "persona": "NICCOLOMACHIAVELLI",
        "personas": [
          "NICCOLOMACHIAVELLI",
          "PIEROSODERINI"
        ],
        "titulo": "Maquiavelo entra en el laboratorio del poder",
        "texto": "En 1498 Nicolás Maquiavelo entra al servicio de la república de Florencia. Durante los años siguientes viaja, negocia y observa de cerca a reyes, papas, capitanes y señores italianos. El príncipe nace de esa experiencia: Maquiavelo estudia a gobernantes que conoció o cuyas decisiones pudo seguir de cerca."
      },
      {
        "anio": 1499,
        "persona": "CATASFOR",
        "personas": [
          "NICCOLOMACHIAVELLI",
          "CATASFOR",
          "CESARBORJA"
        ],
        "eventoId": "MACHIAVELLI_FORLI_1499",
        "titulo": "Caterina Sforza: una fortaleza no basta",
        "texto": "Maquiavelo negocia personalmente con Caterina Sforza en Forlì. Poco después César Borja conquista sus dominios. Años más tarde, al discutir si un príncipe debe confiar en fortalezas, Maquiavelo recuerda la experiencia de Forlì: una roca formidable puede ser útil, pero no sustituye la relación política con quienes viven fuera de sus muros."
      },
      {
        "anio": 1500,
        "persona": "LUIS12FRA",
        "personas": [
          "NICCOLOMACHIAVELLI",
          "LUIS12FRA",
          "LUDOVSFOR"
        ],
        "titulo": "Luis XII: un manual de cómo perder Italia",
        "texto": "El rey de Francia conquista Milán, interviene en Nápoles y parece dominar el tablero italiano. Para Maquiavelo, precisamente por eso resulta tan útil como contraejemplo: sus alianzas y decisiones muestran cómo un conquistador puede debilitar a sus apoyos, fortalecer a rivales y crear las condiciones de su propia expulsión."
      },
      {
        "anio": 1502,
        "persona": "CESARBORJA",
        "personas": [
          "NICCOLOMACHIAVELLI",
          "CESARBORJA",
          "RODRIGOBORJA",
          "VITELLOZZO"
        ],
        "eventoId": "SENIGALLIA_1502",
        "titulo": "César Borja: el príncipe que casi lo consiguió",
        "texto": "César Borja es el gran caso práctico de la obra. Maquiavelo lo observa durante su expansión por Romaña y presencia el desenlace de Senigallia, donde el duque atrae y elimina a capitanes rebeldes. Borja parece construir orden, armas propias y obediencia; su derrumbe tras la muerte de Alejandro VI sirve, al mismo tiempo, para estudiar cuánto puede hacer la virtù frente a una fortuna adversa."
      },
      {
        "anio": 1506,
        "persona": "PAPA_JULIO2",
        "personas": [
          "NICCOLOMACHIAVELLI",
          "PAPA_JULIO2",
          "CESARBORJA"
        ],
        "eventoId": "JULIO2_1503",
        "titulo": "Julio II: cuando la audacia coincide con los tiempos",
        "texto": "Julio II actúa con una impetuosidad que a menudo desconcierta a aliados y enemigos. Maquiavelo lo utiliza para explicar una de sus ideas más famosas: un temperamento político funciona mientras encaja con las circunstancias. La audacia de Julio triunfa porque su tiempo la favorece; en otro contexto, la misma conducta podría haberlo destruido."
      },
      {
        "anio": 1512,
        "persona": "FERN2ARAG",
        "personas": [
          "NICCOLOMACHIAVELLI",
          "FERN2ARAG",
          "ISAB1CAST"
        ],
        "titulo": "Fernando el Católico: fabricar una reputación",
        "texto": "Granada, el Mediterráneo, Italia y Navarra permiten a Fernando encadenar empresas que mantienen a sus súbditos y rivales pendientes de la siguiente iniciativa. En El príncipe es el ejemplo contemporáneo de cómo las grandes acciones, la continuidad de los proyectos y una imagen cuidadosamente construida pueden convertir la reputación en un instrumento de gobierno."
      },
      {
        "anio": 1516,
        "persona": "LORENZO2MEDICI",
        "personas": [
          "NICCOLOMACHIAVELLI",
          "GIULIANOMEDICI",
          "LORENZO2MEDICI",
          "CATAMEDICI",
          "PIEROLORENZOMEDICI"
        ],
        "eventoId": "PRINCIPE_DEDICACION_1516",
        "titulo": "Lorenzo de’ Medici: la dedicatoria de El príncipe",
        "texto": "El príncipe había sido pensado inicialmente para Giuliano de’ Medici; la dedicatoria final se dirige a Lorenzo II. Maquiavelo le ofrece un análisis de la adquisición y conservación del poder a partir de casos como Sforza, los Borja, los reyes franceses, el papado y Fernando el Católico. El tratado circula más allá del contexto político en el que su autor buscaba recuperar un lugar en el gobierno florentino."
      }
    ]
  },
  {
    "id": "republica-nobles",
    "titulo": "La República de los nobles",
    "subtitulo": "Cómo Polonia convirtió una monarquía hereditaria en una corona elegida.",
    "disponible": true,
    "descripcion": "Los Jagellón, las elecciones internacionales y las reformas de 1791 transforman el gobierno de Polonia-Lituania. Reyes, magnates y asambleas negocian leyes, impuestos y sucesiones en una monarquía sostenida por los privilegios nobiliarios.",
    "pasos": [
      {
        "anio": 1506,
        "persona": "SEGIS1JAG",
        "personas": [
          "SEGIS1JAG",
          "ALEJANDRO1POL",
          "CASI4"
        ],
        "titulo": "Los Jagellón negocian el reconocimiento de sus herederos",
        "texto": "Segismundo el Viejo sucede a su hermano Alejandro en 1506. La continuidad Jagellón se apoya en acuerdos con la nobleza, que vincula el reconocimiento de los herederos a sus privilegios. Los derechos de las asambleas y la negociación con los grandes condicionan la legislación, los impuestos y las decisiones dinásticas."
      },
      {
        "anio": 1569,
        "persona": "SEGIS2JAG",
        "personas": [
          "SEGIS2JAG",
          "ANAJAG",
          "CATALINAJAG"
        ],
        "eventoId": "LUBLIN_1569",
        "titulo": "Lublin: la unión deja de depender de una familia",
        "texto": "Segismundo II Augusto carece de descendencia. La Unión de Lublin estrecha en 1569 la relación entre Polonia y Lituania y establece la elección común del soberano. El Sejm compartido articula la participación de la nobleza, mientras cada territorio conserva instituciones propias. La siguiente sucesión tendrá que reunir los apoyos de ambas partes de la República."
      },
      {
        "anio": 1573,
        "persona": "ENRIQ3FRA",
        "personas": [
          "ENRIQ3FRA",
          "ANAJAG"
        ],
        "eventoId": "ELECCION_1573",
        "titulo": "Enrique de Valois gana la elección",
        "texto": "La elección de 1573 favorece a Enrique de Valois, hermano del rey de Francia. Su candidatura reúne apoyos nobiliarios y diplomáticos suficientes para obtener la corona. Los electores condicionan su reconocimiento al juramento de las garantías de la República y a los compromisos negociados con el candidato. Enrique es coronado en Cracovia en 1574."
      },
      {
        "anio": 1576,
        "persona": "ESTEBANBATHORY",
        "personas": [
          "ANAJAG",
          "ESTEBANBATHORY",
          "ENRIQ3FRA"
        ],
        "eventoId": "BATHORY_1576",
        "titulo": "Una reina Jagellón y un príncipe de Transilvania",
        "texto": "Enrique abandona Polonia para convertirse en rey de Francia. Ana Jagellón es elegida y se casa con Esteban Báthory, príncipe de Transilvania, que gobierna junto a ella. La ascendencia de Ana y los apoyos electorales del matrimonio sostienen una nueva solución sucesoria."
      },
      {
        "anio": 1587,
        "persona": "SEGIS3VASA",
        "personas": [
          "SEGIS3VASA",
          "CATALINAJAG",
          "JUAN3SUECIA"
        ],
        "eventoId": "VASA_POLONIA_1587",
        "titulo": "La elección vuelve a fabricar una dinastía",
        "texto": "Segismundo III Vasa es nieto de Segismundo el Viejo por su madre Catalina Jagellón y heredero de Suecia por su padre. Su elección reúne la ascendencia de la antigua casa con una nueva candidatura. Después de él, los electores escogerán a sus hijos Ladislao y Juan Casimiro, negociando en cada sucesión los compromisos del rey con la República."
      },
      {
        "anio": 1632,
        "persona": "WLAD4VASA",
        "personas": [
          "SEGIS3VASA",
          "WLAD4VASA",
          "JUAN2CASIVASA"
        ],
        "titulo": "Ladislao IV: una sucesión que parece hereditaria",
        "texto": "A la muerte de Segismundo III, la nobleza elige a su hijo Ladislao IV en 1632. Los electores aceptan la continuidad de la familia y negocian compromisos antes de reconocer al nuevo rey. La sucesión conserva los procedimientos y las garantías de la monarquía electiva."
      },
      {
        "anio": 1668,
        "persona": "JUAN2CASIVASA",
        "personas": [
          "JUAN2CASIVASA",
          "MIGUELKORYBUT",
          "LUISAMARIAGONZAGA"
        ],
        "eventoId": "ABDICACION_1668",
        "titulo": "La dinastía Vasa se rompe por una abdicación",
        "texto": "Juan II Casimiro, hermano de Ladislao, afronta rebeliones, invasiones suecas y una prolongada crisis política. Abdica en 1668. La elección de 1669 lleva al trono a Miguel Korybut Wiśniowiecki, miembro de la nobleza de la República. Los partidarios de distintas candidaturas buscan apoyos entre los electores y las potencias vecinas."
      },
      {
        "anio": 1683,
        "persona": "JUAN3SOBIESKI",
        "personas": [
          "JUAN3SOBIESKI",
          "MARIAKAZIMIERA",
          "MIGUELKORYBUT"
        ],
        "eventoId": "VIENA_1683",
        "titulo": "Sobieski: un rey elegido que salva Viena",
        "texto": "Juan Sobieski obtiene la corona por elección. En 1683 dirige el ejército de socorro de Viena y gana prestigio entre las cortes europeas. Su familia busca convertir esos apoyos y sus alianzas matrimoniales en una base para la siguiente sucesión. Después de su muerte, las candidaturas de sus descendientes compiten con príncipes respaldados por otras potencias."
      },
      {
        "anio": 1697,
        "persona": "AUGUST2SAXPOL",
        "personas": [
          "AUGUST2SAXPOL",
          "CHRISTIANEEBERHARDINE",
          "JUAN3SOBIESKI"
        ],
        "eventoId": "WETTIN_POLONIA_1697",
        "titulo": "Un elector sajón compra, negocia y conquista una elección",
        "texto": "Federico Augusto de Sajonia se convierte al catolicismo y es elegido como Augusto II. El resultado une personalmente Sajonia y la Mancomunidad. La corona polaca vuelve a ser un premio de primer orden para las casas europeas, pero también una puerta por la que las potencias vecinas pueden intervenir en la política interna."
      },
      {
        "anio": 1733,
        "persona": "STAN1LESZ",
        "personas": [
          "STAN1LESZ",
          "AUGUST3SAXPOL",
          "AUGUST2SAXPOL",
          "MARIALESZCZ"
        ],
        "eventoId": "DOBLE_ELECCION_1733",
        "titulo": "Dos reyes elegidos, una guerra europea",
        "texto": "A la muerte de Augusto II, Estanislao Leszczyński y Augusto III reciben apoyos rivales. Francia favorece al primero; Rusia y Austria sostienen al segundo. Los ejércitos intervienen para imponer a sus candidatos y la disputa se extiende a otros escenarios europeos."
      },
      {
        "anio": 1764,
        "persona": "STAN2PONIAT",
        "personas": [
          "STAN2PONIAT",
          "CATHERINE2RUS",
          "FREDWIL2PRU"
        ],
        "eventoId": "PONIATOWSKI_1764",
        "titulo": "El último rey intenta reformar la República",
        "texto": "Estanislao Augusto Poniatowski es elegido bajo una fuerte presión rusa. El rey y parte de las élites promueven cambios en la administración, la educación y las instituciones de la República. Las propuestas enfrentan intereses nobiliarios, proyectos de reforma e intervenciones de las potencias vecinas."
      },
      {
        "anio": 1791,
        "persona": "STAN2PONIAT",
        "personas": [
          "STAN2PONIAT",
          "FREDAUGUST3SAX"
        ],
        "eventoId": "CONSTITUCION_1791",
        "titulo": "La República intenta abolir la corona electiva",
        "texto": "La Constitución del 3 de Mayo elimina el liberum veto y prevé una sucesión hereditaria vinculada a la casa de Sajonia. Los reformadores refuerzan los instrumentos de gobierno común y cambian las condiciones de transmisión de la corona. La reforma provoca la oposición de grupos nobiliarios y altera los intereses de las potencias que intervienen en la República."
      },
      {
        "anio": 1795,
        "persona": "STAN2PONIAT",
        "personas": [
          "STAN2PONIAT",
          "CATHERINE2RUS",
          "FREDWIL2PRU"
        ],
        "eventoId": "FIN_POLONIA_1795",
        "titulo": "La tercera partición y la abdicación",
        "texto": "La tercera partición de 1795 extingue la Mancomunidad y Estanislao Augusto abdica. Rusia, Prusia y Austria se reparten los territorios restantes e incorporan sus habitantes a otros gobiernos. Las instituciones de la República pierden la capacidad de ejercer una soberanía común."
      }
    ]
  },
  {
    "id": "corona-dos-credos",
    "titulo": "Una corona entre dos credos",
    "subtitulo": "Catalina de Médici, los hugonotes y la Liga Católica",
    "disponible": true,
    "descripcion": "Francia pasa de una sucesión aparentemente segura a cuatro décadas de guerras civiles religiosas. Catalina de Médici intenta conservar la monarquía entre Borbones hugonotes y Guisa católicos hasta que la extinción de los Valois entrega la corona al protestante Enrique de Navarra.",
    "pasos": [
      {
        "anio": 1559,
        "persona": "CATAMEDICI",
        "personas": [
          "ENRIQ2FRA",
          "FRANC2FRA",
          "CATAMEDICI",
          "FRAN1GUISA"
        ],
        "eventoId": "MUERTE_ENRIQUE2_1559",
        "titulo": "Una muerte cambia el equilibrio de Francia",
        "texto": "Enrique II muere después de un accidente en un torneo. Su hijo Francisco II es joven, está casado con María Estuardo y depende políticamente de los Guisa, tíos de la reina. Catalina de Médici pasa de esposa del rey a madre de una dinastía vulnerable."
      },
      {
        "anio": 1560,
        "persona": "CATAMEDICI",
        "personas": [
          "CATAMEDICI",
          "CARLOS9FRA",
          "LUIS1CONDE",
          "FRAN1GUISA"
        ],
        "eventoId": "REGENCIA_CATALINA_1560",
        "titulo": "Catalina intenta gobernar entre dos partidos",
        "texto": "Francisco II muere sin hijos y su hermano Carlos IX sube al trono siendo un niño. Catalina controla el gobierno, pero no puede ignorar ni a los Guisa, jefes de la reacción católica, ni a los príncipes de sangre Borbón que dan protección política a los reformados."
      },
      {
        "anio": 1562,
        "persona": "LUIS1CONDE",
        "personas": [
          "FRAN1GUISA",
          "LUIS1CONDE",
          "CATAMEDICI"
        ],
        "eventoId": "WASSY_1562",
        "titulo": "Wassy convierte la tensión en guerra civil",
        "texto": "Los hombres de Francisco de Guisa atacan a una congregación protestante en Wassy. La violencia agrava el enfrentamiento confesional y Luis de Condé organiza un ejército hugonote. Las redes aristocráticas movilizan tropas y apoyos alrededor de la corte y de los dirigentes religiosos. Las disputas por la tolerancia, la seguridad y el gobierno desembocan en guerra civil."
      },
      {
        "anio": 1569,
        "persona": "GASPARD2COLIGNY",
        "personas": [
          "LUIS1CONDE",
          "GASPARD2COLIGNY",
          "ENRIQ3FRA"
        ],
        "eventoId": "JARNAC_1569",
        "titulo": "Muere Condé; Coligny hereda la causa hugonota",
        "texto": "Condé muere en Jarnac y Gaspar de Coligny queda como el gran jefe militar de los protestantes. En el bando real, el joven duque de Anjou, futuro Enrique III, gana prestigio. Las guerras empiezan a producir la generación que decidirá la sucesión francesa veinte años después."
      },
      {
        "anio": 1572,
        "persona": "GASPARD2COLIGNY",
        "personas": [
          "CATAMEDICI",
          "CARLOS9FRA",
          "GASPARD2COLIGNY",
          "ENRIQ4FRA",
          "MARGVALOIS"
        ],
        "eventoId": "SAN_BARTOLOME_1572",
        "titulo": "Una boda dinástica termina en matanza",
        "texto": "Catalina casa a su hija Margarita con Enrique de Navarra, uno de los grandes príncipes hugonotes, para reforzar la paz. Días después, el atentado contra Coligny y la matanza de San Bartolomé destruyen esa estrategia. Coligny muere y Enrique de Navarra sobrevive en la corte bajo enorme presión."
      },
      {
        "anio": 1574,
        "persona": "ENRIQ3FRA",
        "personas": [
          "ENRIQ3FRA",
          "CATAMEDICI",
          "ENRIQ4FRA",
          "FRANCISCOANJOU"
        ],
        "titulo": "Enrique III vuelve de Polonia a una Francia rota",
        "texto": "Carlos IX muere y su hermano Enrique abandona la corona polaca para convertirse en Enrique III de Francia. La dinastía Valois conserva el trono, pero el nuevo rey no tiene hijos y su hermano Francisco de Anjou es el último heredero masculino de la familia."
      },
      {
        "anio": 1585,
        "persona": "HENRI1GUISE",
        "personas": [
          "ENRIQ3FRA",
          "HENRI1GUISE",
          "ENRIQ4FRA",
          "FEL2ESP",
          "CHARLESMAYENNE"
        ],
        "eventoId": "LIGA_CATOLICA_1585",
        "titulo": "La muerte de un príncipe convierte la religión en sucesión",
        "texto": "Francisco de Anjou muere en 1584. Según la sucesión dinástica, el siguiente heredero es Enrique de Navarra: un Borbón y protestante. Enrique de Guisa reorganiza la Liga Católica para impedirlo y obtiene apoyo de Felipe II. Empieza la Guerra de los Tres Enriques."
      },
      {
        "anio": 1588,
        "persona": "HENRI1GUISE",
        "personas": [
          "ENRIQ3FRA",
          "HENRI1GUISE",
          "CHARLESMAYENNE"
        ],
        "eventoId": "ASESINATO_GUISA_1588",
        "titulo": "El rey mata al hombre que dominaba París",
        "texto": "La Jornada de las Barricadas obliga a Enrique III a huir de París. El rey intenta recuperar la iniciativa y ordena asesinar al duque de Guisa en Blois. Carlos de Mayenne, hermano del duque, asume la dirección de la Liga Católica y mantiene la resistencia frente al gobierno real."
      },
      {
        "anio": 1589,
        "persona": "ENRIQ4FRA",
        "personas": [
          "ENRIQ3FRA",
          "ENRIQ4FRA",
          "CHARLESMAYENNE"
        ],
        "eventoId": "ASESINATO_ENRIQUE3_1589",
        "titulo": "El último Valois entrega la sucesión a un Borbón",
        "texto": "Enrique III se alía finalmente con Enrique de Navarra contra los ligueurs, pero es asesinado por el fraile Jacques Clément. En su lecho de muerte reconoce a Navarra como sucesor. Enrique IV es rey por derecho dinástico, aunque todavía debe conquistar políticamente su propio reino."
      },
      {
        "anio": 1593,
        "persona": "ENRIQ4FRA",
        "personas": [
          "ENRIQ4FRA",
          "CHARLESMAYENNE",
          "MARGVALOIS"
        ],
        "eventoId": "CONVERSION_ENRIQUE4_1593",
        "titulo": "Para ganar Francia, Enrique cambia de confesión",
        "texto": "Tras años de guerra, Enrique IV abraza el catolicismo. El gesto permite que amplios sectores católicos acepten a un Borbón que hasta entonces consideraban inadmisible. La Liga pierde la principal razón con la que justificaba una sucesión alternativa."
      },
      {
        "anio": 1598,
        "persona": "ENRIQ4FRA",
        "personas": [
          "ENRIQ4FRA",
          "CATAMEDICI",
          "HENRI1GUISE",
          "GASPARD2COLIGNY"
        ],
        "eventoId": "EDICTO_NANTES_1598",
        "titulo": "La monarquía sobrevive a la guerra religiosa",
        "texto": "El Edicto de Nantes establece una convivencia limitada con los protestantes y cierra la fase principal de las guerras. Catalina, Condé, Coligny y Guisa ya han muerto; el superviviente es Enrique IV. La reconstrucción de la autoridad de la corona combina la negociación con ambos partidos y el reconocimiento de compromisos religiosos."
      }
    ]
  },
  {
    "id": "reino-partido-dos",
    "titulo": "El reino partido en dos",
    "subtitulo": "Hohenstaufen, Anjou y Aragón por Sicilia y Nápoles",
    "disponible": true,
    "descripcion": "La herencia de Federico II pasa de los Hohenstaufen a los Anjou, provoca la rebelión de las Vísperas y termina creando dos coronas rivales: Nápoles en el continente y Trinacria en la isla. Dos siglos después, Aragón vuelve a reunirlas bajo un mismo monarca.",
    "pasos": [
      {
        "anio": 1250,
        "persona": "FED2HOH",
        "personas": [
          "FED2HOH",
          "CONRADO4HOH",
          "MANFSIC"
        ],
        "eventoId": "MUERTE_FED2_SICILIA_1250",
        "titulo": "Federico II deja una herencia que el papado no quiere tolerar",
        "texto": "Federico II había unido la dignidad imperial con el reino de Sicilia, rodeando geográficamente a los Estados Pontificios. A su muerte, Conrado IV hereda la corona siciliana y Manfredo mantiene el poder familiar en el sur. El problema no es sólo quién hereda: es si los Hohenstaufen seguirán dominando Italia."
      },
      {
        "anio": 1266,
        "persona": "CARLOS1ANJ",
        "personas": [
          "MANFSIC",
          "CARLOS1ANJ",
          "PAPA_CLEMENTE4"
        ],
        "eventoId": "BENEVENTO_1266",
        "titulo": "El papa encuentra un rey contra los Hohenstaufen",
        "texto": "El papado ofrece la corona a Carlos de Anjou, hermano de Luis IX de Francia. Carlos derrota a Manfredo en Benevento y ocupa el reino. Una guerra entre papa y emperador acaba instalando una nueva dinastía francesa en el Mediterráneo central."
      },
      {
        "anio": 1268,
        "persona": "CONRADINOHOH",
        "personas": [
          "CONRADINOHOH",
          "CARLOS1ANJ"
        ],
        "eventoId": "TAGLIACOZZO_1268",
        "titulo": "Conradino pierde la corona y la vida",
        "texto": "El joven Conradino intenta recuperar la herencia de su padre Conrado IV, pero Carlos lo derrota en Tagliacozzo. Su ejecución en Nápoles elimina al último pretendiente masculino directo de la línea Hohenstaufen y deja a los Anjou aparentemente sin rival."
      },
      {
        "anio": 1282,
        "persona": "BEATCONST",
        "personas": [
          "CARLOS1ANJ",
          "PEDRO3AR",
          "BEATCONST"
        ],
        "eventoId": "VISPERAS_SICILIANAS",
        "titulo": "Las Vísperas convierten una rebelión en cuestión dinástica",
        "texto": "La rebelión de Palermo expulsa el poder angevino de buena parte de la isla. Los sicilianos recurren a Pedro III de Aragón, casado con Constanza, hija de Manfredo. Los derechos Hohenstaufen que parecían extinguidos regresan a la política a través de una mujer y de la Casa de Barcelona."
      },
      {
        "anio": 1295,
        "persona": "JAIME2AR",
        "personas": [
          "JAIME2AR",
          "FEDERICO2SIC"
        ],
        "eventoId": "ANAGNI_1295",
        "titulo": "La renuncia del rey no obliga a la isla",
        "texto": "Jaime II pactó abandonar su pretensión siciliana en Anagni, pero los sicilianos no aceptaron volver al dominio angevino. Eligieron a su hermano Federico y obligaron a la Casa de Barcelona a dividirse sobre el futuro de la isla."
      },
      {
        "anio": 1296,
        "persona": "FEDERICO2SIC",
        "personas": [
          "FEDERICO2SIC",
          "PEDRO3AR",
          "BEATCONST",
          "CARLOS2NAP"
        ],
        "eventoId": "FEDERICO_SICILIA_1296",
        "titulo": "La isla elige su propia rama aragonesa",
        "texto": "Federico, hijo de Pedro III y Constanza, es reconocido como rey en Sicilia. Mientras Carlos II de Anjou mantiene el continente, la familia de Aragón crea en la isla una línea propia. La división deja de ser una ocupación provisional y empieza a convertirse en sistema."
      },
      {
        "anio": 1302,
        "persona": "FEDERICO2SIC",
        "personas": [
          "FEDERICO2SIC",
          "CARLOS2NAP"
        ],
        "eventoId": "CALTABELLOTTA_1302",
        "titulo": "Una paz reconoce el reino partido",
        "texto": "Caltabellotta acepta de hecho dos monarquías: los Anjou conservan la parte continental y Federico gobierna la isla, llamada cada vez más Trinacria para distinguirla del reino angevino. El nombre de Sicilia sobrevive en ambos lados del estrecho."
      },
      {
        "anio": 1321,
        "persona": "PEDRO2SIC",
        "personas": [
          "PEDRO2SIC",
          "FEDERICO2SIC",
          "LEONORANJOU"
        ],
        "eventoId": "PEDRO_SIC_1321",
        "titulo": "La sucesión contradice la paz",
        "texto": "Caltabellotta había previsto el gobierno vitalicio de Federico y una solución posterior favorable a los Anjou. Al asociar a Pedro al trono, la casa insular defendió una transmisión hereditaria propia. La paz de 1302 no había cerrado la disputa."
      },
      {
        "anio": 1343,
        "persona": "JUANA1NAP",
        "personas": [
          "JUANA1NAP",
          "ROB1NAP",
          "CARLOSCAL"
        ],
        "eventoId": "JUANA_NAP_1343",
        "titulo": "La muerte del heredero deja la corona a una nieta",
        "texto": "Carlos de Calabria murió antes que Roberto. Juana heredó la corona y tuvo que afirmar su autoridad frente a ramas de su propia familia. El asesinato de Andrés de Anjou desencadenó después las invasiones de Luis de Hungría."
      },
      {
        "anio": 1372,
        "persona": "FEDERICO3SIC",
        "personas": [
          "FEDERICO3SIC",
          "JUANA1NAP"
        ],
        "eventoId": "AVINON_SIC_1372",
        "titulo": "Otra paz vuelve a definir las dos Sicilias",
        "texto": "La mediación papal dio un nuevo marco al reconocimiento de Federico como rey de Trinacria, con obligaciones hacia Juana. Los nombres de Sicilia y Trinacria expresaban derechos discutidos además de una separación geográfica."
      },
      {
        "anio": 1382,
        "persona": "CARLOS3NAP",
        "personas": [
          "CARLOS3NAP",
          "JUANA1NAP",
          "LUIS1ANJOU"
        ],
        "eventoId": "DURAZZO_NAP_1382",
        "titulo": "Dos ramas disputan una herencia",
        "texto": "Juana había elegido como heredero a Luis de Anjou, pero Carlos de Durazzo conquistó el reino. Su muerte y la de Juana dejaron a la siguiente generación una guerra entre Anjou y Durazzo, no una sucesión pacífica."
      },
      {
        "anio": 1392,
        "persona": "MARIA1SIC",
        "personas": [
          "MARIA1SIC",
          "MARTINJOVENSIC",
          "MARTIN1ARAG"
        ],
        "eventoId": "MARIA_MARTIN_1392",
        "titulo": "Un matrimonio necesita una expedición",
        "texto": "María y Martín llegaron a Sicilia con apoyo aragonés para imponerse a los barones. La legitimidad hereditaria de la reina no bastaba sin capacidad militar. El gobierno de la isla volvió a vincularse estrechamente con la Corona de Aragón."
      },
      {
        "anio": 1442,
        "persona": "ALF5ARAG",
        "personas": [
          "ALF5ARAG",
          "RENATOANJOU"
        ],
        "eventoId": "ALFONSO_NAPOLES_1442",
        "titulo": "Alfonso V cruza el estrecho en sentido contrario",
        "texto": "Más de siglo y medio después, Alfonso V de Aragón conquista Nápoles frente a Renato de Anjou. El rey ya gobierna Aragón y Trinacria: la victoria reúne bajo su persona las dos mitades de la antigua monarquía de Federico II."
      },
      {
        "anio": 1458,
        "persona": "FERN1NAP",
        "personas": [
          "ALF5ARAG",
          "FERN1NAP",
          "JUAN2ARAG"
        ],
        "eventoId": "SUCESION_NAPOLES_1458",
        "titulo": "Alfonso muere y las coronas vuelven a tomar caminos distintos",
        "texto": "Alfonso no transmite todos sus dominios al mismo heredero. Su hermano Juan II recibe Aragón y Trinacria; Nápoles pasa a su hijo Fernando. La sucesión reparte entre herederos distintos las coronas reunidas por Alfonso."
      },
      {
        "anio": 1494,
        "persona": "CARLOS8FRA",
        "personas": [
          "CARLOS8FRA",
          "FERN1NAP",
          "ALF5ARAG"
        ],
        "eventoId": "GUERRAS_ITALIA",
        "titulo": "Carlos VIII convierte la sucesión napolitana en una guerra europea",
        "texto": "Carlos VIII de Francia reivindica la herencia angevina de Nápoles y entra en Italia con un gran ejército. La facilidad inicial de su avance rompe el equilibrio de la península y abre las Guerras Italianas, donde Francia y Aragón volverán a disputar el mismo reino."
      },
      {
        "anio": 1500,
        "persona": "FED1NAP",
        "personas": [
          "FED1NAP",
          "LUIS12FRA",
          "FERN2ARAG"
        ],
        "eventoId": "TRATADO_GRANADA_1500",
        "titulo": "Dos reyes deciden repartirse la corona de un tercero",
        "texto": "Luis XII y Fernando el Católico pactan la partición del reino de Federico I de Nápoles. Francia y Aragón cooperan para expulsar al rey existente, pero el acuerdo deja zonas y derechos mal definidos. La alianza contiene desde el principio la siguiente guerra."
      },
      {
        "anio": 1503,
        "persona": "GRANCAPITAN",
        "personas": [
          "GRANCAPITAN",
          "FERN2ARAG",
          "LUIS12FRA"
        ],
        "eventoId": "CERIGNOLA_1503",
        "titulo": "El Gran Capitán decide la disputa en el campo de batalla",
        "texto": "Gonzalo Fernández de Córdoba derrota a los franceses en Cerignola y, meses después, vuelve a vencer en el Garigliano. La disputa jurídica y dinástica de Nápoles se resuelve con una transformación militar: la infantería española demuestra una nueva capacidad para dominar el campo de batalla."
      },
      {
        "anio": 1504,
        "persona": "FERN2ARAG",
        "personas": [
          "FERN2ARAG",
          "GRANCAPITAN",
          "LUIS12FRA"
        ],
        "eventoId": "NAPOLES_FERNANDO_1504",
        "titulo": "Fernando vuelve a reunir las dos mitades",
        "texto": "Fernando el Católico queda como rey de Nápoles y ya era rey de Trinacria. Después de Hohenstaufen, Anjou y dos siglos de guerras, las dos partes de la antigua Sicilia comparten otra vez soberano. Nápoles y Trinacria conservan sus coronas e instituciones propias bajo el mismo soberano."
      }
    ]
  },
  {
    "id": "lepanto-alianza",
    "titulo": "Lepanto: la última cruzada",
    "subtitulo": "Cómo Roma, España y Venecia reunieron una flota contra el Imperio otomano",
    "disponible": true,
    "descripcion": "La conquista otomana de Chipre obliga a potencias católicas con intereses rivales a coordinarse. Pío V construye la Liga Santa, Felipe II aporta el principal poder monárquico y don Juan de Austria recibe una flota en la que venecianos, pontificios, genoveses y españoles deben aprender a combatir juntos. El combate reúne el choque de las capitanas, la lucha en las alas y la experiencia de soldados como Cervantes; después de la derrota, los otomanos reconstruyen rápidamente su flota.",
    "pasos": [
      {
        "anio": 1520,
        "persona": "SULEIMAN1OSM",
        "personas": [
          "SULEIMAN1OSM"
        ],
        "eventoId": "SOLIMAN_1520",
        "titulo": "El Mediterráneo ya tiene una superpotencia",
        "texto": "Solimán el Magnífico hereda un Imperio otomano en expansión y lo lleva a su apogeo. Durante décadas, los Habsburgo, Venecia y otros estados cristianos combaten al mismo rival, pero sus propios intereses impiden que formen una alianza permanente."
      },
      {
        "anio": 1566,
        "persona": "SELIM2OSM",
        "personas": [
          "SULEIMAN1OSM",
          "SELIM2OSM"
        ],
        "eventoId": "SELIM2_1566",
        "titulo": "Selim II hereda la presión sobre el Mediterráneo",
        "texto": "Selim II sucede a Solimán y mantiene una política ofensiva en el Mediterráneo. Su gobierno concentra la atención en Chipre, una posesión veneciana estratégicamente situada en el Mediterráneo oriental."
      },
      {
        "anio": 1570,
        "persona": "SEBASTIANOVENIER",
        "personas": [
          "SELIM2OSM",
          "SEBASTIANOVENIER",
          "ALIPASHALEPANTO"
        ],
        "eventoId": "CHIPRE_1570",
        "titulo": "Chipre convierte el problema veneciano en una crisis europea",
        "texto": "La invasión otomana de Chipre obliga a Venecia a pedir ayuda. La república marítima necesita a la Monarquía Hispánica, pero Felipe II también debe proteger España, Italia y el norte de África. Crear la alianza exige decidir quién paga, quién manda y dónde se combatirá."
      },
      {
        "anio": 1571,
        "persona": "PAPA_PIO5",
        "personas": [
          "PAPA_PIO5",
          "FEL2ESP",
          "DONJUANAUST",
          "MARCANTONIO2COL",
          "SEBASTIANOVENIER"
        ],
        "eventoId": "LIGA_SANTA_1571",
        "titulo": "Pío V negocia la Liga Santa",
        "texto": "El papa Pío V actúa como mediador y consigue que la Monarquía Hispánica, Venecia y los Estados Pontificios acepten una Liga Santa. Felipe II respalda el proyecto y don Juan de Austria, hijo de Carlos V y hermanastro del rey, recibe el mando supremo."
      },
      {
        "anio": 1571,
        "persona": "PAPA_PIO5",
        "personas": [
          "PAPA_PIO5",
          "DONJUANAUST"
        ],
        "eventoId": "PIOV_ROGATIVAS_1571",
        "titulo": "Mientras la flota navega, Roma reza",
        "texto": "Pío V no se limita a negociar la coalición: ordena rogativas públicas, bendice la expedición y envía un estandarte pontificio a don Juan. La memoria católica vinculará después la victoria a las oraciones y al Rosario. Una célebre escena sitúa a Pío V en Roma el día de la batalla: interrumpe sus asuntos, se acerca a una ventana y anuncia la victoria antes de que llegue el mensajero. El papa atribuye el triunfo a la intercesión de la Virgen, invocada mediante el rosario, e instituye la fiesta de Nuestra Señora de la Victoria. Gregorio XIII la vincula después al nombre de Nuestra Señora del Rosario."
      },
      {
        "anio": 1571,
        "persona": "DONJUANAUST",
        "personas": [
          "DONJUANAUST",
          "SEBASTIANOVENIER",
          "MARCANTONIO2COL",
          "GIANANDREADORIA",
          "AGOSTINOBARBARIGO",
          "ALVAROBAZAN"
        ],
        "eventoId": "MESINA_1571",
        "titulo": "Mesina: conocer a los hombres de la Liga",
        "texto": "La coalición reúne contingentes de varias potencias, con mandos, intereses y recursos propios. Venier representa el enorme peso veneciano; Marcantonio Colonna manda el contingente pontificio; Gianandrea Doria dirige las galeras genovesas al servicio de España; Agostino Barbarigo y Álvaro de Bazán ocupan mandos tácticos decisivos. Don Juan debe convertir esa suma de jurisdicciones, rivalidades y tradiciones navales en una sola armada."
      },
      {
        "anio": 1571,
        "persona": "DONJUANAUST",
        "personas": [
          "DONJUANAUST",
          "MARCANTONIO2COL",
          "AGOSTINOBARBARIGO",
          "GIANANDREADORIA",
          "ALVAROBAZAN",
          "ALIPASHALEPANTO",
          "ULUCALI"
        ],
        "eventoId": "FORMACION_LEPANTO_1571",
        "titulo": "7 de octubre: dos líneas de galeras se buscan",
        "texto": "La Liga forma tres grandes cuerpos y una reserva: Barbarigo queda a la izquierda, don Juan y Colonna en el centro, Doria a la derecha y Bazán detrás para intervenir donde haga falta. Alí Bajá manda el centro otomano; Uluç Alí se enfrenta a Doria en el ala opuesta. La batalla dependerá tanto del choque frontal como de quién consiga envolver o reforzar los extremos."
      },
      {
        "anio": 1571,
        "persona": "DONJUANAUST",
        "personas": [
          "DONJUANAUST",
          "ALIPASHALEPANTO",
          "MARCANTONIO2COL",
          "SEBASTIANOVENIER"
        ],
        "eventoId": "CENTRO_LEPANTO_1571",
        "titulo": "La Real y la Sultana quedan trabadas",
        "texto": "En el centro, las capitanas de don Juan y Alí Bajá se convierten en el corazón del combate. Arcabuceros, jenízaros y tropas de abordaje luchan sobre cubiertas unidas por espolones y pasarelas improvisadas. Nuevos hombres entran una y otra vez en la pelea hasta que Alí Bajá muere y la Sultana es tomada. El centro otomano empieza a deshacerse."
      },
      {
        "anio": 1571,
        "persona": "ULUCALI",
        "personas": [
          "ULUCALI",
          "GIANANDREADORIA",
          "ALVAROBAZAN",
          "AGOSTINOBARBARIGO"
        ],
        "eventoId": "ALAS_LEPANTO_1571",
        "titulo": "En las alas, la victoria todavía no está decidida",
        "texto": "Barbarigo resulta mortalmente herido mientras su ala contiene el extremo otomano. Al otro lado, Uluç Alí aprovecha el espacio que se abre durante la maniobra de Doria y golpea varias galeras cristianas. Álvaro de Bazán emplea la reserva para cerrar la brecha. Uluç Alí comprende que el centro está perdido y consigue retirarse con una parte de sus barcos: será el gran superviviente otomano de la jornada."
      },
      {
        "anio": 1571,
        "persona": "CERVANTES",
        "personas": [
          "CERVANTES",
          "DONJUANAUST"
        ],
        "eventoId": "CERVANTES_LEPANTO_1571",
        "titulo": "Entre los soldados está Miguel de Cervantes",
        "texto": "Miguel de Cervantes combate a bordo de la Marquesa. Sale de Lepanto herido y pierde el uso de la mano izquierda, pero conservará toda su vida el orgullo de haber participado en aquella jornada. Cervantes convierte su experiencia de Lepanto en un elemento central de su memoria personal y literaria."
      },
      {
        "anio": 1571,
        "persona": "DONJUANAUST",
        "personas": [
          "DONJUANAUST",
          "ALIPASHALEPANTO",
          "ULUCALI",
          "PAPA_PIO5",
          "FEL2ESP",
          "CERVANTES"
        ],
        "eventoId": "LEPANTO",
        "titulo": "La Liga gana la batalla",
        "texto": "Tras horas de combate, gran parte de la flota otomana ha sido capturada, hundida o abandonada y Alí Bajá ha muerto. Don Juan obtiene una victoria de gran repercusión en Europa. La cooperación entre las escuadras y la intervención de la reserva han permitido sostener los puntos amenazados y reforzar los ataques de la Liga."
      },
      {
        "anio": 1572,
        "persona": "ULUCALI",
        "personas": [
          "ULUCALI",
          "SELIM2OSM"
        ],
        "eventoId": "RECONSTRUCCION_OTOMANA_1572",
        "titulo": "El superviviente de Lepanto reconstruye la flota",
        "texto": "Uluç Alí es elevado al principal mando naval otomano. Durante el invierno, los arsenales reconstruyen con extraordinaria rapidez una gran armada. El Imperio otomano moviliza sus arsenales, recursos y tripulaciones para recuperar su capacidad marítima y mantener su presencia en el Mediterráneo."
      },
      {
        "anio": 1573,
        "persona": "SEBASTIANOVENIER",
        "personas": [
          "SELIM2OSM",
          "ULUCALI",
          "SEBASTIANOVENIER",
          "FEL2ESP"
        ],
        "eventoId": "PAZ_VENECIA_1573",
        "titulo": "Después de Lepanto: Chipre y la paz veneciana",
        "texto": "Venecia termina negociando la paz y acepta la pérdida de Chipre. La Liga se disuelve y la armada otomana vuelve al mar."
      }
    ]
  },
  {
    "id": "puertas-viena",
    "titulo": "A las puertas de Viena",
    "subtitulo": "La alianza que convirtió un sitio otomano en una contraofensiva europea",
    "disponible": true,
    "descripcion": "En 1683 una rebelión húngara, la ofensiva de Kara Mustafa y la vulnerabilidad de Viena obligan a Leopoldo I a buscar ayuda. La alianza con Juan III Sobieski y los príncipes del Imperio salva la capital y cambia el sentido de la guerra en Europa central.",
    "pasos": [
      {
        "anio": 1648,
        "persona": "MEHMED4OSM",
        "personas": [
          "IBRAHIM1OSM",
          "MEHMED4OSM"
        ],
        "titulo": "Un sultán niño hereda un imperio que vuelve a avanzar",
        "texto": "Mehmed IV llega al trono con sólo seis años. Durante su largo reinado, la familia de grandes visires Köprülü reconstruye la capacidad militar y administrativa otomana. Cuando la crisis de Hungría se agrave, Constantinopla volverá a mirar hacia Viena."
      },
      {
        "anio": 1658,
        "persona": "LEOP1HRE",
        "personas": [
          "LEOP1HRE",
          "MEHMED4OSM"
        ],
        "titulo": "Leopoldo I gobierna la frontera más peligrosa del Imperio",
        "texto": "Leopoldo I es elegido emperador mientras los Habsburgo intentan consolidar Austria, Bohemia y Hungría. Su monarquía limita directamente con el mundo otomano y además debe enfrentarse a conflictos religiosos y políticos dentro de la propia Hungría."
      },
      {
        "anio": 1682,
        "persona": "IMRETHOKOLY",
        "personas": [
          "IMRETHOKOLY",
          "LEOP1HRE",
          "MEHMED4OSM",
          "KARAMUSTAFA"
        ],
        "eventoId": "THOKOLY_1682",
        "titulo": "La guerra exterior nace también de una rebelión interior",
        "texto": "Imre Thököly encabeza a los kuruc contrarios a los Habsburgo y acepta apoyo otomano. Kara Mustafa puede presentar la intervención como protección de un aliado húngaro, mientras Leopoldo ve cómo una revuelta interna se transforma en una amenaza estratégica sobre Viena."
      },
      {
        "anio": 1683,
        "persona": "JUAN3SOBIESKI",
        "personas": [
          "LEOP1HRE",
          "JUAN3SOBIESKI",
          "PAPA_INOCENCIO11"
        ],
        "eventoId": "ALIANZA_VIENA_1683",
        "titulo": "Leopoldo y Sobieski prometen acudir el uno al otro",
        "texto": "Con mediación de Inocencio XI, Leopoldo I y Juan Sobieski pactan una alianza defensiva. El acuerdo prevé ayuda ante ataques a Viena o a Cracovia y reúne recursos polacos e imperiales para proteger sus posiciones frente al avance otomano. La negociación vincula la seguridad de ambos reinos y prepara la cooperación militar."
      },
      {
        "anio": 1683,
        "persona": "STARHEMBERG",
        "personas": [
          "KARAMUSTAFA",
          "MEHMED4OSM",
          "LEOP1HRE",
          "STARHEMBERG"
        ],
        "eventoId": "SITIO_VIENA_1683",
        "titulo": "Kara Mustafa llega antes que los aliados",
        "texto": "El ejército otomano alcanza Viena en julio. Leopoldo evacua la ciudad y Starhemberg organiza la defensa con la guarnición. Los asaltos, las minas y las brechas amenazan las murallas mientras los defensores reparan fortificaciones y administran sus reservas. El ejército de socorro todavía está reuniéndose y debe coordinar la marcha hacia la capital sitiada."
      },
      {
        "anio": 1683,
        "persona": "CHARLES5LOR",
        "personas": [
          "JUAN3SOBIESKI",
          "CHARLES5LOR",
          "MAX2EMANBAV",
          "JOHANNGEORG3SAX",
          "LEOP1HRE"
        ],
        "eventoId": "EJERCITO_SOCORRO_1683",
        "titulo": "Un ejército del Imperio se encuentra con el ejército polaco",
        "texto": "Carlos V de Lorena coordina las tropas imperiales mientras Baviera, Sajonia y otros príncipes aportan contingentes. Sobieski atraviesa los Cárpatos con los polacos. La operación de socorro reúne monarquía Habsburgo, Mancomunidad y Sacro Imperio en una fuerza común."
      },
      {
        "anio": 1683,
        "persona": "JUAN3SOBIESKI",
        "personas": [
          "JUAN3SOBIESKI",
          "LEOP1HRE",
          "CHARLES5LOR",
          "STARHEMBERG",
          "KARAMUSTAFA",
          "MEHMED4OSM"
        ],
        "eventoId": "VIENA_1683",
        "titulo": "12 de septiembre: el sitio se rompe desde fuera y desde dentro",
        "texto": "El ejército aliado ataca desde las alturas al oeste de Viena mientras Starhemberg mantiene la defensa de la ciudad. Sobieski dirige el conjunto y la carga final de la caballería polaca acelera el colapso de las posiciones de Kara Mustafa. Viena queda liberada y el ejército otomano se retira."
      },
      {
        "anio": 1684,
        "persona": "LEOP1HRE",
        "personas": [
          "LEOP1HRE",
          "JUAN3SOBIESKI",
          "PAPA_INOCENCIO11",
          "CHARLES5LOR"
        ],
        "eventoId": "LIGA_SANTA_1684",
        "titulo": "La alianza deja de ser un socorro de emergencia",
        "texto": "En 1684 Austria, Polonia y Venecia forman una nueva Liga Santa con apoyo pontificio. Los aliados preparan campañas contra las posiciones otomanas de Hungría y otros frentes. Las operaciones requieren acordar objetivos, reunir recursos y mantener la cooperación entre gobiernos que también defienden intereses propios."
      },
      {
        "anio": 1686,
        "persona": "CHARLES5LOR",
        "personas": [
          "LEOP1HRE",
          "CHARLES5LOR",
          "MAX2EMANBAV",
          "MEHMED4OSM"
        ],
        "eventoId": "BUDA_1686",
        "titulo": "La coalición conquista Buda",
        "texto": "En 1686 las fuerzas de la coalición conquistan Buda. El avance abre nuevas posiciones en Hungría y refuerza el poder de los Habsburgo. Las siguientes campañas de la Gran Guerra Turca desplazan la frontera hacia el sudeste, mientras los aliados negocian la distribución de las conquistas y el mantenimiento de sus ejércitos."
      }
    ]
  },
  {
    "id": "ochenta-anos",
    "titulo": "De Flandes a la República",
    "subtitulo": "La revuelta que quebró el dominio de los Habsburgo en los Países Bajos",
    "disponible": false
  },
  {
    "id": "guerras-italianas",
    "titulo": "El tablero de Italia",
    "subtitulo": "Valois, Aragón, Habsburgo y papas por el dominio de la península",
    "disponible": false
  },
  {
    "id": "corona-demasiado-grande",
    "titulo": "Una corona demasiado grande",
    "subtitulo": "Segismundo III Vasa y la disputa por las coronas de Polonia-Lituania y Suecia",
    "disponible": false
  },
  {
    "id": "brandeburgo-prusia",
    "titulo": "De Brandemburgo a Prusia",
    "subtitulo": "Cómo un electorado del Imperio se convirtió en una gran potencia europea",
    "disponible": false
  },
  {
    "id": "ultimo-austria",
    "titulo": "El último Austria",
    "subtitulo": "Carlos II, la herencia imposible y la crisis que cambió Europa",
    "disponible": false
  },
  {
    "id": "estuardo-hannover",
    "titulo": "De Estuardo a Hannover",
    "subtitulo": "Revolución, religión y una corona que cambia de dinastía",
    "disponible": false
  },
  {
    "id": "leonor-aquitania",
    "titulo": "Leonor de Aquitania: dos coronas y una dinastía",
    "subtitulo": "Francia, Inglaterra y la red familiar que creó el mundo Plantagenet",
    "disponible": false
  },
  {
    "id": "visconti-sforza",
    "titulo": "Los Visconti y los Sforza",
    "subtitulo": "Milán entre herencia ducal, condotieros y matrimonios",
    "disponible": false
  },
  {
    "id": "braveheart-detras-del-mito",
    "titulo": "Braveheart: detrás del mito",
    "subtitulo": "Wallace, Bruce y las guerras por Escocia",
    "descripcion": "La crisis sucesoria, William Wallace, Robert Bruce y la independencia escocesa contadas a partir de las figuras históricas reales que hay detrás del imaginario popular.",
    "categoria": "Historia y cultura pop",
    "disponible": false
  },
  {
    "id": "dracula-detras-de-la-leyenda",
    "titulo": "Drácula: detrás de la leyenda",
    "subtitulo": "Vlad III, los Basarab y la frontera con los otomanos",
    "descripcion": "La historia real de Vlad III de Valaquia, su familia, sus rivales y el mundo político que terminó convertido siglos después en una de las leyendas más famosas de Europa.",
    "categoria": "Historia y cultura pop",
    "disponible": false
  }
];
const HISTORIAS_BASE = [
  ...STORIES_V17_ES,
  ...STORIES_V10_ES,
  ...STORIES_751_ES,
  ...STORIES_613_ES,
  ...STORIES_612_ES,
  ...STORIES_607_ES,
  ...STORIES_605_ES,
  ...STORIES_603_ES,
  WAR_OF_ROSES_STORY,
  ...HERITAGE_STORIES,
  ...HISTORIAS_EXISTENTES.map(h => HISTORIAS_TEMATICAS.find(nueva => nueva.id === h.id) || h),
  ...HISTORIAS_TEMATICAS.filter(h => !HISTORIAS_EXISTENTES.some(existente => existente.id === h.id)),
].filter((h,index,all)=>all.findIndex(item=>item.id===h.id)===index)
 .map(reviseBurgundy).map(h => ({...h, ...CONTEXTO_HISTORIAS[h.id], titulo:h.titulo.replace(/^La Guerra de/, 'La guerra de').replace('La Revolución Protestante','La revolución protestante').replace('El Reino de los Cielos','El reino de los cielos'), subtitulo:(h.subtitulo||'').trim().replace(/\.$/,''), descripcion:h.descripcion?.trim(), colecciones:storyCollections(h.id)}));

export const HISTORIAS = completeStories606(reviseStories604(HISTORIAS_BASE)).map(applyStoryFocus607).map(h=>({...h,colecciones:storyCollections(h.id)}));
