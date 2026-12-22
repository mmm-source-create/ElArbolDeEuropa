// Lote 978 · The house of Barcelona before Alfonso II: the counts from Wilfred the Hairy to Ramon Berenguer IV,
// their wives, Ramiro II and Petronilla of Aragon, the Barcelona counts of Provence, and the parents missing in
// the royal line (Constance and Isabella of Aragon, Peter of Ribagorza, Eleanor of Sicily).
// Sources: Real Academia de la Historia (Historia Hispánica) first, MedLands for charters, days and filiation.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote978/spec.mjs
import {casa, medlands, rah} from '../casas/lib.mjs';
export const LOTE = {carpeta: '978-casa-barcelona', titulo: 'Casa de Barcelona: los condes desde Wifredo el Velloso', grupoFuentes: 'Casa de Barcelona: condes, reina Petronila y condes de Provenza', revisado: '2026-12-22'};
export const PAGES = {
  CATALAN: medlands('CATALAN%20NOBILITY', 'Catalan Nobility'), ARAGON: medlands('ARAGON%20&%20CATALONIA', 'Aragon & Catalonia'), PROVENCE: medlands('PROVENCE', 'Provence'),
  rah44815: rah(44815, 'Vifredo'), rah44814: rah(44814, 'Vifredo II Borrell I'), rah43260: rah(43260, 'Suniario'), rah38183: rah(38183, 'Riquilda de Barcelona'),
  rah7950: rah(7950, 'Borrell II'), rah37068: rah(37068, 'Ramón Borrell'), rah14650: rah(14650, 'Ermesinda de Carcasona'), rah7125: rah(7125, 'Berenguer Ramón I'),
  rah37061: rah(37061, 'Ramón Berenguer I'), rah2480: rah(2480, 'Almodis de la Marca'), rah37086: rah(37086, 'Ramón Berenguer II'), rah7126: rah(7126, 'Berenguer Ramón II'),
  rah37063: rah(37063, 'Ramón Berenguer III'), rah13977: rah(13977, 'Dulce de Provenza'), rah37064: rah(37064, 'Ramón Berenguer IV'), rah36725: rah(36725, 'Petronila de Aragón'),
  rah37046: rah(37046, 'Ramiro II de Aragón'), rah37065: rah(37065, 'Ramón Berenguer IV de Provenza'), rah2985: rah(2985, 'Sancho de Aragón'), rah14002: rah(14002, 'Dulcia de Barcelona'),
  rah2957: rah(2957, 'Pedro de Aragón'), rah12359: rah(12359, 'Constanza de Aragón (V)'), rah2865: rah(2865, 'Isabel de Aragón'), rah25682: rah(25682, 'Leonor de Sicilia'), rah28610: rah(28610, 'María de Evreux y de Navarra'),
};
export const Q = {
  WI: ['rah44815', 'Septimania (Francia), c. 840 – Valldora (Lérida), 897'], WIG: ['rah44815', 'que recibe en 878 el condado de Barcelona'],
  GUI: ['CATALAN', 'm (before 27 Jun 875) GUINIDILDA, daughter of SENIOFREDO & his wife --- (-[21 Aug 897/18 Feb 900]).'],
  W2: ['rah44814', '26.IV.911. Conde Barcelona, Gerona y Ausona (¿897?-911), hijo primogénito de Vifredo el Velloso y de la condesa Guinedilda.'],
  SU: ['rah43260', 'c. 890-892 – Monasterio de la Grassa, Languedoc (Francia), 15.X.950. Conde de Barcelona, Gerona y Ausona (911-947).', 'Hijo pequeño del conde Vifredo el Velloso y de la condesa Guinedilda.'],
  RI: ['rah38183', '910 – 955. Condesa de Barcelona.', 'Esposa del conde Suñer, Sunyer o Suniario (911- 947), hijo de Vifredo el Velloso.'],
  BO: ['rah7950', 'c. 934 – ¿Seo de Urgell? (Lérida), 30.IX.992. Conde de Barcelona, Gerona y Vic (947- 992), conde de Urgell (948-992).', 'Hijo del conde Suñer y de Riquilda de Barcelona.'],
  BOL: ['rah7950', 'En 967 casó con Letgarda, hija del conde Ramón Borrell I de Roergue'], LEM: ['CATALAN', 'm firstly (968 or before) LEDGARDE, daughter of --- ([950/53]-after 16 Apr 980).'],
  RB: ['rah37068', '972 – Barcelona, 8.IX.1017. Conde de Barcelona, Gerona y Ausona (993-1017).', 'Hijo de Borrell II y de su esposa Ledgarda de Roergue.'], RBG: ['CATALAN', 'He succeeded his father in 992 as Comte de Barcelona, Girona, i Osona.'],
  ER: ['rah14650', 'San Quirico de Besora (Barcelona), 1058. Condesa de Barcelona.', 'Casó poco antes de 993 con el conde Ramón Borell.'], ERD: ['CATALAN', 'm ([990/91]) ERMESINDE de Carcassonne, daughter of ROGER [I] de Comminges Comte de Carcassonne & his wife Adelais de Rouergue (-1 Mar 1058).'],
  ERG: ['rah14650', 'A la muerte de su esposo en 1018, ejerció hasta 1023 la tutela durante la minoridad de su hijo Berenguer Ramón I.', 'A la muerte de su hijo en 1035, volvió a la escena política como tutora de su nieto Ramón Berenguer I.'],
  BR1: ['rah7125', '1006 – Barcelona, 31.III.1035. Conde de Barcelona.', 'Hijo único del conde Ramón Borrell y de la condesa Ermesenda.'], BR1G: ['CATALAN', 'He succeeded his father in 1017 as BERENGUER RAMON I "el Curvo" Comte de Barcelona, Girona, i Osona.'],
  SAN: ['CATALAN', 'm firstly (betrothed 1016, Zaragoza 1021[292]) SANCHA Sánchez de Castilla, daughter of SANCHO [I] García Conde de Castilla & his wife Urraca Salvadórez ([1006/07]-26 June 1026, bur Santa Maria de Ripoll).'],
  RB1: ['rah37061', 'c. 1024 – Barcelona, 26.V.1076. Conde de Barcelona, Gerona y Osona-Vic.', 'Su madre, Sancha de Castilla, primera esposa del padre, había fallecido con anterioridad.'], RB1G: ['CATALAN', 'He succeeded his father in 1035 as Comte de Barcelona, Girona, i Osona.'],
  AL: ['rah2480', 'Tercera esposa de Ramón Berenguer I de Barcelona, hija de los condes lemosinos Bernardo de la Marca y Amelia.'], ALB: ['rah2480', 'c. 1020 – Barcelona, 1071. Condesa de Barcelona.'], ALD: ['rah37061', 'El 16 de octubre de 1071 Almodis murió a manos de este último'],
  RB2: ['rah37086', 'Nació en 1053, hijo del conde Ramón Berenguer I el Viejo y de la condesa Almodis de La Marca, se casó en mayo o junio de 1078 con Mafalda Guiscard de Poglia-Calabria', 'Barcelona, 1053 – Gualba (Barcelona), 1082.'], RB2G: ['CATALAN', 'He succeeded his father in 1076 as Comte de Barcelona, Girona, i Osona, jointly with his brother Berenguer Ramon II.'],
  MAF: ['CATALAN', 'm (1078) as her first husband, MATHILDE di Apulia, daughter of ROBERT "Guiscard" Duke of Apulia and Calabria & his second wife Sichelgaita di Salerno ([1059]-after 6 Jun 1112, bur Girona).'],
  BR2: ['rah7126', 'c. 1053 – Tierra Santa (Israel), 1097. Conde de Barcelona, Gerona y Osona-Vic.', 'Era hijo del conde Ramón Berenguer I el viejo y de la condesa Almodis de la Marca, tercera esposa de su padre.'],
  BR2G: ['CATALAN', 'He succeeded his father in 1076 as Comte de Barcelona, Girona, i Osona, jointly with his brother Ramon Berenguer [II].', 'Berenguer Ramon was named guardian of his minor nephew for the next 11 years.'],
  RB3: ['CATALAN', 'RAMON BERENGUER [III] "el Grande" de Barcelona, son of RAMON BERENGUER [II] "Cap d\'Estopes" Comte de Barcelona & his wife Mathilde di Apulia (11 Nov 1082-19 Jul 1131, bur Ripoll Monastery).', 'He succeeded his uncle in [1097] as Comte de Barcelona, Girona, i Osona.'], RB3P: ['PROVENCE', 'He succeeded in 1113 as RAYMOND BERENGER I Comte de Provence, by right of his wife.'],
  RB3D: ['rah37063', 'el 19 de julio de 1131, a la edad de cuarenta y ocho años'],
  DU: ['rah13977', 'Tercera esposa de Ramón Berenguer III el Grande, conde de Barcelona. Hija primogénita de Gerberto de Gavaldá y de Gerberga de Provenza', 'Francia, 1095 – c. 1131.'], DUG: ['rah13977', 'su madre, el 1 de febrero de 1112, le cedió solemnemente todos sus dominios', 'En enero de 1113, Dulce hizo donación inter vivos, confiando todos sus derechos sobre la herencia paterna y materna a su marido.'],
  RB4: ['rah37064', '6.VIII.1162. Conde de Barcelona (1131-1162) y de Provenza (1155-1157), Príncipe de Aragón (1137- 1162).', 'Hijo de Ramón Berenguer III y de Dulce de Provenza'], RB4N: ['CATALAN', 'RAMON BERENGUER [IV] de Barcelona (1113-San Dalmacio near Turin 6 Aug 1162'],
  PE: ['rah36725', 'Huesca, 11.VIII.1136 – ¿Barcelona?, 1173. Reina de los aragoneses y condesa de los barceloneses (1137-1164), esposa de Ramón Berenguer IV.', 'Hija del rey de Aragón Ramiro II el Monje y de Inés de Poitiers'],
  RA: ['rah37046', 'c. 1087 – San Pedro del Viejo (Huesca), 16.VIII.1157. Rey de Aragón.'], RAG: ['ARAGON', 'He succeeded in 1134 as RAMIRO II “el Monje” King of Aragon, proclaimed king at Jaca.', 'He conceded the government of Aragon 13 Nov 1137 to Ramón Berenguer IV Conde de Barcelona, betrothed to his infant daughter, but retained the title king[256].'],
  IN: ['ARAGON', 'AGNES [Mathilde] de Poitou, widow of AIMERY [VI] Vicomte de Thouars, daughter of GUILLAUME IX Duke of Aquitaine [GUILLAUME VII Comte de Poitou] & his second wife Philippa de Toulouse ([late 1103]-8 Mar [1160 or before]).'],
  A2: ['rah37064', 'dejando como heredero al que fue Alfonso II de Aragón'], A2P: ['rah36725', 'en la persona del descendiente de dicho enlace esponsalicio, Alfonso II el Casto o el Trovador'], A2G: ['ARAGON', 'He succeeded his father in 1162 as RAMÓN Conde de Barcelona, Girona, Osona, Besalú, Cerdagne/Cerdaña and Roussillon.'],
  BRP: ['PROVENCE', 'BERENGUER RAMÓN de Barcelona ([1114]-murdered Melgueil Mar 1144).', 'He succeeded his father in 1131 as BERENGER RAYMOND I Comte de Provence'],
  RBP: ['PROVENCE', 'RAYMOND BERENGER de Provence ([1140]-murdered Nice 1166).', 'He succeeded his father 1144 as RAYMOND BERENGER II Comte de Provence'],
  PP: ['rah37065', '1159 – Montpellier (Francia), 5.IV.1181.', 'Hijo segundo de Ramón Berenguer IV, conde de Barcelona, y de Petronila, reina de Aragón.', 'Alfonso II cedió el gobierno de los territorios provenzales a su hermano Pedro (1168), conde de Cerdaña'],
  SP: ['rah2985', 'Tercer hijo de Ramón Berenguer IV y de Petronila', 'fue conde de Provenza entre 1181 y 1185', 's. m. s. xii – ?, 1223.'],
  GA: ['PROVENCE', 'm (Aix-en-Provence Jul 1193) GERSENDE de Sabran Ctss de Forcalquier, daughter of RAINON [I] de Sabran Seigneur du Caylar et d’Ansouis & his wife Gersende Ctss de Forcalquier'], GAR: ['PROVENCE', 'RAYMOND BERENGER de Provence, son of ALPHONSE II Comte de Provence [Aragon-Barcelona] & his wife Gersende de Sabran Ctss de Forcalquier'],
  DP: ['rah14002', 'Coímbra (Portugal), 1.IX.1198. Reina de Portugal.', 'Hija de Ramón Berenguer IV, conde de Barcelona, y de su esposa Petronila, reina de Aragón.', 'casó con Sancho I, rey de Portugal (1174)'], DPH: ['rah14002', 'el heredero de la Corona portuguesa, Alfonso II (1185)'], DPB: ['rah14002', 'Blanca (1192) y Berenguela (1195)'],
  DPN: ['ARAGON', 'Infanta doña DULCIA de Aragón ([1160]-Coimbra 1 Sep 1198, bur Church of the Cross Coimbra).'],
  PR: ['rah2957', 'Barcelona, 1305 – Pisa (Italia), 4.XI.1381.', 'Octavo hijo de Jaime II y Blanca de Anjou (Nápoles)'],
  JF: ['ARAGON', 'm (Castellón de Ampurias May 1331) JEANNE de Foix, daughter of GASTON I Comte de Foix & his wife Jeanne d\'Artois [Capet] (-before 9 May 1348).'], LE: ['ARAGON', 'LEONOR de Aragón ([1334]-Barcelona 26 Dec 1417).', 'Her parentage is confirmed by a later passage in the Chronicle of Amadi which records that the father of the queen "fra Piero di Aragona" presented letters to the Pope'],
  CO: ['rah12359', 'c. 1340 – 1363. Infanta de Aragón y reina de Sicilia (1361-1363).', 'Hija de Pedro el Ceremonioso de Aragón y de María de Navarra.'], COM: ['rah12359', 'Pero el nacimiento de María, hija de Federico IV y de Constanza, en 1363'],
  IS: ['ARAGON', 'Infanta doña ISABEL de Aragón (Jan 1377-Alcolea del Cinca 7 Nov 1424).', 'm (Valencia 29 Jul 1407) JAIME de Urgel, son of PEDRO de Aragón Conde de Urgel & his second wife Margherita di Monferrato'], ISP: ['rah2865', 'Hija primogénita de Pedro IV y Sibila de Fortiá'],
  MN: ['rah28610', 'Evreux (Francia), 1326 – Valencia, 16.IV.1347. Reina de Aragón, infanta de Navarra.'],
  LS: ['ARAGON', 'm thirdly (Valencia 13 Jun 1349) LEONOR of Sicily, daughter of PIETRO II King of Sicily [Aragon] & his wife Elisabeth of Carinthia [Görz]'],
};
const {gov, person, change, result} = casa({PAGES, Q});
const B = 'Barcelona', CB = 'Condado de Barcelona', A = 'Aragón', PV = 'Provenza';
const conde = (desde, hasta, es, en, extra) => gov(CB, desde, hasta, 'Conde', 'condado', es, en, extra);
const prov = (desde, hasta, es, en, extra) => gov(PV, desde, hasta, 'Conde', 'condado', es, en, extra);

