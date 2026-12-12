// Marco jurídico regional del Sacro Imperio, separado de los gobiernos
// efectivos de cada emperador. Los polígonos del SVG no son fronteras feudales.
// Véase docs/CARTOGRAFIA_SACRO_IMPERIO.md para fuentes, cortes y exclusiones.

// El Imperio duró de 962 a 1806; el marco cubre todo el recorrido del mapa.
export const IMPERIAL_FRAME_RANGE = Object.freeze({from: 1106, through: 1800});

const GERMAN_CORE = [
  'Emsland','Wesermarch','East_Friesland','Aller','Elbmarch','Luneburger_Heide',
  'Holstein','Vorpommern','Stettin','Seenplatte','Schwerin','Lubeck','Neumark',
  'Lower_Carniola','Upper_Carniola','Gorizia','Lower_Styria','Middle_Styria',
  'Lower_Carinthia','Upper_Carinthia','South_Tirol','Pongau','Upper_Styria',
  'Eastern_Styria','Ober_dem_Wienerwald','Traungau','Unter_dem_Wienerwald',
  'Salzburger_Land','Unterinntal','Oberinntal','Pinzgau','Schaunberg','Gauboden',
  'Bayerischer_Wald','Muhlviertel','Oberpfalzer_Wald','Vogtland','Thuringer_Becken',
  'Harz','Magdeburger_Borde','Hunsruck','Sarregueminois','Rhine_Valley',
  'Schwarzwald','Swabian_Alb','Eastern_Upper_Swabia','Munchner_Schotterebene',
  'Alpenvorland','Chiemgau','Allgau','Western_Upper_Swabia','Hegau',
  'Hohenloher_Ebene','Franconian_Alb','Erzgebirge','Leipziger_Bucht',
  'Frankische_Schweiz','Donau_Moos','Tauberfranken','Odenwald','Untermain',
  'Palatinate','Kraichgau','Neckar','Eifel','Koln_Bucht','Julich',
  'Bergisches_Land','Ruhr','Munsterland','Ostwestphalia','Hanover','Leine',
  'Middle_Weser','Lippe','Hessen_Bergland','Vogelsberg','Spessart',
  'Main_Franconia','Ries','Wetterau','Taunus','Sauerland','Westerwald',
  'Thuringer_Wald','Frankenwald','Elbtal','Niederlausitz','Oberlausitz',
  'Flaming','Mittelmark','Uckermark','Prignitz','Altmark','Saale','Brunswick',
  'Unter_dem_Manhartsberg','Ober_dem_Manhartsberg','Vorarlberg',
];

const BOHEMIAN_CROWN = [
  'Hradecko','Hradistsko','Brnensko','Znojemsko','Olomoucko','Chrudimsko',
  'Boleslavsko','Prague','Bechinsko','Prachensko','Zatecko','Litomericko',
  'Chebsko','Plzensko',
];

// Las tierras de la Corona de Bohemia no integraban un círculo imperial.
const SILESIA = ['Olesnica','Opole','Tesin','Opavsko','Wroclaw','Swidnica','Legnica','Glogow','Zagan'];
const BURGUNDIAN_CIRCLE = [
  'Brabant','Namur','Liege','Loon','Limburg','Niederrhein','Gelderland',
  'Kempenland','Antwerp','Hainaut','East_Luxembourg','West_Luxembourg',
];
const NORTHERN_NETHERLANDS = [
  'Ommelanden','Friesland','Overijssel','North_Holland','South_Holland','Drenthe',
];
const SWISS_CONFEDERATION = [
  'Thurgau','Aargau','Bern','Vaud','Neuchatel','Waldstatte','Graubunden',
  'Ticino','Oberwallis',
];
const IMPERIAL_ITALY = [
  'Milano','Monza','Pavia','Cremona','Novara','Alessandria','Mantua',
  'Modena','Reggioem','Monferrato','Savoy','Aosta','Torino','Mondovi',
];
const ALSACE_AND_METZ = [
  'Lower_Alsace','Upper_Alsace','Vosges','Pays_Messin',
];
// El Franco Condado siguió siendo un feudo imperial hasta su cesión a Francia
// en el tratado de Nimega de 1678; el ducado de Borgoña no se incluye.
const COUNTY_OF_BURGUNDY = ['Amont','Millieu','Aval'];

