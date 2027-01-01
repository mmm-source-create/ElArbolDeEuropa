import SILESIAN_DUCHIES from './silesianDuchies.json' with {type:'json'};
import {GERMANY_COMPLETION_TERRITORIES} from '../cartography/regions/germanyCompletionTerritories.js';
import {GERMAN_SWISS_TERRITORIES} from '../cartography/regions/germanSwissTerritories.js';
import {EASTERN_EUROPE_TERRITORIES} from '../cartography/regions/easternEuropeTerritories.js';
import {FRANCE_LOW_COUNTRIES_TERRITORIES} from '../cartography/regions/franceLowCountriesTerritories.js';
import {BALKANS_FULL_TERRITORIES} from '../cartography/regions/balkansFullTerritories.js';
import {IBERIA_ITALY_TERRITORIES} from '../cartography/regions/iberiaItalyTerritories.js';
import {TERRITORIES_680,RANKS_680} from '../evidence/governments680.js';
import {TERRITORIES_690,RANKS_690} from '../evidence/governments690.js';
import {TERRITORIES_701} from '../evidence/governments701.js';
const SILESIAN_TERRITORIES=Object.fromEntries(SILESIAN_DUCHIES.map(d=>[d.name,{clase:'ducado',naturaleza:'entidad',componentes:[],nota:d.note}]));
const TERRITORIOS_BASE = Object.freeze({
  ...SILESIAN_TERRITORIES,
  ...GERMAN_SWISS_TERRITORIES,
  ...GERMANY_COMPLETION_TERRITORIES,
  ...EASTERN_EUROPE_TERRITORIES,
  ...BALKANS_FULL_TERRITORIES,
  ...IBERIA_ITALY_TERRITORIES,
  ...FRANCE_LOW_COUNTRIES_TERRITORIES,
  'Bar': {...FRANCE_LOW_COUNTRIES_TERRITORIES.Bar,clase:'ducado',etapas:[{desde:1200,hasta:1353,clase:'condado'},{desde:1354,clase:'ducado'}]},
  'Piombino': {...IBERIA_ITALY_TERRITORIES.Piombino,etapas:[{desde:1200,hasta:1593,clase:'señorío'},{desde:1594,clase:'principado'}]},
  'Guastalla': {...IBERIA_ITALY_TERRITORIES.Guastalla,etapas:[{desde:1200,hasta:1427,clase:'señorío'},{desde:1428,hasta:1620,clase:'condado'},{desde:1621,clase:'ducado'}]},
  'Lucca': {...IBERIA_ITALY_TERRITORIES.Lucca,etapas:[{desde:1327,hasta:1328,clase:'ducado'}]},
  'Anhalt-Dessau': {clase:'principado',naturaleza:'entidad',componentes:[],nota:'Principado de la rama ascania de Dessau. No equivale a todos los principados de Anhalt; su superficie personal sigue pendiente de delimitación en las celdas del Atlas.'},
  'Anhalt-Zerbst': {clase:'principado',naturaleza:'entidad',componentes:[],nota:'Principado de la rama ascania de Zerbst, con la herencia separada de Jever. El mapa limita el gobierno personal a los núcleos documentados; no incluye Dessau o Bernburg.'},
  "Comuna de Mljet": {"clase":"gobierno","naturaleza":"entidad","componentes":[],"desde":1345,"hasta":1409,"nota":"Comuna autónoma bajo señorío benedictino; estatuto de 1345 e incorporación definitiva a Ragusa en 1410. Gobierno colectivo, sin inventar una sucesión de abades o rectores."},
  "Donji Kraji": {"clase":"señorío","naturaleza":"entidad","componentes":[],"titulosDeGobierno":["Conde"],"nota":"Señorío regional de los Hrvatinić dentro de Bosnia, con la dignidad documentada de comes/knez. El mapa personal se limita a posesiones fechadas."},
  "Glaž": {"clase":"condado","naturaleza":"entidad","componentes":[],"nota":"Condado señorial de los Hrvatinić bajo el reino bosnio. La ubicación de la fortaleza es discutida y el polígono del mapa es una aproximación regional."},
  "Hum": {"clase":"señorío","naturaleza":"entidad","componentes":[],"nota":"Hum/Zahumlje: principado medieval y señorío con poderes locales y superioridades distintas. El cambio de señor no crea un territorio nuevo; los mandatos señoriales y las superficies se fechan por separado."},
  "Usora y Soli": {"clase":"banato","naturaleza":"entidad","componentes":[],"nota":"Banato fronterizo bajo superioridad húngara desde 1253, con cesión a Dragutin y retorno a la Corona. No se confunde con toda Bosnia ni con administración real directa de cada punto."},
  "Srebrenik": {"clase":"banato","naturaleza":"entidad","componentes":[],"desde":1463,"hasta":1512,"nota":"Banato defensivo húngaro de Usora/Soli. Distinto de la ciudad minera de Srebrenica; su conquista de 1512 no fecha las conquistas de todas las plazas bosnias."},
  "Travunia": {"clase":"señorío","naturaleza":"entidad","componentes":[],"nota":"Ámbito de Trebinje: superioridad regional de los Balšić y señoríos de los Pavlović antes de los Kosača. Los cortes del mapa no prueban una administración uniforme ni una sucesión personal exhaustiva."},
  "Sajonia-Weimar": {"clase": "ducado", "naturaleza": "entidad", "componentes": [], "nota": "Jurisdicción ernestina, con particiones y extinciones documentadas; no un nuevo nombre para todo el territorio de Turingia."},
  "Sajonia-Coburgo-Eisenach": {"clase": "ducado", "naturaleza": "entidad", "componentes": [], "nota": "Jurisdicción ernestina, con particiones y extinciones documentadas; no un nuevo nombre para todo el territorio de Turingia."},
  "Sajonia-Coburgo": {"clase": "ducado", "naturaleza": "entidad", "componentes": [], "nota": "Jurisdicción ernestina, con particiones y extinciones documentadas; no un nuevo nombre para todo el territorio de Turingia."},
  "Sajonia-Eisenach": {"clase": "ducado", "naturaleza": "entidad", "componentes": [], "nota": "Jurisdicción ernestina, con particiones y extinciones documentadas; no un nuevo nombre para todo el territorio de Turingia."},
  "Sajonia-Gotha": {"clase": "ducado", "naturaleza": "entidad", "componentes": [], "nota": "Jurisdicción ernestina, con particiones y extinciones documentadas; no un nuevo nombre para todo el territorio de Turingia."},

  "Dobruja": {"clase":"despotado","etapas":[{"clase":"gobierno","desde":1346,"hasta":1347}],"titulosDeGobierno":["Arconte"],"naturaleza":"entidad","componentes":[],"nota":"Principado costero de Karvuna/Dobruja. Balik fue arconte; el título de déspota pertenece a sus sucesores. Relevos y conquista de1388–1391 discutidos."},
  "Normandía": {"clase":"ducado","naturaleza":"entidad","componentes":[],"nota":"Ducado bajo gobiernos angevinos y franceses; las ocupaciones inglesas se fechan por separado."},
  "Maine": {"clase":"condado","naturaleza":"entidad","componentes":[],"nota":"Condado continental, distinto de la ocupación inglesa de 1425–1448."},
  "Banato de Temes": {"clase":"gobierno","titulosDeGobierno":["Emperador","Archiduquesa"],"naturaleza":"entidad","desde":1716,"hasta":1778,"componentes":[],"nota":"Provincia imperial habsbúrgica separada de Hungría hasta 1778–1779; distinta del eyalato otomano de Temesvár."},
  "Ducado de Estiria": {"clase":"ducado","naturaleza":"entidad","desde":1200,"componentes":[],"nota":"Jurisdicción provincial diferenciada, con superficie regional aproximada y mandatos personales documentados por separado."},
  "Transilvania habsbúrgica": {"clase":"principado","naturaleza":"entidad","desde":1699,"hasta":1800,"componentes":[],"nota":"Jurisdicción provincial diferenciada, con superficie regional aproximada y mandatos personales documentados por separado."},
  "Norte de Serbia habsbúrgico": {"clase":"gobierno","naturaleza":"entidad","desde":1718,"hasta":1739,"componentes":[],"nota":"Jurisdicción provincial diferenciada, con superficie regional aproximada y mandatos personales documentados por separado."},
  "Oltenia habsbúrgica": {"clase":"gobierno","naturaleza":"entidad","desde":1718,"hasta":1739,"componentes":[],"nota":"Jurisdicción provincial diferenciada, con superficie regional aproximada y mandatos personales documentados por separado."},
  "República Bátava": {"clase":"gobierno","naturaleza":"entidad","desde":1795,"hasta":1800,"nota":"Nueva autoridad republicana desde enero de 1795; la capa Holanda conserva una referencia geográfica y no toda la República reorganizada.","componentes":[]},
  "Estados de Holanda": {"clase":"gobierno","naturaleza":"entidad","desde":1651,"hasta":1794,"nota":"Instituciones provinciales dentro de las Provincias Unidas; no monarquía personal del estatúder. Núcleo regional, no perímetro federal completo.","componentes":[]},
  "Comuna y República de Florencia": {"clase":"gobierno","naturaleza":"entidad","desde":1200,"hasta":1399,"nota":"Autoridad comunal y republicana del núcleo de Florence; reformas del Popolo 1250 y priorato 1282. No anticipa un soberano Medici.","componentes":[]},
  "República francesa": {"clase":"gobierno","naturaleza":"entidad","desde":1792,"hasta":1800,"nota":"Identidad francesa bajo gobierno colectivo republicano desde 1792. La geometría fechada se amplía en la capa de Francia; las anexiones y ocupaciones conservan ámbitos y fuentes propios.","componentes":[]},
  "República Partenopea": {"clase":"gobierno","naturaleza":"entidad","desde":1799,"hasta":1799,"nota":"Episodio de enero–junio seguido de restauración borbónica; celda de Napoli como resumen anual disputado.","componentes":[]},
  "Administración de ocupación austro-rusa de Lombardía": {"clase":"gobierno","naturaleza":"entidad","desde":1799,"hasta":1800,"nota":"Ocupación de Milano abril 1799–mayo 1800. La versión 1800 conserva únicamente Mantova, ocupada hasta 1801.","componentes":[]},
  "República Cisalpina": {"clase":"gobierno","naturaleza":"entidad","desde":1797,"hasta":1800,"nota":"Gobierno republicano colectivo, interrumpido en 1799; reconstruido desde 17 junio 1800. Núcleo de fin de año; Mantova excluida en 1800.","componentes":[]},
  "Morea veneciana · núcleos": {"clase":"gobierno","naturaleza":"entidad","desde":1699,"hasta":1714,"nota":"Provincia colonial veneciana reconocida en Karlowitz, representada sólo por seis núcleos inspeccionados.","componentes":[]},
  "Monte Athos autónomo bajo autoridad otomana": {"clase":"señorío","naturaleza":"entidad","desde":1430,"hasta":1800,"nota":"Autogobierno monástico con privilegios y autoridad superior otomana; no se identifica con una provincia de administración directa.","componentes":[]},
  "Brzeg": {"clase":"ducado","naturaleza":"entidad","componentes":[],"nota":"Ducado piasta subordinado a la Corona de Bohemia; el gobierno del príncipe se distingue de la soberanía superior."},
  "Epiro de los Tocco": {"clase":"despotado","naturaleza":"entidad","desde":1411,"hasta":1479,"nota":"Dominio cambiante de los Tocco; la capa distingue las pérdidas de Ioannina, Arta, Angelokastro y Vonitsa.","componentes":[]},
  "Ravensberg": {"clase":"condado","naturaleza":"entidad","componentes":[],"nota":"Condado westfaliano de Bielefeld y Vlotho. Lippe es un territorio distinto y el SVG no permite aislar Ravensberg."},
  "Palatinado-Neoburgo": {"clase":"ducado","naturaleza":"entidad","componentes":[],"nota":"Principado de Pfalz-Neuburg creado tras la guerra de sucesión de Landshut (1505). No equivale al Palatinado electoral; el mapa representa los núcleos de Neuburg y Burglengenfeld con sus particiones y ocupación imperial."},
  "Nevers": {"clase":"condado","naturaleza":"entidad","componentes":[],"nota":"Condado del Nivernais. Tras la herencia de Margarita III pasó a la rama menor de los Valois de Borgoña; no era parte del ducado de Dijon."},
  "Rethel": {"clase":"condado","naturaleza":"entidad","componentes":[],"nota":"Condado del Rethelois. La línea de Antonio y Felipe de Nevers lo gobernó por separado de los duques principales."},
  "Auxerre": {"clase":"condado","naturaleza":"entidad","componentes":[],"nota":"Condado distinto del ducado de Borgoña; fue cedido a Felipe el Bueno en el tratado de Arrás de 1435 y retornó al control francés tras 1477."},
  "Frisia": {"clase":"señorío","naturaleza":"entidad","componentes":[],"nota":"Señorío de Frisia. Carlos V adquirió derechos en 1515, pero la sumisión general se acordó en 1524; el mapa usa la región Friesland del SVG."},
  "Utrecht": {"clase":"señorío","naturaleza":"entidad","componentes":[],"nota":"Poder temporal recibido del obispo en 1528. El SVG actual no tiene un polígono propio para Utrecht."},
  "Overijssel": {"clase":"señorío","naturaleza":"entidad","componentes":[],"nota":"Parte del Oversticht, reconoció a Carlos V como señor en 1528; no se confunde con el obispado espiritual de Utrecht."},
  "Drente": {"clase":"señorío","naturaleza":"entidad","componentes":[],"nota":"Jurisdicción del norte, bajo autoridad efectiva de Carlos V desde 1536 según la cronología territorial utilizada."},
  "Groninga": {"clase":"señorío","naturaleza":"entidad","componentes":[],"nota":"La ciudad y los Ommelanden aceptaron la autoridad de Carlos V en 1536. El polígono Ommelanden es una aproximación regional."},
  "Herzegovina": {"clase":"ducado","naturaleza":"entidad","componentes":[],"nota":"Dominios de los Kosača asociados al título de duque de San Sava desde 1448. Distintos de la corona bosnia; no se les asigna una geometría moderna."},
  "Saluzzo": {"clase":"marquesado","naturaleza":"entidad","componentes":[],"nota":"Marquesado alerámico del Piamonte occidental. La dependencia feudal respecto de otros poderes no elimina su identidad territorial."},
  "Albret": {"clase":"señorío","naturaleza":"entidad","componentes":[],"etapas":[{"desde":1550,"clase":"ducado"}],"nota":"Señorío de la casa de Albret, elevado a ducado en el siglo XVI; distinto del reino de Navarra."},
  "Dreux": {"clase":"condado","naturaleza":"entidad","componentes":[]},
  "Penthièvre": {"clase":"condado","naturaleza":"entidad","componentes":[],"nota":"Condado bretón; los derechos al ducado se registran por separado."},
  "Castellbó": {"clase":"vizcondado","naturaleza":"entidad","componentes":[],"nota":"Vizcondado pirenaico vinculado a los Foix; también Castelbó o Castelbon."},
  "Bohemia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Hungría": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Croacia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Polonia": {
    "etapas": [{"desde":963,"hasta":1024,"clase":"principado"},{"desde":1032,"hasta":1076,"clase":"principado"},{"desde":1080,"hasta":1138,"clase":"principado"}],
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Castilla": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "pertenencias": [
      {
        "territorio": "Corona de Castilla",
        "desde": 1230
      }
    ]
  },
  "León": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "pertenencias": [
      {
        "territorio": "Corona de Castilla",
        "desde": 1230
      }
    ]
  },
  "Aragón": {
    "clase": "reino",
    "titulosDeGobierno": ["Príncipe"],
    "naturaleza": "entidad",
    "componentes": [],
    "pertenencias": [
      {
        "territorio": "Corona de Aragón",
        "desde": 1137
      }
    ]
  },
  "Condado de Barcelona": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "pertenencias": [
      {
        "territorio": "Corona de Aragón",
        "desde": 1137
      }
    ],
    "nota": "El conde de Barcelona era también rey de Aragón desde Alfonso II. El mapa del condado representa el núcleo catalán de su gobierno, no todos los señoríos catalanes ni el conjunto de la Corona de Aragón. Urgell se incorpora al patrimonio real en 1413."
  },
  "Navarra": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Portugal": {
    "clase": "reino",
    "etapas": [{"desde": 1096, "hasta": 1138, "clase": "condado"}, {"desde": 1139, "clase": "reino"}],
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Portugal conservó corona e instituciones propias durante la unión dinástica de 1580–1640. Madeira se representa desde su poblamiento de 1425 y el conjunto de las Azores desde 1452, fecha en que constan descubiertas también las islas occidentales."
  },
  "Francia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Inglaterra": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Escocia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Irlanda": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "La ficha distingue la supremacía del alto rey medieval del reino establecido en 1542. Ninguno de esos títulos implica por sí solo control efectivo de toda la isla. Los reinos y señoríos gaélicos tienen fichas y filtros propios.",
    "etapas": [
      {
        "desde": null,
        "clase": "reino"
      },
      {
        "desde": 1177,
        "clase": "señorío"
      },
      {
        "desde": 1542,
        "clase": "reino"
      }
    ]
  },
  "Dinamarca": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Noruega": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Suecia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Sicilia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Hasta 1282, reino que comprendía la isla y el sur continental. Después de las Vísperas, consultar Nápoles para el continente y Trinacria para la corona insular."
  },
  "Trinacria": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Denominación usada aquí para seguir la corona insular desde 1282. El título de Trinacria se formalizó con Caltabellotta y la ratificación papal de 1303; no fue el nombre único de la isla desde el comienzo."
  },
  "Nápoles": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Nombre historiográfico para el reino continental separado de la isla en 1282. Sus monarcas siguieron utilizando el título de reyes de Sicilia."
  },
  "Mallorca": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Reino distinto bajo una rama propia entre 1276 y 1343, aunque reconoció dependencia feudal en parte de ese periodo. La toma aragonesa de 1343 puso fin al gobierno efectivo de Jaime III en la isla; sus pretensiones continuaron."
  },
  "Valencia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "pertenencias": [
      {
        "territorio": "Corona de Aragón",
        "desde": 1238
      }
    ]
  },
  "Cerdeña": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "El título pontificio de 1297 no supone posesión efectiva de toda la isla. La conquista comenzó en 1323, Arborea mantuvo su autonomía hasta 1420 y Córcega no se incluye como posesión aragonesa."
  },
  "Jerusalén": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Chipre": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": 1192,
        "clase": "señorío"
      },
      {
        "desde": 1197,
        "clase": "reino"
      }
    ]
  },
  "Armenia": {
    "clase": "grupo_historico",
    "naturaleza": "agrupacion",
    "componentes": [
      "Armenia cilicia"
    ],
    "nota": "Agrupación de navegación. La monarquía medieval del Mediterráneo se consulta en Armenia cilicia; no se confunde con los antiguos reinos del altiplano armenio."
  },
  "Sirmia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Anjou": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "condado"
      },
      {
        "desde": 1360,
        "clase": "ducado"
      }
    ]
  },
  "Alençon": {
    "clase": "ducado",
    "etapas": [{"desde": 1326, "hasta": 1414, "clase": "condado"}],
    "naturaleza": "entidad",
    "componentes": []
  },
  "Aquitania": {
    "clase": "ducado",
    "etapas": [{"clase":"principado","desde":1362,"hasta":1372,"nota":"Principado concedido a Eduardo de Woodstock, conservando la relación con el rey inglés y el ámbito aquitano."}],
    "naturaleza": "entidad",
    "componentes": []
  },
  "Baviera": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Berg": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Berry": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Borgoña": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Ducado incorporado a la Corona francesa tras 1477; no equivale al condado imperial de Borgoña ni a todos los dominios de los duques Valois. La dignidad ducal posterior de los Habsburgo se registra como titular."
  },
  "Brabante": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Bretaña": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Brunswick": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Carintia": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Cléveris": {
    "clase": "ducado",
    "etapas": [{"desde":1150,"hasta":1416,"clase":"condado"}],
    "naturaleza": "entidad",
    "componentes": []
  },
  "Curlandia": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Alba de Tormes": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [{"desde": 1439, "hasta": 1471, "clase": "condado"}],
    "pertenencias": [
      {
        "territorio": "Corona de Castilla",
        "desde": 1439
      }
    ]
  },
  "Gandía": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "pertenencias": [
      {
        "territorio": "Corona de Aragón",
        "desde": 1399
      }
    ]
  },
  "Guisa": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Güeldres": {
    "clase": "condado",
    "etapas": [
      {
        "desde": 1339,
        "clase": "ducado"
      }
    ],
    "naturaleza": "entidad",
    "componentes": []
  },
  "Holstein": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Jülich": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Limburgo": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Lorena": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Mecklemburgo": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Milán": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "El dominio milanés perdió Bergamo y Brescia frente a Venecia en 1428; no se atribuyen al ducado habsbúrgico del siglo XVI. Monza, Novara y Alessandria sí tienen etiquetas propias; el SVG no distingue Como, Lodi, Tortona o Vigevano como regiones separadas.",
    "etapas": [
      {
        "desde": null,
        "clase": "señorío"
      },
      {
        "desde": 1395,
        "clase": "ducado"
      }
    ]
  },
  "Módena": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas":[{"desde":1200,"hasta":1451,"clase":"señorío"},{"desde":1452,"clase":"ducado"}]
  },
  "Orleans": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Parma": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Pomerania": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Romaña": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Saboya": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "condado"
      },
      {
        "desde": 1416,
        "clase": "ducado"
      }
    ]
  },
  "Sajonia-Lauenburgo": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Schleswig": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Suabia": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Suffolk": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Urbino": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "York": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Bisceglie": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Gravina": {
    "clase": "ducado",
    "etapas": [{"desde":1150,"hasta":1416,"clase":"condado"}],
    "naturaleza": "entidad",
    "componentes": []
  },
  "Durazzo": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Angulema": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Armagnac": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Artois": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Auvernia": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Boulogne": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Carrick": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Champaña": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Clermont": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Flandes": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Foix": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Ginebra": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Habsburgo": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Henao": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Hohenberg": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Zelanda": {"clase":"condado","naturaleza":"entidad","componentes":[],"nota":"Condado vinculado a Holanda, con una sucesión y una identidad territorial propias; distinto de la agrupación de los Países Bajos."},
  "Holanda": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Huntingdon": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Kyburg": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Mark": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Montbéliard": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Namur": {
    "clase": "condado",
    "etapas": [{"desde": 1213, "hasta": 1229, "clase": "marquesado"}],
    "naturaleza": "entidad",
    "componentes": []
  },
  "Nassau": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Oldemburgo": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Ponthieu": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Provenza": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Richmond": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Saint-Pol": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Tirol": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Trípoli": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Urgel": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Valois": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Vendôme": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "condado"
      },
      {
        "desde": 1515,
        "clase": "ducado"
      }
    ]
  },
  "Évreux": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Ansbach": {
    "clase": "margraviato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Baden": {
    "clase": "margraviato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Kulmbach": {
    "clase": "margraviato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Meißen": {
    "clase": "margraviato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Moravia": {
    "clase": "margraviato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Hesse": {
    "clase": "landgraviato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Hesse-Kassel": {
    "clase": "landgraviato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Hesse-Darmstadt": {
    "clase": "landgraviato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Turingia": {
    "clase": "landgraviato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Anhalt": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Antioquía": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Beloózero": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Gales": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Hannover": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "principado"
      },
      {
        "desde": 1692,
        "clase": "electorado"
      }
    ]
  },
  "Mazovia": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": [],
    "titulosDeGobierno": ["Duque"]
  },
  "Ducado de Cracovia": {"clase":"ducado","naturaleza":"entidad","componentes":[],"nota":"Ducado de la provincia señorial (Pequeña Polonia occidental) durante la fragmentación piasta, 1138–1320. Su duque era en principio el príncipe principal de Polonia; desde 1320 la tierra de Cracovia forma parte del reino restaurado."},
  "Ducado de Sandomierz": {"clase":"ducado","naturaleza":"entidad","componentes":[],"nota":"Ducado de la Pequeña Polonia oriental durante la fragmentación piasta. Unido a Cracovia la mayor parte del siglo XIII y separado en algunas particiones; desde 1320 forma parte del reino."},
  "Ducado de Gran Polonia": {"clase":"ducado","naturaleza":"entidad","componentes":[],"nota":"Ducado de Poznań y Gniezno (Kalisz desde mediados del siglo XIII) bajo la rama piasta de Gran Polonia, extinguida en 1296; después lo disputaron Enrique de Głogów, Wenceslao II y Ladislao el Breve hasta la restauración del reino en 1320."},
  "Ducados de Sieradz y Łęczyca": {"clase":"ducado","naturaleza":"entidad","componentes":[],"nota":"Dos ducados vecinos de Polonia central, gobernados juntos o por separado por los Piast de Cuyavia (Casimiro I y sus hijos) en el siglo XIII; el mapa los reúne en una sola mancha."},
  "Ducado de Cuyavia": {"clase":"ducado","naturaleza":"entidad","componentes":[],"nota":"Ducado de la rama piasta de Conrado I de Mazovia, separado de Mazovia en 1233; desde 1267 se divide entre Inowrocław y Brześć. El mapa lo representa como una sola mancha."},
  "Moscú": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Piamonte": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": [],
    "titulosDeGobierno": ["Señor"]
  },
  "Pólotsk": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Silesia": {
    "clase": "territorio_compuesto",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Conjunto de ducados con gobiernos locales y soberanía superior de la Corona bohemia; desde 1742, dividido entre Prusia y el remanente habsbúrgico. La partición no crea una nueva identidad por cada soberano."
  },
  "Squillace": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Tarento": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Transilvania": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "voivodato"
      },
      {
        "desde": 1570,
        "clase": "principado"
      }
    ],
    "nota": "El voivodato dependía de la monarquía húngara. El principado se desarrolló bajo soberanía otomana y después habsbúrgica; en la etapa Báthory coexistieron príncipe y voivoda delegado."
  },
  "Vladímir": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Annandale": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Borbón": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "señorío"
      },
      {
        "desde": 1327,
        "clase": "ducado"
      }
    ]
  },
  "Forlì": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Galloway": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Ibelin": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Imola": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Ischia": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Montpellier": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Nablus": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Pesaro": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Torón": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Transjordania": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Florencia": {
    "clase": "republica",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Génova": {
    "clase": "republica",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Siena": {
    "clase": "republica",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Venecia": {
    "clase": "republica",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "El dogo es magistrado electivo, no dueño de los dominios de la República. El mapa ofrece cortes regionales documentados, sin equiparar Istria, Dalmacia o el conjunto de las islas Jónicas a posesiones venecianas completas."
  },
  "Anagni": {
    "clase": "ciudad",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Brescia": {
    "clase": "ciudad",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Camerino": {
    "clase": "ciudad",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas":[{"desde":1200,"hasta":1514,"clase":"señorío"},{"desde":1515,"clase":"ducado"}]
  },
  "Cervia": {
    "clase": "ciudad",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Cesena": {
    "clase": "ciudad",
    "etapas": [{"desde":1378,"hasta":1465,"clase":"señorío"}],
    "naturaleza": "entidad",
    "componentes": []
  },
  "Como": {
    "clase": "ciudad",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Edesa": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Epiro": {
    "clase": "despotado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Fano": {
    "clase": "ciudad",
    "etapas": [{"desde":1356,"hasta":1463,"clase":"señorío"}],
    "naturaleza": "entidad",
    "componentes": []
  },
  "Lacio": {
    "clase": "grupo_geografico",
    "naturaleza": "agrupacion",
    "componentes": []
  },
  "Liguria": {
    "clase": "grupo_geografico",
    "naturaleza": "agrupacion",
    "componentes": []
  },
  "Northumbria": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Núremberg": {
    "clase": "burgraviato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Perugia": {
    "clase": "ciudad",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Roma": {
    "clase": "ciudad",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Rímini": {
    "clase": "ciudad",
    "etapas": [{"desde":1295,"hasta":1528,"clase":"señorío"}],
    "naturaleza": "entidad",
    "componentes": []
  },
  "Austria": {
    "clase": "archiducado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "ducado"
      },
      {
        "desde": 1453,
        "clase": "archiducado"
      }
    ]
  },
  "Austria Interior": {
    "clase": "territorio_compuesto",
    "naturaleza": "compuesta",
    "componentes": [
      "Carintia"
    ],
    "nota": "Conjunto dinástico de Estiria, Carintia y Carniola; solo se enlazan aquí los componentes presentes en la base."
  },
  "Brasil": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "reino"
      },
      {
        "desde": 1822,
        "clase": "imperio"
      }
    ]
  },
  "Bulgaria": {
    "clase": "imperio",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Rusia": {
    "clase": "imperio",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "gran_principado"
      },
      {
        "desde": 1547,
        "clase": "zarato"
      },
      {
        "desde": 1721,
        "clase": "imperio"
      }
    ]
  },
  "Imperio otomano": {
    "clase": "sultanato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Egipto": {
    "clase": "sultanato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Siria": {
    "clase": "sultanato",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Sacro Imperio": {
    "clase": "imperio",
    "naturaleza": "compuesta",
    "componentes": [
      "Alemania",
      "Austria",
      "Bohemia",
      "Baviera",
      "Sajonia",
      "Brandeburgo",
      "Palatinado",
      "Lorena",
      "Saboya",
      "Milán"
    ],
    "nota": "Componentes destacados a lo largo de su historia; su pertenencia y autonomía variaron. No implica dominio hereditario del emperador."
  },
  "Alemania": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Imperio Latino": {
    "clase": "imperio",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Bizancio": {
    "clase": "imperio",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Bosnia": {
    "titulosDeGobierno": ["Señor"],
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "banato"
      },
      {
        "desde": 1377,
        "clase": "reino"
      }
    ]
  },
  "Serbia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "principado"
      },
      {
        "desde": 1217,
        "clase": "reino"
      },
      {
        "desde": 1346,
        "clase": "imperio"
      },
      {
        "desde": 1371,
        "clase": "principado"
      }
    ]
  },
  "Valaquia": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Moldavia": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Granada": {
    "clase": "emirato",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "El emirato nazarí se representa mediante las regiones agregadas de Málaga, Almería y Granada. Málaga pasó a Castilla en 1487, Almería en 1489 y Granada en 1492; cada región del SVG contiene también zonas cuya trayectoria local fue más compleja."
  },
  "Lituania": {
    "etapas":[{"clase":"reinado","desde":1253,"hasta":1263}],
    "clase": "gran_ducado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Toscana": {
    "clase": "gran_ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "El gran ducado se representa desde 1569 con el antiguo territorio florentino y Siena. Lucca permanece separada; esta cartografía regional no refleja cada enclave o fase de la conquista sienesa."
  },
  "Prusia": {
    "clase": "reino",
    "titulosTitulares": ["Gran maestre"],
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "ducado"
      },
      {
        "desde": 1701,
        "clase": "reino"
      }
    ]
  },
  "Brandeburgo": {
    "clase": "electorado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Palatinado": {
    "clase": "electorado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Sajonia": {
    "clase": "electorado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "ducado"
      },
      {
        "desde": 1356,
        "clase": "electorado"
      }
    ]
  },
  "Luxemburgo": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "condado"
      },
      {
        "desde": 1354,
        "clase": "ducado"
      },
      {
        "desde": 1815,
        "clase": "gran_ducado"
      }
    ]
  },
  "Württemberg": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "condado"
      },
      {
        "desde": 1495,
        "clase": "ducado"
      }
    ]
  },
  "Ferrara": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "señorío"
      },
      {
        "desde": 1471,
        "clase": "ducado"
      }
    ]
  },
  "Mantua": {
    "clase": "ducado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "señorío"
      },
      {
        "desde": 1433,
        "clase": "marquesado"
      },
      {
        "desde": 1530,
        "clase": "ducado"
      }
    ]
  },
  "Monferrato": {
    "clase": "marquesado",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "marquesado"
      },
      {
        "desde": 1574,
        "clase": "ducado"
      }
    ]
  },
  "Estados Pontificios": {
    "clase": "estado_pontificio",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "El mapa distingue soberanía formal de administración territorial efectiva: no incluye Urbino, Ferrara ni los señoríos de Romaña antes de su incorporación efectiva. Los cortes regionales son aproximaciones anuales, no fronteras de cada vicariato."
  },
  "Países Bajos": {
    "clase": "territorio_compuesto",
    "naturaleza": "compuesta",
    "componentes": [],
    "nota": "Ámbito histórico de instituciones cambiantes. Los estatuderatos son provinciales; la soberanía habsbúrgica y la República no son gobiernos equivalentes."
  },
  "Rus de Kiev": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "La Marche": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Bearne": {
    "clase": "vizcondado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Morea": {
    "clase": "despotado",
    "naturaleza": "entidad",
    "componentes": []
  },
  "Condado de Borgoña": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Franco Condado, distinto del ducado. El tratado de Senlis de 1493 lo restituyó a la casa de Austria; pasó a Felipe I y Carlos V dentro de la herencia borgoñona."
  },
  "Corona de Castilla": {
    "clase": "corona_compuesta",
    "naturaleza": "compuesta",
    "componentes": [
      "Castilla",
      "León"
    ],
    "desde": 1230
  },
  "Corona de Aragón": {
    "clase": "corona_compuesta",
    "naturaleza": "compuesta",
    "componentes": [
      "Aragón",
      "Condado de Barcelona",
      "Valencia",
      "Mallorca",
      "Cerdeña",
      "Trinacria",
      "Nápoles"
    ],
    "desde": 1137,
    "nota": "Unión dinástica de entidades con leyes e instituciones propias; los componentes muestran su historia conjunta, no posesión simultánea en 1137. Cada gobierno y polígono se fecha por separado."
  },
  "Polonia-Lituania": {
    "clase": "union_compuesta",
    "naturaleza": "compuesta",
    "componentes": [
      "Polonia",
      "Lituania"
    ],
    "desde": 1569
  },
  "España": {
    "clase": "grupo_historico",
    "naturaleza": "agrupacion",
    "componentes": [
      "Corona de Castilla",
      "Corona de Aragón",
      "Navarra",
      "Granada"
    ]
  },
  "Balcanes": {
    "clase": "grupo_geografico",
    "naturaleza": "agrupacion",
    "componentes": [
      "Bulgaria",
      "Serbia",
      "Bosnia",
      "Valaquia",
      "Moldavia",
      "Croacia"
    ]
  },
  "Escandinavia": {
    "clase": "grupo_geografico",
    "naturaleza": "agrupacion",
    "componentes": [
      "Dinamarca",
      "Noruega",
      "Suecia"
    ]
  },
  "Estados Italianos": {
    "clase": "grupo_geografico",
    "naturaleza": "agrupacion",
    "componentes": [
      "Milán",
      "Venecia",
      "Génova",
      "Florencia",
      "Toscana",
      "Mantua",
      "Ferrara",
      "Módena",
      "Parma",
      "Urbino",
      "Monferrato",
      "Saboya",
      "Nápoles",
      "Sicilia",
      "Trinacria",
      "Estados Pontificios"
    ]
  },
  "Países Bajos y Flandes": {
    "clase": "grupo_geografico",
    "naturaleza": "agrupacion",
    "componentes": [
      "Países Bajos",
      "Flandes",
      "Brabante",
      "Henao",
      "Holanda",
      "Zelanda",
      "Güeldres",
      "Limburgo"
    ]
  },
  "Bizancio y Oriente latino": {
    "clase": "grupo_geografico",
    "naturaleza": "agrupacion",
    "componentes": [
      "Bizancio",
      "Imperio Latino",
      "Jerusalén",
      "Chipre"
    ]
  },
  "Kanato kazajo": {
    "clase": "gobierno",
    "titulosDeGobierno": ["Kan"],
    "naturaleza": "entidad",
    "componentes": [],
    "desde": 1465,
    "nota": "Kanato fundado hacia 1465 por Kerei y Janibek en el valle del Chu. Desde el siglo XVIII sus janes gobiernan por separado el zhuz Menor, el Medio y el Mayor, y desde 1801 la Horda de Bukéi; los gobiernos de cada zhuz se anotan como ramas del kanato."
  },
  "Georgia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Reino medieval de los Bagrationi. Sus sucesores de la Edad Moderna tienen fichas propias; no se prolonga artificialmente una única sucesión sobre toda Georgia."
  },
  "Imericia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Reino occidental surgido de la separación de David VI en 1259; reunificado y vuelto a separar en etapas posteriores."
  },
  "Samtsje": {
    "clase": "principado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Señorío de los Jakeli, conocido también como Samtskhe. El rango de príncipe aquí normaliza el señorío hereditario; no atribuye retroactivamente el título de atabeg a cada gobernante."
  },
  "Trebisonda": {
    "clase": "imperio",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Imperio de los Grandes Comnenos del mar Negro, distinto del Imperio bizantino de Constantinopla."
  },
  "Kartli": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Reino de Georgia oriental, con soberanía condicionada por Persia y por las intervenciones otomanas."
  },
  "Kajetia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "También Kakheti. Reino oriental de los Bagrationi, unido a Kartli en 1762."
  },
  "Kartli-Kajetia": {
    "clase": "reino",
    "naturaleza": "compuesta",
    "componentes": [
      "Kartli",
      "Kajetia"
    ],
    "desde": 1762,
    "nota": "Unión de los dos reinos orientales desde 1762; no incluye Imericia ni equivale a toda Georgia."
  },
  "Georgia y Cáucaso": {
    "clase": "grupo_geografico",
    "naturaleza": "agrupacion",
    "componentes": [
      "Georgia",
      "Imericia",
      "Samtsje",
      "Kartli",
      "Kajetia",
      "Kartli-Kajetia"
    ],
    "nota": "Agrupación de navegación: los reinos conservan sus cronologías y no comparten una soberanía permanente."
  },
  "Connacht": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Reino gaélico del oeste de Irlanda. Su continuidad política no termina con la llegada anglonormanda de 1169."
  },
  "Leinster": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": null,
        "clase": "reino"
      },
      {
        "desde": 1171,
        "clase": "señorío"
      }
    ],
    "nota": "La realeza gaélica y el señorío anglonormando representaron legitimidades distintas; la conquista no supone una transferencia automática del título de rey."
  },
  "Tír Eoghain": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Señorío gaélico de los O’Neill. El liderazgo del linaje y el condado de Tyrone creado por la Corona se registran por separado."
  },
  "Tír Chonaill": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Señorío gaélico de los O’Donnell, conocido también como Tyrconnell. No es equivalente al condado actual de Donegal."
  },
  "Condado de Tyrone": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "desde": 1542,
    "nota": "Título de la nobleza irlandesa creado por Enrique VIII. Se distingue del territorio gaélico de Tír Eoghain y de sus reglas sucesorias."
  },
  "Armenia cilicia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Estado armenio del Mediterráneo nororiental. Principado antes de la coronación de 1198 y reino hasta 1375; las dignidades posteriores se registran como títulos nominales.",
    "desde": 1080,
    "etapas": [
      {
        "desde": 1080,
        "clase": "principado"
      },
      {
        "desde": 1198,
        "clase": "reino"
      }
    ]
  },
  "Thomond": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Reino gaélico de los O’Brien. El condado creado en 1543 se registra como entidad distinta para no equiparar sucesión gaélica y nobleza de la Corona."
  },
  "Condado de Thomond": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Título creado en 1543. La sustitución de la realeza gaélica por el condado no eliminó las disputas por la jefatura de los O’Brien.",
    "desde": 1543
  },
  "Desmond": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Reino y posterior señorío gaélico de los MacCarthy. Distinto del condado de los Fitzgerald, aunque ambos poderes actuaran en el sur de Irlanda.",
    "etapas": [
      {
        "desde": 1118,
        "clase": "reino"
      },
      {
        "desde": 1500,
        "clase": "señorío"
      }
    ]
  },
  "Condado de Desmond": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Dignidad de los Fitzgerald creada en 1329. No equivale al reino gaélico de Desmond ni a un condado administrativo moderno.",
    "desde": 1329
  },
  "Condado de Clancare": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Dignidad concedida a Donal MacCarthy Mór en 1565 dentro de la política de rendición y restitución.",
    "desde": 1565
  },
  "Condado de Ulster": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Señorío condal anglonormando vinculado a los Burgh. No representa el dominio efectivo de toda la provincia de Ulster ni sustituye a las entidades gaélicas."
  },
  "Kildare": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Condado de los Fitzgerald, magnates y representantes de la Corona en Irlanda. El título condal se distingue de sus cargos de gobierno delegado.",
    "desde": 1316
  },
  "Ormond": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Patrimonio y títulos de los Butler. La promoción del título en 1642 y 1661 no convirtió sus dominios en un Estado soberano.",
    "etapas": [
      {
        "desde": 1328,
        "clase": "condado"
      },
      {
        "desde": 1642,
        "clase": "marquesado"
      },
      {
        "desde": 1661,
        "clase": "ducado"
      }
    ]
  },
  "Vizcondado de Mayo": {
    "clase": "vizcondado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Dignidad concedida a Tibbot na Long Bourke en 1627, distinta del condado administrativo de Mayo y de la antigua jefatura Mac William.",
    "desde": 1627
  },
  "Condado de Tyrconnell": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Dignidades concedidas primero a Rory O’Donnell en 1603 y, en una nueva creación, a Richard Talbot en 1685. Se distinguen del señorío gaélico de Tír Chonaill."
  },
  "Lucan": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Título jacobita creado para Patrick Sarsfield en 1691; no constituye una soberanía territorial efectiva.",
    "desde": 1691
  },
  "Clanricarde": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Condado creado para la rama de los Burkes de Connacht en 1543. Sus titulares no son monarcas de Connacht.",
    "desde": 1543
  },
  "Carniola": {
    "clase": "señorío",
    "naturaleza": "entidad",
    "componentes": [],
    "etapas": [
      {
        "desde": 1364,
        "clase": "ducado"
      }
    ],
    "nota": "Señorío elevado a ducado en 1364. El dominio habsbúrgico y las particiones de Neuberg no crean otra entidad territorial."
  },
  "Eslavonia": {
    "clase": "reino",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Reino histórico vinculado a la Corona húngara. Los banes y las disputas de control se registran como autoridades o episodios, no como territorios nuevos."
  },
  "Condado de Bihar": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Condado húngaro; sus condes y administradores delegados tienen mandatos personales fechados. La geometría disponible sigue limitada a los núcleos revisados."
  },
  "Condado de Temes": {
    "clase": "condado",
    "naturaleza": "entidad",
    "componentes": [],
    "nota": "Condado húngaro; sus condes y administradores delegados tienen mandatos personales fechados. La geometría disponible sigue limitada a los núcleos revisados."
  },
  "Gran Bretaña": {
    "clase": "reino",
    "naturaleza": "entidad",
    "desde": 1707,
    "componentes": [],
    "nota": "Reino creado por la unión de Inglaterra y Escocia en 1707. Irlanda conserva un reino separado hasta 1800; no confundir con el Reino Unido de 1801."
  },
  // 6.8.0: the kingdoms of 1801–1815 and the changes of rank of 1803–1815.
  ...Object.fromEntries(Object.entries(TERRITORIES_680).map(([name,{en,slug,notaEn,...t}])=>[name,t])),
  // 6.9.0: Etruria, Warsaw, Elba, Salzburg and Würzburg.
  ...Object.fromEntries(Object.entries(TERRITORIES_690).map(([name,{en,slug,notaEn,...t}])=>[name,t])),
  ...Object.fromEntries(Object.entries(TERRITORIES_701).map(([name,{en,slug,notaEn,...t}])=>[name,t])),
});
// 6.8.0: each territory keeps its own record; only the stages change.
const RANKED_680=Object.fromEntries(Object.entries(RANKS_680).map(([name,etapas])=>[name,Object.freeze({...TERRITORIOS_BASE[name],etapas})]));
const RANKED_690=Object.fromEntries(Object.entries(RANKS_690).map(([name,etapas])=>[name,Object.freeze({...TERRITORIOS_BASE[name],etapas})]));
// 7.9.0: Oldenburg is raised to a duchy in 1774 (Peter Frederick Louis governs it as administrator for his cousin, 1785–1823); Strelitz is a duchy from 1701 and a grand duchy from 1815.
const RANKS_790={Oldemburgo:[{desde:1774,hasta:1829,clase:'ducado'},{desde:1829,clase:'gran_ducado'}],'Mecklemburgo-Strelitz':[{desde:1701,hasta:1815,clase:'ducado'},{desde:1815,clase:'gran_ducado'}],
  // 7.17.0: Berthier's sovereign principality of Neuchâtel and Valangin (1806–1814).
  'Neuchâtel':[{desde:1806,hasta:1814,clase:'principado'}],
  // 7.18.0: Lippe was a county raised to a principality in 1789; Schaumburg-Lippe a county until Georg Wilhelm took the princely title in 1807.
  Lippe:[{desde:1528,hasta:1789,clase:'condado'},{desde:1789,clase:'principado'}],
  'Schaumburg-Lippe':[{desde:1647,hasta:1807,clase:'condado'},{desde:1807,clase:'principado'}],
  // Lote 972: Saxe-Weimar-Eisenach becomes a grand duchy at the Congress of Vienna.
  'Sajonia-Weimar':[{desde:null,hasta:1815,clase:'ducado'},{desde:1815,clase:'gran_ducado'}],
  // Lote 973: the German Empire of 1871, distinct from the medieval kingdom.
  Alemania:[{desde:null,hasta:1871,clase:'reino'},{desde:1871,clase:'imperio'}],
  // Lote 973: an imperial office rather than a lordship, with its own title.
  'Núremberg':[{desde:null,clase:'gobierno'}]};