person('WIFREDO1BAR', {nombre: 'Wifredo I de Barcelona', sobrenombre: 'el Velloso', dinastia: B, reinos: [CB], titulo: 'Conde', nac: 840, nacAprox: true, muer: 897, conyuges: ['GUINIDILDABAR'],
  aliases: ['Wifredo el Velloso', 'Vifredo el Velloso', 'Guifré el Pilós', 'Wilfred the Hairy'],
  gobiernos: [conde(878, 897, 'Recibió Barcelona y Gerona del rey franco en el concilio de Troyes (878); ya era conde de Urgel y Cerdaña desde hacia 870.', 'He received Barcelona and Girona from the Frankish king at the Council of Troyes (878); he had been Count of Urgell and Cerdanya since about 870.')]},
  ['Wilfred I of Barcelona', 'Count of Barcelona', 'the Hairy'], {'birth death': 'WI', gov: 'WIG', 'spouse:GUINIDILDABAR': 'GUI'},
  'Fundador de la casa de Barcelona. Conde de Urgel y Cerdaña desde hacia 870 y de Barcelona desde 878, repobló las tierras de Osona, fundó el monasterio de Ripoll y dejó los condados a sus hijos sin que interviniera el rey franco.',
  'The founder of the house of Barcelona. Count of Urgell and Cerdanya from about 870 and of Barcelona from 878, he resettled the lands of Osona, founded the monastery of Ripoll and left the counties to his sons without the Frankish king stepping in.',
  [['Los condados de la frontera', 'The counties of the frontier',
   'Era hijo de Seniofredo, conde de Urgel y Cerdaña, de un linaje poderoso en Septimania. Carlos el Calvo le entregó hacia 870 esos dos condados. En 877 y 878 se enfrentó a Bernardo de Gotia, que se había rebelado contra el rey, y en el concilio de Troyes recibió los condados de Barcelona y Gerona que Bernardo perdió.',
   'He was a son of Seniofred, Count of Urgell and Cerdanya, from a powerful lineage in Septimania. Charles the Bald gave him those two counties about 870. In 877 and 878 he opposed Bernard of Gothia, who had rebelled against the king, and at the Council of Troyes he received the counties of Barcelona and Girona that Bernard lost.'],
  ['La herencia y la leyenda', 'Inheritance and legend',
   'Con su esposa Guinidilda de Barcelona fundó las abadías de San Juan y de Santa María de Ripoll. Murió en 897 y sus hijos se repartieron los condados por herencia. La crónica de los condes, escrita en el siglo XII, le dio el sobrenombre de «el Velloso»; la historia de las cuatro barras pintadas con su sangre se publicó en 1551 y es legendaria.',
   'With his wife Guinidilda of Barcelona he founded the abbeys of Sant Joan and Santa Maria de Ripoll. He died in 897 and his sons shared the counties by inheritance. The chronicle of the counts, written in the twelfth century, gave him the nickname “the Hairy”; the story of the four bars painted with his blood was published in 1551 and is a legend.']]);

person('GUINIDILDABAR', {nombre: 'Guinidilda de Barcelona', reinos: [CB], titulo: 'Condesa consorte', conyuges: ['WIFREDO1BAR'], aliases: ['Guinedilda', 'Winidilda']},
  ['Guinidilda of Barcelona', 'Countess consort of Barcelona'], {'spouse:WIFREDO1BAR': 'GUI'},
  'Esposa de Wifredo el Velloso y madre de los condes Wifredo Borrell y Suñer. Dotó con su marido el monasterio de San Juan, hoy San Juan de las Abadesas.',
  'The wife of Wilfred the Hairy and the mother of Counts Wilfred Borrell and Sunyer. With her husband she endowed the monastery of Sant Joan, today Sant Joan de les Abadesses.',
  [['La condesa de San Juan', 'The countess of Sant Joan',
   'Se casó con Wifredo I de Barcelona antes de junio de 875, cuando ambos dotaron el monasterio de San Juan, del que fue abadesa su hija Emma. Los documentos la llaman hija de un Seniofredo que tenía tierras en Ampurias. Una crónica posterior la hizo hija del conde de Flandes, noticia que Medieval Lands considera poco fiable. Murió entre agosto de 897 y febrero de 900.',
   'She married Wilfred I of Barcelona before June 875, when the couple endowed the monastery of Sant Joan, where their daughter Emma became abbess. The charters call her the daughter of a Seniofred who held land in Empúries. A later chronicle made her a daughter of the Count of Flanders, which Medieval Lands considers unreliable. She died between August 897 and February 900.']]);

person('WIFREDO2BAR', {nombre: 'Wifredo II Borrell de Barcelona', dinastia: B, reinos: [CB], titulo: 'Conde', muer: 911, padre: 'WIFREDO1BAR', madre: 'GUINIDILDABAR', aliases: ['Wifredo Borrell', 'Guifré Borrell', 'Wilfred Borrell'],
  gobiernos: [conde(897, 911, 'Sucedió a su padre en Barcelona, Gerona y Osona; en 899 rindió homenaje al rey Carlos el Simple.', 'He succeeded his father in Barcelona, Girona and Osona; in 899 he did homage to King Charles the Simple.')]},
  ['Wilfred II Borrell of Barcelona', 'Count of Barcelona'], {'death father mother gov': 'W2'},
  'Hijo mayor de Wifredo el Velloso, gobernó Barcelona, Gerona y Osona de 897 a 911. Fue el último conde de Barcelona que acudió a rendir homenaje al rey de los francos.',
  'The eldest son of Wilfred the Hairy, he ruled Barcelona, Girona and Osona from 897 to 911. He was the last Count of Barcelona who went in person to do homage to the king of the Franks.',
  [['El primer heredero', 'The first heir',
   'A la muerte de Wifredo I de Barcelona, en 897, sus hijos le sucedieron sin nombramiento del rey franco. En 899 Wifredo Borrell viajó a Tours-sur-Marne, juró fidelidad a Carlos el Simple y recibió tierras fiscales y derechos sobre la moneda de Osona. Tuvo dos hijas y ningún hijo varón, así que asoció al gobierno a su hermano Suñer de Barcelona, que heredó en 911. Fue enterrado en San Pablo del Campo, en Barcelona.',
   'When Wilfred I of Barcelona died in 897 his sons succeeded him without being appointed by the Frankish king. In 899 Wilfred Borrell travelled to Tours-sur-Marne, swore loyalty to Charles the Simple and received crown lands and rights over the coinage of Osona. He had two daughters and no son, so he associated his brother Sunyer of Barcelona with his rule, and Sunyer inherited in 911. He was buried at Sant Pau del Camp in Barcelona.']]);