// Bloques del SVG antiguo que solo pertenecen al marco medieval. Salen antes
// de 1512, de modo que no abren huecos artificiales en el periodo de los círculos.
// Provenza, condado del reino de Arlés, pasa a la Corona francesa en 1481
// (unión de 1486): https://www.treccani.it/enciclopedia/provenza/
const PROVENCE = ['Aquisextain','Dracenois','Dignois','Avignonnais'];
// Ciudades del reino de Italia hasta su paso a los Estados Pontificios (Parma
// y Piacenza, 1512) o a la Terraferma veneciana (Vicenza 1404, Verona y Padua
// 1405, Brescia y Bergamo con la paz de Ferrara de 1428). Fuentes en la documentación.
const PARMA_PIACENZA = ['Parma','Piacenza'];
// Principado temporal de los patriarcas de Aquilea (1077–1420):
// https://www.consiglio.regione.fvg.it/pagineinterne/Portale/comunicatiStampaDettaglio.aspx?ID=541304
const FRIULI = ['Friuli'];

// Tierras eslavas al este del Elba que el marco incorpora en 1181, cuando
// Pomerania se convierte en feudo imperial y el mapa de 1180 ya muestra
// Brandeburgo, Mecklemburgo y Wagria bajo príncipes del Imperio. Las etapas
// anteriores de la conquista (1143, 1157, 1167) se omiten por prudencia.
const TRANS_ELBIAN_LANDS = [
  'Lubeck','Schwerin','Seenplatte','Vorpommern','Stettin','Uckermark',
  'Prignitz','Mittelmark','Flaming',
];
// 7.6.1: Pomerania Ulterior (Hinterpommern), parte del ducado de Pomerania y,
// como él, feudo imperial desde 1181; el Atlas la dejaba fuera del marco. El
// país de Kolberg y Köslin (región antigua Koslin) entra con el resto del
// ducado; el de Schlawe y Stolp, pomerelio hasta entonces, pasa a los Grifos en
// 1317. Lauenburg y Bütow (Lebork, Bytow) quedan fuera: de la Orden Teutónica,
// empeñados a los Grifos en 1455 y feudo polaco hereditario desde 1526.
// Fuente: https://ome-lexikon.uni-oldenburg.de/regionen/pommern
const FARTHER_POMERANIA = ['Koslin'];
const SLAWNO_STOLP = ['Stolp'];
const LAUENBURG_BUTOW = ['Lebork','Bytow'];
// Celdas EU V del ducado sin región antigua: Pyritz, Greifenhagen y Saatzig.
const POMERANIAN_CELLS = ['Pyrzyce','Gryfow','Szadzko'];
// Arnswalde y Dramburg, en la Nueva Marca, siguen a la región Neumark.
const NEUMARK_CELLS = ['Choszczno','Drawsko'];

