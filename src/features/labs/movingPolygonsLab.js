// 7.15.0 · Laboratorio: mapas animados de Moving Polygons.
// Capítulos del mapa «Burgundian State → Revolt → Republic» (1363–1648) tal como los
// publica su autor, con la traducción española y las personas del árbol por ID estable.
// Los nombres y slugs se comprueban contra los catálogos generados en
// tests/moving-polygons-lab.test.mjs: si cambia un slug, el test avisa.

export const MP_ORIGIN = 'https://www.movingpolygons.com';

export const MP_MAP = {
  author: 'chrisjager',
  slug: 'burgundian-state-revolt-republic',
  title: {es: 'Del Estado borgoñón a la República', en: 'From Burgundy to the Dutch Republic'},
  period: [1363, 1648],
};

export const embedUrl = (map, {autoplay = true, date = null, autoload = true, controls = true} = {}) => {
  const params = new URLSearchParams();
  // El embed carga al hacer clic por defecto; aquí ya lo ha pedido el visitante.
  if (autoload) params.set('autoload', 'true');
  if (!autoplay) params.set('autoplay', '0');
  if (date) params.set('date', date);
  // 8.7.1: el lab trae su propio play y su línea temporal; controls=0 pide al embed
  // que oculte su barra de reproducción (pendiente de Chris: hoy el embed lo ignora).
  if (!controls) params.set('controls', '0');
  const query = params.toString();
  return `${MP_ORIGIN}/embed/${map.author}/${map.slug}${query ? `?${query}` : ''}`;
};
export const fullMapUrl = map => `${MP_ORIGIN}/map/${map.author}/${map.slug}`;

export const MP_ERAS = [
  {from: 1363, to: 1476, es: 'El Estado borgoñón', en: 'The Burgundian State'},
  {from: 1477, to: 1555, es: 'La herencia de los Habsburgo', en: 'The Habsburg inheritance'},
  {from: 1556, to: 1609, es: 'La revuelta de los Países Bajos', en: 'The Dutch Revolt'},
  {from: 1610, to: 1648, es: 'Guerra hasta Münster', en: 'War until Münster'},
];