person('SUNERBAR', {nombre: 'Suñer de Barcelona', dinastia: B, reinos: [CB], titulo: 'Conde', nac: 891, nacAprox: true, muer: 950, padre: 'WIFREDO1BAR', madre: 'GUINIDILDABAR', conyuges: ['RIQUILDABAR'], aliases: ['Suniario', 'Suniario de Barcelona', 'Sunyer I'],
  gobiernos: [conde(911, 947, 'Sucedió a su hermano en 911; dejó el poder en 947 y se retiró a un monasterio.', 'He succeeded his brother in 911; he gave up power in 947 and retired to a monastery.')]},
  ['Sunyer of Barcelona', 'Count of Barcelona'], {'birth death father mother gov': 'SU', 'spouse:RIQUILDABAR': 'RI'},
  'Hijo menor de Wifredo el Velloso, gobernó Barcelona, Gerona y Osona de 911 a 947 sin pedir nada al rey de los francos. Dejó el poder a sus hijos y se hizo monje.',
  'The youngest son of Wilfred the Hairy, he ruled Barcelona, Girona and Osona from 911 to 947 without asking the king of the Franks for anything. He left power to his sons and became a monk.',
  [['Un gobierno sin rey', 'Ruling without a king',
   'Era niño cuando murió Wifredo I de Barcelona, y su hermano Wifredo II Borrell de Barcelona lo hizo su heredero. Sus documentos no reconocieron a Raúl de Borgoña cuando este ocupó el trono franco, y tampoco prestó homenaje a Luis de Ultramar. Con su esposa Riquilda de Barcelona fundó el monasterio de San Pedro de las Puellas.',
   'He was a child when Wilfred I of Barcelona died, and his brother Wilfred II Borrell of Barcelona made him his heir. His charters did not recognise Ralph of Burgundy when he took the Frankish throne, and he did no homage to Louis from Overseas either. With his wife Richilda of Barcelona he founded the monastery of Sant Pere de les Puel·les.'],
  ['El retiro', 'Retirement',
   'Su hijo mayor, Armengol, murió hacia 943 luchando contra los magiares en la Cerdaña. En 947 Suñer dejó los condados a sus hijos Mirón y Borrell II de Barcelona y se retiró, probablemente, al monasterio de La Grassa, en Languedoc. La Real Academia de la Historia sitúa su muerte en octubre de 950; Medieval Lands da el año 954.',
   'His eldest son, Ermengol, died about 943 fighting the Magyars in Cerdanya. In 947 Sunyer left the counties to his sons Miró and Borrell II of Barcelona and retired, probably, to the monastery of Lagrasse in Languedoc. The Real Academia de la Historia places his death in October 950; Medieval Lands gives 954.']]);

person('RIQUILDABAR', {nombre: 'Riquilda de Barcelona', reinos: [CB], titulo: 'Condesa consorte', nac: 910, nacAprox: true, muer: 955, conyuges: ['SUNERBAR'], aliases: ['Riquilda', 'Richilda de Barcelona']},
  ['Richilda of Barcelona', 'Countess consort of Barcelona'], {'birth death spouse:SUNERBAR': 'RI'},
  'Esposa del conde Suñer de Barcelona y madre de Borrell II. Promovió la fundación de San Pedro de las Puellas y de Santa Cecilia de Montserrat.',
  'The wife of Count Sunyer of Barcelona and the mother of Borrell II. She promoted the foundation of Sant Pere de les Puel·les and Santa Cecília de Montserrat.',
  [['Fundadora de monasterios', 'A founder of monasteries',
   'Se casó con Suñer de Barcelona hacia 917–923 y aparece a menudo a su lado en los actos de gobierno. Impulsó el monasterio de San Pedro de las Puellas, para las jóvenes nobles de Barcelona, y apoyó a Cesáreo en la fundación de Santa Cecilia de Montserrat, consagrada en 945. Cuando su marido se hizo monje, en 947, siguió haciendo donaciones por el alma de su familia. Fue madre de Borrell II de Barcelona.',
   'She married Sunyer of Barcelona about 917–923 and often appears at his side in acts of government. She supported the monastery of Sant Pere de les Puel·les, for the young noblewomen of Barcelona, and helped Cesari to found Santa Cecília de Montserrat, consecrated in 945. When her husband became a monk in 947 she went on making donations for the souls of her family. She was the mother of Borrell II of Barcelona.']]);

person('BORRELL2BAR', {nombre: 'Borrell II de Barcelona', dinastia: B, reinos: [CB], titulo: 'Conde', nac: 934, nacAprox: true, muer: 992, muerAprox: true, padre: 'SUNERBAR', madre: 'RIQUILDABAR', conyuges: ['LEDGARDABAR'], aliases: ['Borrell II', 'Borrell II de Urgel'],
  gobiernos: [conde(947, 992, 'Gobernó junto con su hermano Mirón hasta 966; desde 948 fue también conde de Urgel.', 'He ruled together with his brother Miró until 966; from 948 he was also Count of Urgell.')]},
  ['Borrell II of Barcelona', 'Count of Barcelona and Urgell'], {'birth death father mother gov': 'BO', 'spouse:LEDGARDABAR': 'BOL'},
  'Conde de Barcelona, Gerona, Osona y Urgel. Buscó el apoyo de Roma y la paz con Córdoba, y vio cómo Almanzor saqueaba Barcelona en 985.',
  'Count of Barcelona, Girona, Osona and Urgell. He sought the support of Rome and peace with Córdoba, and saw Almanzor sack Barcelona in 985.',
  [['Entre Roma y Córdoba', 'Between Rome and Córdoba',
   'Hijo de Suñer de Barcelona, gobernó desde 947 con su hermano Mirón y desde 966 en solitario. En 948 heredó Urgel de su tío Sunifredo. En 970 viajó a Roma con el obispo Atón de Vic y con Gerberto de Aurillac, el futuro papa Silvestre II, para pedir que Vic fuera sede metropolitana y sus obispados dejaran de depender de Narbona.',
   'A son of Sunyer of Barcelona, he ruled from 947 with his brother Miró and from 966 alone. In 948 he inherited Urgell from his uncle Sunifred. In 970 he travelled to Rome with Bishop Ató of Vic and Gerbert of Aurillac, the future Pope Sylvester II, to ask for Vic to become a metropolitan see so that his bishoprics would no longer depend on Narbonne.'],
  ['El saqueo de 985', 'The sack of 985',
   'En julio de 985 Almanzor tomó y saqueó Barcelona. La historia de que Borrell murió en el asedio es falsa: vivió varios años más. La Real Academia de la Historia sitúa su muerte después de septiembre de 992 y Medieval Lands en 993. Dejó Barcelona, Gerona y Osona a Ramón Borrell de Barcelona, y Urgel a Armengol.',
   'In July 985 Almanzor took and sacked Barcelona. The story that Borrell died in the siege is false: he lived for several more years. The Real Academia de la Historia places his death after September 992 and Medieval Lands in 993. He left Barcelona, Girona and Osona to Ramon Borrell of Barcelona, and Urgell to Ermengol.']]);

person('LEDGARDABAR', {nombre: 'Ledgarda de Rouergue', reinos: [CB], titulo: 'Condesa consorte', muer: 980, muerAprox: true, conyuges: ['BORRELL2BAR'], aliases: ['Letgarda de Roergue', 'Ledgarda', 'Letgarda de Tolosa']},
  ['Ledgarda of Rouergue', 'Countess consort of Barcelona'], {'death': 'LEM', 'spouse:BORRELL2BAR': 'BOL'},
  'Primera esposa de Borrell II de Barcelona. Con ella la casa condal empezó a buscar alianzas matrimoniales al norte de los Pirineos.',
  'The first wife of Borrell II of Barcelona. With her the comital house began to seek marriage alliances north of the Pyrenees.',
  [['Una alianza ultrapirenaica', 'An alliance beyond the Pyrenees',
   'Según la Real Academia de la Historia, era hija del conde Ramón de Rouergue y se casó con Borrell II de Barcelona en 967. Medieval Lands advierte de que su filiación no consta en los documentos. Fue madre de Ramón Borrell de Barcelona y de Armengol I de Urgel. Vivía aún en abril de 980.',
   'According to the Real Academia de la Historia, she was a daughter of Count Raymond of Rouergue and married Borrell II of Barcelona in 967. Medieval Lands warns that no charter records her parentage. She was the mother of Ramon Borrell of Barcelona and of Ermengol I of Urgell. She was still alive in April 980.']]);

person('RAMONBORRELLBAR', {nombre: 'Ramón Borrell de Barcelona', dinastia: B, reinos: [CB], titulo: 'Conde', nac: 972, muer: 1017, padre: 'BORRELL2BAR', madre: 'LEDGARDABAR', conyuges: ['ERMESINDACARC'], aliases: ['Ramón Borrell', 'Ramon Borrell I'],
  gobiernos: [conde(992, 1017, 'Asociado al gobierno por su padre hacia 986; la Real Academia de la Historia fecha su sucesión en 993.', 'Associated with his father’s rule about 986; the Real Academia de la Historia dates his succession to 993.')]},
  ['Ramon Borrell of Barcelona', 'Count of Barcelona'], {'birth death father mother': 'RB', gov: 'RBG RB', 'spouse:ERMESINDACARC': 'ER'},
  'Conde de Barcelona, Gerona y Osona. En 1010 llevó un ejército catalán hasta Córdoba y la saqueó, veinticinco años después del saqueo de Barcelona por Almanzor.',
  'Count of Barcelona, Girona and Osona. In 1010 he led a Catalan army to Córdoba and sacked it, twenty-five years after Almanzor had sacked Barcelona.',
  [['De la defensa al ataque', 'From defence to attack',
   'Hijo de Borrell II de Barcelona y de Ledgarda de Rouergue, soportó al principio los ataques de Almanzor y de su hijo. La guerra civil del califato cambió la situación: en 1010 intervino a favor de Muhammad al-Mahdi, entró en Córdoba con los condes de Urgel y Besalú y volvió con un gran botín, aunque su hermano Armengol murió en la campaña.',
   'A son of Borrell II of Barcelona and Ledgarda of Rouergue, he at first endured the attacks of Almanzor and his son. The civil war in the caliphate changed the situation: in 1010 he intervened in favour of Muhammad al-Mahdi, entered Córdoba with the counts of Urgell and Besalú and returned with great plunder, although his brother Ermengol died on the campaign.'],
  ['La alianza castellana', 'The Castilian alliance',
   'En 1015 y 1016 ocupó castillos más allá de Balaguer y pactó en Zaragoza con Sancho García de Castilla la boda de sus hijos, Berenguer Ramón I de Barcelona y Sancha de Castilla. Murió en 1017; la Real Academia de la Historia da el 8 de septiembre y Medieval Lands el 25 de febrero. Su viuda, Ermesinda de Carcasona, gobernó en nombre del heredero.',
   'In 1015 and 1016 he took castles beyond Balaguer and agreed in Zaragoza with Sancho García of Castile the marriage of their children, Berenguer Ramon I of Barcelona and Sancha of Castile. He died in 1017; the Real Academia de la Historia gives 8 September and Medieval Lands 25 February. His widow, Ermesinde of Carcassonne, ruled for the heir.']]);