// Tierras al norte del Elba y del Elde y Pomerania, cedidas a Valdemar II por
// la bula de oro de Federico II (diciembre de 1214) y recuperadas tras
// Bornhöved (1227): https://geschichte-s-h.de/aktuelles/luebeck-feiert-800-jahre-reichsfreiheitsbrief/
const DANISH_CESSION = ['Holstein','Lubeck','Schwerin','Seenplatte','Vorpommern','Stettin','Uckermark','Koslin'];
// Güeldres y la Meierij de Bolduque (Kempenland) forman parte de la República
// neerlandesa reconocida en Münster y Westfalia (1648).
const DUTCH_REPUBLIC_SOUTH = ['Gelderland','Kempenland'];
// Anexión de los Países Bajos austríacos y de Lieja a Francia, 1 de octubre de
// 1795: https://agatha.arch.be/fr/data/ead/BE-A0510_000273_808060/
const FRENCH_ANNEXATION_1795 = [
  'Brabant','Namur','Liege','Loon','Limburg','Antwerp','Hainaut',
  'East_Luxembourg','West_Luxembourg',
];
// República Cisalpina (29 de junio de 1797), reconocida en Campo Formio:
// https://lombardiabeniculturali.it/istituzioni/storia/?unita=04.02
const CISALPINE_1797 = ['Milano','Monza','Pavia','Cremona','Mantua','Modena','Reggioem'];

// Celdas EU V del Delfinado y del Valentinois, sin región equivalente en el
// SVG antiguo. El delfín Humberto II cede el Delfinado al heredero francés en
// 1349: https://www.treccani.it/enciclopedia/delfinato/
const DAUPHINE = [
  'Briancon','Condorcet','Cottian_Alps1','Dauphine_Alps1','Dauphine_Alps2','Die',
  'Gap','Grenoble','La_Mure','La_Tour_du_Pin','Mevouillon','Pragelato','Romans',
  'Saint_Marceilin','Valence','Vercors_Massif','Vienne',
];
const SWIDNICA_JAWOR = ['Jawor','Kamienna_Gora','Niemcza','Rychbach','Swidnica'];


// 8.4.0: Italia imperial completa. El reino de Italia del Imperio abarcaba el
// norte y el centro de la península salvo Venecia y el Patrimonio de San Pedro;
// en la Edad Moderna siguieron siendo feudos imperiales la Toscana medicea,
// Génova, Lucca, Massa y los Estados saboyanos. Venecia (la ciudad y la laguna)
// nunca formó parte del reino; su Terraferma sale al ser conquistada.
// https://en.wikipedia.org/wiki/Kingdom_of_Italy_(Holy_Roman_Empire)
// Florencia, feudo imperial desde la investidura de Carlos V (1530) y Siena,
// subfeudo cedido a Cosme I (1557): https://flore.unifi.it/retrieve/e398c37a-4b18-179a-e053-3705fe0a4cff/Guerra%20e%20conquista%20di%20Siena.pdf
const TUSCANY = ['Florence','Pisa','Siena','Arezzo','Grosseto'];
const TUSCAN_CELLS = ['Lucca','Pescia'];
// Massa y Carrara entra en la República Cisalpina en 1797 (fuente de CISALPINE_1797).
const MASSA_CELLS = ['Massa'];
// República de Génova y su Riviera, feudos de la Superba con investidura imperial:
// https://www.ivg.it/?p=117016
const LIGURIAN_CELLS = ['Genoa','Lavagna','Savona','Albenga','Ventimiglia','Sarzana','Finalborgo'];
// Romaña y Bolonia, cedidas a la Santa Sede por Rodolfo de Habsburgo en 1278:
// https://core.ac.uk/download/141652814.pdf
const ROMAGNA = ['Romagna','Bologna'];
// Marca Trevisana, entregada a Venecia en 1339 tras la guerra escaligera:
// https://en.wikipedia.org/wiki/Treviso
const TREVISO_CELLS = ['Treviso','Castelfranco','Conegliano','Ceneda','Mestre'];
// Principado episcopal de Trento, feudo imperial hasta 1803. Rovereto (1416) y
// Riva (1440) son venecianos hasta 1509, cuando pasan al Tirol:
// https://www.castles.nl/riva2-castle
// Celdas de la Terraferma, dentro del marco hasta el acto que las da a Venecia
// aunque el Atlas ya las pinte venecianas (conquista de Brescia en 1426, paz de 1428).
const VICENZA_CELLS = ['Bassano','Schio','Vicenza'];
const VERONA_PADUA_CELLS = ['Legnago','Peschiera','Verona','Este','Monselice','Padova'];
const BELLUNO_CELLS = ['Belluno','Dolomite_Alps2','Dolomite_Alps5','Dolomite_Alps6','Dolomite_Alps7','Feltre','Pieve'];
const FRIULI_CELLS = ['Cividale','Gemona','Spilimbergo','Tolmezzo','Udine'];
const BRESCIA_BERGAMO_CELLS = ['Breno','Brescia','Nozza','Palazzolo','Salo_Ita','Bergamo','Clusone','Cortenuova','Rhaetian_Alps6','Zogno'];
const TRENTINO_CELLS = ['Trento','Cles','Cavalese'];
// Parma y Piacenza: estado pontificio desde 1512 y ducado farnesiano en 1545;
// el tratado de Londres (2 de agosto de 1718) los reconoce como feudos del
// Imperio para la sucesión del infante Carlos. La Santa Sede mantuvo su reclamación.
// https://en.wikipedia.org/wiki/Treaty_of_London_(1718)
const PARMA_PIACENZA_1718 = ['Parma','Piacenza'];

