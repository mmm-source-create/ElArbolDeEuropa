import {SILESIAN_DUCAL_COLORS} from './silesianDucalCores.js';
import {FORELANDS_TYROL_COLOR} from './institutionalPolities638.js';
import {SEPARATE_EXTERIOR_POLICIES} from './foreignPolicyExceptions.js';
import {EASTERN_EUROPE_COLORS} from './easternEuropeColors.js';
import {ORANGE_NASSAU, POLAND_LITHUANIA_COLOR, BURGUNDIAN_COLOR, ENGLISH_CROWN_COLOR, GREAT_BRITAIN_COLOR, SAVOY_COLOR, KAZAKH_KHANATE_COLOR} from './mapColors.js';
import {authorityKind} from '../domain/government/authorityKind.js';
import {reinadosActivos} from '../domain/government/reigns.js';
import {fnv1a} from '../utils/hash.js';

// Tabla de correspondencias: nombre de "reino" tal y como aparece en
// PERSONAS (App.jsx) -> lista de IDs reales de las <path> del SVG
// (MapChart_Map.svg) que forman ese territorio.

export const REINO_A_IDS = {

  Bohemia: ["Boleslavsko","Litomericko","Zatecko","Chebsko","Plzensko","Prachensko","Bechinsko","Znojemsko","Brnensko","Olomoucko","Hradistsko","Opavsko","Hradecko","Prague","Chrudimsko"],

  Hungría: ["Zagreb","Torda","Doboka","Szekelyfold","Kiralyfold","Feher","Maramaros","Zemplen","Szepes","Trencsen","Pozsony","Hont","Nograd","Heves","Buda","Sopron","Vas","Zala","Somogy","Baranya","Fejer","Csongrad","Szolnok","Bihar","Szatmar","Szabolcs","Kraszna","Pest","Bacs","Csanad","Zarand_Hun","East_Banat","West_Banat","Vukovar_Syrmia","Bjelovar","Una_Sana","Lika","North_Dalmatia","South_Dalmatia"],

  Polonia: ["Chelmno", "Kuyavia", "Plock", "Dobrzyn", "Poznan", "Gniezno", "Leczyca", "Lublin", "Sieradz", "Kalisz", "Glogow", "Wroclaw", "Opole", "Sandomierz", "Krakow"],

  // Núcleo de la Prusia ducal; Warmia y Prusia Real siguieron otra trayectoria.
  Prusia: ["Lower_Prussia", "Upper_Prussia", "Masuria"],

  // El ducado/archiducado en sentido estricto: Austria sobre y bajo el Enns.
  // Estiria, Carintia, Carniola y Tirol son gobiernos separados, aunque una
  // misma rama de la casa de Habsburgo llegase a reunirlos.
  Austria: ["Unter_dem_Manhartsberg", "Ober_dem_Manhartsberg", "Ober_dem_Wienerwald", "Unter_dem_Wienerwald", "Traungau", "Muhlviertel"],
  "Austria Interior": ["Eastern_Styria", "Upper_Styria", "Middle_Styria", "Lower_Styria", "Upper_Carinthia", "Lower_Carinthia", "Upper_Carniola", "Lower_Carniola"],
  Carintia: ["Upper_Carinthia", "Lower_Carinthia"],
  Tirol: ["Oberinntal", "Unterinntal", "South_Tirol"],

  // Núcleo regional conservador de la Vieja Baviera. Franconia, Suabia,
  // Salzburgo, Tirol y Carintia no eran partes del ducado por vecindad.
  Baviera: ["Munchner_Schotterebene", "Donau_Moos", "Gauboden", "Bayerischer_Wald", "Chiemgau", "Alpenvorland"],
  Palatinado: ["Palatinate"],
  "Palatinado-Neoburgo": [], // El SVG no separa Neuburg del Donau_Moos mixto.
  "Jülich": ["Julich"],
  "Berg": ["Bergisches_Land"],
  "Cléveris": ["Niederrhein"],
  "Mark": [], // Sauerland y Ruhr no equivalen al condado completo.
  "Ravensberg": [], // Lippe es otro señorío, no Ravensberg.

  Luxemburgo: ["East_Luxembourg", "West_Luxembourg"],

  Bizancio: ["Constantinople", "Central_Macedonia", "Lower_Macedonia", "Upper_Macedonia", "North_Epirus", "South_Epirus", "Thessaly", "Smyrna"],

  Lituania: ["Siauliai","Medininkai","Upyte","Raseiniai","Vilkmerge","Kaunas","Vilnius","Trakai","Breslauja","Novogrudok","Grodno","Lida","Slonin","Vawkavysk","Suwalki","Ashmyany","Svir"],

  // Monza aproxima el norte del Milanese; el SVG no separa Lodi, Como,
  // Tortona ni Vigevano. Novara y Alessandria salen del Estado en el XVIII.
  Milán: ["Milano", "Monza", "Pavia", "Cremona", "Novara", "Alessandria"],
  Venecia: ["Venice"],
  Saboya: ["Savoy", "Aosta", "Bresse", "Nice"],
  Piamonte: ["Torino", "Mondovi"],

  Habsburgo: ["Aargau","Upper_Alsace","Waldstatte"],

  // Kempenland pertenece a la Meierij de 's-Hertogenbosch (Brabante).
  Brabante: ["Brabant", "Antwerp", "Kempenland"],

  Limburgo: ["Limburg"],

  // Cada entrada representa la entidad indicada, no todos los reinos de su monarca.
  Aragón: ["Alcaniz","Teruel","Calatayud","Zaragoza","Huesca","Barbastro"],
  "Condado de Barcelona": ["New_Catalonia","Osona","Barcelona","Girona"],
  Valencia: ["Jativa","Valencia","Castellon"],
  Mallorca: ["Mallorca"],
  Cerdeña: ["Cagliari","Arborea","Logudoro","Gallura"],

  Sicilia: ["Noto","Demena","Girgenti","Mazara","Calabria_Ultra","Calabria_Citra","Basilicata","Otranto","Bari","Capitanata","Principato_Ultra","Principato_Citra","Molise","Abruzzo_Citra","Abruzzo_Ultra","Lavoro"],
  
  Nápoles: ["Calabria_Ultra","Calabria_Citra","Basilicata","Otranto","Bari","Capitanata","Principato_Ultra","Principato_Citra","Molise","Abruzzo_Citra","Abruzzo_Ultra","Lavoro"],

  Trinacria: ["Noto","Demena","Girgenti","Mazara"],

  // Castilla y León conservan gobiernos separados después de 1230. La
  // representación del soberano común reúne las dos series, sin duplicarlas.
  Castilla: ["Montana","Palencia","Lerma","Soria","Burgos","Alava","Biscay","Gipuzkoa","Valladolid","Avila","Segovia","Guadalajara","Cuenca","Alarcon","Toledo","Madrid","Ocana","Plasencia"],
  León: ["Coruna","Santiago","Lugo","Astorga","Ourense","West_Asturias","Benavente","Leon","East_Asturias","Zamora","Ciudad_Rodrigo","Salamanca"],

  Navarra: ["Navarre"],
  Granada: ["Granada","Malaga","Almeria"],

  Portugal: ["Minho", "Tras_Os_Montes", "Beira_Alta", "Beira_Litoral", "Beira_Baixa", "Estremadura", "Alto_Alentejo", "Baixo_Alentejo", "Algarve", "Ribatejo"],

  Francia: ["Narbonnais","Razes","Foix","Comminges","Armagnac","Tursan","Bearn_Bigorre","Bayonne","Bazadais","Perigord","Bordelais","Saintonge","Lower_Poitou","Anjou","Ebroicien","Caennais","Lower_Maine","Upper_Maine","Cotentin","Rouennais","Caux","Nantais","Vannetais","Ploermel","Rennais","Tregor","Cornouaille","Touraine","Upper_Poitou","Lower_Berry","La_Marche","Limousin","Turenne","Quercy","Angouleme","Agenais","Toulousain","Castres","Rouergue","Nimois","Gevaudan","Vivarais","Upper_Auvergne","Lower_Auvergne","Lyonnais","Combraille","Bourbon","Upper_Berry","Blois","Orleanais","Perche","Chartrain","Pays_France","Gatinais","Senonais","Auxerrois","Nevernais","Autunnais","Beaujolais","Ponthieu","Beauvaisis","Amienois","Vermandois","Soissonais","Brie_Champenois","Remois","Champagne","Perthois"],

  Bretaña: ["Tregor", "Cornouaille", "Vannetais"],

  Artois: ["Upper_Artois", "Lower_Artois"],

  Henao: ["Hainaut"],

  Holanda: ["North_Holland", "South_Holland"],

  // Un título territorial nunca equivale a todo el Estado borgoñón.
  // El ducado francés, el condado imperial y los demás feudos se pintan
  // únicamente cuando la persona tiene el gobierno fechado correspondiente.
  Borgoña: ["Dijonnais", "Autunnais"],
  "Condado de Borgoña": ["Aval", "Millieu", "Amont"],
  Nevers: ["Nevernais"],
  Rethel: ["Rethelois"],
  Auxerre: ["Auxerrois"],
  Flandes: ["West_Flanders", "East_Flanders", "Roman_Flanders"],
  Namur: ["Namur"],
  "Güeldres": ["Gelderland"],
  Frisia: ["Friesland"],
  Overijssel: ["Overijssel"],
  Drente: ["Drenthe"],
  Groninga: ["Ommelanden"],
  // El SVG no desglosa Zelanda ni Utrecht. "Zealand" es la isla danesa:
  // usarla aquí pintaría Copenhague como posesión de Carlos V.
  Zelanda: [],
  Utrecht: [],

  // Las unidades del SVG son una aproximación regional, no deslindes de
  // señoríos o condados modernos. Véase docs/CARTOGRAFIA_IRLANDA.md.
  Irlanda: [],
  Connacht: ["Roscommon", "Mayo", "Galway"],
  Leinster: ["Wexford", "Kilkenny", "Kildare"],
  "Tír Eoghain": ["Tyrone"],
  "Tír Chonaill": ["Donegal"],
  "Condado de Tyrone": ["Tyrone"],
  "Condado de Tyrconnell": ["Donegal"],
  Thomond: ["Clare"],
  "Condado de Thomond": ["Clare"],
  Desmond: ["Desmond"],
  "Condado de Desmond": ["Limerick"],
  "Condado de Clancare": ["Desmond"],
  "Condado de Ulster": ["Antrim", "Down"],
  Kildare: ["Kildare"],
  Ormond: ["Tipperary"],
  Clanricarde: ["Galway"],
  "Vizcondado de Mayo": ["Mayo"],

  "Estados Pontificios": ["Campagna","Marittima","Patrimonio","Spoleto","Marche"],
  Ferrara: ["Ferrara"],
  Florencia: ["Florence","Arezzo","Pisa"],
  Mantua: ["Mantua"],
  Módena: ["Modena","Reggioem"],
  Monferrato: ["Monferrato"],
  Saluzzo: ["Saluzzo"],
  Parma: ["Parma","Piacenza"],
  Urbino: ["Urbino"],
  Toscana: ["Florence","Arezzo","Pisa","Siena","Grosseto"],
  // El SVG no distingue los señoríos urbanos de estos dominios mayores.
  Pesaro: [],
  Forlì: [],
  Romaña: [],

  "Imperio Latino": ["Constantinople", "Achaea", "Corinthia", "Ilia", "Arcadia", "Argolis", "Messenia", "Laconia"],

  Provenza: ["Avignonnais", "Nice"],

  Alemania: [],
  "Sacro Imperio": []
};