person('ERMESINDACARC', {nombre: 'Ermesinda de Carcasona', reinos: [CB], titulo: 'Condesa consorte / Regente', muer: 1058, muerFecha: '1058-03-01', conyuges: ['RAMONBORRELLBAR'], aliases: ['Ermesenda de Carcasona', 'Ermessenda de Carcassona'],
  gobiernos: [gov(CB, 1017, 1023, 'Regente', 'regencia', 'Tutela durante la minoría de su hijo Berenguer Ramón I; volvió a ejercerla con su nieto desde 1035.', 'Guardianship during the minority of her son Berenguer Ramon I; she exercised it again for her grandson from 1035.', {condicion: 'regencia'})]},
  ['Ermesinde of Carcassonne', 'Countess consort and regent of Barcelona'], {'death': 'ERD', 'spouse:RAMONBORRELLBAR': 'ER ERD', gov: 'ERG'},
  'Condesa de Barcelona y una de las gobernantes más poderosas de su tiempo. Rigió los condados durante la minoría de su hijo y la de su nieto, a lo largo de tres generaciones.',
  'Countess of Barcelona and one of the most powerful rulers of her time. She governed the counties during the minorities of her son and her grandson, over three generations.',
  [['La condesa que gobernó tres veces', 'The countess who ruled three times',
   'Hija del conde Roger I de Carcasona, se casó con Ramón Borrell de Barcelona poco antes de 993 y lo acompañó en sus campañas. Al enviudar ejerció la tutela de su hijo Berenguer Ramón I de Barcelona hasta 1023, y no soltó el poder sin conflicto. Desde 1035 fue también tutora de su nieto Ramón Berenguer I de Barcelona.',
   'A daughter of Count Roger I of Carcassonne, she married Ramon Borrell of Barcelona shortly before 993 and accompanied him on his campaigns. As a widow she was guardian of her son Berenguer Ramon I of Barcelona until 1023, and did not give up power without conflict. From 1035 she was also guardian of her grandson Ramon Berenguer I of Barcelona.'],
  ['El pleito con su nieto', 'The dispute with her grandson',
   'Se enfrentó a su nieto cuando este quiso prescindir de ella y, de nuevo, cuando se casó con Almodis de la Marca, matrimonio por el que la pareja fue excomulgada. En 1057 le vendió todos sus derechos sobre Barcelona, Gerona y Osona. Murió al año siguiente en Besora y está enterrada en la catedral de Gerona.',
   'She clashed with her grandson when he wanted to do without her and again when he married Almodis of La Marche, a marriage for which the couple were excommunicated. In 1057 she sold him all her rights over Barcelona, Girona and Osona. She died the following year at Besora and is buried in Girona cathedral.']]);

person('BERENGUERRAMON1BAR', {nombre: 'Berenguer Ramón I de Barcelona', sobrenombre: 'el Curvo', dinastia: B, reinos: [CB], titulo: 'Conde', nac: 1006, nacAprox: true, muer: 1035, padre: 'RAMONBORRELLBAR', madre: 'ERMESINDACARC', conyuges: ['SANCHACASTBAR'], aliases: ['Berenguer Ramón I', 'Berenguer Ramon el Corbat'],
  gobiernos: [conde(1017, 1035, 'Menor de edad, bajo la tutela de su madre Ermesinda hasta 1023.', 'A minor, under the guardianship of his mother Ermesinde until 1023.')]},
  ['Berenguer Ramon I of Barcelona', 'Count of Barcelona', 'the Crooked'], {'birth death father mother': 'BR1', gov: 'BR1G', 'spouse:SANCHACASTBAR': 'SAN'},
  'Conde de Barcelona bajo la sombra de su madre, Ermesinda. En 1025 confirmó las libertades de los habitantes de Barcelona, Olérdola y el Penedés, y repartió los condados entre sus hijos.',
  'Count of Barcelona in the shadow of his mother, Ermesinde. In 1025 he confirmed the liberties of the people of Barcelona, Olèrdola and the Penedès, and he divided the counties among his sons.',
  [['Paz con los vecinos', 'Peace with the neighbours',
   'Heredó con unos doce años a Ramón Borrell de Barcelona. Ermesinda de Carcasona ejerció la tutela hasta 1023. Prefirió los pactos a la guerra: acordó amistad con Besalú y Cerdaña y recibió el homenaje del conde de Urgel. Se casó en primeras nupcias con Sancha de Castilla y en segundas con Guisla.',
   'He was about twelve when he inherited from Ramon Borrell of Barcelona. Ermesinde of Carcassonne was his guardian until 1023. He preferred treaties to war: he agreed friendship with Besalú and Cerdanya and received the homage of the Count of Urgell. He married first Sancha of Castile and then Guisla.'],
  ['La división de la herencia', 'Dividing the inheritance',
   'Murió en 1035, antes de cumplir los treinta años. Su testamento repartía los condados entre tres hijos: Ramón Berenguer I de Barcelona recibió Barcelona y Gerona, Sancho las tierras de frontera del Penedés y Guillermo el condado de Osona. El primogénito reunió las tres partes antes de 1055.',
   'He died in 1035, before he was thirty. His will divided the counties among three sons: Ramon Berenguer I of Barcelona received Barcelona and Girona, Sancho the frontier lands of the Penedès, and William the county of Osona. The eldest had reunited the three parts before 1055.']]);

person('SANCHACASTBAR', {nombre: 'Sancha de Castilla, condesa de Barcelona', reinos: [CB], titulo: 'Condesa consorte', nac: 1006, nacAprox: true, muer: 1026, conyuges: ['BERENGUERRAMON1BAR'], aliases: ['Sancha Sánchez de Castilla']},
  ['Sancha of Castile, Countess of Barcelona', 'Countess consort of Barcelona'], {'birth death spouse:BERENGUERRAMON1BAR': 'SAN'},
  'Hija del conde Sancho García de Castilla y primera esposa de Berenguer Ramón I de Barcelona. Fue la madre de Ramón Berenguer I el Viejo.',
  'A daughter of Count Sancho García of Castile and the first wife of Berenguer Ramon I of Barcelona. She was the mother of Ramon Berenguer I the Old.',
  [['La alianza de Zaragoza', 'The alliance of Zaragoza',
   'Su padre, el conde Sancho García de Castilla, y Ramón Borrell de Barcelona acordaron la boda en Zaragoza en 1016, y el matrimonio con Berenguer Ramón I de Barcelona se celebró hacia 1021. Entre 1021 y 1023 firmó con su marido actos de gobierno, lo que la enfrentó a su suegra, Ermesinda de Carcasona. Murió en junio de 1026 y fue enterrada en Ripoll.',
   'Her father, Count Sancho García of Castile, and Ramon Borrell of Barcelona agreed the match in Zaragoza in 1016, and the marriage to Berenguer Ramon I of Barcelona took place about 1021. Between 1021 and 1023 she signed acts of government with her husband, which set her against her mother-in-law, Ermesinde of Carcassonne. She died in June 1026 and was buried at Ripoll.']]);

person('RAMONBERENGUER1BAR', {nombre: 'Ramón Berenguer I de Barcelona', sobrenombre: 'el Viejo', dinastia: B, reinos: [CB], titulo: 'Conde', nac: 1024, nacAprox: true, muer: 1076, muerFecha: '1076-05-26', padre: 'BERENGUERRAMON1BAR', madre: 'SANCHACASTBAR', conyuges: ['ALMODISMARCA'], aliases: ['Ramón Berenguer el Viejo', 'Ramon Berenguer el Vell'],
  gobiernos: [conde(1035, 1076, 'Menor de edad hasta 1039; reunió de nuevo el Penedés (1049) y Osona (1054), y hacia 1067 compró Carcasona y Razès.', 'A minor until 1039; he recovered the Penedès (1049) and Osona (1054), and about 1067 bought Carcassonne and Razès.')]},
  ['Ramon Berenguer I of Barcelona', 'Count of Barcelona', 'the Old'], {'birth death mother': 'RB1', father: 'RB1 RB1G', gov: 'RB1G', 'spouse:ALMODISMARCA': 'AL'},
  'El conde que rehízo el poder de Barcelona tras veinte años de revueltas nobiliarias. Compró Carcasona y Razès, cobró parias a los reinos taifas y promulgó normas que después se recogieron en los Usatges.',
  'The count who rebuilt the power of Barcelona after twenty years of noble revolts. He bought Carcassonne and Razès, collected tribute from the taifa kingdoms and issued rules later gathered in the Usatges.',
  [['La crisis feudal', 'The feudal crisis',
   'Hijo de Berenguer Ramón I de Barcelona, heredó en 1035 bajo la tutela de su abuela, Ermesinda de Carcasona. Desde 1040 se le enfrentó Mir Geribert, que se titulaba príncipe de Olérdola y no se sometió hasta 1059. El conde recuperó la autoridad comprando castillos y devolviéndolos en feudo a cambio de juramentos de fidelidad.',
   'A son of Berenguer Ramon I of Barcelona, he inherited in 1035 under the guardianship of his grandmother, Ermesinde of Carcassonne. From 1040 he was opposed by Mir Geribert, who styled himself prince of Olèrdola and did not submit until 1059. The count recovered his authority by buying castles and granting them back as fiefs in return for oaths of loyalty.'],
  ['Almodis y la herencia', 'Almodis and the inheritance',
   'Repudió a su segunda esposa, Blanca, para casarse con Almodis de la Marca, y ambos fueron excomulgados. En 1071 la condesa murió a manos de Pedro Ramón, hijo del primer matrimonio, que perdió la herencia. Ramón Berenguer murió el 26 de mayo de 1076 y dejó los condados sin dividir a sus dos hijos, Ramón Berenguer II de Barcelona y Berenguer Ramón II de Barcelona.',
   'He repudiated his second wife, Blanca, to marry Almodis of La Marche, and both were excommunicated. In 1071 the countess was killed by Peter Ramon, a son of the first marriage, who lost his inheritance. Ramon Berenguer died on 26 May 1076 and left the counties undivided to his two sons, Ramon Berenguer II of Barcelona and Berenguer Ramon II of Barcelona.']]);

person('ALMODISMARCA', {nombre: 'Almodis de la Marca', reinos: [CB], titulo: 'Condesa consorte', nac: 1020, nacAprox: true, muer: 1071, muerFecha: '1071-10-16', conyuges: ['RAMONBERENGUER1BAR'], aliases: ['Almodis de la Marche', 'Almodis de La Marca']},
  ['Almodis of La Marche', 'Countess consort of Barcelona'], {'birth': 'ALB', 'death': 'ALD', 'spouse:RAMONBERENGUER1BAR': 'AL'},
  'Condesa de Barcelona, antes esposa de Hugo V de Lusignan y del conde Pons de Tolosa. Gobernó junto a Ramón Berenguer I y fue asesinada por su hijastro en 1071.',
  'Countess of Barcelona, earlier the wife of Hugh V of Lusignan and of Count Pons of Toulouse. She governed beside Ramon Berenguer I and was murdered by her stepson in 1071.',
  [['Tres matrimonios', 'Three marriages',
   'Hija del conde Bernardo de la Marca y de Amelia, se casó con Hugo V de Lusignan, que la repudió por parentesco, y con Pons de Tolosa, con quien tuvo a los condes Guillermo IV y Raimundo IV de Tolosa. En 1053 dejó Tolosa por Ramón Berenguer I de Barcelona. La boda les costó la excomunión, levantada en 1057 cuando Ermesinda de Carcasona llegó a un acuerdo con ellos.',
   'A daughter of Count Bernard of La Marche and Amelia, she married Hugh V of Lusignan, who repudiated her for kinship, and Pons of Toulouse, with whom she had Counts William IV and Raymond IV of Toulouse. In 1053 she left Toulouse for Ramon Berenguer I of Barcelona. The marriage brought excommunication on both, lifted in 1057 when Ermesinde of Carcassonne came to terms with them.'],
  ['La condesa y su muerte', 'The countess and her death',
   'Firmó con su marido actos de gobierno y sus lazos familiares sirvieron a la política condal en el sur de Francia. Quiso que heredaran sus propios hijos, Ramón Berenguer II de Barcelona y Berenguer Ramón II de Barcelona. El 16 de octubre de 1071 la mató su hijastro Pedro Ramón, a quien el papa Gregorio VII impuso penitencia.',
   'She signed acts of government with her husband, and her family ties served the count’s policy in the south of France. She wanted her own sons, Ramon Berenguer II of Barcelona and Berenguer Ramon II of Barcelona, to inherit. On 16 October 1071 she was killed by her stepson Peter Ramon, on whom Pope Gregory VII imposed penance.']]);