const span = (ids, from, through = IMPERIAL_FRAME_RANGE.through) => ({ids, from, through});
const { from: FIRST } = IMPERIAL_FRAME_RANGE;

// Cada año refleja los actos jurídicos de ese mismo año, como Westfalia en
// 1648 y Nimega en 1678. La excepción es 1792, que conserva la referencia
// del IEG al 1 de enero; Saboya sale en 1793.
const REGION_SPANS = [
  span(GERMAN_CORE, FIRST), span(BOHEMIAN_CROWN, FIRST),
  span(BURGUNDIAN_CIRCLE, FIRST), span(IMPERIAL_ITALY, FIRST),
  // Paz de Trenčín: https://ome-lexikon.uni-oldenburg.de/regionen/schlesien
  span(SILESIA, 1335),
  // https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/peace-treaties-of-westphalia-october-14-24-1648
  span(NORTHERN_NETHERLANDS, FIRST, 1647), span(SWISS_CONFEDERATION, FIRST, 1647),
  span(ALSACE_AND_METZ, FIRST, 1647),
  // https://documentsdedroitinternational.fr/1678-17-septembre-traite-de-nimegue/
  span(COUNTY_OF_BURGUNDY, FIRST, 1677),
  span(PROVENCE, FIRST, 1480),
  span(PARMA_PIACENZA, FIRST, 1511),
  span(['Vicenza'], FIRST, 1403), span(['Verona','Padua'], FIRST, 1404),
  span(FRIULI, FIRST, 1419), span(['Brescia','Bergamo'], FIRST, 1427),
  // 7.6.1: Pomerania Ulterior (véase FARTHER_POMERANIA).
  span(FARTHER_POMERANIA, 1181), span(SLAWNO_STOLP, 1317),
  // 8.4.0: Italia imperial (véase TUSCANY).
  span(TUSCANY, FIRST), span(ROMAGNA, FIRST, 1277),
  span(PARMA_PIACENZA_1718, 1718),
];

const REGION_WITHDRAWALS = [
  // Pomerania, investida en 1181: https://ome-lexikon.uni-oldenburg.de/regionen/pommern
  span(TRANS_ELBIAN_LANDS, FIRST, 1180),
  // Expansión ascania de la Nueva Marca hacia 1250 (convención regional).
  span(['Neumark'], FIRST, 1249),
  span(DANISH_CESSION, 1214, 1226),
  // Cremona y la Ghiara d'Adda, venecianas entre la paz de Blois y Agnadello.
  span(['Cremona'], 1499, 1508),
  span(DUTCH_REPUBLIC_SOUTH, 1648),
  // Reunión de Saboya a Francia, 27 de noviembre de 1792:
  // https://mjp.univ-perp.fr/france/d1792savoie.htm
  span(['Savoy'], 1793),
  span(FRENCH_ANNEXATION_1795, 1795),
  span(CISALPINE_1797, 1797),
];