// Un color propio y fácil de distinguir para cada reino, para que dos
// reinos vecinos en el mapa nunca se confundan. Tonos apagados tipo "atlas
// histórico" para que peguen con el fondo pergamino de la interfaz.
// Puedes cambiar cualquier valor libremente (es solo un hex de toda la vida).

export const REINO_COLOR = {
  ...SILESIAN_DUCAL_COLORS,
  ...EASTERN_EUROPE_COLORS,
  "Aquitania": "#217eaf",
  "Normandía": "#613cb8",
  "Anjou": "#cd2b28",
  "Maine": "#2d7eaa",
  "Turingia": "#6943b4",
  "Nassau": "#b26b25",
  "Armenia cilicia": "#a8bd1f",
  "Dreux": "#4fbe27",
  "Califato almohade": "#6A8F4E",
  "Jerusalén": "#3E8F7B",
  "Transjordania": "#7dca2b",
  "Antioquía": "#c74533",
  "Trípoli": "#bd4f2e",
  "Egipto": "#b51caa",
  "Siria": "#61b323",
  "Georgia": "#27b0a7",
  // V5.30 · North Africa and the Levant: muted tones by dynasty; the Ottoman
  // regencies stay in the Ottoman family, the desert in sand.
  "Sultanato benimerín": "#B0703C",
  "Sultanato wattasí": "#A9844E",
  "Sultanato saadí": "#9C5B3B",
  "Sultanato alauí": "#A0473F",
  "Marruecos meridional · poderes locales": "#B79A6B",
  "Reino de Tremecén": "#7C8B4A",
  "Sultanato hafsí": "#4F7F86",
  "Regencia de Argel": "#3F8070",
  "Regencia de Túnez": "#4A8A78",
  "Regencia de Trípoli": "#558F7F",
  "Tripolitania de Qaraqush": "#B08B5C",
  "Tripolitania · tribus": "#BCA27E",
  "Cirenaica · tribus árabes": "#B08F63",
  "Fezzán": "#B4946A",
  "Tierras saharianas": "#CBB892",
  "Desierto sirio · tribus beduinas": "#C6B08A",
  // 6.0.14 · Middle East and Central Asia: deserts and tribal lands in sand,
  // local powers in muted tones.
  "Arabia · tribus beduinas": "#C9B48C",
  "Costa de Omán · tribus": "#BFA27A",
  "Turcomanos · tribus": "#BCA985",
  "Desiertos de Kavir y Lut": "#D3C4A1",
  "Desiertos de Turán": "#CEBD96",
  "Desiertos de Registán y Jarán": "#C7AF85",
  "Makrán · poderes locales": "#B39F7E",
  "Baluchistán · poderes locales": "#AE9775",
  "Yazira · poderes locales": "#B8A58A",
  "Al-Hasa · poderes locales": "#B9A27F",
  "Cáucaso norte · poderes locales": "#8FA39A",
  "Daguestán · poderes locales": "#9E9887",
  "Kanatos del Cáucaso": "#A2887A",
  "Califato abasí": "#3F4A3C",
  "Jerifato de La Meca": "#A08A4E",
  "Emirato de Diriyah": "#4E7A3A",
  "Jalayiríes": "#8E6F4E",
  "Imperio durrani": "#3F7F6A",
  "Jorasán afsárida": "#8E5F8A",
  "Sultanato ayubí": "#497F67",
  "Sultanato mameluco": "#B98A47",
  "Ocupación francesa de Egipto": "#295D8E",
  "Presidios españoles del Magreb": "#C5A62B",
  "Tabarca hispano-genovesa": "#C5A62B",
  "Plazas portuguesas del Magreb": "#298e47",
  "Tánger inglés": "#7A4F3B",
  "Trípoli de los caballeros de Malta": "#9B3A3A",

  Suecia: '#4D7192',
  Dinamarca: '#9B514C',
  Noruega: '#547B70',
  Rusia: '#60784A',
  Holstein: '#997B50',
  Brandeburgo: '#AD5C48',
  Sajonia: '#6B7A47',
  Hesse: '#637D72',
  'Imperio otomano': '#397C70',
  Transilvania: '#80619C',
  Herzegovina: '#9A7342',
  Lorena: '#A06D8A',
  Chipre: '#4F8C98',
  Morea: '#967747',
  Moravia: '#8A6EAD',
  Silesia: '#A47748',
  Trebisonda: '#3E8094',
  Epiro: '#B88654',
  'Señorío de Ioannina': '#B88654',
  'Epiro de los Tocco': '#A87952',
  'Condado de Temes': '#80619C',
  Brzeg: '#B39347',
  'Condado de Bihar': '#8964A0',
  'Eslavonia': '#967345',
  Meißen: '#75904D',
  Ferrara: '#A36E48',
  Florencia: '#9E5863',
  Mantua: '#788C4D',
  Monferrato: '#818C5C',
  Saluzzo: '#567D88',
  Parma: '#A48348',
  Toscana: '#9E5863',
  'Países Bajos': '#8E295C',
  Aragón: '#ba3737',
  "Condado de Barcelona": '#ba3737',
  Valencia: '#ba3737',
  Cerdeña: '#ba3737',
  Bohemia: '#6b56a5',
  Hungría: '#db772f',
  Polonia: '#da63cc',
  // 10.x: the Piast duchies of the fragmentation (lots 986–988) had no swatch and drew two
  // of the twelve fallback tones, so Greater Poland and Kraków, or Masovia and Kuyavia, looked
  // like one state. Each duchy gets its own tone; a duke holding several takes the senior one.
  'Ducado de Cracovia': '#C9A04A',
  'Ducado de Sandomierz': '#6F9A7A',
  'Ducado de Gran Polonia': '#7E8F4E',
  'Ducados de Sieradz y Łęczyca': '#5F8FA0',
  'Ducado de Cuyavia': '#A27A9E',
  Mazovia: '#B98A5E',
  Pomerelia: '#8A6A4F',
  Prusia: '#303C59',
  Austria: '#8E293C',
  'Austria Anterior': FORELANDS_TYROL_COLOR,
  Prilep: '#82639B',
  Kosovo: '#A77748',
  'Despotado de Serres': '#967256',
  'Despotado de Ioannina': '#AE7F43',
  Zeta: '#67865D',
  Albania: '#718F58',
  Atenas: '#426F9C',
  Acaya: '#567E99',
  'Ducado del Archipiélago': '#947047',
  'Condado palatino de Cefalonia y Zacinto': '#A57549',
  "Austria Interior": '#A64D5A',
  'Ducado de Estiria': '#B28964',
  'Carintia': '#AB785C',
  'Carniola': '#B79A66',
  'Transilvania habsbúrgica': '#80619C',
  'Norte de Serbia habsbúrgico': '#778BA0',
  'Oltenia habsbúrgica': '#7F89A5',
  Carintia: '#A64D5A',
  Tirol: '#996342',
  Baviera: '#69c4c4',
  Palatinado: '#b39364',
  'Palatinado-Neoburgo': '#ad8664',
  Cléveris: '#6b8a9c',
  Mark: '#8d7658',
  Ravensberg: '#8d7658',
  Luxemburgo: '#8E8B29',
  Bizancio: '#6A8E29',
  Lituania: '#43298E',
  Milán: '#1a6684',
  Venecia: '#327FA8',
  Saboya: SAVOY_COLOR,
  Piamonte: SAVOY_COLOR,
  Habsburgo: '#298E70',
  Brabante: '#568E29',
  Limburgo: '#298E84',
  Sicilia: '#8E6A29',
  Nápoles: '#56298E',
  Trinacria: '#6A298E',
  Castilla: '#efe558',
  León: '#efe558',
  España: '#C5A62B',
  Navarra: '#84a531',
  Mallorca: '#a34b43',
  Portugal: '#298e47',
  Francia: '#295D8E',
  // 6.3.9: the Republic is France under another government, not a new state.
  'República francesa': '#295D8E',
  Inglaterra: '#7A4F3B',
  // A related but distinct swatch marks the kingdom created in 1707.
  'Gran Bretaña': GREAT_BRITAIN_COLOR,
  Hannover: '#B58A3C',
  Escocia: '#4B6C83',
  Bretaña: '#298E36',
  Artois: '#8E6329',
  Henao: '#29708E',
  Holanda: ORANGE_NASSAU,
  'Provincias Unidas': ORANGE_NASSAU,
  'República Bátava': ORANGE_NASSAU,
  "Estados Pontificios": '#C9C6AE',
  "Imperio Latino": '#62298e',
  Provenza: '#298E49',
  Alemania: '#8E7729',
  "Sacro Imperio": '#2F8E29',
  Borgoña: '#8E295C',
  'Señorío de Malinas': '#7D6AA0',
  Tournai: '#5F7F9A',
  'Condado de Charolais': '#9C7B4E',
  'Señorío de Cuijk': '#6E8B5E',
  "Condado de Borgoña": '#C07A3E',
  Nevers: '#7E8C4A',
  Rethel: '#6F8F84',
  Auxerre: '#9A6A8F',
  Flandes: '#C9A23A',
  Namur: '#A0533F',
  "Güeldres": '#7A5B9A',
  Frisia: '#5E9AA8',
  Overijssel: '#A88A4A',
  Drente: '#8A9A5B',
  Groninga: '#6A7FB0',
  Zelanda: '#3E8E9E',
  Utrecht: '#A35D6A',
  Irlanda: '#45705D',
  Connacht: '#7FA174',
  Leinster: '#6C8F4E',
  "Tír Eoghain": '#2F6B4F',
  "Tír Chonaill": '#4F7A35',
  "Condado de Tyrone": '#2F6B4F',
  "Condado de Tyrconnell": '#4F7A35',
  Thomond: '#A3B86F',
  "Condado de Thomond": '#A3B86F',
  Desmond: '#5E8F3A',
  "Condado de Desmond": '#5E8F3A',
  "Condado de Clancare": '#5E8F3A',
  "Condado de Ulster": '#3E8278',
  Kildare: '#86A98F',
  Ormond: '#86A98F',
  Clanricarde: '#86A98F',
  "Vizcondado de Mayo": '#86A98F',
  // 6.0.14: Gaelic Ulster joins the Irish greens; lands without a stable
  // state (Sami, Inuit, early Finnish communities, the Karelian frontier) take
  // muted tones, like the Sahara and the Syrian desert.
  "Ulster gaélico": '#BBD3A4',
  Laponia: '#AEB09A',
  "Groenlandia inuit": '#B7C0C2',
  "Comunidades finesas": '#7E9479',
  "Carelia y Kainuu": '#B3A88E',
  "Corona de Castilla": '#C5A62B',
  "Corona de Aragón": '#ba3737',
  "Países Bajos y Flandes": '#8E295C',
  "Borgoña y Países Bajos": '#8E295C',
  "Las dos Borgoñas": '#8E295C',
  "Estados Italianos": '#6F7652',
  "Polonia-Lituania": POLAND_LITHUANIA_COLOR,
  // Fief of the Commonwealth: a lighter tone of the same family.
  Curlandia: '#D99AA8',
  "Bizancio y Oriente latino": '#6A8E29',
  Escandinavia: '#4F7393',
  Balcanes: '#6F5B7D',
  Bulgaria: '#7E6542',
  Serbia: '#76504A',
  Bosnia: '#57705F',
  Valaquia: '#6C5E85',
  Moldavia: '#7B6D45',
  Croacia: '#8B5D4C',
  Granada: '#4F7C68',
  Württemberg: '#8A684C',
  Pomerania: '#557486',
  Jülich: '#756489',
  Berg: '#567863',
  "Hesse-Kassel": '#6C7854',
  "Hesse-Darmstadt": '#80634D',
  Baden: '#7B5968',
  Brunswick: '#536F7E',
  Mecklemburgo: '#6D7151',
  'Kanato kazajo': KAZAKH_KHANATE_COLOR,
  Módena: '#7E5E42',
  Alençon: '#5D7090',
  Foix: '#6F7650',
  Armagnac: '#7C5960',
  Annandale: '#6B7581',
  York: '#6B7F4B',
  Suabia: '#756B4E',
  Urbino: '#718665',
  Pesaro: '#667A73',
  Ansbach: '#7C6752',
  Kulmbach: '#596E7C',
};