person('RAMONBERENGUER2BAR', {nombre: 'Ramón Berenguer II de Barcelona', sobrenombre: 'Cabeza de Estopa', dinastia: B, reinos: [CB], titulo: 'Conde', nac: 1053, nacAprox: true, muer: 1082, padre: 'RAMONBERENGUER1BAR', madre: 'ALMODISMARCA', conyuges: ['MAFALDAAPULIA'], aliases: ['Ramón Berenguer Cap d’Estopes', 'Ramon Berenguer Cap d’Estopes'],
  gobiernos: [conde(1076, 1082, 'Gobernó junto con su hermano Berenguer Ramón II; murió asesinado.', 'He ruled jointly with his brother Berenguer Ramon II; he was murdered.', {condicion: 'corregente'})]},
  ['Ramon Berenguer II of Barcelona', 'Count of Barcelona', 'the Towhead'], {'birth death father mother spouse:MAFALDAAPULIA': 'RB2', gov: 'RB2G'},
  'Conde de Barcelona junto con su hermano Berenguer Ramón II. Lo asesinaron en diciembre de 1082 cuando su hijo tenía pocas semanas, y la opinión general culpó a su hermano.',
  'Count of Barcelona together with his brother Berenguer Ramon II. He was murdered in December 1082 when his son was a few weeks old, and general opinion blamed his brother.',
  [['Un condado para dos', 'One county for two',
   'Hijo de Ramón Berenguer I de Barcelona y de Almodis de la Marca, heredó en 1076 a medias con Berenguer Ramón II de Barcelona. Los hermanos no se entendieron: en 1079, con mediación del papa, se repartieron la ciudad, los castillos y las rentas, y acordaron alternarse cada seis meses en el palacio condal.',
   'A son of Ramon Berenguer I of Barcelona and Almodis of La Marche, he inherited in 1076 jointly with Berenguer Ramon II of Barcelona. The brothers did not get on: in 1079, with papal mediation, they divided the city, the castles and the revenues, and agreed to take turns every six months in the comital palace.'],
  ['El crimen de la Percha del Azor', 'The murder at the Hawk’s Perch',
   'Se había casado en 1078 con Mafalda de Apulia, hija de Roberto Guiscardo. Su hijo Ramón Berenguer III de Barcelona nació en noviembre de 1082. En los primeros días de diciembre el conde fue asesinado en un lugar llamado la Percha del Azor, cerca de Gualba. Está enterrado en la catedral de Gerona.',
   'In 1078 he had married Mafalda of Apulia, a daughter of Robert Guiscard. Their son Ramon Berenguer III of Barcelona was born in November 1082. In the first days of December the count was murdered at a place called the Hawk’s Perch, near Gualba. He is buried in Girona cathedral.']]);

person('MAFALDAAPULIA', {nombre: 'Mafalda de Apulia', dinastia: 'Hauteville', reinos: [CB], titulo: 'Condesa consorte', nac: 1059, nacAprox: true, muer: 1112, muerAprox: true, conyuges: ['RAMONBERENGUER2BAR'], aliases: ['Mahalta de Apulia', 'Matilde de Apulia', 'Matilda of Apulia']},
  ['Mafalda of Apulia', 'Countess consort of Barcelona'], {'birth death spouse:RAMONBERENGUER2BAR': 'MAF'},
  'Hija del normando Roberto Guiscardo y esposa de Ramón Berenguer II de Barcelona. Viuda a las pocas semanas de nacer su hijo, defendió sus derechos frente a Berenguer Ramón II.',
  'A daughter of the Norman Robert Guiscard and the wife of Ramon Berenguer II of Barcelona. Widowed a few weeks after her son’s birth, she defended his rights against Berenguer Ramon II.',
  [['Una normanda en Barcelona', 'A Norman in Barcelona',
   'Hija de Roberto Guiscardo, duque de Apulia y Calabria, y de Sikelgaita de Salerno, se casó en 1078 con Ramón Berenguer II de Barcelona. En Cataluña la llamaron Mahalta. Tras el asesinato de su marido contó con el apoyo del senescal Guillermo Ramón para proteger a su hijo, Ramón Berenguer III de Barcelona. Se volvió a casar con el vizconde Aimerico I de Narbona y vivía aún en junio de 1112.',
   'A daughter of Robert Guiscard, Duke of Apulia and Calabria, and Sikelgaita of Salerno, she married Ramon Berenguer II of Barcelona in 1078. In Catalonia she was called Mahalta. After her husband’s murder she had the support of the seneschal William Ramon in protecting her son, Ramon Berenguer III of Barcelona. She married again, to Viscount Aimery I of Narbonne, and was still alive in June 1112.']]);

person('BERENGUERRAMON2BAR', {nombre: 'Berenguer Ramón II de Barcelona', sobrenombre: 'el Fratricida', dinastia: B, reinos: [CB], titulo: 'Conde', nac: 1053, nacAprox: true, muer: 1097, muerAprox: true, padre: 'RAMONBERENGUER1BAR', madre: 'ALMODISMARCA', aliases: ['Berenguer Ramon el Fratricida'],
  gobiernos: [conde(1076, 1097, 'Gobernó con su hermano hasta 1082 y desde 1086 como tutor de su sobrino Ramón Berenguer III.', 'He ruled with his brother until 1082 and from 1086 as guardian of his nephew Ramon Berenguer III.', {condicion: 'corregente'})]},
  ['Berenguer Ramon II of Barcelona', 'Count of Barcelona', 'the Fratricide'], {'birth death father mother': 'BR2', gov: 'BR2G'},
  'Conde de Barcelona al que se atribuyó el asesinato de su hermano. El Cid lo derrotó y capturó en Tévar en 1090, y perdió el condado tras un duelo judicial.',
  'The Count of Barcelona who was held responsible for his brother’s murder. El Cid defeated and captured him at Tévar in 1090, and he lost the county after a judicial duel.',
  [['Bajo sospecha', 'Under suspicion',
   'Hijo de Ramón Berenguer I de Barcelona, gobernó desde 1076 con su hermano Ramón Berenguer II de Barcelona. Cuando este murió asesinado, en 1082, parte de la nobleza lo acusó y ofreció sus castillos al rey de Castilla. En 1086 se llegó a un acuerdo: Berenguer Ramón sería tutor de su sobrino durante once años.',
   'A son of Ramon Berenguer I of Barcelona, he ruled from 1076 with his brother Ramon Berenguer II of Barcelona. When his brother was murdered in 1082 part of the nobility accused him and offered their castles to the king of Castile. In 1086 an agreement was reached: Berenguer Ramon would be guardian of his nephew for eleven years.'],
  ['Tévar y el final', 'Tévar and the end',
   'Quiso extender su influencia a Valencia y chocó con el Cid, que lo venció en Tévar en 1090. En 1091 el papa Urbano II restableció el arzobispado de Tarragona y el conde se declaró su vasallo. En el invierno de 1096 a 1097 fue hallado culpable de fratricidio por combate judicial ante Alfonso VI. Murió poco después, en Tierra Santa. Le sucedió Ramón Berenguer III de Barcelona.',
   'He tried to extend his influence to Valencia and clashed with El Cid, who beat him at Tévar in 1090. In 1091 Pope Urban II restored the archbishopric of Tarragona and the count declared himself the pope’s vassal. In the winter of 1096–1097 he was found guilty of fratricide by judicial combat before Alfonso VI. He died soon afterwards in the Holy Land. Ramon Berenguer III of Barcelona succeeded him.']]);

person('RAMONBERENGUER3BAR', {nombre: 'Ramón Berenguer III de Barcelona', sobrenombre: 'el Grande', dinastia: B, reinos: [CB, PV], titulo: 'Conde', nac: 1082, nacFecha: '1082-11-11', muer: 1131, muerFecha: '1131-07-19', padre: 'RAMONBERENGUER2BAR', madre: 'MAFALDAAPULIA', conyuges: ['DULCEPROVENZA'], aliases: ['Ramón Berenguer el Grande', 'Ramon Berenguer el Gran'],
  gobiernos: [conde(1097, 1131, 'Sucedió a su tío hacia 1097; incorporó Besalú (1111) y Cerdaña (1117).', 'He succeeded his uncle about 1097; he added Besalú (1111) and Cerdanya (1117).'), prov(1113, 1131, 'Por su matrimonio con Dulce de Provenza.', 'Through his marriage to Douce of Provence.', {condicion: 'jure uxoris'})]},
  ['Ramon Berenguer III of Barcelona', 'Count of Barcelona and Provence', 'the Great'], {'birth father mother': 'RB3', death: 'RB3 RB3D', 'gov:0': 'RB3', 'gov:1': 'RB3P', 'spouse:DULCEPROVENZA': 'DU'},
  'Conde de Barcelona y, por matrimonio, de Provenza. Unió Besalú y Cerdaña a sus condados, atacó Mallorca con la flota de Pisa e inició la restauración de Tarragona.',
  'Count of Barcelona and, by marriage, of Provence. He joined Besalú and Cerdanya to his counties, attacked Mallorca with the fleet of Pisa and began the restoration of Tarragona.',
  [['A ambos lados del Pirineo', 'On both sides of the Pyrenees',
   'Nació el 11 de noviembre de 1082, pocas semanas antes del asesinato de su padre, Ramón Berenguer II de Barcelona. Se casó con María Rodríguez, hija del Cid; con Almodis; y en 1112 con Dulce de Provenza, que le llevó Provenza y tierras en Gévaudan, Millau y Rodez. En 1111 heredó Besalú y en 1117 Cerdaña. En 1125 se repartió Provenza con el conde de Tolosa.',
   'He was born on 11 November 1082, a few weeks before the murder of his father, Ramon Berenguer II of Barcelona. He married María Rodríguez, a daughter of El Cid; Almodis; and, in 1112, Douce of Provence, who brought him Provence and lands in Gévaudan, Millau and Rodez. He inherited Besalú in 1111 and Cerdanya in 1117. In 1125 he divided Provence with the Count of Toulouse.'],
  ['El mar y Tarragona', 'The sea and Tarragona',
   'En 1114 y 1115 dirigió con Pisa una expedición que tomó Mallorca, aunque los almorávides la recuperaron enseguida. En 1118 empezó la restauración de Tarragona con el obispo Olegario. Murió el 19 de julio de 1131. Dejó los condados catalanes a Ramón Berenguer IV de Barcelona y Provenza a Berenguer Ramón I de Provenza.',
   'In 1114 and 1115 he led, with Pisa, an expedition that took Mallorca, although the Almoravids soon recovered it. In 1118 the restoration of Tarragona began with Bishop Oleguer. He died on 19 July 1131. He left the Catalan counties to Ramon Berenguer IV of Barcelona and Provence to Berenguer Ramon I of Provence.']]);