const CELL_ADDITIONS = [
  span(DAUPHINE, FIRST, 1348),
  // Tratado de abril de 1312, que confirma la anexión de 1307 y cede al rey el
  // poder temporal del arzobispo: https://www.treccani.it/enciclopedia/lione_(Enciclopedia-Italiana)/
  span(['Lyon'], FIRST, 1311),
  // Carta de libertad imperial de Lübeck, junio de 1226 (fuente de DANISH_CESSION).
  span(['Lubeck'], 1226, 1226),
  // Pordenone sigue bajo los duques de Austria cuando el Friuli patriarcal pasa
  // a Venecia: https://www.treccani.it/enciclopedia/venezia-e-l-entroterra_%28Storia-di-Venezia%29/
  span(['Pordenone'], 1420, 1507),
  // 7.6.1: celdas pomeranas y de la Nueva Marca sin región antigua, con las
  // mismas fechas que sus vecinas (fuera durante la cesión danesa de 1214–1226).
  span(POMERANIAN_CELLS, 1181, 1213), span(POMERANIAN_CELLS, 1227),
  span(NEUMARK_CELLS, 1250),
  // 8.4.0: Toscana, Lucca, Massa, Liguria, Trentino y Marca Trevisana.
  span(TUSCAN_CELLS, FIRST), span(MASSA_CELLS, FIRST, 1796), span(LIGURIAN_CELLS, FIRST, 1796),
  span(TREVISO_CELLS, FIRST, 1338), span(TRENTINO_CELLS, FIRST),
  span(['Rovereto'], FIRST, 1415), span(['Rovereto'], 1509),
  span(['Riva'], FIRST, 1439), span(['Riva'], 1509),
  // Aviñón sigue provenzal hasta la venta de 1348, aunque el Condado Venaissin
  // sea pontificio desde 1274.
  span(['Avignon'], FIRST, 1347),
  span(VICENZA_CELLS, FIRST, 1403), span(VERONA_PADUA_CELLS, FIRST, 1404),
  span([...BELLUNO_CELLS, ...FRIULI_CELLS, 'Aquileia'], FIRST, 1419), span(BRESCIA_BERGAMO_CELLS, FIRST, 1427),
];