export const MP_PEOPLE = {
 "FEL2BORG": {
  "es": {
   "name": "Felipe II de Borgoña",
   "slug": "felipe-ii-de-borgona"
  },
  "en": {
   "name": "Philip II of Burgundy",
   "slug": "philip-ii-of-burgundy"
  },
  "years": [
   1342,
   1404
  ]
 },
 "MARGFLAN": {
  "es": {
   "name": "Margarita III de Flandes",
   "slug": "margarita-iii-de-flandes"
  },
  "en": {
   "name": "Margaret III of Flanders",
   "slug": "margaret-iii-of-flanders"
  },
  "years": [
   1350,
   1405
  ]
 },
 "LUIS2FLA": {
  "es": {
   "name": "Luis II de Flandes",
   "slug": "luis-ii-de-flandes"
  },
  "en": {
   "name": "Louis II of Flanders",
   "slug": "louis-ii-of-flanders"
  },
  "years": [
   1330,
   1384
  ]
 },
 "ANTONBRAB": {
  "es": {
   "name": "Antonio de Borgoña",
   "slug": "antonio-de-borgona"
  },
  "en": {
   "name": "Anthony of Burgundy",
   "slug": "anthony-of-burgundy"
  },
  "years": [
   1384,
   1415
  ]
 },
 "JUAN1BORG": {
  "es": {
   "name": "Juan I de Borgoña",
   "slug": "juan-i-de-borgona"
  },
  "en": {
   "name": "John I of Burgundy",
   "slug": "john-i-of-burgundy"
  },
  "years": [
   1371,
   1419
  ]
 },
 "FEL3BORG": {
  "es": {
   "name": "Felipe III de Borgoña",
   "slug": "felipe-iii-de-borgona"
  },
  "en": {
   "name": "Philip III of Burgundy",
   "slug": "philip-iii-of-burgundy"
  },
  "years": [
   1396,
   1467
  ]
 },
 "JACOBA": {
  "es": {
   "name": "Jacoba de Baviera",
   "slug": "jacoba-de-baviera"
  },
  "en": {
   "name": "Jacqueline of Bavaria",
   "slug": "jacqueline-of-bavaria"
  },
  "years": [
   1401,
   1436
  ]
 },
 "CARLOS7FRA": {
  "es": {
   "name": "Carlos VII de Francia",
   "slug": "carlos-vii-de-francia"
  },
  "en": {
   "name": "Charles VII of France",
   "slug": "charles-vii-of-france"
  },
  "years": [
   1403,
   1461
  ]
 },
 "LUIS11FRA": {
  "es": {
   "name": "Luis XI de Francia",
   "slug": "luis-xi-de-francia"
  },
  "en": {
   "name": "Louis XI of France",
   "slug": "louis-xi-of-france"
  },
  "years": [
   1423,
   1483
  ]
 },
 "CAR1BORG": {
  "es": {
   "name": "Carlos I de Borgoña",
   "slug": "carlos-i-de-borgona"
  },
  "en": {
   "name": "Charles I of Burgundy",
   "slug": "charles-i-of-burgundy"
  },
  "years": [
   1433,
   1477
  ]
 },
 "MARIABORG": {
  "es": {
   "name": "María de Borgoña",
   "slug": "maria-de-borgona-mariaborg"
  },
  "en": {
   "name": "Mary of Burgundy",
   "slug": "mary-of-burgundy"
  },
  "years": [
   1457,
   1482
  ]
 },
 "MAXIM1": {
  "es": {
   "name": "Maximiliano I",
   "slug": "maximiliano-i"
  },
  "en": {
   "name": "Maximilian I",
   "slug": "maximilian-i"
  },
  "years": [
   1459,
   1519
  ]
 },
 "FEL1CAST": {
  "es": {
   "name": "Felipe I de Castilla",
   "slug": "felipe-i-de-castilla"
  },
  "en": {
   "name": "Philip I of Castile",
   "slug": "philip-i-of-castile"
  },
  "years": [
   1478,
   1506
  ]
 },
 "CARLOS8FRA": {
  "es": {
   "name": "Carlos VIII de Francia",
   "slug": "carlos-viii-de-francia"
  },
  "en": {
   "name": "Charles VIII of France",
   "slug": "charles-viii-of-france"
  },
  "years": [
   1470,
   1498
  ]
 },
 "CARLOS5": {
  "es": {
   "name": "Carlos V",
   "slug": "carlos-v"
  },
  "en": {
   "name": "Charles V",
   "slug": "charles-v"
  },
  "years": [
   1500,
   1558
  ]
 },
 "FEL2ESP": {
  "es": {
   "name": "Felipe II de España",
   "slug": "felipe-ii-de-espana"
  },
  "en": {
   "name": "Philip II of Spain",
   "slug": "philip-ii-of-spain"
  },
  "years": [
   1527,
   1598
  ]
 },
 "MARGPARMA": {
  "es": {
   "name": "Margarita de Parma",
   "slug": "margarita-de-parma"
  },
  "en": {
   "name": "Margaret of Parma",
   "slug": "margaret-of-parma"
  },
  "years": [
   1522,
   1586
  ]
 },
 "WILLIAMSILENT": {
  "es": {
   "name": "Guillermo de Orange",
   "slug": "guillermo-de-orange"
  },
  "en": {
   "name": "William of Orange",
   "slug": "william-of-orange"
  },
  "years": [
   1533,
   1584
  ]
 },
 "FERN2ALBA": {
  "es": {
   "name": "Fernando Álvarez de Toledo y Pimentel",
   "slug": "fernando-alvarez-de-toledo-y-pimentel"
  },
  "en": {
   "name": "Fernando Álvarez de Toledo y Pimentel",
   "slug": "fernando-alvarez-de-toledo-y-pimentel"
  },
  "years": [
   1507,
   1582
  ]
 },
 "DONJUANAUST": {
  "es": {
   "name": "Juan de Austria",
   "slug": "don-juan-de-austria"
  },
  "en": {
   "name": "John of Austria",
   "slug": "john-of-austria"
  },
  "years": [
   1547,
   1578
  ]
 },
 "ALEJFARNESIO": {
  "es": {
   "name": "Alejandro Farnesio",
   "slug": "alejandro-farnesio"
  },
  "en": {
   "name": "Alexander Farnese",
   "slug": "alexander-farnese"
  },
  "years": [
   1545,
   1592
  ]
 },
 "MAURICEORANGE": {
  "es": {
   "name": "Mauricio de Orange",
   "slug": "mauricio-de-orange"
  },
  "en": {
   "name": "Maurice of Orange",
   "slug": "maurice-of-orange"
  },
  "years": [
   1567,
   1625
  ]
 },
 "ALB7AUST": {
  "es": {
   "name": "Alberto VII de Austria",
   "slug": "alberto-vii-de-austria"
  },
  "en": {
   "name": "Albert VII, Archduke of Austria",
   "slug": "albert-vii-archduke-of-austria"
  },
  "years": [
   1559,
   1621
  ]
 },
 "ISABCLARAEUG": {
  "es": {
   "name": "Isabel Clara Eugenia",
   "slug": "isabel-clara-eugenia"
  },
  "en": {
   "name": "Isabella Clara Eugenia",
   "slug": "isabella-clara-eugenia"
  },
  "years": [
   1566,
   1633
  ]
 },
 "FEL3ESP": {
  "es": {
   "name": "Felipe III de España",
   "slug": "felipe-iii-de-espana"
  },
  "en": {
   "name": "Philip III of Spain",
   "slug": "philip-iii-of-spain"
  },
  "years": [
   1578,
   1621
  ]
 },
 "FEL4ESP": {
  "es": {
   "name": "Felipe IV de España",
   "slug": "felipe-iv-de-espana"
  },
  "en": {
   "name": "Philip IV of Spain",
   "slug": "philip-iv-of-spain"
  },
  "years": [
   1605,
   1665
  ]
 },
 "FREDERICKHENRYORANGE": {
  "es": {
   "name": "Federico Enrique de Orange",
   "slug": "federico-enrique-de-orange"
  },
  "en": {
   "name": "Frederick Henry, Prince of Orange",
   "slug": "frederick-henry-prince-of-orange"
  },
  "years": [
   1584,
   1647
  ]
 },
 "FERNCARDINFANTE": {
  "es": {
   "name": "Fernando de Austria",
   "slug": "fernando-de-austria"
  },
  "en": {
   "name": "Ferdinand of Austria",
   "slug": "ferdinand-of-austria"
  },
  "years": [
   1609,
   1641
  ]
 },
 "LUIS13FRA": {
  "es": {
   "name": "Luis XIII de Francia",
   "slug": "luis-xiii-de-francia"
  },
  "en": {
   "name": "Louis XIII of France",
   "slug": "louis-xiii-of-france"
  },
  "years": [
   1601,
   1643
  ]
 },
 "LUIS14FRA": {
  "es": {
   "name": "Luis XIV de Francia",
   "slug": "luis-xiv-de-francia"
  },
  "en": {
   "name": "Louis XIV of France",
   "slug": "louis-xiv-of-france"
  },
  "years": [
   1638,
   1715
  ]
 },
 "WILLIAM2ORANGE": {
  "es": {
   "name": "Guillermo II de Orange",
   "slug": "guillermo-ii-de-orange"
  },
  "en": {
   "name": "William II of Orange",
   "slug": "william-ii-of-orange"
  },
  "years": [
   1626,
   1650
  ]
 }
};