person('DULCEPROVENZA', {nombre: 'Dulce de Provenza', reinos: [PV, CB], titulo: 'Condesa', nac: 1095, nacAprox: true, muer: 1131, muerAprox: true, conyuges: ['RAMONBERENGUER3BAR'], aliases: ['Dulce I de Provenza', 'Dolça de Provença', 'Douce of Provence'],
  gobiernos: [gov(PV, 1112, 1113, 'Condesa', 'condado', 'Su madre Gerberga le cedió Provenza en febrero de 1112; en enero de 1113 Dulce transmitió sus derechos a su marido.', 'Her mother Gerberga ceded Provence to her in February 1112; in January 1113 Douce passed her rights to her husband.')]},
  ['Douce of Provence', 'Countess of Provence and countess consort of Barcelona'], {'birth death spouse:RAMONBERENGUER3BAR': 'DU', gov: 'DUG'},
  'Heredera de Provenza. Su matrimonio con Ramón Berenguer III, en 1112, llevó la casa de Barcelona al sur de Francia, donde gobernó hasta 1245 en línea masculina.',
  'The heiress of Provence. Her marriage to Ramon Berenguer III in 1112 brought the house of Barcelona to the south of France, where it ruled in the male line until 1245.',
  [['La herencia provenzal', 'The Provençal inheritance',
   'Hija de Gilberto de Gévaudan y de Gerberga de Provenza, su madre le cedió todos sus dominios el 1 de febrero de 1112 y dos días después la casó con Ramón Berenguer III de Barcelona. En enero de 1113 Dulce transmitió sus derechos a su marido. Gobernó los condados catalanes mientras él estaba en la expedición de Mallorca. Fue madre de Ramón Berenguer IV de Barcelona, de Berenguer Ramón I de Provenza y de Berenguela, esposa de Alfonso VII de León.',
   'A daughter of Gilbert of Gévaudan and Gerberga of Provence, she received all her mother’s domains on 1 February 1112 and two days later was married to Ramon Berenguer III of Barcelona. In January 1113 Douce passed her rights to her husband. She governed the Catalan counties while he was on the expedition to Mallorca. She was the mother of Ramon Berenguer IV of Barcelona, of Berenguer Ramon I of Provence and of Berengaria, wife of Alfonso VII of León.']]);

person('RAMONBERENGUER4BAR', {nombre: 'Ramón Berenguer IV de Barcelona', sobrenombre: 'el Santo', dinastia: B, reinos: [CB, A], titulo: 'Conde / Príncipe', nac: 1113, nacAprox: true, muer: 1162, muerFecha: '1162-08-06', padre: 'RAMONBERENGUER3BAR', madre: 'DULCEPROVENZA', conyuges: ['PETRONILAARAG'], aliases: ['Ramón Berenguer el Santo', 'Ramon Berenguer el Sant'],
  gobiernos: [conde(1131, 1162, 'Conde de Barcelona, Gerona, Osona, Besalú y Cerdaña.', 'Count of Barcelona, Girona, Osona, Besalú and Cerdanya.'), gov(A, 1137, 1162, 'Príncipe', 'gobierno', 'Gobernó Aragón como prometido y esposo de Petronila; nunca usó el título de rey.', 'He governed Aragon as the betrothed and then husband of Petronilla; he never used the title of king.', {condicion: 'jure uxoris'})]},
  ['Ramon Berenguer IV of Barcelona', 'Count of Barcelona and Prince of Aragon', 'the Saint'], {'death father mother gov': 'RB4', birth: 'RB4N', 'spouse:PETRONILAARAG': 'PE'},
  'El conde cuyo matrimonio con Petronila unió Barcelona y Aragón. Conquistó Tortosa y Lérida y acordó con Castilla el reparto de las futuras conquistas.',
  'The count whose marriage to Petronilla united Barcelona and Aragon. He conquered Tortosa and Lleida and agreed with Castile how future conquests would be divided.',
  [['La unión con Aragón', 'The union with Aragon',
   'Hijo de Ramón Berenguer III de Barcelona, heredó en 1131. En agosto de 1137 Ramiro II de Aragón le prometió a su hija Petronila de Aragón, que tenía un año, y en noviembre le entregó el gobierno del reino. Ramón Berenguer se tituló príncipe, no rey. Entre 1140 y 1143 logró que las órdenes militares renunciaran a los derechos que les daba el testamento de Alfonso el Batallador.',
   'A son of Ramon Berenguer III of Barcelona, he inherited in 1131. In August 1137 Ramiro II of Aragon promised him his daughter Petronilla of Aragon, who was one year old, and in November handed him the government of the kingdom. Ramon Berenguer styled himself prince, not king. Between 1140 and 1143 he persuaded the military orders to give up the rights they held under the will of Alfonso the Battler.'],
  ['Las conquistas', 'The conquests',
   'Participó en la toma de Almería en 1147 y conquistó Tortosa en 1148 y Lérida y Fraga en 1149. El tratado de Tudillén, de 1151, reservó a él y a sus sucesores la conquista de Valencia. Defendió también Provenza durante la minoría de su sobrino, Ramón Berenguer II de Provenza. Murió el 6 de agosto de 1162 cerca de Turín, camino de una entrevista con Federico Barbarroja. Su hijo Alfonso II de Aragón heredó ambos Estados.',
   'He took part in the capture of Almería in 1147 and conquered Tortosa in 1148 and Lleida and Fraga in 1149. The Treaty of Tudilén of 1151 reserved the conquest of Valencia for him and his successors. He also defended Provence during the minority of his nephew, Ramon Berenguer II of Provence. He died on 6 August 1162 near Turin, on his way to a meeting with Frederick Barbarossa. His son Alfonso II of Aragon inherited both states.']],
  {como: 'padre', hijos: {ALF2AR: 'A2'}});

person('PETRONILAARAG', {nombre: 'Petronila de Aragón', dinastia: 'Jimena', reinos: [A, CB], titulo: 'Reina', nac: 1136, nacFecha: '1136-08-11', muer: 1173, muerAprox: true, padre: 'RAMIRO2ARAG', madre: 'INESPOITOUARAG', conyuges: ['RAMONBERENGUER4BAR'], aliases: ['Petronila I de Aragón', 'Peronella d’Aragó', 'Petronilla of Aragon'],
  gobiernos: [gov(A, 1137, 1164, 'Reina', 'reinado', 'Titular del reino; lo gobernó su prometido y luego marido, Ramón Berenguer IV. En 1164 lo cedió a su hijo Alfonso II.', 'She held the title to the kingdom, which was governed by her betrothed and later husband, Ramon Berenguer IV. In 1164 she ceded it to her son Alfonso II.', {condicion: 'titular'})]},
  ['Petronilla of Aragon', 'Queen of Aragon'], {'birth death father mother gov spouse:RAMONBERENGUER4BAR': 'PE'},
  'Reina de Aragón desde niña y última de la casa Jimena en ese trono. Su matrimonio con el conde de Barcelona dio origen a la Corona de Aragón, que heredó su hijo Alfonso II.',
  'Queen of Aragon from infancy and the last of the Jiménez house on that throne. Her marriage to the Count of Barcelona gave rise to the Crown of Aragon, inherited by her son Alfonso II.',
  [['La heredera', 'The heiress',
   'Nació en Huesca el 11 de agosto de 1136, hija de Ramiro II de Aragón y de Inés de Poitou. Al año siguiente su padre la prometió a Ramón Berenguer IV de Barcelona y se retiró. La costumbre aragonesa le permitía transmitir la realeza, pero no ejercerla. La boda se celebró en Lérida en 1150, cuando ella tenía catorce años.',
   'She was born in Huesca on 11 August 1136, a daughter of Ramiro II of Aragon and Agnes of Poitou. The following year her father betrothed her to Ramon Berenguer IV of Barcelona and withdrew. Aragonese custom allowed her to transmit the kingship but not to exercise it. The wedding took place in Lleida in 1150, when she was fourteen.'],
  ['La cesión a su hijo', 'Ceding the crown to her son',
   'Al enviudar confirmó el testamento de su marido y en 1164 cedió el reino a su hijo mayor, que reinó como Alfonso II de Aragón. Hizo testamento en octubre de 1173 y murió poco después según la Real Academia de la Historia; Medieval Lands sitúa su muerte en octubre de 1174.',
   'As a widow she confirmed her husband’s will, and in 1164 she ceded the kingdom to her eldest son, who reigned as Alfonso II of Aragon. She made her will in October 1173 and died soon afterwards according to the Real Academia de la Historia; Medieval Lands places her death in October 1174.']],
  {como: 'madre', hijos: {ALF2AR: 'A2P'}});

person('RAMIRO2ARAG', {nombre: 'Ramiro II de Aragón', sobrenombre: 'el Monje', dinastia: 'Jimena', reinos: [A], titulo: 'Rey', nac: 1087, nacAprox: true, muer: 1157, muerFecha: '1157-08-16', conyuges: ['INESPOITOUARAG'], aliases: ['Ramiro el Monje', 'Ramiro the Monk'],
  gobiernos: [gov(A, 1134, 1137, 'Rey', 'reinado', 'En noviembre de 1137 entregó el gobierno a Ramón Berenguer IV, pero conservó el título de rey hasta su muerte.', 'In November 1137 he handed the government to Ramon Berenguer IV, but kept the title of king until his death.')]},
  ['Ramiro II of Aragon', 'King of Aragon', 'the Monk'], {'birth death': 'RA', gov: 'RAG', 'spouse:INESPOITOUARAG': 'IN'},
  'El rey monje de Aragón. Dejó la Iglesia para dar un heredero al reino, casó a su hija Petronila con el conde de Barcelona y volvió al claustro.',
  'The monk king of Aragon. He left the Church to give the kingdom an heir, betrothed his daughter Petronilla to the Count of Barcelona and went back to the cloister.',
  [['De obispo a rey', 'From bishop to king',
   'Hijo de Sancho Ramírez y de Felicia de Roucy, entró de niño en el monasterio de Saint-Pons de Thomières. Era obispo electo de Barbastro cuando su hermano Alfonso el Batallador murió sin hijos en septiembre de 1134 y dejó el reino a las órdenes militares. Los nobles aragoneses no aceptaron el testamento y proclamaron rey a Ramiro; los navarros eligieron a García Ramírez.',
   'A son of Sancho Ramírez and Felicia of Roucy, he entered the monastery of Saint-Pons de Thomières as a child. He was bishop-elect of Barbastro when his brother Alfonso the Battler died childless in September 1134 and left the kingdom to the military orders. The Aragonese nobles rejected the will and proclaimed Ramiro king; the Navarrese chose García Ramírez.'],
  ['Tres años de reinado', 'Three years of rule',
   'En 1135 se casó con Inés de Poitou, y en agosto de 1136 nació Petronila de Aragón. Una revuelta de nobles, reprimida con dureza, dio origen a la leyenda de la campana de Huesca. En 1137 entregó su hija y el gobierno a Ramón Berenguer IV de Barcelona y se retiró a San Pedro el Viejo de Huesca, donde murió el 16 de agosto de 1157.',
   'In 1135 he married Agnes of Poitou, and Petronilla of Aragon was born in August 1136. A noble revolt, harshly put down, gave rise to the legend of the bell of Huesca. In 1137 he handed his daughter and the government to Ramon Berenguer IV of Barcelona and retired to San Pedro el Viejo in Huesca, where he died on 16 August 1157.']]);