const CELL_WITHDRAWALS = [
  // Wagria, al este del limes sajón, dentro de la región antigua de Holstein.
  span(['Plon','Segeberg'], FIRST, 1180),
  // Principado de Rügen, feudo danés hasta la herencia pomerana de 1325.
  span(['Rugen','Stralsund','Grimmen'], FIRST, 1324),
  // Tierra de Lebus bajo los Piast hasta 1249; Santok, castellanía polaca hasta 1259.
  span(['Lebus'], FIRST, 1249), span(['Santok'], FIRST, 1259),
  // Hamburgo, en la orilla norte del Elba, entra en la cesión danesa.
  span(['Hamburg'], 1214, 1226),
  // Señorío de Rostock bajo protectorado danés.
  span(['Rostock','Doberan'], 1300, 1322),
  // Ducados piastas de Świdnica-Jawor, unidos a la Corona bohemia en 1392.
  span(SWIDNICA_JAWOR, 1335, 1391),
  // Aviñón, vendida al papa en 1348 con renuncia imperial.
  span(['Avignon'], 1348),
  // Faucigny, herencia de los delfines, sigue al Delfinado hasta el
  // intercambio con Saboya de 1355.
  span(['Faucigny','La_Roche_Sur_Foron','Sallanches'], 1349, 1354),
  // Alto Isonzo patriarcal, conquistado por Venecia con el Friuli.
  span(['Tolmin'], 1420, 1508),
  // Ducado de Siewierz, comprado por el obispo de Cracovia en 1443 e
  // incorporado a Polonia en 1790.
  span(['Siewierz'], 1443),
  // Enclaves de regiones antiguas mayores que salen con la República
  // neerlandesa o la Confederación: Breda y Bergen op Zoom (Generalidad) y
  // Schaffhausen en 1648; Venlo, cuarto neerlandés de Güeldres, en 1713.
  span(['Breda','Bergen_Zoom','Schaffhausen'], 1648), span(['Venlo'], 1713),
  // Cesiones a Francia: Thionville y Montmédy, Pirineos (1659); Sarrebourg,
  // Vincennes (1661); Valenciennes y Maubeuge, Nimega (1678); Friburgo de
  // Brisgovia entre Nimega (1679) y Ryswick (1697); Landau, reunión de 1680;
  // Bitche y Sarreguemines con Lorena (1766); Saarwerden, incorporado en 1793.
  span(['Thionville','Montmedy'], 1659), span(['Sarrebourg'], 1661),
  span(['Valenciennes','Maubeuge'], 1678), span(['Freiburg'], 1679, 1696),
  span(['Landau_Rhineland'], 1680), span(['Bitche','Sarreguemines'], 1766),
  span(['Saarwerden'], 1793),
  // 7.6.1: Lauenburg y Bütow, nunca feudo imperial (véase FARTHER_POMERANIA).
  span(LAUENBURG_BUTOW, FIRST),
  // 8.4.0: Schlawe y Stolp, pomerelios bajo Brandeburgo en 1308–1316, entran en 1317.
  span(['Slawno','Slupsk','Miastko'], FIRST, 1316),
  // 8.4.0: tierras pontificias que los Visconti o los Bentivoglio dominaron
  // sin que volvieran al reino de Italia (Bolonia desde 1278, Perugia siempre).
  span(['Bologna','Medicina','Vergato'], 1278), span(['Perugia','Marsciano','Cittacastello'], FIRST),
  // La Terraferma veneciana no vuelve al marco por una ocupación pasajera de
  // Milán o de Austria (1381–1383, guerra de Cambrai 1509–1516): Treviso desde
  // 1339, Vicenza 1404, Verona y Padua 1405, Belluno, Feltre y el Friuli
  // patriarcal 1420, Brescia y Bergamo 1428, Asola 1440 y Pordenone 1508.
  // Aquilea, conquistada por Maximiliano en 1509, queda en el condado de Gorizia.
  span(TREVISO_CELLS, 1339), span(VICENZA_CELLS, 1404), span(VERONA_PADUA_CELLS, 1405),
  span(BELLUNO_CELLS, 1420), span(FRIULI_CELLS, 1420), span(['Aquileia'], 1420, 1508),
  span(BRESCIA_BERGAMO_CELLS, 1428),
  span(['Asola'], 1440), span(['Pordenone'], 1508),
  // Ensisheim, sede de la regencia de Alta Alsacia, pasa a Francia en Westfalia.
  span(['Ensisheim'], 1648),
  // República Ligur (junio de 1797), con el valle de Rovegno y Massa cisalpina.
  span([...LIGURIAN_CELLS, 'Rovegno'], 1797), span(MASSA_CELLS, 1797),
  // Montbéliard, anexionado a Francia en 1793 como Saarwerden.
  span(['Montbeliard'], 1793),
];

// 8.4.0: fronteras por entidad política. El cruce geométrico de las regiones
// antiguas corta a veces un principado por la mitad (Pomerania, Lorena, Saboya,
// Tirol, Trento…). Mientras uno de estos Estados pertenece al Imperio, el marco
// toma todas las celdas con que el Atlas lo dibuja ese año. Los nombres son los
// de las capas revisadas, sin el sufijo « · años · revisión».
const polity = (names, from = FIRST, through = IMPERIAL_FRAME_RANGE.through) => ({ids: names, from, through});
const POMERANIA_STATES = ['Pomerania','Ducado de Pomerania','Pomerania-Wolgast','Pomerania-Stettin',
  'Pomerania bajo ocupación sueca','Pomerania sueca','Pomerania de Brandeburgo'];