// Color de respaldo por si algún día añades un reino a PERSONAS y te
// olvidas de darle color aquí (para que no rompa nada, solo se vea gris).
export const REINO_COLOR_DEFAULT = '#5C5346';

// Una sola familia cromática para los feudos reunidos por los Valois de
// Borgoña y sus herederos. Fuera de estas personas cada territorio conserva
// su color propio; la pertenencia nunca se deduce del color.
const PERSONAS_HERENCIA_BORGONONA = new Set([
  'MARGFLAN', 'FEL2BORG', 'JUAN1BORG',
  'FEL3BORG', 'CAR1BORG', 'MARIABORG', 'FEL1CAST', 'CARLOS5', 'FEL2ESP',
]);
const FEUDOS_HERENCIA_BORGONONA = new Set([
  'Países Bajos', 'Charolais',
  'Borgoña', 'Condado de Borgoña', 'Artois', 'Flandes', 'Nevers', 'Rethel',
  'Auxerre', 'Ponthieu', 'Namur', 'Brabante', 'Limburgo', 'Henao', 'Holanda',
  'Zelanda', 'Luxemburgo', 'Güeldres', 'Frisia', 'Utrecht', 'Overijssel',
  'Drente', 'Groninga', 'Señorío de Malinas', 'Tournai', 'Tournaisis', 'Condado de Charolais', 'Señorío de Cuijk',
  'Condado de Mâcon',
]);
// The Catalan duchies of Greece were united to the Crown by Peter IV in 1380.
const CORONA_ARAGONESA = new Set([
  'Aragón', 'Condado de Barcelona', 'Valencia', 'Mallorca', 'Cerdeña',
  'Nápoles', 'Sicilia', 'Trinacria', 'Atenas', 'Ducado de Neopatria',
]);
const MONARQUIA_HISPANICA = new Set([
  'Castilla', 'León', 'Aragón', 'Condado de Barcelona', 'Valencia',
  'Mallorca', 'Cerdeña', 'Nápoles', 'Trinacria', 'Sicilia', 'Milán', 'Navarra',
]);
const DOMINIOS_INGLESES_EN_FRANCIA = new Set(['Normandía', 'Anjou', 'Maine', 'Turena', 'Poitou', 'Aquitania',
  'Ducado de Aquitania', 'Gascuña', 'Ponthieu', 'Calais']);
const ESTADOS_SABOYANOS = new Set(['Saboya', 'Piamonte', 'Sicilia', 'Cerdeña']);
const TIERRAS_AUSTRIACAS = new Set(['Austria', 'Austria Interior', 'Austria Anterior', 'Tirol', 'Carintia', 'Carniola', 'Ducado de Estiria',
  'Norte de Serbia habsbúrgico', 'Oltenia habsbúrgica', 'Banato de Temes', 'Reino de Galicia y Lodomeria']);
const ADMINISTRACION_AUSTRO_BOHEMIA = new Set(['Austria', 'Austria Interior', 'Tirol', 'Carintia', 'Carniola', 'Ducado de Estiria', 'Bohemia', 'Moravia', 'Silesia']);

// La pertenencia a un conjunto se evalúa por territorio y fecha; compartir
// dinastía o soberano nunca basta para colorear todos sus títulos por igual.
const AGRUPACIONES_POLITICAS = [
  {
    id:'nueva-planta',nombre:'Administración de Nueva Planta',desde:1707,
    territoriosPorFecha:year=>new Set(['Castilla','León','Aragón','Valencia',
      ...(year>=1715?['Mallorca']:[]),...(year>=1716?['Condado de Barcelona']:[])]),
    color:REINO_COLOR.España,aplica:active=>active.has('Castilla') && active.has('Aragón'),
    nota:'Integración administrativa de Aragón y Valencia desde 1707, Mallorca desde 1715 y Cataluña desde 1716. No supone uniformidad de todo el derecho privado ni incluye Navarra, Portugal o los dominios italianos.',
    fuente:'https://www.cultura.gob.es/archivos-aca/gl/actividades/documentos-para-la-historia-de-europa/nueva-planta.html',
  },
  {
    id:'ayubi',nombre:'Sultanato ayubí',territorios:new Set(['Egipto','Siria']),
    color:'#497F67',desde:1174,hasta:1193,
    aplica:activos=>activos.has('Egipto')&&activos.has('Siria'),
    nota:'Dominios egipcios y sirios reunidos por Saladino. La sucesión de 1193 no se representa automáticamente como un estado centralizado único.',
    fuente:'https://www.metmuseum.org/es/toah/ht/07/wae.html',
  },
  {
    id: 'corona-inglesa', nombre: 'Inglaterra y sus dominios en Francia',
    territorios: new Set(['Inglaterra', ...DOMINIOS_INGLESES_EN_FRANCIA]), color: ENGLISH_CROWN_COLOR, desde: 1154, hasta: 1558,
    aplica: activos => activos.has('Inglaterra') && [...DOMINIOS_INGLESES_EN_FRANCIA].some(t => activos.has(t)),
    nota: 'Tierras francesas del rey de Inglaterra: los dominios angevinos desde 1154, Gascuña y Ponthieu, las cesiones de Brétigny y Calais. Hasta 1337 se tenían en feudo del rey de Francia; cada ducado o condado conserva su título.',
    fuente: 'https://www.gasconrolls.org/fr/the-project/historical-introduction/index.html',
  },
  {
    // V5.34: the Hohenzollern lands under one elector, and from 1701 one king.
    // 6.4.2: the composite monarchy takes Prussia’s established dark blue.
    id: 'brandeburgo-prusia', nombre: 'Brandeburgo-Prusia',
    territorios: new Set(['Brandeburgo', 'Prusia', 'Cléveris', 'Mark', 'Ravensberg']),
    color: REINO_COLOR.Prusia, desde: 1618, hasta: 1700,
    aplica: activos => activos.has('Brandeburgo') && activos.has('Prusia'),
    nota: 'Desde 1618 los electores de Brandeburgo son también duques de Prusia, y desde 1614 tienen Cléveris, Mark y Ravensberg. Cada territorio conserva su título; la Prusia ducal fue feudo polaco hasta 1657.',
    fuente: 'https://www.treccani.it/enciclopedia/brandeburgo_(Dizionario-di-Storia)/',
  },
  {
    id: 'reino-de-prusia', nombre: 'Monarquía prusiana',
    territorios: new Set(['Brandeburgo', 'Prusia', 'Cléveris', 'Mark', 'Ravensberg', 'Silesia']),
    color: REINO_COLOR.Prusia, desde: 1701, hasta: 1800,
    aplica: activos => activos.has('Prusia') && activos.has('Brandeburgo'),
    nota: 'Desde 1701 los electores de Brandeburgo son reyes en Prusia; sus tierras comparten soberano y administración, también la Silesia conquistada en 1742. Cada territorio conserva su título.',
    fuente: 'https://www.enciclopedia.cat/gran-enciclopedia-catalana/prussia',
  },
  {
    id: 'trinacria-atenas', nombre: 'Trinacria y los ducados de Atenas y Neopatria',
    territorios: new Set(['Trinacria', 'Atenas', 'Ducado de Neopatria']),
    color: REINO_COLOR.Trinacria, desde: 1355, hasta: 1377,
    aplica: activos => activos.has('Trinacria') && activos.has('Atenas'),
    nota: 'Federico III de Sicilia heredó en 1355 los ducados catalanes de Grecia y los gobernó como duque, con vicarios generales. Los ducados conservaron instituciones propias.',
    fuente: 'https://www.enciclopedia.cat/gran-enciclopedia-catalana/ducat-datenes',
  },
  {
    id: 'polonia-lituania', nombre: 'Mancomunidad de Polonia-Lituania',
    territorios: new Set(['Polonia', 'Lituania', 'Polonia-Lituania']),
    color: REINO_COLOR['Polonia-Lituania'], desde: 1569, hasta: 1795,
    aplica: activos => activos.has('Polonia') && activos.has('Lituania'),
    nota: 'La Unión de Lublin de 1569 creó una mancomunidad con monarca y parlamento comunes. La Corona y el Gran Ducado conservan sus títulos e instituciones; Curlandia y la Prusia ducal no se convierten por ello en provincias de la Corona.',
    fuente: 'https://zpe.gov.pl/a/droga-do-unii-realnej/DB6cUAxPR',
  },
  {
    id: 'tocco', nombre: 'Dominios de los Tocco',
    territorios: new Set(['Epiro de los Tocco', 'Condado palatino de Cefalonia y Zacinto']),
    color: '#A57549', desde: 1411,
    aplica: activos => activos.has('Epiro de los Tocco') && activos.has('Condado palatino de Cefalonia y Zacinto'),
    nota: 'Dominios insulares y continentales reunidos bajo un mismo gobernante. El condado palatino y el despotado conservan títulos y superficies fechadas propios.',
    fuente: 'https://castleroute.culture.gov.gr/en/castle-of-st-george/',
  },
  {
    id: 'corona-san-esteban', nombre: 'Corona de San Esteban',
    territorios: new Set(['Hungría', 'Croacia', 'Eslavonia']),
    territoriosPorFecha: año => new Set(['Hungría', 'Croacia', 'Eslavonia', ...(año <= 1540 ? ['Transilvania'] : [])]),
    color: REINO_COLOR.Hungría, desde: 1200,
    aplica: activos => activos.has('Hungría'),
    nota: 'Reinos de la Corona húngara y, antes de la separación oriental, su voivodato de Transilvania. Cada título conserva su identidad; un príncipe transilvano independiente o un tributario otomano no se integra por compartir soberano o vecindad.',
    fuente: 'https://mek.oszk.hu/02000/02086/02086.htm',
  },
  {
    id: 'monarquia-hispanica', nombre: 'Monarquía Hispánica', territorios: MONARQUIA_HISPANICA,
    color: REINO_COLOR.España, desde: 1516,
    aplica: (activos) => activos.has('Castilla') && activos.has('Aragón'),
    nota: 'Conjunto de coronas y dominios de la monarquía. Portugal conservó una administración propia durante la unión dinástica de 1580–1640.',
    fuente: 'https://www.eusko-ikaskuntza.eus/PDFAnlt/rievcuadernos/05/05013019.pdf',
  },
  {
    id: 'corona-aragon', nombre: 'Corona de Aragón', territorios: CORONA_ARAGONESA,
    color: REINO_COLOR.Aragón, desde: -Infinity,
    aplica: (activos) => activos.has('Aragón'),
    nota: 'Los reinos y territorios de la Corona mantenían instituciones propias.',
    fuente: 'https://www.enciclopedia.cat/gran-enciclopedia-catalana/corona-catalanoaragonesa',
  },
  {
    id: 'castilla-leon', nombre: 'Coronas de Castilla y León', territorios: new Set(['Castilla', 'León']),
    color: REINO_COLOR.Castilla, desde: 1230,
    aplica: (activos) => activos.has('Castilla') && activos.has('León'),
    nota: 'Corona de Castilla desde 1230; el mapa conserva las denominaciones de Castilla y León.',
    fuente:'https://blog.congreso.es/leon-cuna-del-parlamentarismo-10-preguntas-con-sus-10-respuestas-sobre-los-decreta-de-la-curia-regia-de-1188/',
  },
  {
    id: 'austro-bohemia', nombre: 'Administración austro-bohemia', territorios: ADMINISTRACION_AUSTRO_BOHEMIA,
    territoriosPorFecha: año => new Set([...ADMINISTRACION_AUSTRO_BOHEMIA, ...(año>=1772?['Reino de Galicia y Lodomeria']:[]), ...(año>=1797?['Venecia']:[])]),
    color: REINO_COLOR.Austria, desde: 1749,
    aplica: (activos) => activos.has('Austria') && activos.has('Bohemia'),
    nota: 'Las reformas de 1749 centralizaron la administración de las tierras austríacas y bohemias; Hungría quedó fuera de esa integración. El color incorpora además los dominios directos de Galicia desde 1772 y la Venecia anexionada desde 1797, manteniendo sus títulos y sus regímenes provinciales.',
    fuente: 'https://www.habsburger.net/de/kapitel/die-maria-theresianischen-reformen',
  },
  {
    id: 'corona-bohemia', nombre: 'Corona de San Wenceslao',
    territorios: new Set(['Bohemia', 'Moravia', 'Silesia']), color: REINO_COLOR.Bohemia, desde: 1348,
    aplica: activos => activos.has('Bohemia'),
    nota: 'Las Tierras de la Corona de Bohemia (Corona regni Bohemiae), constituidas por Carlos IV en 1348 y puestas bajo el patronazgo de san Wenceslao: el reino de Bohemia, el margraviato de Moravia y los ducados silesios que esta persona gobierna efectivamente. Los títulos provinciales se conservan; la Silesia prusiana no se incorpora a un monarca habsbúrgico.',
    fuente: 'https://www.psp.cz/eknih/snemy/v010/1527/t016200.htm',
  },
  {
    id:'tirol-austria-anterior',nombre:'Tirol y Austria Anterior',desde:1564,hasta:1665,
    territorios:new Set(['Tirol','Austria Anterior']),color:FORELANDS_TYROL_COLOR,
    aplica:active=>active.has('Tirol')&&active.has('Austria Anterior')&&!active.has('Austria'),
    nota:'Tirol y las tierras anteriores austríacas bajo la rama tirolesa de los Habsburgo.',
    fuente:'https://www.habsburger.net/de/personen/habsburger/ferdinand-karl',
  },
  {
    id: 'tierras-austriacas', nombre: 'Tierras austríacas reunidas', territorios: TIERRAS_AUSTRIACAS,
    color: REINO_COLOR.Austria, desde: -Infinity,
    aplica: (activos) => [...TIERRAS_AUSTRIACAS].filter(territorio => activos.has(territorio)).length > 1,
    nota: 'El tono común reúne las tierras austríacas y provincias administradas directamente que esta persona gobernó a la vez. Sus títulos e identidades territoriales se conservan; Bohemia y Hungría requieren sus propias agrupaciones documentadas.',
    fuente: 'https://www.habsburger.net/en/chapter/tripartite-division-austrian-inheritance',
  },
  {
    id: 'saboya', nombre: 'Estados saboyanos', territorios: ESTADOS_SABOYANOS,
    color: REINO_COLOR.Saboya, desde: -Infinity,
    aplica: activos => (activos.has('Saboya')||activos.has('Piamonte'))&&[...ESTADOS_SABOYANOS].filter(t=>activos.has(t)).length>1,
    nota: 'Conjunto de territorios gobernados por la casa de Saboya, solo cuando su gobierno está fechado y activo.',
    fuente:'https://www.treccani.it/enciclopedia/savoia_(Dizionario-di-Storia)/',
  },
  {
    id: 'paises-bajos', nombre: 'Países Bajos habsbúrgicos', territorios: FEUDOS_HERENCIA_BORGONONA,
    color: BURGUNDIAN_COLOR, desde: 1549,
    aplica: activos => ['Brabante', 'Flandes', 'Luxemburgo', 'Señorío de Malinas'].filter(t => activos.has(t)).length > 1,
    nota: 'Sucesión común de las provincias desde la Pragmática Sanción de 1549. Cada título conserva su identidad y solo su superficie bajo control en el año elegido. No incluye las provincias rebeldes por una pretensión del soberano.',
    fuente: 'https://en.wikisource.org/wiki/Translation:Pragmatic_Sanction_of_1549',
  },
  {
    id: 'herencia-borgonona', nombre: 'Estados borgoñones', territorios: FEUDOS_HERENCIA_BORGONONA,
    // Before 1384 Flanders, Artois, the county and the duchy had different
    // rulers; Margaret III's lands join the duke's only from her accession.
    color: BURGUNDIAN_COLOR, desde: 1384,
    aplica: (_activos, persona) => PERSONAS_HERENCIA_BORGONONA.has(persona?.id),
    nota: 'Feudos reunidos bajo los duques Valois de Borgoña desde 1384 y su herencia. Antes de compartir duque, cada condado conserva su color; la agrupación no incluye otros reinos del mismo soberano.',
    fuente:'https://www.rijksmuseum.nl/en/collection/publication/Magnanimous-dukes-and-rising-States-the-unification-of-the-Burgundian-Netherlands-1380-1480--874651fcd8faa6b464780b2cb0ac84d9',
  },
];