export const MP_CHAPTERS = [
 {
  "date": "1363-09-06",
  "en": "Philip the Bold, Duke of Burgundy",
  "es": "Felipe el Atrevido, duque de Borgoña",
  "people": [
   "FEL2BORG"
  ]
 },
 {
  "date": "1384-01-30",
  "en": "Flanders, Artois and Franche-Comté",
  "es": "Flandes, Artois y el Franco Condado",
  "people": [
   "FEL2BORG",
   "MARGFLAN",
   "LUIS2FLA"
  ]
 },
 {
  "date": "1390-05-11",
  "en": "Philip the Bold buys the Charolais",
  "es": "Felipe el Atrevido compra el Charolais",
  "people": [
   "FEL2BORG"
  ]
 },
 {
  "date": "1406-12-01",
  "en": "Brabant and Nevers to cadet lines",
  "es": "Brabante y Nevers, a ramas segundonas",
  "people": [
   "ANTONBRAB",
   "JUAN1BORG"
  ]
 },
 {
  "date": "1428-07-03",
  "en": "Treaty of Delft: Holland and Hainaut",
  "es": "Tratado de Delft: Holanda y Henao",
  "people": [
   "FEL3BORG",
   "JACOBA"
  ]
 },
 {
  "date": "1430-08-04",
  "en": "Brabant, Limburg and Namur",
  "es": "Brabante, Limburgo y Namur",
  "people": [
   "FEL3BORG"
  ]
 },
 {
  "date": "1435-09-21",
  "en": "Treaty of Arras: the Somme towns",
  "es": "Tratado de Arrás: las villas del Somme",
  "people": [
   "FEL3BORG",
   "CARLOS7FRA"
  ]
 },
 {
  "date": "1443-11-22",
  "en": "Philip the Good takes Luxembourg",
  "es": "Felipe el Bueno toma Luxemburgo",
  "people": [
   "FEL3BORG"
  ]
 },
 {
  "date": "1463-10-08",
  "en": "Louis XI redeems the Somme towns",
  "es": "Luis XI rescata las villas del Somme",
  "people": [
   "LUIS11FRA",
   "FEL3BORG"
  ]
 },
 {
  "date": "1465-10-05",
  "en": "Treaty of Conflans: Somme regained",
  "es": "Tratado de Conflans: se recupera el Somme",
  "people": [
   "CAR1BORG",
   "LUIS11FRA"
  ]
 },
 {
  "date": "1469-05-09",
  "en": "Upper Alsace pledged; Liège subdued",
  "es": "Alta Alsacia empeñada; Lieja sometida",
  "people": [
   "CAR1BORG"
  ]
 },
 {
  "date": "1471-02-02",
  "en": "Louis XI seizes Amiens, Saint-Quentin",
  "es": "Luis XI toma Amiens y San Quintín",
  "people": [
   "LUIS11FRA",
   "CAR1BORG"
  ]
 },
 {
  "date": "1473-07-17",
  "en": "Charles the Bold conquers Guelders",
  "es": "Carlos el Temerario conquista Güeldres",
  "people": [
   "CAR1BORG"
  ]
 },
 {
  "date": "1474-04-11",
  "en": "Upper Alsace revolts and is lost",
  "es": "Alta Alsacia se subleva y se pierde",
  "people": [
   "CAR1BORG"
  ]
 },
 {
  "date": "1475-11-30",
  "en": "Charles the Bold takes Nancy",
  "es": "Carlos el Temerario toma Nancy",
  "people": [
   "CAR1BORG"
  ]
 },
 {
  "date": "1477-01-05",
  "en": "Death at Nancy; Louis XI invades",
  "es": "Muerte en Nancy; Luis XI invade",
  "people": [
   "CAR1BORG",
   "MARIABORG",
   "LUIS11FRA"
  ]
 },
 {
  "date": "1482-12-23",
  "en": "Treaty of Arras: Artois to France",
  "es": "Tratado de Arrás: Artois pasa a Francia",
  "people": [
   "MAXIM1",
   "LUIS11FRA",
   "FEL1CAST"
  ]
 },
 {
  "date": "1493-05-23",
  "en": "Treaty of Senlis; Guelders lost",
  "es": "Tratado de Senlis; se pierde Güeldres",
  "people": [
   "MAXIM1",
   "CARLOS8FRA",
   "FEL1CAST"
  ]
 },
 {
  "date": "1524",
  "en": "Tournai (1521) and Friesland",
  "es": "Tournai (1521) y Frisia",
  "people": [
   "CARLOS5"
  ]
 },
 {
  "date": "1528-10-15",
  "en": "Utrecht and Overijssel",
  "es": "Utrecht y Overijssel",
  "people": [
   "CARLOS5"
  ]
 },
 {
  "date": "1536-12-10",
  "en": "Treaty of Grave: Groningen, Drenthe",
  "es": "Tratado de Grave: Groninga y Drente",
  "people": [
   "CARLOS5"
  ]
 },
 {
  "date": "1543-09-07",
  "en": "Treaty of Venlo: Guelders; Cambrai",
  "es": "Tratado de Venlo: Güeldres; Cambrai",
  "people": [
   "CARLOS5"
  ]
 },
 {
  "date": "1549-11-04",
  "en": "Pragmatic Sanction: 17 Provinces",
  "es": "Pragmática Sanción: las Diecisiete Provincias",
  "people": [
   "CARLOS5",
   "FEL2ESP"
  ]
 },
 {
  "date": "1556-01-16",
  "en": "Philip II: the Spanish Netherlands",
  "es": "Felipe II: los Países Bajos españoles",
  "people": [
   "FEL2ESP",
   "CARLOS5"
  ]
 },
 {
  "date": "1559-04-03",
  "en": "Peace of Cateau-Cambrésis",
  "es": "Paz de Cateau-Cambrésis",
  "people": [
   "FEL2ESP",
   "MARGPARMA"
  ]
 },
 {
  "date": "1572-07-19",
  "en": "Revolt of Holland and Zeeland",
  "es": "Rebelión de Holanda y Zelanda",
  "people": [
   "WILLIAMSILENT",
   "FERN2ALBA"
  ]
 },
 {
  "date": "1576-11-08",
  "en": "Pacification of Ghent",
  "es": "Pacificación de Gante",
  "people": [
   "WILLIAMSILENT"
  ]
 },
 {
  "date": "1578-10-01",
  "en": "After Gembloux: Don John's reconquest",
  "es": "Tras Gembloux: la reconquista de don Juan",
  "people": [
   "DONJUANAUST",
   "ALEJFARNESIO"
  ]
 },
 {
  "date": "1579-01-23",
  "en": "Unions of Arras and Utrecht",
  "es": "Uniones de Arrás y de Utrecht",
  "people": [
   "ALEJFARNESIO",
   "WILLIAMSILENT"
  ]
 },
 {
  "date": "1581-07-26",
  "en": "Act of Abjuration",
  "es": "Acta de Abjuración",
  "people": [
   "WILLIAMSILENT",
   "FEL2ESP"
  ]
 },
 {
  "date": "1584-07-10",
  "en": "Parma reconquers Flanders; Orange shot",
  "es": "Parma reconquista Flandes; muere Orange de un disparo",
  "people": [
   "ALEJFARNESIO",
   "WILLIAMSILENT"
  ]
 },
 {
  "date": "1585-08-17",
  "en": "Fall of Antwerp",
  "es": "Caída de Amberes",
  "people": [
   "ALEJFARNESIO"
  ]
 },
 {
  "date": "1589-04-10",
  "en": "Parma's high-water mark",
  "es": "El apogeo de Parma",
  "people": [
   "ALEJFARNESIO"
  ]
 },
 {
  "date": "1591-10-21",
  "en": "Maurice takes Zutphen, Deventer, Nijmegen",
  "es": "Mauricio toma Zutphen, Deventer y Nimega",
  "people": [
   "MAURICEORANGE"
  ]
 },
 {
  "date": "1594-07-23",
  "en": "Reduction of Groningen",
  "es": "Rendición de Groninga",
  "people": [
   "MAURICEORANGE"
  ]
 },
 {
  "date": "1597-11-12",
  "en": "Maurice clears the east",
  "es": "Mauricio despeja el este",
  "people": [
   "MAURICEORANGE"
  ]
 },
 {
  "date": "1604-09-20",
  "en": "Sluis won, Ostend lost",
  "es": "Se gana La Esclusa y se pierde Ostende",
  "people": [
   "MAURICEORANGE",
   "ALB7AUST",
   "ISABCLARAEUG"
  ]
 },
 {
  "date": "1609-04-09",
  "en": "Twelve Years' Truce",
  "es": "Tregua de los Doce Años",
  "people": [
   "FEL3ESP",
   "ALB7AUST",
   "ISABCLARAEUG",
   "MAURICEORANGE"
  ]
 },
 {
  "date": "1625-06-05",
  "en": "Spinola takes Breda",
  "es": "Spínola toma Breda",
  "people": [
   "ISABCLARAEUG",
   "FEL4ESP",
   "FREDERICKHENRYORANGE"
  ]
 },
 {
  "date": "1627-08-19",
  "en": "Oldenzaal (1626) and Groenlo retaken",
  "es": "Se recuperan Oldenzaal (1626) y Groenlo",
  "people": [
   "FREDERICKHENRYORANGE"
  ]
 },
 {
  "date": "1629-09-14",
  "en": "'s-Hertogenbosch falls",
  "es": "Cae Bolduque",
  "people": [
   "FREDERICKHENRYORANGE"
  ]
 },
 {
  "date": "1632-08-22",
  "en": "Venlo, Roermond and Maastricht",
  "es": "Venlo, Roermond y Maastricht",
  "people": [
   "FREDERICKHENRYORANGE"
  ]
 },
 {
  "date": "1637-10-10",
  "en": "Breda retaken; Venlo, Roermond lost",
  "es": "Se recupera Breda; se pierden Venlo y Roermond",
  "people": [
   "FREDERICKHENRYORANGE",
   "FERNCARDINFANTE"
  ]
 },
 {
  "date": "1640-08-09",
  "en": "France takes Arras",
  "es": "Francia toma Arrás",
  "people": [
   "LUIS13FRA"
  ]
 },
 {
  "date": "1643-08-10",
  "en": "Rocroi; France takes Thionville",
  "es": "Rocroi; Francia toma Thionville",
  "people": [
   "LUIS14FRA",
   "FEL4ESP"
  ]
 },
 {
  "date": "1644-09-05",
  "en": "Gravelines (Fr.) and Sas van Gent",
  "es": "Gravelinas (Fr.) y Sas van Gent",
  "people": [
   "LUIS14FRA",
   "FREDERICKHENRYORANGE"
  ]
 },
 {
  "date": "1645-11-05",
  "en": "Hulst; France takes Béthune",
  "es": "Hulst; Francia toma Béthune",
  "people": [
   "FREDERICKHENRYORANGE",
   "LUIS14FRA"
  ]
 },
 {
  "date": "1646-10-11",
  "en": "France takes Dunkirk and Courtrai",
  "es": "Francia toma Dunkerque y Courtrai",
  "people": [
   "LUIS14FRA"
  ]
 },
 {
  "date": "1648-01-30",
  "en": "Peace of Münster",
  "es": "Paz de Münster",
  "people": [
   "FEL4ESP",
   "WILLIAM2ORANGE"
  ]
 }
];