const EASTERN_MARCHES = ['Brandeburgo','Baja Lusacia','Baja Lusacia bajo Brandeburgo','Sajonia'];
const ALPINE_HABSBURG = ['Tirol','Tirol y Austria Anterior','Austria Anterior','Austria Interior'];
const GRISONS_AND_SWISS = ['Abadía de Disentis y señoríos del Alto Rin','Señorío de Vaz',
  'Condado de Toggenburgo','Liga Gris','Liga de las Diez Jurisdicciones','Tres Ligas','Berna','Valais'];
const POLITY_INCLUSIONS = [
  polity(POMERANIA_STATES, 1181, 1213), polity(POMERANIA_STATES, 1227),
  polity(EASTERN_MARCHES, 1181, 1213), polity(EASTERN_MARCHES, 1227),
  polity(ALPINE_HABSBURG), polity(['Principado episcopal de Trento']),
  // Austria hasta Campo Formio: después la capa incluye la Venecia austríaca.
  polity(['Austria'], FIRST, 1796),
  // Lorena, feudo imperial hasta su reunión a Francia en 1766 (véase Bitche).
  polity(['Lorena','Núcleo de Lorena','Montbéliard'], FIRST, 1765), polity(['Montbéliard'], 1766),
  polity(GRISONS_AND_SWISS, FIRST, 1647),
  polity(['Saboya'], FIRST, 1792), polity(['Piamonte','Comuna de Turín','Monferrato'], FIRST),
  polity(['Milán','Comuna de Como'], FIRST, 1796), polity(['Módena','Mantua','Mirandola'], FIRST, 1796),
  polity(['Patriarcado de Aquileia'], FIRST, 1419),
  polity(['Gorizia','Trieste','Comuna de Trieste','Obispado de Trieste']),
  polity(['Florencia','Toscana','Siena','Lucca','Marquesado de Massa','Massa y Carrara','Piombino']),
  polity(['Parma'], 1718),
  polity(['Provenza'], FIRST, 1480), polity(['Arzobispado de Lyon'], FIRST, 1311),
];
// Estados que nunca formaron parte del Imperio, o que salen de él: ninguna
// celda que el Atlas les atribuya queda en el marco por un cruce impreciso de
// las regiones antiguas. No anulan las celdas añadidas ni los Estados de arriba.
const POLITY_WITHDRAWALS = [
  polity(['Venecia','Istria veneciana','Estados Pontificios','Comtat Venaissin']),
  polity(['Valais','Tres Ligas'], 1648),
  polity(['República Ligur','República Cisalpina'], 1797),
];

const covers = (entry, year) => entry.from <= year && year <= entry.through;
const inRange = year => Number.isFinite(year)
  && year >= IMPERIAL_FRAME_RANGE.from && year <= IMPERIAL_FRAME_RANGE.through;
const idsIn = (entries, year) => entries.filter(entry => covers(entry, year)).flatMap(entry => entry.ids);

// Regiones del SVG antiguo. La capa es deliberadamente conservadora: omite
// lugares cuyo estatuto imperial no puede inferirse del nombre de una región.
export function imperialFrameIds(year) {
  if (!inRange(year)) return [];
  const withdrawn = new Set(idsIn(REGION_WITHDRAWALS, year));
  return [...new Set(idsIn(REGION_SPANS, year))].filter(id => !withdrawn.has(id));
}

// Ajustes en celdas EU V, después de traducir las regiones con el cruce
// geométrico: celdas sin región antigua y enclaves de estatuto distinto.
export function imperialFrameCellChanges(year) {
  if (!inRange(year)) return {add: [], remove: []};
  return {add: [...new Set(idsIn(CELL_ADDITIONS, year))],
    remove: [...new Set(idsIn(CELL_WITHDRAWALS, year))]};
}