person('INESPOITOUARAG', {nombre: 'Inés de Poitou', dinastia: 'Poitiers', reinos: [A], titulo: 'Reina consorte', nac: 1103, nacAprox: true, muer: 1160, muerAprox: true, conyuges: ['RAMIRO2ARAG'], aliases: ['Inés de Aquitania', 'Agnès de Poitou', 'Agnes of Aquitaine']},
  ['Agnes of Poitou', 'Queen consort of Aragon'], {'birth death spouse:RAMIRO2ARAG': 'IN'},
  'Hija del duque trovador Guillermo IX de Aquitania y esposa de Ramiro II de Aragón. El matrimonio duró lo justo para que naciera Petronila.',
  'A daughter of the troubadour duke William IX of Aquitaine and the wife of Ramiro II of Aragon. The marriage lasted just long enough for Petronilla to be born.',
  [['Una boda para tener heredero', 'A marriage for an heir',
   'Hija de Guillermo IX de Aquitania y de Felipa de Tolosa, era viuda del vizconde Aimerico de Thouars y ya había tenido hijos cuando se casó en Jaca con Ramiro II de Aragón, a finales de 1135. Tras el nacimiento de Petronila de Aragón, en 1136, los esposos se separaron y ella volvió a Francia. Murió un 8 de marzo, no más tarde de 1160.',
   'A daughter of William IX of Aquitaine and Philippa of Toulouse, she was the widow of Viscount Aimery of Thouars and already had children when she married Ramiro II of Aragon in Jaca at the end of 1135. After Petronilla of Aragon was born in 1136 the couple separated and she returned to France. She died on an 8 March, no later than 1160.']]);

person('BERENGUERRAMONPROV', {nombre: 'Berenguer Ramón I de Provenza', dinastia: B, reinos: [PV], titulo: 'Conde', nac: 1114, nacAprox: true, muer: 1144, padre: 'RAMONBERENGUER3BAR', madre: 'DULCEPROVENZA', aliases: ['Berenguer Ramon I de Provença', 'Bérenger-Raymond de Provence'],
  gobiernos: [prov(1131, 1144, 'Recibió Provenza en el testamento de su padre; murió en un combate naval en Melgueil.', 'He received Provence under his father’s will; he died in a sea fight at Melgueil.')]},
  ['Berenguer Ramon I of Provence', 'Count of Provence'], {'birth death gov father mother': 'BRP'},
  'Segundo hijo de Ramón Berenguer III de Barcelona y de Dulce de Provenza. Inició la rama provenzal de la casa de Barcelona.',
  'The second son of Ramon Berenguer III of Barcelona and Douce of Provence. He began the Provençal branch of the house of Barcelona.',
  [['El condado de su madre', 'His mother’s county',
   'Heredó en 1131 Provenza y las tierras de Dulce de Provenza en Gévaudan, Rodez y Carlat, mientras su hermano Ramón Berenguer IV de Barcelona recibía los condados catalanes. Se casó con Beatriz, heredera de Melgueil. Murió en marzo de 1144 en ese puerto, en un combate con naves genovesas, y dejó un hijo menor, Ramón Berenguer II de Provenza.',
   'In 1131 he inherited Provence and the lands of Douce of Provence in Gévaudan, Rodez and Carlat, while his brother Ramon Berenguer IV of Barcelona received the Catalan counties. He married Beatrice, heiress of Melgueil. He died in March 1144 at that port, in a fight with Genoese ships, and left a young son, Ramon Berenguer II of Provence.']]);

person('RAMONBERENGUER2PROV', {nombre: 'Ramón Berenguer II de Provenza', dinastia: B, reinos: [PV], titulo: 'Conde', nac: 1140, nacAprox: true, muer: 1166, padre: 'BERENGUERRAMONPROV', aliases: ['Raymond-Bérenger II de Provence'],
  gobiernos: [prov(1144, 1166, 'Menor de edad bajo la protección de su tío Ramón Berenguer IV de Barcelona; murió en el sitio de Niza.', 'A minor under the protection of his uncle Ramon Berenguer IV of Barcelona; he died at the siege of Nice.')]},
  ['Ramon Berenguer II of Provence', 'Count of Provence'], {'birth death gov father': 'RBP'},
  'Conde de Provenza desde niño. Su tío, el conde de Barcelona, defendió su herencia frente a la casa de Baux; murió ante Niza sin hijos varones.',
  'Count of Provence from childhood. His uncle, the Count of Barcelona, defended his inheritance against the house of Baux; he died before Nice without sons.',
  [['Un conde bajo tutela', 'A count under guardianship',
   'Hijo de Berenguer Ramón I de Provenza, heredó en 1144 con unos cuatro años. Ramón Berenguer IV de Barcelona gobernó por él y se tituló marqués de Provenza. Se casó con Riquilda de Polonia, viuda de Alfonso VII y pariente del emperador Federico Barbarroja, que reconoció los derechos de la casa de Barcelona sobre Provenza. Murió en 1166 en el sitio de Niza. Solo dejó una hija, y Provenza pasó a su primo Alfonso II de Aragón.',
   'A son of Berenguer Ramon I of Provence, he inherited in 1144 at about the age of four. Ramon Berenguer IV of Barcelona governed for him and styled himself marquis of Provence. He married Richeza of Poland, widow of Alfonso VII and a relative of Emperor Frederick Barbarossa, who recognised the rights of the house of Barcelona over Provence. He died in 1166 at the siege of Nice. He left only a daughter, and Provence passed to his cousin Alfonso II of Aragon.']]);

person('RAMONBERENGUER3PROV', {nombre: 'Ramón Berenguer III de Provenza', dinastia: B, reinos: [PV], titulo: 'Conde', nac: 1159, nacAprox: true, muer: 1181, muerFecha: '1181-04-05', padre: 'RAMONBERENGUER4BAR', madre: 'PETRONILAARAG', aliases: ['Pedro de Barcelona', 'Pedro I de Cerdaña', 'Raymond-Bérenger III de Provence'],
  gobiernos: [prov(1168, 1181, 'Conde por cesión de su hermano Alfonso II de Aragón; la Real Academia de la Historia lo numera como IV de Provenza.', 'Count by grant of his brother Alfonso II of Aragon; the Real Academia de la Historia numbers him IV of Provence.')]},
  ['Ramon Berenguer III of Provence', 'Count of Provence'], {'birth death father mother gov': 'PP'},
  'Hijo de Ramón Berenguer IV de Barcelona y de Petronila. Se llamaba Pedro y cambió de nombre al recibir Provenza de su hermano, el rey de Aragón. Murió asesinado.',
  'A son of Ramon Berenguer IV of Barcelona and Petronilla. He was called Peter and changed his name when his brother, the king of Aragon, gave him Provence. He was murdered.',
  [['El conde que cambió de nombre', 'The count who changed his name',
   'Heredó Cerdaña de su padre, Ramón Berenguer IV de Barcelona. En 1168 su hermano Alfonso II de Aragón le cedió el gobierno de Provenza, y él dejó el nombre de Pedro para continuar la serie de los condes. Combatió con el rey a Raimundo V de Tolosa. El 5 de abril de 1181 lo asesinaron cerca de Montpellier. Le sucedió su hermano Sancho de Provenza.',
   'He inherited Cerdanya from his father, Ramon Berenguer IV of Barcelona. In 1168 his brother Alfonso II of Aragon granted him the government of Provence, and he gave up the name Peter to continue the line of the counts. With the king he fought Raymond V of Toulouse. On 5 April 1181 he was murdered near Montpellier. His brother Sancho of Provence succeeded him.']]);

person('SANCHOPROV', {nombre: 'Sancho de Provenza', dinastia: B, reinos: [PV, A], titulo: 'Conde', muer: 1223, muerAprox: true, padre: 'RAMONBERENGUER4BAR', madre: 'PETRONILAARAG', aliases: ['Sancho de Aragón, conde de Provenza', 'Sancho de Cerdaña'],
  gobiernos: [prov(1181, 1185, 'Nombrado por su hermano Alfonso II de Aragón, que lo depuso en 1185 por pactar con Tolosa.', 'Appointed by his brother Alfonso II of Aragon, who deposed him in 1185 for treating with Toulouse.')]},
  ['Sancho of Provence', 'Count of Provence, Cerdanya and Roussillon'], {'death father mother gov': 'SP'},
  'Hijo menor de Ramón Berenguer IV de Barcelona y de Petronila. Fue conde de Provenza y, ya anciano, procurador de Aragón durante la minoría de Jaime I.',
  'The youngest son of Ramon Berenguer IV of Barcelona and Petronilla. He was Count of Provence and, in old age, procurator of Aragon during the minority of James I.',
  [['Provenza y la procuración', 'Provence and the regency',
   'Su hermano Alfonso II de Aragón le dio Provenza en 1181, tras el asesinato de Ramón Berenguer III de Provenza, y se la quitó en 1185 porque había firmado un tratado con Tolosa. Conservó Rosellón y Cerdaña. Luchó en Las Navas de Tolosa en 1212 con su sobrino Pedro II de Aragón. De 1214 a 1218 fue procurador general durante la infancia de Jaime I de Aragón. La Real Academia de la Historia da 1223 como año de su muerte y Medieval Lands 1226.',
   'His brother Alfonso II of Aragon gave him Provence in 1181, after the murder of Ramon Berenguer III of Provence, and took it back in 1185 because he had signed a treaty with Toulouse. He kept Roussillon and Cerdanya. He fought at Las Navas de Tolosa in 1212 with his nephew Peter II of Aragon. From 1214 to 1218 he was procurator general during the childhood of James I of Aragon. The Real Academia de la Historia gives 1223 as the year of his death and Medieval Lands 1226.']]);

person('GARSENDASABRAN', {nombre: 'Garsenda de Sabran', dinastia: 'Sabran', reinos: [PV], titulo: 'Condesa consorte', aliases: ['Garsenda de Forcalquier', 'Garsenda de Proensa']},
  ['Garsenda of Sabran', 'Countess of Forcalquier and countess consort of Provence'], {},
  'Heredera de Forcalquier y esposa de Alfonso II de Provenza. Transmitió el condado a su hijo Ramón Berenguer IV de Provenza y acabó sus días como monja.',
  'The heiress of Forcalquier and the wife of Alfonso II of Provence. She passed the county to her son Ramon Berenguer IV of Provence and ended her days as a nun.',
  [['La unión de Provenza y Forcalquier', 'Uniting Provence and Forcalquier',
   'Hija de Rainon de Sabran y nieta del conde Guillermo de Forcalquier, se casó en Aix en julio de 1193 con Alfonso II de Provenza, y con ella Forcalquier volvió a unirse a Provenza. Viuda desde 1209, el 30 de noviembre de ese año cedió sus derechos a su hijo Ramón Berenguer IV de Provenza. En 1222 era monja en La Celle.',
   'A daughter of Rainon of Sabran and granddaughter of Count William of Forcalquier, she married Alfonso II of Provence in Aix in July 1193, and through her Forcalquier was joined to Provence again. Widowed in 1209, on 30 November of that year she ceded her rights to her son Ramon Berenguer IV of Provence. In 1222 she was a nun at La Celle.']],
  {como: 'madre', hijos: {RAMONBERENGUER4PROV: 'GAR'}, esposos: {ALF2PROVENZA: 'GA'}});