// Foreign-policy groupings belong to the common map. A personal map may merge
// jurisdictions only where a dated administrative integration is documented.
// Sharing a monarch, dynasty, royal title or foreign policy is insufficient.
const UNION_PERSONAL_RULE='union-mismo-soberano-exterior';
export const MAP_GROUP_REVIEW = Object.freeze({
  'nueva-planta':{personal:true,reason:'Integración administrativa escalonada en 1707, 1715 y 1716; queda dentro de España en el mapa personal.'},
  'castilla-leon':{personal:true,reason:'Corona común desde 1230; se conservan los nombres de los reinos.'},
  'austro-bohemia':{personal:true,reason:'Administración central conjunta desde 1749.'},
  'ayubi':{personal:false,reason:'Dominios reunidos por Saladino; no perpetuar la unidad tras su sucesión.'},
  'corona-inglesa':{personal:false,reason:'Feudos continentales tenidos del rey de Francia; conservan su color y su trama.'},
  'brandeburgo-prusia':{personal:false,reason:'Unión personal de Brandeburgo y Prusia en 1618–1700; sus administraciones y estatutos territoriales se mantienen separados.'},
  'reino-de-prusia':{personal:true,reason:'Monarquía prusiana con soberano y administración comunes; los títulos provinciales siguen en el inspector.'},
  'trinacria-atenas':{personal:false,reason:'El rey de Trinacria gobierna los ducados griegos por vicarios; los ducados conservan sus instituciones propias.'},
  'polonia-lituania':{personal:true,reason:'Mancomunidad con monarca y parlamento comunes desde 1569.'},
  'tocco':{personal:true,reason:'Condado y despotado del mismo gobernante; los títulos siguen en el inspector.'},
  'corona-san-esteban':{personal:true,reason:'Reinos de la Corona húngara; la separación transilvana sigue fechada.'},
  'monarquia-hispanica':{personal:false,reason:'La monarquía compuesta reúne reinos con administraciones propias; las incorporaciones de Nueva Planta se aplican por separado y por fecha.'},
  'corona-aragon':{personal:false,reason:'Los reinos y el principado conservan instituciones y administraciones propias; Nueva Planta tiene su regla fechada.'},
  'corona-bohemia':{personal:true,reason:'Tierras de la Corona de Bohemia desde 1348.'},
  'tirol-austria-anterior':{personal:true,reason:'Tirol y las tierras anteriores bajo su propia rama soberana.'},
  'tierras-austriacas':{personal:true,reason:'Tierras austríacas reunidas por la misma persona; las particiones con otro gobernante no se funden.'},
  'saboya':{personal:true,excluye:new Set(['Sicilia','Cerdeña']),reason:'Los dominios continentales forman su conjunto; los reinos insulares mantienen administración propia y no se funden en el mapa personal.'},
  'paises-bajos':{personal:true,reason:'Sucesión común desde 1549: un solo conjunto, sin dividirlo en provincias.'},
  'herencia-borgonona':{personal:true,reason:'Estados borgoñones: un solo conjunto, distinto de los demás reinos del soberano.'},
  'monarquia-premislida-exterior':{personal:false,reason:'Unión personal deshecha en 1276; cada dominio conserva su color.'},
  'coronas-bohemia-polonia-exterior':{personal:false,reason:'Bohemia y Polonia comparten soberano, pero conservan sus instituciones; el mapa personal distingue sus entidades.'},
  'union-polonia-hungria-exterior':{personal:false,reason:'Unión personal transitoria de dos coronas, como Portugal en 1580–1640.'},
  'ladislao-postumo-exterior':{personal:false,reason:'Unión personal de un monarca menor, deshecha en 1457.'},
  'matias-corvino-exterior':{personal:false,reason:'Conquistas reunidas por Matías y separadas en 1490.'},
  'union-bohemia-hungria-exterior':{personal:false,reason:'Unión personal de dos coronas electivas; la integración comienza con la monarquía austríaca.'},
  'napoles-sicilia-borbon-exterior':{personal:false,reason:'Nápoles y Sicilia conservan administraciones separadas; su unión de 1816 queda fuera de esta agrupación.'},
  'austria-interior-exterior':{personal:true,reason:'Rama de Austria Interior: reúne solo sus propios gobiernos.'},
  'monarquia-hispanica-exterior':{personal:false,reason:'En el mapa personal se usa España; Portugal y los Países Bajos forman unidades propias.'},
  'monarquia-austriaca-exterior':{personal:false,reason:'La dirección dinástica común no integra todas las administraciones; la integración austro-bohemia de 1749 tiene su regla propia y excluye Hungría.'},
  'dinamarca-noruega-exterior':{personal:true,reason:'Reinos unidos bajo dirección danesa desde 1537.'},
  'monarquia-danesa-ducados':{personal:false,reason:'Dirección exterior de la monarquía; los ducados conservan identidad jurídica y sus propios colores personales.'},
  [UNION_PERSONAL_RULE]:{personal:false,reason:'Criterio general del panorama: las coronas que un mismo soberano gobierna a la vez comparten color; en el mapa personal cada corona conserva el suyo.'},
});

// The panorama applies one rule to every monarch: crowns ruled at the same
// time by the same sovereign share the colour of the senior crown, as the
// documented unions above already do. Only effective sovereign mandates count,
// never claims, regencies, delegated or disputed rule; fiefs keep their tint.
const UNION_CROWN_CLASSES=new Set(['imperio','reinado','zarato','sultanato','gran_ducado','electorado']);
const UNION_CLASS_RANK={imperio:0,reinado:1,zarato:1,sultanato:1,gran_ducado:2,electorado:3};
// Bavaria leads the Wittelsbach union of 1777: Charles Theodore moved his court to Munich and
// the electorate was known as Pfalz-Bayern; the Palatinate takes the Bavarian blue, not the reverse.
const UNION_SENIOR_CROWNS=['Gran Bretaña','Inglaterra','Francia','Castilla','Polonia','Hungría','Bohemia','Dinamarca','Suecia','Nápoles','Aragón','Baviera'];
const UNION_COLOR_OVERRIDES=[{members:['Polonia','Lituania'],color:POLAND_LITHUANIA_COLOR}];
const UNION_RULE={
  id:UNION_PERSONAL_RULE,nombre:'Unión bajo un mismo soberano',desde:1200,hasta:1800,
  nota:'Coronas gobernadas a la vez por el mismo soberano, con una dirección exterior común. Cada reino conserva su título, sus leyes y sus instituciones; el color común dura solo mientras dura el gobierno simultáneo efectivo.',
  fuente:'https://www.eusko-ikaskuntza.eus/PDFAnlt/rievcuadernos/05/05013019.pdf',
};
const joinNames=names=>names.length<2?names.join(''):`${names.slice(0,-1).join(', ')} ${/^h?i(?!e)/i.test(names.at(-1))?'e':'y'} ${names.at(-1)}`;