// Estados cuyas celdas entran o salen enteras del marco en ese año.
export function imperialFramePolities(year) {
  if (!inRange(year)) return {include: [], exclude: []};
  return {include: [...new Set(idsIn(POLITY_INCLUSIONS, year))],
    exclude: [...new Set(idsIn(POLITY_WITHDRAWALS, year))]};
}

const FRAME_NOTE = 'Capa de referencia jurídica, no un Estado unificado ni dominio directo del emperador. La frontera sigue siendo una aproximación regional y debe leerse debajo de las jurisdicciones efectivas.';
const REFERENCES = [
  {from: FIRST, through: 1250, title: 'UT Austin · Europa central, 1180',
    url: 'https://maps.lib.utexas.edu/maps/historical/central_europe.html',
    locator: 'Reinos de Alemania, Italia y Borgoña-Arlés y Corona de Bohemia; las tierras al este del Elba entran con la investidura de Pomerania de 1181.'},
  {from: 1251, through: 1449, title: 'IEG-MAPS · Alemania en 1378',
    url: 'https://www.ieg-maps.uni-mainz.de/mapsp/mapp378d.htm',
    locator: 'Territorios imperiales hacia 1378; los cortes de Silesia, el Delfinado, Provenza y la Terraferma veneciana tienen fuentes propias.'},
  {from: 1450, through: 1511, title: 'IEG-MAPS · Alemania en 1500',
    url: 'https://www.ieg-maps.uni-mainz.de/mapsp/mapp500d.htm',
    locator: 'Estados territoriales hacia 1500, antes de la organización de los círculos imperiales.'},
  {from: 1512, through: 1647, title: 'GHDI · Círculos imperiales hacia 1512',
    url: 'https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/ghdi:map-2809',
    locator: 'Referencia institucional desde la organización de los círculos imperiales; no es una posesión territorial del emperador.',
    note: 'Capa de referencia jurídica, no un Estado unificado ni dominio directo del emperador. Los círculos imperiales no abarcaron todas las tierras del Imperio. La frontera sigue siendo una aproximación regional y debe leerse debajo de las jurisdicciones efectivas.'},
  {from: 1648, through: 1791, title: 'GHDI · Europa central en 1648',
    url: 'https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/central-europe-1648',
    locator: 'Marco posterior a Westfalia, sin la República neerlandesa ni la Confederación suiza; Franco Condado cedido en 1678.'},
  {from: 1792, through: IMPERIAL_FRAME_RANGE.through, title: 'IEG-MAPS · Alemania en 1792',
    url: 'https://www.ieg-maps.uni-mainz.de/mapsp/mapp792d.htm',
    locator: 'Referencia al 1 de enero de 1792; se retiran Saboya (1793), los Países Bajos austríacos y Lieja (1795) y la Lombardía cisalpina (1797). La margen izquierda del Rin, ocupada, se mantiene hasta su cesión en Lunéville (1801).'},
];

// Fuente cartográfica principal del año; los cortes fechados citan la suya.
export function imperialFrameReference(year) {
  if (!inRange(year)) return null;
  const {title, url, locator, note} = REFERENCES.find(reference => covers(reference, year));
  return {title, url, locator, note: note || FRAME_NOTE};
}

// Bloques originales, en el orden con que corridor-source.mjs reproduce la
// capa aceptada del corredor (instantánea de 1512 y 1648).
export const IMPERIAL_FRAME_BLOCKS = Object.freeze({
  germanCore: GERMAN_CORE, bohemianCrown: BOHEMIAN_CROWN, burgundianCircle: BURGUNDIAN_CIRCLE,
  imperialItaly: IMPERIAL_ITALY, silesia: SILESIA, northernNetherlands: NORTHERN_NETHERLANDS,
  swissConfederation: SWISS_CONFEDERATION, alsaceAndMetz: ALSACE_AND_METZ,
  countyOfBurgundy: COUNTY_OF_BURGUNDY,
});