person('DULCEARAGPORT', {nombre: 'Dulce de Aragón', dinastia: B, reinos: ['Portugal'], titulo: 'Reina consorte', nac: 1160, nacAprox: true, muer: 1198, muerFecha: '1198-09-01', padre: 'RAMONBERENGUER4BAR', madre: 'PETRONILAARAG', aliases: ['Dulce de Barcelona', 'Dulcia de Barcelona', 'Dulce de Aragão']},
  ['Dulce of Aragon', 'Queen consort of Portugal'], {birth: 'DPN', 'death father mother': 'DP'},
  'Hija de Ramón Berenguer IV de Barcelona y de Petronila, y reina de Portugal por su matrimonio con Sancho I. Fue la madre de Alfonso II.',
  'A daughter of Ramon Berenguer IV of Barcelona and Petronilla, and queen of Portugal through her marriage to Sancho I. She was the mother of Alfonso II.',
  [['Reina de Portugal', 'Queen of Portugal',
   'Hermana de Alfonso II de Aragón, se casó en 1174 con Sancho I de Portugal. Tuvo once hijos, entre ellos Alfonso II de Portugal, Pedro, que fue conde de Urgel, y Berenguela de Portugal, reina de Dinamarca. En 1192 dio fuero a la villa de Mortágua, uno de sus pocos actos conocidos como reina. Murió en Coímbra el 1 de septiembre de 1198.',
   'A sister of Alfonso II of Aragon, she married Sancho I of Portugal in 1174. She had eleven children, among them Afonso II of Portugal, Peter, who was Count of Urgell, and Berengaria of Portugal, Queen of Denmark. In 1192 she granted a charter to the town of Mortágua, one of her few known acts as queen. She died in Coimbra on 1 September 1198.']],
  {como: 'madre', hijos: {ALFONSO2PORT: 'DPH', BERENGPORTDEN: 'DPB'}, esposos: {SANCHO1PORT: 'DP'}});

person('PEDRORIBAGORZA', {nombre: 'Pedro de Aragón, conde de Ribagorza', dinastia: B, reinos: [A], titulo: 'Infante', nac: 1305, muer: 1381, muerFecha: '1381-11-04', padre: 'JAIME2AR', madre: 'BLANCANJ', conyuges: ['JUANAFOIXRIB'], aliases: ['Pedro de Ribagorza', 'Pere de Ribagorça', 'fray Pedro de Aragón']},
  ['Peter of Aragon, Count of Ribagorza', 'Infante of Aragon, Count of Ribagorza, Empúries and Prades'], {'birth death father mother': 'PR', 'spouse:JUANAFOIXRIB': 'JF'},
  'Hijo de Jaime II de Aragón, conde de Ribagorza, Ampurias y Prades. Sirvió a tres reyes como consejero y lugarteniente antes de hacerse franciscano.',
  'A son of James II of Aragon, Count of Ribagorza, Empúries and Prades. He served three kings as counsellor and lieutenant before becoming a Franciscan.',
  [['Consejero de tres reyes', 'Counsellor to three kings',
   'Hijo de Jaime II de Aragón y de Blanca de Anjou, recibió Ribagorza en 1322 y Ampurias en 1325; en 1341 cambió Ampurias por Prades. Fue procurador general durante la conquista de Cerdeña y consejero de su hermano Alfonso IV de Aragón y de su sobrino Pedro IV de Aragón. El cronista Ramón Muntaner lo tenía por uno de los señores más sutiles del mundo.',
   'A son of James II of Aragon and Blanche of Anjou, he received Ribagorza in 1322 and Empúries in 1325; in 1341 he exchanged Empúries for Prades. He was procurator general during the conquest of Sardinia and counsellor to his brother Alfonso IV of Aragon and his nephew Peter IV of Aragon. The chronicler Ramon Muntaner thought him one of the subtlest lords in the world.'],
  ['El hábito franciscano', 'The Franciscan habit',
   'Viudo de Juana de Foix, dejó sus títulos en 1358 y entró en la orden de San Francisco. Desde el convento siguió interviniendo en los asuntos de la Iglesia y de su familia: presentó al papa las quejas de su hija Leonor de Aragón, reina de Chipre, tras el asesinato de su marido. Murió en Pisa el 4 de noviembre de 1381.',
   'A widower of Joan of Foix, he gave up his titles in 1358 and entered the Franciscan order. From the convent he went on taking part in Church and family affairs: he presented to the pope the complaints of his daughter Eleanor of Aragon, Queen of Cyprus, after her husband’s murder. He died in Pisa on 4 November 1381.']],
  {como: 'padre', hijos: {LEONORARAGCYP: 'LE'}});

person('JUANAFOIXRIB', {nombre: 'Juana de Foix', dinastia: 'Foix', reinos: [A], titulo: 'Condesa consorte', muer: 1348, muerAprox: true, padre: 'GASTON1FOIX', conyuges: ['PEDRORIBAGORZA'], aliases: ['Juana de Foix, condesa de Ribagorza', 'Jeanne de Foix']},
  ['Joan of Foix', 'Countess consort of Ribagorza'], {'death father spouse:PEDRORIBAGORZA': 'JF'},
  'Hija de Gastón I de Foix y esposa de Pedro de Aragón, conde de Ribagorza. Fue la madre de Leonor de Aragón, reina de Chipre.',
  'A daughter of Gaston I of Foix and the wife of Peter of Aragon, Count of Ribagorza. She was the mother of Eleanor of Aragon, Queen of Cyprus.',
  [['De Foix a Aragón', 'From Foix to Aragon',
   'Hija de Gastón I de Foix y de Juana de Artois, se casó en mayo de 1331 en Castellón de Ampurias con el infante Pedro, hijo de Jaime II de Aragón. Fue madre de Alfonso de Aragón, primer duque de Gandía, y de Leonor de Aragón, reina de Chipre. Había muerto antes del 9 de mayo de 1348, cuando Pedro IV de Aragón envió su pésame al viudo.',
   'A daughter of Gaston I of Foix and Joan of Artois, she married Infante Peter, a son of James II of Aragon, at Castelló d’Empúries in May 1331. She was the mother of Alfonso of Aragon, first Duke of Gandía, and of Eleanor of Aragon, Queen of Cyprus. She had died before 9 May 1348, when Peter IV of Aragon sent his condolences to the widower.']],
  {como: 'madre', hijos: {LEONORARAGCYP: 'LE JF'}});

person('CONSTANZAARAGSIC', {nombre: 'Constanza de Aragón, reina de Sicilia', dinastia: B, reinos: ['Trinacria'], titulo: 'Reina consorte', nac: 1340, nacAprox: true, muer: 1363, padre: 'PEDRO4ARAG', madre: 'MARIANAVARRA', aliases: ['Constanza de Aragón y Navarra', 'Costanza d’Aragona']},
  ['Constance of Aragon, Queen of Sicily', 'Queen consort of Sicily'], {'birth death father mother': 'CO'},
  'Hija mayor de Pedro IV de Aragón y primera esposa de Federico III de Sicilia. Murió al nacer su única hija, la reina María de Sicilia.',
  'The eldest daughter of Peter IV of Aragon and the first wife of Frederick III of Sicily. She died when her only child, Queen Mary of Sicily, was born.',
  [['Heredera discutida y reina', 'Disputed heiress and queen',
   'Hija de Pedro IV de Aragón y de María de Navarra, su padre quiso nombrarla heredera en 1347, cuando no tenía hijos varones, y la nobleza se opuso. En 1361 se casó en Catania con Federico III de Sicilia, con lo que Aragón ganaba influencia en la isla. Murió en 1363, el año en que nació su hija María de Sicilia. Por ese matrimonio reclamó Pedro IV más tarde la corona siciliana.',
   'A daughter of Peter IV of Aragon and Maria of Navarre, she was put forward as heiress by her father in 1347, when he had no sons, and the nobility opposed it. In 1361 she married Frederick III of Sicily in Catania, which gave Aragon influence on the island. She died in 1363, the year her daughter Mary of Sicily was born. The marriage was one of the grounds on which Peter IV later claimed the Sicilian crown.']],
  {como: 'madre', hijos: {MARIA1SIC: 'COM'}, esposos: {FEDERICO3SIC: 'CO'}});

person('ISABELARAGURGEL', {nombre: 'Isabel de Aragón, condesa de Urgel', dinastia: B, reinos: ['Urgel'], titulo: 'Condesa consorte', nac: 1377, nacAprox: true, muer: 1424, muerFecha: '1424-11-07', padre: 'PEDRO4ARAG', madre: 'SIBILAFORTIA', aliases: ['Isabel de Aragón y Fortiá', 'Isabel d’Aragó i Fortià']},
  ['Isabella of Aragon, Countess of Urgell', 'Countess consort of Urgell'], {'birth death': 'IS', 'father mother': 'ISP'},
  'Hija menor de Pedro IV de Aragón y esposa de Jaime II de Urgel, el pretendiente vencido tras el Compromiso de Caspe. Negoció la rendición de Balaguer.',
  'The youngest daughter of Peter IV of Aragon and the wife of James II of Urgell, the claimant defeated after the Compromise of Caspe. She negotiated the surrender of Balaguer.',
  [['La condesa de Balaguer', 'The countess of Balaguer',
   'Hija de Pedro IV de Aragón y de su cuarta esposa, Sibila de Fortiá, se casó en Valencia el 29 de julio de 1407 con Jaime II de Urgel. Tras el Compromiso de Caspe su marido se rebeló contra Fernando I de Aragón. En 1413, con Balaguer sitiada, Isabel, embarazada, salió a pactar la entrega. Los bienes del matrimonio fueron confiscados. Murió en Alcolea de Cinca el 7 de noviembre de 1424. Su hija Isabel de Urgel se casó con el infante Pedro de Portugal.',
   'A daughter of Peter IV of Aragon and his fourth wife, Sibila of Fortià, she married James II of Urgell in Valencia on 29 July 1407. After the Compromise of Caspe her husband rebelled against Ferdinand I of Aragon. In 1413, with Balaguer under siege, Isabella, who was pregnant, went out to negotiate the surrender. The couple’s property was confiscated. She died at Alcolea de Cinca on 7 November 1424. Her daughter Isabella of Urgell married Infante Peter of Portugal.']],
  {como: 'madre', hijos: {ISABURG: 'IS'}, esposos: {JAIME2URGEL: 'IS'}});

// Alfonso II inherited Barcelona in 1162, two years before his mother ceded Aragon to him.
change('ALF2AR', {gobiernos: [
  {territorio: A, desde: 1164, hasta: 1196, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo'},
  conde(1162, 1196, 'Heredó de su padre los condados catalanes en 1162; su madre le cedió Aragón en 1164.', 'He inherited the Catalan counties from his father in 1162; his mother ceded Aragon to him in 1164.')]}, {'gov:1': 'A2G'});
change('LEONORSIC', {padre: 'PEDRO2SIC', madre: 'ISABELCARINTIA'}, {'father mother': 'LS'});
// 1329 would make her eleven when Constance was born (1340): the Real Academia de la Historia gives 1326.
change('MARIANAVARRA', {nac: 1326}, {birth: 'MN'});
export const {PEOPLE, LINKS} = result();