function personalUnionInPanorama(persona,año,activeMandates,groups) {
  if(SEPARATE_EXTERIOR_POLICIES[persona?.id])return groups;
  const crowns=activeMandates.filter(m=>UNION_CROWN_CLASSES.has(m.clase));
  if(crowns.length<2)return groups;
  const units=[];
  for(const group of groups){
    const members=crowns.filter(m=>group.territorios.has(m.territorio));
    if(members.length)units.push({group,members});
  }
  for(const mandate of crowns){
    if(units.some(unit=>unit.members.some(m=>m.territorio===mandate.territorio)))continue;
    units.push({group:null,members:[mandate]});
  }
  if(units.length<2)return groups;
  const rank=unit=>Math.min(...unit.members.map(m=>UNION_CLASS_RANK[m.clase]??9));
  const priority=unit=>Math.min(...unit.members.map(m=>{const p=UNION_SENIOR_CROWNS.indexOf(m.territorio);return p<0?99:p;}));
  const since=unit=>Math.min(...unit.members.map(m=>m.desde??año));
  const senior=[...units].sort((a,b)=>rank(a)-rank(b)||Number(!a.group)-Number(!b.group)||priority(a)-priority(b)||since(a)-since(b)
    ||a.members[0].territorio.localeCompare(b.members[0].territorio,'es'))[0];
  const territorios=new Set(units.flatMap(unit=>unit.group?[...unit.group.territorios]:unit.members.map(m=>m.territorio)));
  const ordered=[senior,...units.filter(u=>u!==senior)];
  const crownNames=[...new Set(ordered.flatMap(unit=>unit.members.map(m=>m.territorio)))];
  const parts=[...new Set(ordered.flatMap(unit=>unit.group?[unit.group.nombre]:unit.members.map(m=>m.territorio)))];
  const override=UNION_COLOR_OVERRIDES.find(o=>o.members.every(t=>territorios.has(t)));
  const seniorColor=senior.group?.color || REINO_COLOR[senior.members[0].territorio] || fallbackTerritoryColor(senior.members[0].territorio);
  const merged={...UNION_RULE,regla:UNION_PERSONAL_RULE,
    id:senior.group?.id && units.filter(u=>u.group).length===1 ? senior.group.id : `${UNION_PERSONAL_RULE}:${persona.id}`,
    nombre:joinNames(parts),partesUnion:parts,coronasUnion:crownNames,
    nota:UNION_RULE.nota,fuente:senior.group?.fuente || UNION_RULE.fuente,
    color:override?.color || seniorColor,territorios,miembros:territorios};
  return [merged,...groups.filter(group=>!units.some(unit=>unit.group===group))];
}

const EXTERIOR_UNIONS = [
  {
    id:'monarquia-danesa-ducados',nombre:'Monarquía danesa',desde:1721,hasta:1800,
    territoriosPorFecha:year=>new Set(['Dinamarca','Noruega','Schleswig',...(year>=1773?['Holstein']:[])]),
    color:REINO_COLOR.Dinamarca,aplica:active=>active.has('Dinamarca')&&active.has('Schleswig'),
    nota:'Schleswig reunido bajo la Corona desde 1721 y Holstein desde 1773, solo con mandato efectivo y superficie fechada. Mantienen leyes y estatutos ducales. No incorpora retrospectivamente las partes de Gottorp ni pinta la ocupación de 1713 como integración jurídica.',
    fuente:'https://lex.dk/Slesvig-Holstens_historie_siden_1721',
  },
  {
    id:'monarquia-premislida-exterior',nombre:'Dominios de Otakar II',desde:1253,hasta:1278,
    territorios:new Set(['Bohemia','Moravia','Austria','Ducado de Estiria','Carintia','Carniola']),
    color:REINO_COLOR.Bohemia,aplica:(_active,person)=>person?.id==='OTAK2',
    nota:'Dominios efectivamente reunidos por Otakar II, con títulos e instituciones distintos. Los ducados austríacos salen al terminar su gobierno en 1276. No anticipa la constitución de la Corona de Bohemia de 1348.',
    fuente:'https://www.habsburger.net/de/kapitel/koenig-ottokars-glueck-und-ende',
  },
  {
    // The common ruler supplies the foreign-policy colour. This does not make
    // Bohemia and Poland one administration on the personal map.
    id:'coronas-bohemia-polonia-exterior',nombre:'Bohemia-Polonia',desde:1291,hasta:1306,
    territorios:new Set(['Bohemia','Moravia','Alta Lusacia','Polonia','Ducado de Cracovia','Ducado de Sandomierz','Ducado de Gran Polonia',
      'Ducados de Sieradz y Łęczyca','Ducado de Cuyavia','Pomerelia']),
    color:REINO_COLOR.Bohemia,aplica:(_active,person)=>['WEN2','WEN3'].includes(person?.id),
    nota:'Dominios de Wenceslao II y Wenceslao III: Bohemia y Moravia, los ducados de Cracovia y Sandomierz desde 1291–1292 y, tras la coronación en Gniezno de 1300, el reino de Polonia. Cada corona conserva su título e instituciones; la unión termina con el asesinato de Wenceslao III en 1306.',
    fuente:'https://www.deutsche-biographie.de/sfz41769.html#adbcontent',
  },
  {
    id:'union-polonia-hungria-exterior',nombre:'Unión de Polonia y Hungría',desde:1370,hasta:1444,
    territorios:new Set(['Polonia','Hungría','Croacia','Eslavonia']),color:REINO_COLOR.Hungría,
    aplica:(active,person)=>['LUIS1','LADI3'].includes(person?.id)&&active.has('Polonia')&&active.has('Hungría'),
    nota:'Coronas reunidas bajo Luis I (1370–1382) y Ladislao III (1440–1444), solo durante sus gobiernos simultáneos. Polonia y Hungría conservan leyes e instituciones propias; no se prolonga la unión durante los interregnos.',
    fuente:'https://mek.oszk.hu/02000/02086/02086.htm',
  },
  {
    id:'ladislao-postumo-exterior',nombre:'Dominios de Ladislao el Póstumo',desde:1445,hasta:1457,
    territorios:new Set(['Austria','Hungría','Croacia','Eslavonia','Bohemia','Moravia','Silesia']),
    color:REINO_COLOR.Austria,aplica:(_active,person)=>person?.id==='LADISLAOPOST',
    nota:'Reinos y ducado del mismo monarca menor de edad, con regentes y gobiernos propios. Bohemia solo se incorpora desde su acceso de 1453; en 1447 continúa su interregno.',
    fuente:'https://www.habsburger.net/en/chapter/ladislaus-posthumous-child-king',
  },
  {
    id:'matias-corvino-exterior',nombre:'Dominios de Matías Corvino',desde:1458,hasta:1490,
    territorios:new Set(['Hungría','Croacia','Eslavonia','Moravia','Silesia']),color:REINO_COLOR.Hungría,
    aplica:(_active,person)=>person?.id==='MATIAS1HUN',
    nota:'Reúne únicamente los gobiernos territoriales efectivos de Matías: Moravia y Silesia desde 1469. La pretensión al título de rey de Bohemia no le entrega Praga ni la Bohemia gobernada por Jorge y Ladislao.',
    fuente:'https://mek.oszk.hu/00900/00940/html/doc/c300646.htm',
  },
  {
    id:'union-bohemia-hungria-exterior',nombre:'Unión de Bohemia y Hungría',desde:1490,hasta:1526,
    territorios:new Set(['Bohemia','Moravia','Silesia','Hungría','Croacia','Eslavonia']),color:REINO_COLOR.Hungría,
    aplica:active=>active.has('Bohemia')&&active.has('Hungría'),
    nota:'Unión bajo Ladislao II Jagellón y Luis II. Se conservan las coronas y las instituciones de cada reino; la unión solo comprende los gobiernos efectivos registrados.',
    fuente:'https://mek.oszk.hu/02000/02086/02086.htm',
  },
  {
    id:'napoles-sicilia-borbon-exterior',nombre:'Monarquía de Nápoles y Sicilia',desde:1734,hasta:1800,
    territorios:new Set(['Nápoles','Trinacria','Sicilia']),color:REINO_COLOR.Nápoles,
    aplica:(active,person)=>['CARLOS3ESP','FERN4NAP'].includes(person?.id)&&active.has('Nápoles')&&(active.has('Trinacria')||active.has('Sicilia')),
    nota:'Coronas reunidas bajo Carlos de Borbón y su hijo Fernando. Los dos reinos conservan su identidad; no se anticipa el Reino de las Dos Sicilias creado en 1816. La república napolitana de 1799 conserva su propia atribución territorial.',
    fuente:'https://giurcost.org/contents/giurcost/cronache/memoria13/fondamentaleduesicilie.pdf',
  },
  {
    id:'austria-interior-exterior',nombre:'Austria Interior',desde:1564,hasta:1618,
    territorios:new Set(['Austria','Austria Interior','Carintia','Carniola','Ducado de Estiria']),
    color:REINO_COLOR['Austria Interior'],
    aplica:(active,person,year)=>active.has('Austria Interior')
      && !reinadosActivos(person,year,{soloEfectivos:true}).some(m=>m.territorio==='Austria'&&!m.ambito),
    nota:'Rama de Austria Interior durante la partición de la herencia. Solo reúne sus gobiernos activos y no absorbe Viena, Tirol ni otros dominios por compartir dinastía.',
    fuente:'https://www.habsburger.net/en/chapter/tripartite-division-austrian-inheritance',
  },
  {
    id:'monarquia-hispanica-exterior',nombre:'Monarquía Hispánica',desde:1516,
    territoriosPorFecha: year => new Set([...MONARQUIA_HISPANICA, 'Sicilia', ...FEUDOS_HERENCIA_BORGONONA,
      ...(year >= 1580 && year <= 1640 ? ['Portugal'] : [])]),
    color:REINO_COLOR.España, aplica:(active,person,year)=>(active.has('Castilla') && active.has('Aragón'))
      || (year>=1598&&year<=1621&&['ALB7AUST','ISABCLARAEUG'].includes(person?.id)&&active.has('Países Bajos')),
    nota:'Dirección exterior común con reinos e instituciones propios. Los archiduques conservan su soberanía en 1598–1621 dentro del sistema estratégico y militar hispánico. Portugal se incorpora en 1580–1640; cada provincia requiere gobierno efectivo y geometría fechada.',
    fuente:'https://ensina.rtp.pt/artigo/a-uniao-iberica-apos-a-crise-dinastica-de-1580/',
  },
  {
    id:'monarquia-austriaca-exterior',nombre:'Monarquía de los Habsburgo austríacos',desde:1526,
    territoriosPorFecha:year=>new Set([...TIERRAS_AUSTRIACAS,...ADMINISTRACION_AUSTRO_BOHEMIA,
      'Hungría','Croacia','Eslavonia','Transilvania habsbúrgica','Milán','Mantua','Parma','Nápoles','Trinacria','Sicilia','Cerdeña', // 8.7.0: Mantua (1708–1797) and Parma (1736–1748)
      ...FEUDOS_HERENCIA_BORGONONA,...(year>=1797?['Venecia']:[])]),
    color:REINO_COLOR.Austria, aplica:active=>active.has('Austria') && (active.has('Bohemia') || active.has('Hungría')),
    nota:'Dirección común de los dominios efectivamente gobernados por este soberano. Excluye el marco imperial, la Hungría otomana y los principados transilvanos independientes o tributarios. Las ramas austríacas con otro gobernante conservan su agrupación.',
    fuente:'https://www.habsburger.net/en/chapter/ferdinand-i-founder-austrian-habsburg-monarchy',
  },
  {
    id:'dinamarca-noruega-exterior',nombre:'Dinamarca-Noruega',desde:1537,hasta:1800,
    territorios:new Set(['Dinamarca','Noruega']),color:REINO_COLOR.Dinamarca,
    aplica:active=>active.has('Dinamarca') && active.has('Noruega'),
    nota:'Dirección monárquica común desde la reorganización de 1536–1537. No absorbe Suecia, los ducados de Gottorp ni las uniones nórdicas anteriores por parentesco o pretensión.',
    fuente:'https://www.norgeshistorie.no/kirkestat/1108-selvstendighetstap-og-foreningstid.html',
  },
];

