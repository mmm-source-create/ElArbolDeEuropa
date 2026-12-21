// Lote 991 · The first Piasts, from Mieszko I to Bolesław III, and Bolesław IV the Curly.
// Before this batch the Piast tree began with Bolesław III (born 1086). Each record cites the specific
// MedLands entry (fmg.ac, Poland, chapter 1 A–B), which reproduces the chronicle and necrology passages.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote991/spec.mjs
const PL = 'https://fmg.ac/Projects/MedLands/POLAND.htm';
const SRC = locator => [{title: 'Foundation for Medieval Genealogy · MedLands, Poland', url: PL, locator, locatorEn: locator}];
export const LOTE = {carpeta: '991-piastas-fundadores', titulo: 'Los primeros Piastas: de Miecislao I a Boleslao III', grupoFuentes: 'Piastas: los príncipes y reyes de Polonia (963–1138)', revisado: '2026-12-21'};

const pr = (desde, hasta, nota) => ({territorio: 'Polonia', desde, hasta, titulo: 'Príncipe', clase: 'principado', condicion: 'efectivo', ...(nota ? {nota} : {})});
const rey = (desde, hasta, nota) => ({territorio: 'Polonia', desde, hasta, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo', ...(nota ? {nota} : {})});

// [id, persona, english {name, role, nickname?}, locators {birth?, death?, father?, mother?, spouses?, govs?}, resumen, summary, parts]
const L = {
 M1: 'MIESZKO ([920/30]-25 May 992), son of ZIEMOMYSŁ; cited in 963 as MIESZKO I Prince of Poland by Widukind of Corvey; m ([965/66]) DOBRAVA of Bohemia, daughter of BOLESLAV I Duke of the Bohemians; baptised at Easter 966.',
 DO: 'DOBRAVA [Dobroslawa] of Bohemia, daughter of BOLESLAV I "der Grausame" Duke of the Bohemians ([940/45]-977); m ([965/66]) MIESZKO I; the Chronica Boemorum records her death in 977.',
 B1: 'BOLESŁAW, son of MIESZKO I Prince of Poland & his wife Dobrava of Bohemia ([967]-17 Jun 1025); succeeded his father in 992 as BOLESŁAW I "Chrobry/the Brave" Prince of Poland; crowned King of Poland; necrology of Lüneburg: death "17 Jun".',
 EM: 'm (987) EMNILDA, daughter of DOBROMIR [ruler of Lausitz and the lands of the Milseni] (-1017); Thietmar names "Emnilde a daughter of the venerable lord Dobromir" as wife of Boleslaw.',
 M2: 'MIESZKO LAMBERT, son of BOŁESLAW I "Chrobry" & his wife Emnilda (990-10 May 1034); succeeded his father in 1025 as MIESZKO II King of Poland; defeated in 1030 and forced to send his crown to Germany; necrology of Merseburg: death "10 May".',
 RI: 'm ([1013]) RICHEZA, daughter of EZZO Pfalzgraf of Lotharingia & his wife Mathilde of Germany (-21 Mar 1063, bur Köln St Maria ad gradus); mother of Kazimierz; fled to a western monastery in the civil war.',
 C1: 'KAZIMIERZ KAROL (25 Jul 1016-19 Mar 1058), son of Mieszko II and Richeza; succeeded in 1039 as KAZIMIERZ I "Odnowiciel/the Renewer" Prince of Poland; m (1043) DOBRONEGA MARIA of Kiev.',
 DB: 'm (1043) DOBRONEGA MARIA Vladimirovna of Kiev, daughter of VLADIMIR I Grand Prince of Kiev (before 1012-1087); Annales Capituli Cracoviensis: death in 1087 of "Dobronega uxor Kazimir".',
 B2: 'BOLESŁAW ([1043]-1082), son of Kazimierz I and Dobronega; succeeded in 1058 as BOLESŁAW II "Szczodry" Prince of Poland; coronation recorded in 1077; murdered the Bishop of Krakow in 1079, was deposed and expelled; death in 1082.',
 W1: 'WŁADYSŁAW HERMAN, son of KAZIMIERZ I & his wife Dobronega Maria of Kiev ([1043]-4 Jun 1102); succeeded in 1080 as WŁADYSŁAW I Prince of Poland; m firstly ([1080]) JUDITH of Bohemia; son BOLESŁAW (20 Aug [1086]).',
 JU: 'm firstly ([1080]) JUDITH of Bohemia, daughter of VRATISLAV II Duke of the Bohemians & his second wife Adelheid of Hungary ([1056/58]-25 Dec 1086); died from the effects of childbirth; mother of Bolesław III.',
 B3: 'BOLESŁAW, son of WŁADYSŁAW I HERMAN Prince of Poland & his wife Judith of Bohemia (20 Aug [1086]-28 Oct 1138); succeeded his father in 1102 as BOLESŁAW III.',
 B4: 'BOLESŁAW ([1122]-5 Jan 1173), son of Bolesław III and his second wife; his father granted him "Coyaviam et Mazoviam"; succeeded in 1138 as BOLESŁAW IV Prince of Mazovia and Kujavia; Prince of Krakow 1146; death in 1173 of "Bolezlaus Crispus dux Cracoviensis".',
};

const raw = [
 ['MIESZKO1POL', {nombre: 'Miecislao I de Polonia', titulo: 'Duque', nac: 930, nacAprox: true, muer: 992, muerFecha: '0992-05-25', conyuges: ['DOBRAVAPOL'], aliases: ['Mieszko I', 'Miecislao I', 'Mieszko I of Poland'], gobiernos: [pr(963, 992, 'Primera mención como príncipe de Polonia en 963 (Widukind de Corvey); gobierna hasta su muerte el 25 de mayo de 992.')]},
  {name: 'Mieszko I of Poland', role: 'Prince of Poland'}, {death: L.M1, spouses: L.M1, govs: L.M1},
  'Primer gobernante histórico de Polonia y fundador de la dinastía Piast en las fuentes. Su bautismo en 966, tras casarse con Dobrava de Bohemia, inició la cristianización del país.',
  'The first historical ruler of Poland and, in the sources, the founder of the Piast dynasty. His baptism in 966, after his marriage to Doubravka of Bohemia, began the Christianisation of the country.',
  [['Del linaje legendario al príncipe histórico', 'From legendary lineage to historical prince',
   'Las crónicas polacas hacen descender la casa de un legendario Piast, de quien toma nombre la dinastía, y presentan a Miecislao como hijo de Ziemomysł. La primera noticia segura procede de Widukind de Corvey, que en 963 lo menciona como príncipe derrotado por los eslavos que dirigía Wichmann. La tradición sitúa su nacimiento entre 920 y 930, pero no consta la fecha.',
   'The Polish chronicles trace the house back to a legendary Piast, after whom the dynasty is named, and present Mieszko as the son of Ziemomysł. The first secure record comes from Widukind of Corvey, who in 963 mentions him as a prince defeated by the Slavs led by Wichmann. Tradition places his birth between 920 and 930, but the date is unknown.'],
  ['Bautismo, alianzas y expansión', 'Baptism, alliances and expansion',
   'En 965 se alió con Boleslao I de Bohemia y se casó con su hija Dobrava de Bohemia; en la Pascua de 966 recibió el bautismo y en 967 se fundó el obispado misionero de Poznań. Derrotó al margrave Hodo en Cedynia en 972, conquistó Cracovia y Silesia a los bohemios y hacia 990 puso su país bajo la protección de la Santa Sede. Murió el 25 de mayo de 992 y le sucedió su hijo Boleslao I de Polonia.',
   'In 965 he allied with Boleslaus I of Bohemia and married his daughter Doubravka of Bohemia; he was baptised at Easter 966, and the missionary bishopric of Poznań was founded in 967. He defeated Margrave Hodo at Cedynia in 972, took Kraków and Silesia from the Bohemians and around 990 placed his country under the protection of the Holy See. He died on 25 May 992 and was succeeded by his son Bolesław I of Poland.']]],
 ['DOBRAVAPOL', {nombre: 'Dobrava de Bohemia', dinastia: 'Přemysl', titulo: 'Consorte', nac: 940, nacAprox: true, muer: 977, conyuges: ['MIESZKO1POL'], aliases: ['Dobrawa', 'Dubravka', 'Doubravka of Bohemia'], gobiernos: []},
  {name: 'Doubravka of Bohemia', role: 'Duchess consort of Poland'}, {spouses: L.DO},
  'Princesa bohemia de la casa de los Přemyslidas y esposa de Miecislao I. Su matrimonio selló la alianza entre Bohemia y Polonia y precedió al bautismo del príncipe en 966.',
  'A Bohemian princess of the Přemyslid house and the wife of Mieszko I. Her marriage sealed the alliance between Bohemia and Poland and preceded the prince’s baptism in 966.',
  [['La alianza bohemia', 'The Bohemian alliance',
   'Hija del duque Boleslao I de Bohemia, se casó con Miecislao I hacia 965 para confirmar el acuerdo entre su padre y el príncipe polaco. Los anales de Kamenz y Tietmaro de Merseburgo recogen su nombre; el año de su nacimiento es una estimación.',
   'A daughter of Duke Boleslaus I of Bohemia, she married Mieszko I around 965 to confirm the agreement between her father and the Polish prince. The Kamenz annals and Thietmar of Merseburg record her name; her year of birth is an estimate.'],
  ['La conversión de Polonia', 'The conversion of Poland',
   'Las crónicas le atribuyen un papel decisivo en el bautismo de Miecislao en 966 y en la cristianización del país. Fue madre de Boleslao I de Polonia. La crónica de Cosmas de Praga sitúa su muerte en 977.',
   'The chronicles credit her with a decisive role in Mieszko’s baptism in 966 and in the Christianisation of the country. She was the mother of Bolesław I of Poland. The chronicle of Cosmas of Prague places her death in 977.']]],
 ['BOLESLAO1POL', {nombre: 'Boleslao I de Polonia', titulo: 'Rey', nac: 967, nacAprox: true, muer: 1025, muerFecha: '1025-06-17', padre: 'MIESZKO1POL', madre: 'DOBRAVAPOL', conyuges: ['EMNILDAPOL'], sobrenombre: 'el Bravo', aliases: ['Bolesław I Chrobry', 'Boleslao el Bravo', 'Bolesław I the Brave'], gobiernos: [pr(992, 1024), rey(1025, 1025, 'Coronado rey de Polonia poco antes de su muerte, el 17 de junio de 1025.')]},
  {name: 'Bolesław I of Poland', nickname: 'the Brave', role: 'King of Poland'}, {death: L.B1, father: L.B1, mother: L.B1, spouses: L.EM, govs: L.B1},
  'Hijo de Miecislao I, gobernó Polonia desde 992, obtuvo de Otón III la creación del arzobispado de Gniezno y se coronó rey en 1025, pocos meses antes de morir.',
  'The son of Mieszko I, he ruled Poland from 992, obtained from Otto III the creation of the archbishopric of Gniezno and was crowned king in 1025, a few months before his death.',
  [['Gniezno y la Iglesia polaca', 'Gniezno and the Polish Church',
   'Hijo de Miecislao I y Dobrava de Bohemia, pasó parte de su juventud como rehén en la corte imperial. Al suceder a su padre en 992 expulsó a su madrastra Oda y a sus medio hermanos. Rescató el cuerpo de san Adalberto, martirizado en Prusia en 997, y en el año 1000 recibió en Gniezno al emperador Otón III, que creó allí un arzobispado propio para Polonia.',
   'The son of Mieszko I and Doubravka of Bohemia, he spent part of his youth as a hostage at the imperial court. On succeeding his father in 992 he expelled his stepmother Oda and his half-brothers. He ransomed the body of Saint Adalbert, martyred in Prussia in 997, and in 1000 received Emperor Otto III at Gniezno, who created a separate archbishopric there for Poland.'],
  ['Guerras y corona', 'Wars and crown',
   'La guerra con Enrique II, entre 1002 y 1018, le dio Lusacia y lo llevó a ocupar Praga durante un tiempo. En 1018 intervino en Kiev en favor de su yerno Sviatopolk. Con Emnilda, hija del señor eslavo Dobromir, fue padre de Miecislao II de Polonia. Se coronó rey en 1025 y murió el 17 de junio de ese año.',
   'The war with Henry II, between 1002 and 1018, gave him Lusatia and led him to occupy Prague for a time. In 1018 he intervened in Kiev on behalf of his son-in-law Sviatopolk. With Emnilda, daughter of the Slav lord Dobromir, he was the father of Mieszko II of Poland. He was crowned king in 1025 and died on 17 June of that year.']]],
 ['EMNILDAPOL', {nombre: 'Emnilda de Lusacia', titulo: 'Consorte', muer: 1017, conyuges: ['BOLESLAO1POL'], aliases: ['Emnilda', 'Emnilda of Lusatia'], gobiernos: []},
  {name: 'Emnilda of Lusatia', role: 'Duchess consort of Poland'}, {spouses: L.EM},
  'Hija del señor eslavo Dobromir y esposa de Boleslao I el Bravo, fue madre de Miecislao II.',
  'The daughter of the Slav lord Dobromir and the wife of Bolesław I the Brave, she was the mother of Mieszko II.',
  [['Una alianza eslava', 'A Slav alliance',
   'Tietmaro de Merseburgo la llama hija del «venerable señor Dobromir», que gobernaba en Lusacia y en las tierras de los milcenos. Se casó con Boleslao I de Polonia hacia 987, después de que el príncipe repudiara a sus esposas anteriores.',
   'Thietmar of Merseburg calls her a daughter of the “venerable lord Dobromir”, who ruled in Lusatia and the lands of the Milceni. She married Bolesław I of Poland around 987, after the prince had repudiated his earlier wives.'],
  ['Madre del heredero', 'Mother of the heir',
   'De este matrimonio nacieron varias hijas y dos hijos, entre ellos Miecislao II de Polonia, nacido en 990. Murió en 1017; al año siguiente Boleslao se casó con Oda de Meissen.',
   'Several daughters and two sons were born of this marriage, among them Mieszko II of Poland, born in 990. She died in 1017; the following year Bolesław married Oda of Meissen.']]],
 ['MIESZKO2POL', {nombre: 'Miecislao II de Polonia', titulo: 'Rey', nac: 990, muer: 1034, muerFecha: '1034-05-10', padre: 'BOLESLAO1POL', madre: 'EMNILDAPOL', conyuges: ['RICHEZAPOL'], sobrenombre: 'Lamberto', aliases: ['Mieszko II Lambert', 'Miecislao II', 'Miecislao II Lamberto'], gobiernos: [rey(1025, 1031, 'Sucede a su padre en 1025; la coalición germano-rusa de 1030–1031 lo obliga a enviar la corona a Alemania.'), pr(1032, 1034, 'Recupera el gobierno sin título regio hasta su muerte, el 10 de mayo de 1034.')]},
  {name: 'Mieszko II of Poland', nickname: 'Lambert', role: 'King of Poland'}, {death: L.M2, father: L.M2, mother: L.M2, spouses: L.RI, govs: L.M2},
  'Hijo de Boleslao I el Bravo, reinó en Polonia desde 1025. Las derrotas de 1030 y 1031 le hicieron perder la corona y dejaron el país al borde de la desintegración.',
  'The son of Bolesław I the Brave, he reigned in Poland from 1025. The defeats of 1030 and 1031 cost him his crown and left the country on the brink of disintegration.',
  [['Heredero de un reino', 'Heir to a kingdom',
   'Nació en 990, hijo de Boleslao I de Polonia y Emnilda de Lusacia; recibió también el nombre de Lamberto. Hacia 1013 se casó con Riquilda de Lotaringia, sobrina del emperador Otón III. Sucedió a su padre en 1025.',
   'He was born in 990, the son of Bolesław I of Poland and Emnilda of Lusatia, and was also named Lambert. Around 1013 he married Richeza of Lotharingia, a niece of Emperor Otto III. He succeeded his father in 1025.'],
  ['La crisis del reino', 'The kingdom in crisis',
   'En 1030 asoló la marca oriental sajona, pero una coalición del Imperio y de la Rus lo derrotó, le arrebató territorios y lo forzó a entregar la corona. Polonia se repartió entre miembros de la dinastía y cayó en una guerra civil. Murió el 10 de mayo de 1034; su hijo Casimiro I de Polonia restauró después el Estado.',
   'In 1030 he ravaged the Saxon Eastern March, but a coalition of the Empire and Rus’ defeated him, took territory from him and forced him to give up the crown. Poland was divided among members of the dynasty and fell into civil war. He died on 10 May 1034; his son Casimir I of Poland later restored the state.']]],
 ['RICHEZAPOL', {nombre: 'Riquilda de Lotaringia', titulo: 'Consorte', muer: 1063, muerFecha: '1063-03-21', conyuges: ['MIESZKO2POL'], aliases: ['Richeza de Lotaringia', 'Rycheza', 'Richeza of Lotharingia'], gobiernos: []},
  {name: 'Richeza of Lotharingia', role: 'Queen consort of Poland'}, {death: L.RI, spouses: L.RI},
  'Hija del conde palatino Ezzo de Lotaringia y nieta del emperador Otón II, fue reina de Polonia como esposa de Miecislao II y madre de Casimiro el Restaurador.',
  'The daughter of Count Palatine Ezzo of Lotharingia and granddaughter of Emperor Otto II, she was queen of Poland as the wife of Mieszko II and the mother of Casimir the Restorer.',
  [['Una princesa del Imperio', 'A princess of the Empire',
   'Era la mayor de las hijas de Ezzo, conde palatino de Lotaringia, y de Matilde, hija de Otón II. Los anales de Kamenz fechan en 1013 su matrimonio con Miecislao II de Polonia, al que dio cuatro hijos, entre ellos Casimiro I de Polonia.',
   'She was the eldest daughter of Ezzo, Count Palatine of Lotharingia, and of Matilda, daughter of Otto II. The Kamenz annals date her marriage to Mieszko II of Poland to 1013; she bore him four children, among them Casimir I of Poland.'],
  ['Regreso a Lotaringia', 'Return to Lotharingia',
   'Cuando Polonia se hundió en la guerra civil se refugió en el Imperio, separada de su marido. En 1051 el emperador Enrique III confirmó sus donaciones al monasterio familiar de Brauweiler, donde aún se la llamaba «antigua reina de Polonia». Murió el 21 de marzo de 1063 y fue enterrada en Colonia.',
   'When Poland sank into civil war she took refuge in the Empire, separated from her husband. In 1051 Emperor Henry III confirmed her gifts to the family monastery of Brauweiler, where she was still called “former queen of Poland”. She died on 21 March 1063 and was buried in Cologne.']]],
 ['CASIMIRO1POL', {nombre: 'Casimiro I de Polonia', titulo: 'Duque', nac: 1016, nacFecha: '1016-07-25', muer: 1058, muerFecha: '1058-03-19', padre: 'MIESZKO2POL', madre: 'RICHEZAPOL', conyuges: ['DOBRONIEGAPOL'], sobrenombre: 'el Restaurador', aliases: ['Kazimierz I Odnowiciel', 'Casimiro el Restaurador', 'Casimir I the Restorer'], gobiernos: [pr(1039, 1058, 'Vuelve a Polonia en 1039 con apoyo alemán y gobierna hasta su muerte, el 19 de marzo de 1058.')]},
  {name: 'Casimir I of Poland', nickname: 'the Restorer', role: 'Prince of Poland'}, {birth: L.C1, death: L.C1, father: L.C1, mother: L.C1, spouses: L.DB, govs: L.C1},
  'Hijo de Miecislao II, regresó en 1039 a un país devastado por la guerra civil y reconstruyó el Estado polaco, por lo que se le llama el Restaurador.',
  'The son of Mieszko II, he returned in 1039 to a country devastated by civil war and rebuilt the Polish state, which earned him the name of the Restorer.',
  [['Del monasterio al trono', 'From the cloister to the throne',
   'Nació el 25 de julio de 1016, hijo de Miecislao II de Polonia y Riquilda de Lotaringia. Tras la crisis de la década de 1030 salió del país y llegó a tomar los hábitos, pero el papa lo dispensó de sus votos para que recuperase Polonia. Con ayuda alemana volvió en 1039.',
   'He was born on 25 July 1016, the son of Mieszko II of Poland and Richeza of Lotharingia. After the crisis of the 1030s he left the country and even became a monk, but the pope released him from his vows so that he could recover Poland. He returned in 1039 with German help.'],
  ['La reconstrucción', 'The rebuilding',
   'Reunificó las tierras polacas y trasladó el centro del poder a Cracovia. En 1043 se casó con María Dobroniega de Kiev, hija del gran príncipe Vladimiro, lo que selló la alianza con la Rus. Murió el 19 de marzo de 1058; le sucedieron sus hijos Boleslao II de Polonia y Ladislao Herman.',
   'He reunited the Polish lands and moved the centre of power to Kraków. In 1043 he married Maria Dobroniega of Kiev, daughter of Grand Prince Vladimir, which sealed the alliance with Rus’. He died on 19 March 1058 and was succeeded by his sons Bolesław II of Poland and Władysław Herman.']]],
 ['DOBRONIEGAPOL', {nombre: 'María Dobroniega de Kiev', dinastia: 'Rurikida', titulo: 'Consorte', nac: 1011, nacAprox: true, muer: 1087, conyuges: ['CASIMIRO1POL'], aliases: ['Dobroniega', 'Maria Dobroniega of Kiev'], gobiernos: []},
  {name: 'Maria Dobroniega of Kiev', role: 'Duchess consort of Poland'}, {spouses: L.DB},
  'Princesa rurikida, hija de Vladimiro el Grande de Kiev, y esposa de Casimiro I el Restaurador, con quien selló en 1043 la alianza entre Polonia y la Rus.',
  'A Rurikid princess, daughter of Vladimir the Great of Kiev, and the wife of Casimir I the Restorer, with whom she sealed the alliance between Poland and Rus’ in 1043.',
  [['Una hija de Vladimiro', 'A daughter of Vladimir',
   'Era hija ilegítima de Vladimiro I, gran príncipe de Kiev, y hermana de Yaroslav el Sabio. Nació antes de 1012. La Crónica de Néstor registra en 1043 su boda con Casimiro I de Polonia, aunque sin dar su nombre.',
   'She was an illegitimate daughter of Vladimir I, Grand Prince of Kiev, and a sister of Yaroslav the Wise. She was born before 1012. The Primary Chronicle records her marriage to Casimir I of Poland in 1043, though without naming her.'],
  ['Madre de dos príncipes', 'Mother of two princes',
   'Fue madre de Boleslao II de Polonia, de Ladislao Herman y de Svatava, que se casó con el duque Vratislao II de Bohemia. Los anales del cabildo de Cracovia anotan su muerte en 1087.',
   'She was the mother of Bolesław II of Poland, of Władysław Herman and of Svatava, who married Duke Vratislaus II of Bohemia. The annals of the Kraków chapter record her death in 1087.']]],
 ['BOLESLAO2POL', {nombre: 'Boleslao II de Polonia', titulo: 'Rey', nac: 1043, nacAprox: true, muer: 1082, padre: 'CASIMIRO1POL', madre: 'DOBRONIEGAPOL', sobrenombre: 'el Generoso', aliases: ['Bolesław II Szczodry', 'Boleslao el Generoso', 'Boleslao el Atrevido', 'Bolesław II the Bold'], gobiernos: [pr(1058, 1076), rey(1077, 1079, 'Los anales de Cracovia fechan su coronación en 1077; depuesto y desterrado en 1079 tras la muerte del obispo Estanislao.')]},
  {name: 'Bolesław II of Poland', nickname: 'the Bold', role: 'King of Poland'}, {father: L.B2, mother: L.B2, govs: L.B2},
  'Hijo de Casimiro el Restaurador, gobernó Polonia desde 1058 y recuperó el título real, pero la muerte del obispo Estanislao de Cracovia provocó su caída en 1079.',
  'The son of Casimir the Restorer, he ruled Poland from 1058 and restored the royal title, but the killing of Bishop Stanislaus of Kraków brought about his fall in 1079.',
  [['Un príncipe ambicioso', 'An ambitious prince',
   'Hijo mayor de Casimiro I de Polonia y María Dobroniega de Kiev, le sucedió en 1058. Intervino en los conflictos de Hungría, Bohemia y la Rus y se alineó con el papado frente al emperador. Los anales de Cracovia registran su coronación como rey en 1077.',
   'The eldest son of Casimir I of Poland and Maria Dobroniega of Kiev, he succeeded him in 1058. He intervened in the conflicts of Hungary, Bohemia and Rus’ and sided with the papacy against the emperor. The Kraków annals record his coronation as king in 1077.'],
  ['El obispo y el destierro', 'The bishop and exile',
   'En 1079 hizo matar al obispo Estanislao de Cracovia, más tarde canonizado. La reacción de los magnates lo depuso y lo obligó a huir a Hungría; el gobierno pasó a su hermano Ladislao Herman. Murió en el destierro en 1082.',
   'In 1079 he had Bishop Stanislaus of Kraków, later canonised, put to death. The reaction of the magnates deposed him and forced him to flee to Hungary; power passed to his brother Władysław Herman. He died in exile in 1082.']]],
 ['WLADYSLAW1POL', {nombre: 'Ladislao I Herman de Polonia', titulo: 'Duque', nac: 1043, nacAprox: true, muer: 1102, muerFecha: '1102-06-04', padre: 'CASIMIRO1POL', madre: 'DOBRONIEGAPOL', conyuges: ['JUDITBOHPOL'], aliases: ['Władysław I Herman', 'Ladislao Herman', 'Władysław Herman', 'Władysław I Herman of Poland'], gobiernos: [pr(1080, 1102, 'Sucede a su hermano depuesto y gobierna hasta su muerte, el 4 de junio de 1102.')]},
  {name: 'Władysław I Herman of Poland', role: 'Prince of Poland'}, {death: L.W1, father: L.W1, mother: L.W1, spouses: L.JU, govs: L.W1},
  'Hermano de Boleslao II, gobernó Polonia desde la caída de este hasta 1102 sin título real. Fue padre de Boleslao III el Bocatorcida.',
  'The brother of Bolesław II, he ruled Poland from his brother’s fall until 1102 without the royal title. He was the father of Bolesław III Wrymouth.',
  [['Sucesor de su hermano', 'His brother’s successor',
   'Hijo de Casimiro I de Polonia y María Dobroniega de Kiev, tomó el gobierno tras el destierro de Boleslao II de Polonia. Renunció a la corona y buscó el acuerdo con el Imperio y con Bohemia; se casó con Judit de Bohemia, hija del duque Vratislao II. Gran parte del poder efectivo lo ejerció el conde palatino Sieciech.',
   'The son of Casimir I of Poland and Maria Dobroniega of Kiev, he took power after the exile of Bolesław II of Poland. He gave up the crown and sought agreement with the Empire and with Bohemia; he married Judith of Bohemia, daughter of Duke Vratislaus II. Much of the effective power was exercised by the count palatine Sieciech.'],
  ['Dos herederos', 'Two heirs',
   'De Judit nació en 1086 Boleslao III de Polonia; antes había tenido un hijo ilegítimo, Zbigniew. Tras la muerte de Judit se casó con otra Judit, hermana del emperador Enrique IV y viuda del rey Salomón de Hungría. Repartió el país entre sus dos hijos poco antes de morir, el 4 de junio de 1102.',
   'Judith bore him Bolesław III Wrymouth in 1086; he had earlier had an illegitimate son, Zbigniew. After Judith’s death he married another Judith, sister of Emperor Henry IV and widow of King Solomon of Hungary. He divided the country between his two sons shortly before his death on 4 June 1102.']]],
 ['JUDITBOHPOL', {nombre: 'Judit de Bohemia', dinastia: 'Přemysl', titulo: 'Consorte', nac: 1057, nacAprox: true, muer: 1086, muerFecha: '1086-12-25', conyuges: ['WLADYSLAW1POL'], aliases: ['Judyta Czeska', 'Judith of Bohemia'], gobiernos: []},
  {name: 'Judith of Bohemia', role: 'Duchess consort of Poland'}, {death: L.JU, spouses: L.JU},
  'Hija del duque Vratislao II de Bohemia y esposa de Ladislao Herman, fue madre de Boleslao III el Bocatorcida.',
  'The daughter of Duke Vratislaus II of Bohemia and the wife of Władysław Herman, she was the mother of Bolesław III Wrymouth.',
  [['Una princesa přemyslida', 'A Přemyslid princess',
   'Hija de Vratislao II de Bohemia y de su segunda esposa, Adelaida de Hungría, nació hacia 1056–1058. Hacia 1080 se casó con Ladislao I Herman de Polonia, un enlace que acercó a polacos y bohemios tras años de enfrentamientos.',
   'The daughter of Vratislaus II of Bohemia and his second wife, Adelaide of Hungary, she was born around 1056–1058. Around 1080 she married Władysław I Herman of Poland, a match that brought Poles and Bohemians together after years of conflict.'],
  ['El heredero', 'The heir',
   'El 20 de agosto de 1086 dio a luz a Boleslao III de Polonia. Según la crónica polaco-silesia murió por las secuelas del parto; MedLands fecha su muerte el 25 de diciembre de 1086.',
   'On 20 August 1086 she gave birth to Bolesław III Wrymouth. According to the Polish-Silesian chronicle she died from the effects of childbirth; MedLands dates her death to 25 December 1086.']]],
 ['BOLESLAO4POL', {nombre: 'Boleslao IV de Polonia', titulo: 'Duque', nac: 1122, nacAprox: true, muer: 1173, muerFecha: '1173-01-05', padre: 'BOLESLAO3POL', madre: 'SALOMEABERG', sobrenombre: 'el Rizado', aliases: ['Bolesław IV Kędzierzawy', 'Boleslao el Rizado', 'Bolesław IV the Curly'],
   gobiernos: [{territorio: 'Mazovia', desde: 1138, hasta: 1173, titulo: 'Duque', clase: 'gobierno', condicion: 'efectivo', nota: 'Recibe Mazovia y Cuyavia en el reparto de 1138.'}, {territorio: 'Ducado de Cracovia', desde: 1146, hasta: 1173, titulo: 'Duque', clase: 'ducado', condicion: 'efectivo', nota: 'Príncipe principal en Cracovia tras expulsar a su medio hermano Ladislao II en 1146.'}]},
  {name: 'Bolesław IV of Poland', nickname: 'the Curly', role: 'Piast duke'}, {death: L.B4, father: L.B4, mother: L.B4, govs: L.B4},
  'Hijo de Boleslao III y Salomea de Berg, recibió Mazovia en el reparto de 1138 y desde 1146 fue el príncipe principal en Cracovia tras expulsar a su medio hermano Ladislao II.',
  'The son of Bolesław III and Salomea of Berg, he received Masovia in the settlement of 1138 and from 1146 was the senior prince in Kraków after expelling his half-brother Władysław II.',
  [['El reparto de 1138', 'The settlement of 1138',
   'Hijo mayor de Boleslao III de Polonia y Salomea de Berg, recibió Mazovia y Cuyavia en el reparto de su padre. En 1146 se unió a sus hermanos contra el primogénito Ladislao II de Polonia, lo expulsó del país y ocupó Cracovia. El rey Conrado III de Alemania intentó sin éxito restablecer al desterrado.',
   'The eldest son of Bolesław III Wrymouth and Salomea of Berg, he received Masovia and Kuyavia in his father’s settlement. In 1146 he joined his brothers against the eldest son, Władysław II of Poland, expelled him from the country and took Kraków. King Conrad III of Germany tried in vain to restore the exile.'],
  ['Frente a Barbarroja', 'Facing Barbarossa',
   'Se negó a pagar tributo al Imperio, y en 1157 el emperador Federico Barbarroja invadió Polonia y le obligó a someterse. Gobernó Cracovia hasta su muerte, el 5 de enero de 1173; su hermano Miecislao III de Polonia ocupó entonces la sede principal.',
   'He refused to pay tribute to the Empire, and in 1157 Emperor Frederick Barbarossa invaded Poland and forced him to submit. He ruled Kraków until his death on 5 January 1173; his brother Mieszko III of Poland then took the senior seat.']]],
];


// English for the government notes (notas-fechas.json).
const NOTES_EN = {
 'Primera mención como príncipe de Polonia en 963 (Widukind de Corvey); gobierna hasta su muerte el 25 de mayo de 992.': 'First recorded as prince of Poland in 963 (Widukind of Corvey); rules until his death on 25 May 992.',
 'Coronado rey de Polonia poco antes de su muerte, el 17 de junio de 1025.': 'Crowned king of Poland shortly before his death on 17 June 1025.',
 'Sucede a su padre en 1025; la coalición germano-rusa de 1030–1031 lo obliga a enviar la corona a Alemania.': 'Succeeds his father in 1025; the German–Rus’ coalition of 1030–1031 forces him to send the crown to Germany.',
 'Recupera el gobierno sin título regio hasta su muerte, el 10 de mayo de 1034.': 'Recovers power without the royal title until his death on 10 May 1034.',
 'Vuelve a Polonia en 1039 con apoyo alemán y gobierna hasta su muerte, el 19 de marzo de 1058.': 'Returns to Poland in 1039 with German support and rules until his death on 19 March 1058.',
 'Los anales de Cracovia fechan su coronación en 1077; depuesto y desterrado en 1079 tras la muerte del obispo Estanislao.': 'The Kraków annals date his coronation to 1077; deposed and exiled in 1079 after the killing of Bishop Stanislaus.',
 'Sucede a su hermano depuesto y gobierna hasta su muerte, el 4 de junio de 1102.': 'Succeeds his deposed brother and rules until his death on 4 June 1102.',
 'Recibe Mazovia y Cuyavia en el reparto de 1138.': 'Receives Masovia and Kuyavia in the settlement of 1138.',
 'Príncipe principal en Cracovia tras expulsar a su medio hermano Ladislao II en 1146.': 'Senior prince in Kraków after expelling his half-brother Władysław II in 1146.',
};

export const PEOPLE = raw.map(([id, persona, en, loc, resumen, summary, parts]) => {
  const p = {dinastia: 'Piast', reinos: ['Polonia'], ...persona};
  p.reinos = [...new Set([...p.reinos, ...p.gobiernos.map(g => g.territorio)])];
  const reviews = {};
  if (loc.birth && p.nacFecha) reviews.birth = SRC(loc.birth);
  if (loc.death && p.muerFecha) reviews.death = SRC(loc.death);
  if (p.padre) reviews.father = SRC(loc.father);
  if (p.madre) reviews.mother = SRC(loc.mother);
  for (const s of p.conyuges || []) reviews[`spouse:${s}`] = SRC(loc.spouses);
  for (const g of p.gobiernos) reviews[`government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`] = SRC(loc.govs);
  const notesEn = Object.fromEntries(p.gobiernos.filter(g => g.nota).map(g => [g.nota, NOTES_EN[g.nota]]));
  return {id, persona: p, en, notesEn, refs: [{titulo: 'Foundation for Medieval Genealogy · MedLands', url: PL}], resumen, summary, parts, reviews};
});

export const LINKS = [
  {id: 'BOLESLAO3POL', set: {padre: 'WLADYSLAW1POL', madre: 'JUDITBOHPOL'}, reviews: {father: SRC(L.B3), mother: SRC(L.B3)}},
];