const TITLES_790={Oldemburgo:['Administrador'],'Núremberg':['Burgrave']};
const RANKED_790=Object.fromEntries(Object.entries(RANKS_790).map(([name,etapas])=>[name,Object.freeze({...TERRITORIOS_BASE[name],etapas,...(TITLES_790[name]?{titulosDeGobierno:TITLES_790[name]}:{})})]));
// Batch v13-01: the senior princes of the Rus styled themselves grand princes, and Galicia had kings from 1253.
const TITLES_V13={...Object.fromEntries(['Principado de Vladímir-Súzdal','Principado de Smolensk','Principado de Riazán','Principado de Tver','Principado de Nizhni Nóvgorod-Súzdal'].map(name=>[name,['Gran príncipe']])),'Galicia-Volinia':['Rey'],'Horda de Oro':['Kan'],Marle:['Señor'],'Marquesado de Bodonitsa':['Marquesa'],'Señorío de Werle':['Señor'],'Principado de Rügen':['Príncipe'],...Object.fromEntries(['Mecklemburgo-Stargard','Mecklemburgo-Güstrow'].map(name=>[name,['Duque']])),...Object.fromEntries(['Condado de Leiningen','Condado de Sponheim','Condado de Schwerin','Condado de Katzenelnbogen'].map(name=>[name,['Conde','Condesa']])),'Electorado de Tréveris':['Arzobispo','Arzobispo-elector'],'Electorado de Maguncia':['Arzobispo','Arzobispo-elector'],'Principado episcopal de Würzburg':['Príncipe-obispo']};
const TITLED_V13=Object.fromEntries(Object.entries(TITLES_V13).map(([name,titulosDeGobierno])=>[name,Object.freeze({...TERRITORIOS_BASE[name],titulosDeGobierno})]));
export const TERRITORIOS = Object.freeze({...TERRITORIOS_BASE,...RANKED_680,...RANKED_690,...RANKED_790,...TITLED_V13});