// Spain is evaluated before the Aragonese, Castilian and Nueva Planta
// groups it contains, so a personal map shows one Spanish swatch.
let personalGroups=null;
const PERSONAL_GROUPS=()=>personalGroups??=[...EXTERIOR_UNIONS,
  ...AGRUPACIONES_POLITICAS.filter(group=>group.id==='monarquia-hispanica'),
  ...AGRUPACIONES_POLITICAS.filter(group=>group.id!=='monarquia-hispanica')]
  .filter(group=>MAP_GROUP_REVIEW[group.id].personal);

// Apply the rule to eligible mandates, not to a family name or a royal title.
// Delegates and claimants cannot create a union or provide membership.
export function agrupacionesPoliticasEnMapa(persona, año, {view = 'personal'} = {}) {
  const activos = new Set(reinadosActivos(persona, año, {soloEfectivos:true})
    .filter(m=>authorityKind(m,año)==='sovereign').map(m=>m.territorio));
  const cubiertos = new Set(), result=[];
  const groups=view==='panorama' ? [...EXTERIOR_UNIONS,...AGRUPACIONES_POLITICAS] : PERSONAL_GROUPS();
  for (const original of groups) {
    const grupo=original.territoriosPorFecha ? {...original,territorios:original.territoriosPorFecha(año)} : original;
    if (año < grupo.desde || año > (grupo.hasta ?? Infinity) || !grupo.aplica(activos,persona,año)) continue;
    const excluidos=view==='panorama' ? null : MAP_GROUP_REVIEW[grupo.id].excluye;
    const propios=[...grupo.territorios].filter(t=>activos.has(t)&&!cubiertos.has(t)&&!excluidos?.has(t));
    if (!propios.length) continue;
    propios.forEach(t=>cubiertos.add(t));
    result.push({...grupo,territorios:new Set(propios),
      miembros:new Set([...grupo.territorios].filter(t=>!excluidos?.has(t)))});
  }
  if(view!=='panorama')return result;
  const soberanos=reinadosActivos(persona,año,{soloEfectivos:true})
    .filter(m=>authorityKind(m,año)==='sovereign'&&!['Alemania','Sacro Imperio'].includes(m.territorio));
  return personalUnionInPanorama(persona,año,soberanos,result);
}

// Distinct legal governments must not accidentally inherit identical swatches
// from the old crown-wide palette. Integrated groups override these colours.
// Without a palette entry, unrelated governments must not share one grey that
// reads as a union (the Saxon duchies, Gran Bretaña and Hannover did): derive
// a stable muted tone from the territory's name instead.
const FALLBACK_TERRITORY_COLORS = ['#7D6B8A','#6F8A6B','#8A7A5C','#5E7F8C','#8C6464','#6A7C99',
  '#90805A','#5F8A7A','#8B6E8E','#7B8F5B','#9A7266','#5D6F8F'];
const fallbackTerritoryColor = territorio => FALLBACK_TERRITORY_COLORS[fnv1a(territorio) % FALLBACK_TERRITORY_COLORS.length];
const PERSONAL_TERRITORY_COLORS = Object.freeze({
  León:'#B09B4A','Condado de Barcelona':'#A87539',Valencia:'#A45967',Cerdeña:'#577C62',
  Piamonte:'#758B4E',Ravensberg:'#648593',
  // 7.0.3: the duchy keeps the green of its map polity when Charles William Ferdinand paints it.
  'Principado de Brunswick-Wolfenbüttel':'hsl(147.3 48.0% 52.0%)',
});
// The Castilian presidios enter the shared Spanish palette in 1516, with the crowns.
export const datedTerritoryColor=(territory,year)=>territory==='Presidios españoles del Magreb'&&year<1516?REINO_COLOR.Castilla:REINO_COLOR[territory];
// A Piast duke ruling several duchies at once (Boleslaus V in Kraków and Sandomierz,
// Casimir I in Kuyavia and Łęczyca-Sieradz) paints them all with his senior duchy.
const PIAST_DUCHY_SENIORITY=['Ducado de Cracovia','Ducado de Gran Polonia','Ducado de Sandomierz',
  'Mazovia','Ducado de Cuyavia','Ducados de Sieradz y Łęczyca','Pomerelia'];
const piastSeniorDuchy=(persona,territorio,año)=>{
  if(!PIAST_DUCHY_SENIORITY.includes(territorio))return territorio;
  const held=new Set(reinadosActivos(persona,año,{soloEfectivos:true}).map(m=>m.territorio));
  return PIAST_DUCHY_SENIORITY.find(t=>held.has(t))||territorio;
};
export function colorTerritorioEnMapa(persona, territorio, año) {
  const paleta=persona?piastSeniorDuchy(persona,territorio,año):territorio;
  const base=PERSONAL_TERRITORY_COLORS[territorio] || datedTerritoryColor(paleta,año) || fallbackTerritoryColor(territorio);
  const grupos=agrupacionesPoliticasEnMapa(persona,año);
  // A dated cartographic supplement without its own mandate (Charolais,
  // Cuijk) follows the group it belongs to; a recorded title never does.
  const agrupacion=grupos.find(g=>g.territorios.has(territorio))
    || (!reinadosActivos(persona,año).some(m=>m.territorio===territorio) ? grupos.find(g=>g.miembros.has(territorio)) : null);
  return agrupacion?.color || base;
}

export function politicalGroupingReview() {
  return [...EXTERIOR_UNIONS,...AGRUPACIONES_POLITICAS,UNION_RULE].map(group=>({
    id:group.id,label:group.nombre,from:group.desde,through:group.hasta??1800,
    personal:MAP_GROUP_REVIEW[group.id]?.personal || false,
    note:group.nota,source:group.fuente || null,reason:MAP_GROUP_REVIEW[group.id]?.reason || group.nota,
  }));
}

// ---------------------------------------------------------------------------
// Versiones territoriales por fecha: los límites de un reino no fueron los
// mismos en 1250 que en 1400. En vez de mantener varios mapas SVG distintos,
// versionamos el propio REINO_A_IDS: cada reino puede tener una lista de
// "versiones" con un rango de fechas [desde, hasta) y los IDs del SVG que le
// corresponden en ese periodo. Un reino que no aparezca aquí simplemente usa
// los IDs fijos de REINO_A_IDS de siempre (sin versionar).
//
// EJEMPLO ilustrativo con dos reinos (Hungría y Polonia) para que veas el
// patrón: los rangos de fecha y la composición territorial exacta son una
// primera aproximación razonable, no una fuente histórica verificada —
// revísalos y ajústalos como hiciste con REINO_A_IDS. Para versionar un
// nuevo reino, añade una entrada aquí con el mismo formato; no hace falta
// tocar nada más.
const REINO_VERSIONES_CASTILLA_1262 = [...REINO_A_IDS.Castilla,"West_Mancha","East_Mancha","Cordoba","Murcia","Albacete","Hellin","Jaen","Sevilla","Cadiz","Huelva"];