export const TITULOS_POR_CLASE = {"califato": ["Califa"], "judicado": ["Juez", "Jueza"], "reinado": ["Rey", "Rey de Romanos", "Alto rey", "Reina"], "imperio": ["Emperatriz", "Emperador"], "ducado": ["Duquesa", "Duque"], "archiducado": ["Archiduque", "Archiduquesa"], "condado": ["Conde", "Conde palatino", "Condesa"], "electorado": ["Elector"], "principado": ["Princesa", "Gran župan", "Príncipe", "Soberano"], "gran_ducado": ["Gran duque", "Gran duquesa", "Gran duque supremo"], "gran_principado": ["Gran príncipe"], "zarato": ["Zarina", "Zar"], "margraviato": ["Margrave"], "marquesado": ["Marqués", "Marquesa"], "landgraviato": ["Landgrave"], "señorío": ["Señor", "Señora"], "regencia": ["Regente"], "estatuderato": ["Estatúder"], "emirato": ["Emir"], "sultanato": ["Sultán"], "despotado": ["Déspota"], "banato": ["Ban"], "voivodato": ["Voivoda"], "pontificado": ["Papa", "Antipapa"], "gobierno": ["Gobernante", "Soberano", "Soberana", "Gobernador", "Gobernadora", "Vicario general", "Procurador", "Virrey", "Dogo", "Capitán del pueblo", "Señor y vicario imperial", "Almojarife", "Gran maestre", "Lord Protector", "Primer cónsul", "Presidente", "Jefe supremo"], "vizcondado": ["Vizconde", "Vizcondesa"]};
export const CONDICIONES = ["efectivo","jure uxoris","corregente","regencia","gobierno delegado","ocupación","pretensión","titular","rival","disputado","rama"];
export function componentesDe(nombre, vistos = new Set()) {
 if(vistos.has(nombre)) return []; vistos.add(nombre);
 return [...new Set((TERRITORIOS[nombre]?.componentes || []).flatMap(n => [n,...componentesDe(n,vistos)]))];
}
export {gobiernoEfectivo} from '../domain/government/effectiveGovernment.js';