export const REINO_VERSIONES = {

Inglaterra: [
  {
    desde: -Infinity,
    hasta: 1284, // Antes del Estatuto de Rhuddlan
    ids: ["Northumberland","Cumberland","Durham","Somerset","Devon","Cornwall","Dorset","Hampshire","Sussex","Surrey","Kent","Essex","Suffolk","Norfolk","Cambridgeshire","Hertfordshire","Berkshire","Wiltshire","Oxfordshire","Buckinghamshire","Middlesex","Gloucestershire","Northamptonshire","Leicestershire","Nottinghamshire","Lincolnshire","East_Riding","North_Riding","West_Riding","Derbyshire","Warwickshire","Bedfordshire","Worcestershire","Herefordshire","Staffordshire","Shropshire","Cheshire","Lancashire","Westmorland"
    ],
  },

  {
    desde: 1284,
    hasta: 1535, // Principado de Gales bajo la Corona inglesa
    ids: [
      "Northumberland","Cumberland","Durham",
      "Somerset","Devon","Cornwall","Dorset",
      "Hampshire","Sussex","Surrey","Kent",
      "Essex","Suffolk","Norfolk",
      "Cambridgeshire","Hertfordshire",
      "Berkshire","Wiltshire","Oxfordshire",
      "Buckinghamshire","Middlesex",
      "Gloucestershire","Northamptonshire",
      "Leicestershire","Nottinghamshire",
      "Lincolnshire","East_Riding",
      "North_Riding","West_Riding",
      "Derbyshire","Warwickshire",
      "Bedfordshire","Worcestershire",
      "Herefordshire","Staffordshire",
      "Shropshire","Cheshire",
      "Lancashire","Westmorland",

      // Gales conquistado
      "Gwynedd","Powys","Brecon",
      "Deheubarth","Glamorgan"
    ],
  },

  {
    desde: 1535,
    hasta: 1707, // Leyes de Gales
    ids: [
      "Northumberland","Cumberland","Durham","Somerset","Devon","Cornwall","Dorset",
      "Hampshire","Sussex","Surrey","Kent",
      "Essex","Suffolk","Norfolk",
      "Cambridgeshire","Hertfordshire",
      "Berkshire","Wiltshire","Oxfordshire",
      "Buckinghamshire","Middlesex",
      "Gloucestershire","Northamptonshire",
      "Leicestershire","Nottinghamshire",
      "Lincolnshire","East_Riding",
      "North_Riding","West_Riding",
      "Derbyshire","Warwickshire","Bedfordshire","Worcestershire","Herefordshire","Staffordshire","Shropshire","Cheshire","Lancashire","Westmorland",

      // Gales plenamente integrado
      "Gwynedd","Powys","Brecon",
      "Deheubarth","Glamorgan"
    ],
  },

  {
    desde: 1707,
    hasta: Infinity, // Reino de Gran Bretaña
    ids: [
      "Northumberland","Cumberland","Durham",
      "Somerset","Devon","Cornwall","Dorset",
      "Hampshire","Sussex","Surrey","Kent",
      "Essex","Suffolk","Norfolk",
      "Cambridgeshire","Hertfordshire",
      "Berkshire","Wiltshire","Oxfordshire",
      "Buckinghamshire","Middlesex",
      "Gloucestershire","Northamptonshire",
      "Leicestershire","Nottinghamshire",
      "Lincolnshire","East_Riding",
      "North_Riding","West_Riding",
      "Derbyshire","Warwickshire",
      "Bedfordshire","Worcestershire",
      "Herefordshire","Staffordshire",
      "Shropshire","Cheshire",
      "Lancashire","Westmorland",

      "Gwynedd","Powys","Brecon",
      "Deheubarth","Glamorgan",

      // Escocia tras las Actas de Unión
      "Galloway","Strathclyde","Teviotdale",
      "Lothian","Angus","Aberdeenshire",
      "Sutherland","Ross","Moray",
      "Perthshire","Fife","Argyll",
      "Inner_Hebrides","Outer_Hebrides",
      "Northern_Isles"
    ],
  },
],
  
  // Nápoles y Trinacria conservan gobiernos e instituciones propios bajo un
  // mismo monarca. Nunca se vacían sus polígonos por una unión dinástica.
  Sicilia: [
    { desde: 1282, hasta: Infinity, ids: REINO_A_IDS.Trinacria },
  ],
  Granada: [
    { desde: -Infinity, hasta: 1487, ids: REINO_A_IDS.Granada },
    { desde: 1487, hasta: 1489, ids: ["Granada","Almeria"] },
    { desde: 1489, hasta: 1492, ids: ["Granada"] },
    { desde: 1492, hasta: Infinity, ids: [] },
  ],
  Francia: [
    { desde: -Infinity, hasta: 1462, ids: REINO_A_IDS.Francia },
    { desde: 1462, hasta: 1493, ids: [...REINO_A_IDS.Francia,"Rosello"] },
    { desde: 1493, hasta: 1659, ids: REINO_A_IDS.Francia },
    { desde: 1659, hasta: 1678, ids: [...REINO_A_IDS.Francia,"Rosello"] },
    { desde: 1678, hasta: Infinity, ids: [...REINO_A_IDS.Francia,"Rosello",...REINO_A_IDS.Artois,"Roman_Flanders"] },
  ],
  Milán: [
    { desde: -Infinity, hasta: 1428, ids: [...REINO_A_IDS.Milán,"Bergamo","Brescia"] },
    { desde: 1428, hasta: 1499, ids: REINO_A_IDS.Milán },
    { desde: 1499, hasta: 1509, ids: REINO_A_IDS.Milán.filter(id => id !== 'Cremona') },
    { desde: 1509, hasta: 1713, ids: REINO_A_IDS.Milán },
    { desde: 1713, hasta: 1738, ids: REINO_A_IDS.Milán.filter(id => id !== 'Alessandria') },
    { desde: 1738, hasta: Infinity, ids: REINO_A_IDS.Milán.filter(id => !['Alessandria', 'Novara'].includes(id)) },
  ],
  Venecia: [
    { desde: -Infinity, hasta: 1211, ids: REINO_A_IDS.Venecia },
    { desde: 1211, hasta: 1404, ids: [...REINO_A_IDS.Venecia, 'Crete'] },
    { desde: 1404, hasta: 1405, ids: [...REINO_A_IDS.Venecia, 'Crete', 'Vicenza', 'Belluno'] },
    { desde: 1405, hasta: 1411, ids: [...REINO_A_IDS.Venecia, 'Crete', 'Vicenza', 'Padua', 'Verona', 'Belluno'] },
    { desde: 1411, hasta: 1420, ids: [...REINO_A_IDS.Venecia, 'Crete', 'Vicenza', 'Padua', 'Verona'] },
    { desde: 1420, hasta: 1428, ids: [...REINO_A_IDS.Venecia, 'Crete', 'Vicenza', 'Padua', 'Verona', 'Belluno', 'Friuli'] },
    { desde: 1428, hasta: 1489, ids: [...REINO_A_IDS.Venecia, 'Crete', 'Vicenza', 'Padua', 'Verona', 'Belluno', 'Friuli', 'Bergamo', 'Brescia'] },
    { desde: 1489, hasta: 1499, ids: [...REINO_A_IDS.Venecia, 'Crete', 'Vicenza', 'Padua', 'Verona', 'Belluno', 'Friuli', 'Bergamo', 'Brescia', 'Cyprus'] },
    { desde: 1499, hasta: 1509, ids: [...REINO_A_IDS.Venecia, 'Crete', 'Vicenza', 'Padua', 'Verona', 'Belluno', 'Friuli', 'Bergamo', 'Brescia', 'Cyprus', 'Cremona'] },
    // La Liga de Cambrai arrebató buena parte de Terraferma; Padua volvió
    // en 1509, mientras Brescia y Verona no se recuperaron hasta 1516.
    { desde: 1509, hasta: 1516, ids: [...REINO_A_IDS.Venecia, 'Crete', 'Padua', 'Cyprus'] },
    { desde: 1516, hasta: 1571, ids: [...REINO_A_IDS.Venecia, 'Crete', 'Vicenza', 'Padua', 'Verona', 'Belluno', 'Friuli', 'Bergamo', 'Brescia', 'Cyprus'] },
    { desde: 1571, hasta: 1669, ids: [...REINO_A_IDS.Venecia, 'Crete', 'Vicenza', 'Padua', 'Verona', 'Belluno', 'Friuli', 'Bergamo', 'Brescia'] },
    { desde: 1669, hasta: 1797, ids: [...REINO_A_IDS.Venecia, 'Vicenza', 'Padua', 'Verona', 'Belluno', 'Friuli', 'Bergamo', 'Brescia'] },
    { desde: 1797, hasta: Infinity, ids: [] },
  ],
  Saboya: [
    { desde: -Infinity, hasta: 1388, ids: REINO_A_IDS.Saboya.filter(id => id !== 'Nice') },
    { desde: 1388, hasta: 1601, ids: REINO_A_IDS.Saboya },
    { desde: 1601, hasta: Infinity, ids: REINO_A_IDS.Saboya.filter(id => id !== 'Bresse') },
  ],
  Piamonte: [
    { desde: -Infinity, hasta: 1601, ids: REINO_A_IDS.Piamonte },
    { desde: 1601, hasta: 1708, ids: [...REINO_A_IDS.Piamonte, 'Saluzzo'] },
    { desde: 1708, hasta: 1713, ids: [...REINO_A_IDS.Piamonte, 'Saluzzo', 'Monferrato'] },
    { desde: 1713, hasta: 1738, ids: [...REINO_A_IDS.Piamonte, 'Saluzzo', 'Monferrato', 'Alessandria'] },
    { desde: 1738, hasta: Infinity, ids: [...REINO_A_IDS.Piamonte, 'Saluzzo', 'Monferrato', 'Alessandria', 'Novara'] },
  ],
  Valencia: [
    { desde: -Infinity, hasta: 1305, ids: REINO_A_IDS.Valencia },
    { desde: 1305, hasta: Infinity, ids: [...REINO_A_IDS.Valencia,"Orihuela"] },
  ],
  Mallorca: [
    { desde: -Infinity, hasta: 1276, ids: REINO_A_IDS.Mallorca },
    { desde: 1276, hasta: 1343, ids: [...REINO_A_IDS.Mallorca,"Rosello"] },
    { desde: 1343, hasta: Infinity, ids: REINO_A_IDS.Mallorca },
  ],
  "Condado de Barcelona": [
    { desde: -Infinity, hasta: 1276, ids: [...REINO_A_IDS["Condado de Barcelona"],"Rosello"] },
    { desde: 1276, hasta: 1343, ids: REINO_A_IDS["Condado de Barcelona"] },
    { desde: 1343, hasta: 1413, ids: [...REINO_A_IDS["Condado de Barcelona"],"Rosello"] },
    { desde: 1413, hasta: 1462, ids: [...REINO_A_IDS["Condado de Barcelona"],"Urgell","Rosello"] },
    { desde: 1462, hasta: 1493, ids: [...REINO_A_IDS["Condado de Barcelona"],"Urgell"] },
    { desde: 1493, hasta: 1659, ids: [...REINO_A_IDS["Condado de Barcelona"],"Urgell","Rosello"] },
    { desde: 1659, hasta: Infinity, ids: [...REINO_A_IDS["Condado de Barcelona"],"Urgell"] },
  ],
  Cerdeña: [
    { desde: -Infinity, hasta: 1323, ids: [] },
    // La conquista de 1323–1326 no sometió el juzgado de Arborea.
    { desde: 1323, hasta: 1420, ids: ["Cagliari","Logudoro","Gallura"] },
    { desde: 1420, hasta: Infinity, ids: REINO_A_IDS.Cerdeña },
  ],
  Portugal: [
    { desde: -Infinity, hasta: 1249, ids: REINO_A_IDS.Portugal.filter(id => id !== "Algarve") },
    { desde: 1249, hasta: 1425, ids: REINO_A_IDS.Portugal },
    { desde: 1425, hasta: 1452, ids: [...REINO_A_IDS.Portugal,"Madeira"] },
    { desde: 1452, hasta: Infinity, ids: [...REINO_A_IDS.Portugal,"Madeira","Azores"] },
  ],
  Florencia: [
    { desde: -Infinity, hasta: 1406, ids: ["Florence","Arezzo"] },
    { desde: 1406, hasta: Infinity, ids: REINO_A_IDS.Florencia },
  ],
  "Estados Pontificios": [
    { desde: -Infinity, hasta: 1506, ids: REINO_A_IDS["Estados Pontificios"] },
    { desde: 1506, hasta: 1512, ids: [...REINO_A_IDS["Estados Pontificios"],"Bologna"] },
    { desde: 1512, hasta: 1515, ids: [...REINO_A_IDS["Estados Pontificios"],"Bologna","Romagna", 'Parma', 'Piacenza'] },
    { desde: 1515, hasta: 1521, ids: [...REINO_A_IDS["Estados Pontificios"],"Bologna","Romagna"] },
    { desde: 1521, hasta: 1540, ids: [...REINO_A_IDS["Estados Pontificios"],"Bologna","Romagna", 'Parma', 'Piacenza'] },
    { desde: 1540, hasta: 1545, ids: [...REINO_A_IDS["Estados Pontificios"],"Bologna","Romagna","Perugia", 'Parma', 'Piacenza'] },
    { desde: 1545, hasta: 1598, ids: [...REINO_A_IDS["Estados Pontificios"],"Bologna","Romagna","Perugia"] },
    { desde: 1540, hasta: 1598, ids: [...REINO_A_IDS["Estados Pontificios"],"Bologna","Romagna","Perugia"] },
    { desde: 1598, hasta: 1631, ids: [...REINO_A_IDS["Estados Pontificios"],"Bologna","Romagna","Perugia","Ferrara"] },
    { desde: 1631, hasta: Infinity, ids: [...REINO_A_IDS["Estados Pontificios"],"Bologna","Romagna","Perugia","Ferrara","Urbino"] },
  ],

  Irlanda: [
    // La alta realeza medieval y el nuevo título de 1542 no prueban dominio
    // directo de toda la isla. Se evita pintarla completa antes de 1603.
    { desde: -Infinity, hasta: 1542, ids: [] },
    { desde: 1542, hasta: 1603, ids: ["Dublin", "Meath", "Kildare"] },
    { desde: 1603, hasta: Infinity, ids: ["Donegal", "Antrim", "Derry", "Tyrone", "Down", "Breifne", "Oriel", "Roscommon", "Mayo", "Meath", "Galway", "Dublin", "Kildare", "Tipperary", "Kilkenny", "Clare", "Wexford", "Limerick", "Waterford", "Cork", "Desmond"] },
  ],

  Hungría: [
    { desde: -Infinity,
      hasta: 1301, // fin de la dinastía Árpád
      ids: ["Zagreb","Torda","Doboka","Szekelyfold","Kiralyfold","Feher","Maramaros","Zemplen","Szepes","Trencsen","Pozsony","Hont","Nograd","Heves","Buda","Sopron","Vas","Zala","Somogy","Baranya","Fejer","Csongrad","Szolnok","Bihar","Szatmar","Szabolcs","Kraszna","Pest","Bacs","Csanad","Bjelovar","Una_Sana","Lika","North_Dalmatia","Vukovar_Syrmia"],},
    { desde: 1301,
      hasta: Infinity, // dinastías Anjou / Luxemburgo / Jagellón: se suman los Banatos orientales
      ids: ["Zagreb","Torda","Doboka","Szekelyfold","Kiralyfold","Feher","Maramaros","Zemplen","Szepes","Trencsen","Pozsony","Hont","Nograd","Heves","Buda","Sopron","Vas","Zala","Somogy","Baranya","Fejer","Csongrad","Szolnok","Bihar","Szatmar","Szabolcs","Kraszna","Pest","Bacs","Csanad","Zarand_Hun","East_Banat","West_Banat","Vukovar_Syrmia","Bjelovar","Una_Sana","Lika","North_Dalmatia"],},
  ],

  Castilla: [
    { desde: -Infinity, hasta: 1230, ids: REINO_A_IDS.Castilla },
    { desde: 1230, hasta: 1236, ids: [...REINO_A_IDS.Castilla,"West_Mancha","East_Mancha"] },
    { desde: 1236, hasta: 1243, ids: [...REINO_A_IDS.Castilla,"West_Mancha","East_Mancha","Cordoba"] },
    { desde: 1243, hasta: 1246, ids: [...REINO_A_IDS.Castilla,"West_Mancha","East_Mancha","Cordoba","Murcia","Albacete","Hellin"] },
    { desde: 1246, hasta: 1248, ids: [...REINO_A_IDS.Castilla,"West_Mancha","East_Mancha","Cordoba","Murcia","Albacete","Hellin","Jaen"] },
    { desde: 1248, hasta: 1262, ids: [...REINO_A_IDS.Castilla,"West_Mancha","East_Mancha","Cordoba","Murcia","Albacete","Hellin","Jaen","Sevilla"] },
    { desde: 1262, hasta: 1487, ids: [...REINO_A_IDS.Castilla,"West_Mancha","East_Mancha","Cordoba","Murcia","Albacete","Hellin","Jaen","Sevilla","Cadiz","Huelva"] },
    { desde: 1487, hasta: 1489, ids: [...REINO_VERSIONES_CASTILLA_1262,"Malaga"] },
    { desde: 1489, hasta: 1492, ids: [...REINO_VERSIONES_CASTILLA_1262,"Malaga","Almeria"] },
    { desde: 1492, hasta: 1496, ids: [...REINO_VERSIONES_CASTILLA_1262,...REINO_A_IDS.Granada] },
    { desde: 1496, hasta: Infinity, ids: [...REINO_VERSIONES_CASTILLA_1262,...REINO_A_IDS.Granada,"Canary_Islands"] },
  ],
  León: [
    { desde: -Infinity, hasta: 1229, ids: REINO_A_IDS.León },
    { desde: 1229, hasta: 1230, ids: [...REINO_A_IDS.León,"Caceres"] },
    { desde: 1230, hasta: 1233, ids: [...REINO_A_IDS.León,"Caceres","Merida","Badajoz"] },
    { desde: 1233, hasta: 1234, ids: [...REINO_A_IDS.León,"Caceres","Merida","Badajoz","Trujillo"] },
    { desde: 1234, hasta: Infinity, ids: [...REINO_A_IDS.León,"Caceres","Merida","Badajoz","Trujillo","Villanueva_de_la_Serena"] },
  ],

  Austria: [{ desde: -Infinity, hasta: Infinity, ids: REINO_A_IDS.Austria }],
  "Austria Interior": [
    { desde: -Infinity, hasta: 1500, ids: REINO_A_IDS["Austria Interior"] },
    { desde: 1500, hasta: Infinity, ids: [...REINO_A_IDS["Austria Interior"], "Gorizia"] },
  ],

  Baviera: [
    {
      desde: -Infinity,
      hasta: 1628,
      ids: REINO_A_IDS.Baviera,
    },
    {
      desde: 1628,
      hasta: Infinity,
      ids: [...REINO_A_IDS.Baviera, "Oberpfalzer_Wald"],
    },
  ],
  Palatinado: [
    { desde: -Infinity, hasta: 1628, ids: ["Palatinate", "Oberpfalzer_Wald"] },
    { desde: 1628, hasta: Infinity, ids: ["Palatinate"] },
  ],
  // Estos polígonos son indivisibles; entre 1659 y 1678 Artois y Flandes
  // romanés estaban partidos. No atribuimos la región entera a un soberano.
  Artois: [
    { desde: -Infinity, hasta: 1659, ids: REINO_A_IDS.Artois },
    { desde: 1659, hasta: Infinity, ids: [] },
  ],
  Flandes: [
    { desde: -Infinity, hasta: 1659, ids: REINO_A_IDS.Flandes },
    { desde: 1659, hasta: Infinity, ids: ["West_Flanders", "East_Flanders"] },
  ],

  Polonia: [
    {
      desde: -Infinity,
      hasta: 1297, // Premislao II
      ids: ["Danzig","Stolp","Naklo","Tuchola","Pyzdry","Poznan","Kalisz","Gniezno","Znin","Konin","Wielun","Koscian"],
    },
    {
      desde: 1297,
      hasta: 1334, // Ladislao I
      ids: ["Lublin","Sandomierz","Krakow","Pilzno","Czestochowa","Wielun","Kalisz","Poznan","Gniezno","Pyzdry","Koscian","Naklo","Radom","Checiny","Sieradz","Znin","Konin","Leczyca","Nowy_Sacz","Szczyrzyc"],
    },
    {
      desde: 1334,
      hasta: 1386, // Casimiro III
      ids: ["Lublin","Sandomierz","Krakow","Pilzno","Czestochowa","Wielun","Kalisz","Poznan","Gniezno","Pyzdry","Koscian","Naklo","Radom","Checiny","Sieradz","Znin","Konin","Leczyca","Nowy_Sacz","Szczyrzyc","Arnskrone","Kuyavia","Plock","Dobrzyn","Czersk","Warsaw","Lomza","Ciechanow","Rawa","Chelm","Volodymyr","Belz","Lviv","Przemysl","Sanok","Drohobych","Zhydachiv","Pocutia","Halych","Eastern_Podolia","Western_Podolia","Terebovlia","Kremenets"],
    },
    {
      desde: 1386,
      hasta: Infinity, // Ladislao II Jaguellón
      // 7.6.1: sin Stolp ni Koslin, que eran de los duques de Pomerania (feudo imperial), no de la Corona polaca.
      ids: ["Lublin","Sandomierz","Krakow","Pilzno","Czestochowa","Wielun","Kalisz","Poznan","Gniezno","Pyzdry","Koscian","Naklo","Radom","Checiny","Sieradz","Znin","Konin","Leczyca","Nowy_Sacz","Szczyrzyc","Arnskrone","Kuyavia","Plock","Dobrzyn","Czersk","Warsaw","Lomza","Ciechanow","Rawa","Chelm","Volodymyr","Belz","Lviv","Przemysl","Sanok","Drohobych","Zhydachiv","Pocutia","Halych","Eastern_Podolia","Western_Podolia","Terebovlia","Kremenets","Basarabia","Barlad","Bacau","Orhei","Iasi","Balti_Moldova","Dorohei","Suceava"],
    },
  ],
  Lituania: [
    {
      desde: 1386,
      hasta: Infinity, // Ladislao II Jagellón
      ids: ["Khadjibey","Boh","Yelanets","Oleshia","Kodaky","Medininkai","Siauliai","Upyte","Vilnius","Vilkmerge","Raseiniai","Kaunas","Suwalki","Trakai","Podlasie","Bresta","Kobryn","Vawkavysk","Slonin","Grodno","Lida","Dzisna","Toropets","Smolensk","Verzhavsk","Vitebsk","Breslauja","Svir","Polotsk","Lahoysk","Barysaw","Ashmyany","Minsk","Novogrudok","Kursk","Karlivka","Izium","Donetsk","Belgorod","Bryansk","Trubchevsk","Karachev","Kozelsk","Masalsk","Dorogobuzh","Vyazma","Kozlov","Bely","Orsha","Mogilev","Mstsislaw","Starodub_Siverskyi","Nizhyn","Sumy","Ichnia","Poltava","Chernihiv","Novhorod_Siverskyi","Roslavl","Gomel","Rechytsa","Slutsk","Kletsk","Pinsk","Lutsk","Rivne","Zviahel","Zhytomyr","Porossia","Vinnytsia","Torgovytsia","Bratslav","Cherkasy","Lubny","Pereiaslav","Kyiv","Chornobyl","Mazyr","Ovruch","Olevsk","Turov"],
    },
  ],
};

// Devuelve los IDs del SVG que corresponden a un reino en un año concreto.
// Si el reino no está versionado en REINO_VERSIONES, cae directamente en
// REINO_A_IDS. Si falta un tramo temporal, usa la última versión ya vigente;
// para años anteriores a la primera versión prefiere el mapa base.
export function idsDeReinoEnAño(reino, año) {
  // Las agrupaciones y coronas compuestas sirven para consultar; solo un
  // gobierno fechado de una entidad constituyente puede colorear el mapa.
  if (["España","Corona de Castilla","Corona de Aragón"].includes(reino)) return [];

  const base = REINO_A_IDS[reino] ?? [];
  const versiones = REINO_VERSIONES[reino];
  if (!versiones || !versiones.length) return base;
  if (typeof año !== "number" || Number.isNaN(año)) return base.length ? base : versiones[versiones.length - 1].ids;

  const ordenadas = [...versiones].sort((a, b) => a.desde - b.desde);
  const encontrada = ordenadas.find((version) => año >= version.desde && año < version.hasta);
  if (encontrada) return encontrada.ids;

  // Si las versiones empiezan después del año consultado, el mapa base es
  // una aproximación más prudente que aplicar fronteras futuras.
  if (año < ordenadas[0].desde) return base.length ? base : ordenadas[0].ids;

  // En un hueco temporal incompleto usamos la última versión ya vigente,
  // no la versión futura más reciente de toda la serie.
  const anterior = [...ordenadas].reverse().find((version) => version.desde <= año);
  return anterior?.ids ?? base;
}

// La división dinástica de 1392 no se puede inferir a partir del nombre
// «Baviera» solamente. Usamos la rama de la ficha; los polígonos mixtos
// quedan sin atribución antes de la reunión de 1505.
export function idsDeGobiernoEnAño(gobierno, año, personaId = '') {
  if (!gobierno) return [];
  if (gobierno.territorio !== 'Baviera') return idsDeReinoEnAño(gobierno.territorio, año);
  if (/Leuchtenberg/.test(gobierno.ambito || '')) return [];
  // Las particiones anteriores a 1392 tampoco equivalen al ducado entero.
  if (año < 1392 && gobierno.condicion === 'rama') return [];
  if (año >= 1505 || gobierno.condicion !== 'rama') return idsDeReinoEnAño('Baviera', año);
  const munich = new Set(['JUAN2BAV','ERNESTBAV','GUILLERMO3BAV','ALB3BAV','JUAN4BAV','SIGISBAV','ALB4BAV']);
  const straubing = new Set(['GUILLERMO1BAV','ALB1BAV','ALB2BAV','GUILLERMO2BAV','JUAN3BAV']);
  const ingolstadt = new Set(['ESTEBAN3BAV','LUIS7BAV','LUIS8BAV']);
  const landshut = new Set(['FED1BAV','ENRIQ16BAV','LUIS9BAV','JORGE1BAV']);
  // La herencia de Straubing de 1429 partió Gauboden y el bosque bávaro
  // entre Múnich y Landshut; no se asigna el polígono entero a ninguno.
  if (munich.has(personaId)) return ['Munchner_Schotterebene'];
  if (straubing.has(personaId)) return ['Gauboden'];
  if (ingolstadt.has(personaId)) return ['Donau_Moos'];
  if (landshut.has(personaId)) return año >= 1447 ? ['Donau_Moos'] : [];
  return [];
}
