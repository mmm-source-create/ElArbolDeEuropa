// 9.6 · The Nemanjić around their foreign marriages: Saint Sava, son of Stefan Nemanja; Eudokia Angelina, daughter
// of Alexios III and first wife of Stefan the First-Crowned; Simonida, daughter of Andronikos II and fourth wife of
// Milutin; Maria Palaiologina, second wife of Stefan Dečanski, and their son Symeon Uroš, emperor in Thessaly. Also
// gives Jelisava, wife of Stjepan I Kotroman, her parents (Dragutin and Catherine of Hungary), and Radoslav and
// Uroš I their mothers. Source: Foundation for Medieval Genealogy (MedLands, Serbia), quoted for every new claim.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote930/spec.mjs
const S = {ser: ['Foundation for Medieval Genealogy · MedLands, Serbia', 'https://fmg.ac/Projects/MedLands/SERBIA.htm']};
const src = (locator, locatorEn) => ({title: S.ser[0], url: S.ser[1], locator, locatorEn});
const key = g => `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`;
const J = 'juliano';

export const LOTE = {carpeta: '930-casa-nemanjic', titulo: 'Casa Nemanjić: San Sava y las alianzas bizantinas', grupoFuentes: 'Casa Nemanjić', revisado: '2026-12-16'};

const sava = src('Hijos de Stefan Nemanja: «RASTKO (1174-Trnovo 12 Jan 1235, bur 1237 Mileševo Monastery)»; la vida de San Sava de Domentijan lo llama hijo del «Grand Kniaze Némania» y de su mujer «Anne», y dice que fue bautizado «Rastko».', 'Children of Stefan Nemanja: “RASTKO (1174-Trnovo 12 Jan 1235, bur 1237 Mileševo Monastery)”; Domentijan’s life of St Sava calls him the son of “Grand Kniaze Némania” and his wife “Anne”, adding that he was baptised “Rastko”.');
const eudokia = src('Entrada de Stefan el Primer Coronado: «m firstly (1191, repudiated [1201/02]) as her first husband, EVDOKIA Komnene Angelina, daughter of Emperor ALEXIOS III & his wife Euphrosyne Dukaina Kamaterina (-after 1208)».', 'Entry for Stefan the First-Crowned: “m firstly (1191, repudiated [1201/02]) as her first husband, EVDOKIA Komnene Angelina, daughter of Emperor ALEXIOS III & his wife Euphrosyne Dukaina Kamaterina (-after 1208)”.');
const simonida = src('Entrada de Milutin: «m fourthly (betrothed 1299, [Oct/Nov] 1300) SIMONIDA Palaiologina, daughter of Emperor ANDRONIKOS II & his second wife Yolanda di Monferrato ([1292/93]-Constantinople after 1336)».', 'Entry for Milutin: “m fourthly (betrothed 1299, [Oct/Nov] 1300) SIMONIDA Palaiologina, daughter of Emperor ANDRONIKOS II & his second wife Yolanda di Monferrato ([1292/93]-Constantinople after 1336)”.');
const maria = src('Entrada de Stefan Dečanski: «m secondly ([1 Nov 1325/31 Aug 1326]) as her first husband, MARIA Palaiologina, daughter of IOANNES Komnenos Palaiologos panhypersébastos, Governor of Thessaloniki & his wife Eirene Metochitissa ([1313/14]-7 Apr 1355)».', 'Entry for Stefan Dečanski: “m secondly ([1 Nov 1325/31 Aug 1326]) as her first husband, MARIA Palaiologina, daughter of IOANNES Komnenos Palaiologos panhypersébastos, Governor of Thessaloniki & his wife Eirene Metochitissa ([1313/14]-7 Apr 1355)”.');
const symeon = src('Hijos de Stefan Dečanski y su segunda mujer: «SYMEON UROŠ ([1324/26]-[1369/72])»; Juan Cantacuceno lo llama «Simon, Cralis frater, Acarnaniæ dominus».', 'Children of Stefan Dečanski and his second wife: “SYMEON UROŠ ([1324/26]-[1369/72])”; John Kantakouzenos calls him “Simon, Cralis frater, Acarnaniæ dominus”.');

// ── Symeon Uroš in Thessaly ─────────────────────────────────────────────────
const gSym = [{territorio: 'Tesalia', desde: 1359, hasta: 1370, titulo: 'Emperador', clase: 'gobierno', condicion: 'efectivo',
  nota: 'Conquista Tesalia en 1359 y reina en Trikala con el nombre de Symeon Uroš Paleólogo; las fuentes no lo mencionan después de 1369 y muere entre 1369 y 1372.'}];

export const PEOPLE = [
  {
    id: 'SAVASER',
    persona: {nombre: 'San Sava', dinastia: 'Nemanjić', reinos: ['Serbia'], titulo: 'Arzobispo', nac: 1174, muer: 1235, muerFecha: '1235-01-12', calendario: J,
      aliases: ['Sava Nemanjić', 'Rastko Nemanjić', 'Saint Sava'], padre: 'STEFANNEMANJASER', madre: 'ANASTASIJASER'},
    en: {name: 'Saint Sava', role: 'First Archbishop of the Serbian Church'},
    resumen: 'Hijo menor de Stefan Nemanja, se hizo monje en el monte Athos con el nombre de Sava y fundó allí el monasterio serbio de Hilandar. En 1219 obtuvo de Nicea la autonomía de la Iglesia serbia y fue su primer arzobispo. Murió en Tărnovo en 1235 y fue canonizado.',
    summary: 'The youngest son of Stefan Nemanja, he became a monk on Mount Athos under the name of Sava and founded the Serbian monastery of Hilandar there. In 1219 he obtained from Nicaea the autonomy of the Serbian Church and was its first archbishop. He died at Tărnovo in 1235 and was canonised.',
    part: ['El príncipe que se hizo monje', 'The prince who became a monk',
      'Rastko nació en 1174, hijo de Stefan Nemanja y de Anastasija de Serbia. Hacia 1190 su padre le dio parte de Hum, pero en 1192 huyó al monte Athos y tomó el nombre de Sava; con su padre, ya monje, fundó el monasterio serbio de Hilandar. Abad de Studenica, dejó Serbia en 1217 en protesta por la coronación de su hermano Stefan Nemanjić por el legado papal. En 1219 viajó a Nicea, reconoció al patriarca ecuménico y obtuvo a cambio una Iglesia serbia autónoma, de la que fue el primer arzobispo. Coronó a su sobrino Stefan Radoslav y casó a Stefan Vladislav I de Serbia con una hija de Iván Asen II de Bulgaria. Renunció hacia 1233–1234, peregrinó a Palestina y murió a la vuelta, en la corte búlgara de Tărnovo, el 12 de enero de 1235.',
      'Rastko was born in 1174, the son of Stefan Nemanja and Anastasia of Serbia. Around 1190 his father gave him part of Hum, but in 1192 he ran away to Mount Athos and took the name of Sava; with his father, by then a monk, he founded the Serbian monastery of Hilandar. Abbot of Studenica, he left Serbia in 1217 in protest at the coronation of his brother Stefan the First-Crowned by the papal legate. In 1219 he travelled to Nicaea, recognised the Ecumenical Patriarch and obtained in return an autonomous Serbian Church, of which he was the first archbishop. He crowned his nephew Stefan Radoslav and married Stefan Vladislav I of Serbia to a daughter of Ivan Asen II of Bulgaria. He resigned around 1233–1234, made a pilgrimage to Palestine and died on his way back, at the Bulgarian court of Tărnovo, on 12 January 1235.'],
    reviews: {father: [sava], mother: [sava], birth: [sava], death: [sava]},
  },
  {
    id: 'EUDOKIAANGSER',
    persona: {nombre: 'Eudoxia Ángelo', dinastia: 'Ángelo', reinos: ['Bizancio', 'Serbia'], titulo: 'Consorte',
      aliases: ['Eudocia Ángelo', 'Evdokija Anđel', 'Eudokia Angelina'], padre: 'ALEXIOS3ANGELOS', conyuges: ['STEFANFIRSTSER']},
    en: {name: 'Eudokia Angelina', role: 'Byzantine princess, consort of Serbia'},
    resumen: 'Hija menor del emperador Alejo III Ángelo. Casada en 1191 con Stefan Nemanjić para sellar la paz entre Bizancio y Serbia, fue repudiada hacia 1201–1202. Madre de Stefan Radoslav, casó después con Alejo V Ducas y con León Esguro.',
    summary: 'The youngest daughter of Emperor Alexios III Angelos. Married in 1191 to Stefan the First-Crowned to seal the peace between Byzantium and Serbia, she was repudiated around 1201–1202. The mother of Stefan Radoslav, she then married Alexios V Doukas and Leo Sgouros.',
    part: ['Tres maridos en tiempos de cruzada', 'Three husbands in crusading times',
      'Eudoxia era hija de Alejo III Ángelo y de Eufrosina Ducas Camatera. En 1191, todavía niña, se casó con Stefan Nemanjić, hijo de Stefan Nemanja, para sellar el tratado de paz de 1190 entre Bizancio y Serbia; de ese matrimonio nació Stefan Radoslav, futuro rey de Serbia. Hacia 1201–1202 su marido la acusó de adulterio y la expulsó de Serbia; su cuñado Vukan Nemanjić le dio los medios para volver a Constantinopla. El 1 de abril de 1204, en vísperas de la caída de la ciudad ante la cuarta cruzada, se casó con Alejo V Ducas Murzuflo, y en 1205 con León Esguro, señor de Nauplia. Vivía aún en 1208.',
      'Eudokia was the daughter of Alexios III Angelos and Euphrosyne Doukaina Kamatera. In 1191, still a child, she married Stefan the First-Crowned, son of Stefan Nemanja, to seal the peace treaty of 1190 between Byzantium and Serbia; from that marriage was born Stefan Radoslav, the future King of Serbia. Around 1201–1202 her husband accused her of adultery and drove her out of Serbia; her brother-in-law Vukan Nemanjić gave her the means to return to Constantinople. On 1 April 1204, on the eve of the city’s fall to the Fourth Crusade, she married Alexios V Doukas Mourtzouphlos, and in 1205 Leo Sgouros, lord of Nauplia. She was still alive in 1208.'],
    reviews: {father: [eudokia], 'spouse:STEFANFIRSTSER': [eudokia]},
  },
  {
    id: 'SIMONIDASER',
    persona: {nombre: 'Simonida Paleóloga', dinastia: 'Paleólogo', reinos: ['Bizancio', 'Serbia'], titulo: 'Consorte', nac: 1292, nacAprox: true,
      aliases: ['Simonis Paleóloga', 'Simonida Nemanjić', 'Simonis Palaiologina'], padre: 'ANDRO2', madre: 'VIOLANTEMONBYZ', conyuges: ['MILUTINSER']},
    en: {name: 'Simonida Palaiologina', role: 'Byzantine princess, Queen of Serbia'},
    resumen: 'Hija de Andrónico II Paleólogo y de Yolanda de Monferrato. Casada niña, en 1299–1300, con Stefan Uroš II Milutin, que recibió como dote las tierras de Macedonia que había conquistado. A la muerte de su marido, en 1321, volvió a Constantinopla y se hizo monja.',
    summary: 'A daughter of Andronikos II Palaiologos and Yolanda of Montferrat. Married as a child, in 1299–1300, to Stefan Uroš II Milutin, who received as her dowry the Macedonian lands he had conquered. On her husband’s death in 1321 she returned to Constantinople and became a nun.',
    part: ['Una niña para la paz de Macedonia', 'A child for the peace of Macedonia',
      'Simonida nació hacia 1292–1293, hija de Andrónico II Paleólogo y de su segunda mujer, Yolanda de Monferrato, emperatriz Irene. En 1299 su padre firmó la paz con Stefan Uroš II Milutin, que fijaba la frontera en Macedonia, y la prometió al rey serbio como su cuarta esposa: su dote fueron las tierras bizantinas que Milutin ya había conquistado. La boda se celebró en el otoño de 1300, después de que su tía Eudoxia se negara a casarse con él. Maltratada por su marido, en 1317 intentó quedarse en Constantinopla tras los funerales de su madre, pero su hermanastro la obligó a volver. Muerto Milutin en 1321, regresó a Constantinopla y tomó el hábito; vivía aún en 1336.',
      'Simonida was born around 1292–1293, the daughter of Andronikos II Palaiologos and his second wife, Yolanda of Montferrat, Empress Irene. In 1299 her father made peace with Stefan Uroš II Milutin, fixing the border in Macedonia, and promised her to the Serbian king as his fourth wife: her dowry was the Byzantine land Milutin had already conquered. The wedding took place in the autumn of 1300, after her aunt Eudokia had refused to marry him. Mistreated by her husband, in 1317 she tried to stay in Constantinople after her mother’s funeral, but her half-brother forced her to go back. After Milutin died in 1321 she returned to Constantinople and took the veil; she was still alive in 1336.'],
    reviews: {
      father: [simonida, src('Paquimeres registra la boda de «Augusti filiam Simonidem» con el «cralis Serviæ».', 'Pachymeres records the marriage of “Augusti filiam Simonidem” to the “cralis Serviæ”.')],
      mother: [simonida], 'spouse:MILUTINSER': [simonida],
      birth: [src('Entrada de Milutin, sobre Simonida: «([1292/93]-Constantinople after 1336)»; el año es una estimación de la fuente.', 'Entry for Milutin, on Simonida: “([1292/93]-Constantinople after 1336)”; the year is the source’s estimate.')],
    },
  },
  {
    id: 'MARIAPALSER',
    persona: {nombre: 'María Paleóloga', dinastia: 'Paleólogo', reinos: ['Bizancio', 'Serbia'], titulo: 'Consorte', nac: 1313, nacAprox: true, muer: 1355, muerFecha: '1355-04-07', calendario: J,
      aliases: ['Marija Paleologina', 'Maria Palaiologina'], conyuges: ['STEFANDECANSKI']},
    en: {name: 'Maria Palaiologina', role: 'Queen consort of Serbia'},
    resumen: 'Hija de Juan Paleólogo, gobernador de Tesalónica y sobrino de Andrónico II Paleólogo. Casada hacia 1325–1326 con Stefan Uroš III Dečanski como segunda esposa, fue madre de Simeón Uroš, después emperador en Tesalia.',
    summary: 'A daughter of John Palaiologos, Governor of Thessaloniki and a nephew of Andronikos II Palaiologos. Married around 1325–1326 to Stefan Uroš III Dečanski as his second wife, she was the mother of Symeon Uroš, later emperor in Thessaly.',
    part: ['Una boda contra Constantinopla', 'A wedding against Constantinople',
      'María nació hacia 1313–1314, hija del panhipersebasto Juan Paleólogo, gobernador de Tesalónica, y de Irene Metoquita. Su padre la casó entre finales de 1325 y el verano de 1326 con Stefan Uroš III Dečanski, viudo de Teodora Smilets, para ganarse el apoyo serbio en su rebelión contra el emperador. Tuvieron tres hijos, entre ellos Jelena, que casó con Mladen III Šubić, y Simeón Uroš. Asesinado su marido en 1331, casó hacia 1336–1337 con Jovan Oliver, déspota en la región de Veles, y acabó sus días como monja con el nombre de Marta. Murió el 7 de abril de 1355.',
      'Maria was born around 1313–1314, the daughter of the panhypersebastos John Palaiologos, Governor of Thessaloniki, and Irene Metochitissa. Her father married her between late 1325 and the summer of 1326 to Stefan Uroš III Dečanski, widower of Theodora Smilets, to win Serbian support for his rebellion against the emperor. They had three children, among them Jelena, who married Mladen III Šubić, and Symeon Uroš. After her husband was murdered in 1331, she married around 1336–1337 Jovan Oliver, despot in the region of Veles, and ended her days as a nun under the name of Martha. She died on 7 April 1355.'],
    reviews: {'spouse:STEFANDECANSKI': [maria], birth: [maria], death: [maria]},
  },
  {
    id: 'SIMEONUROSSER',
    persona: {nombre: 'Simeón Uroš', dinastia: 'Nemanjić', reinos: ['Serbia', 'Epiro', 'Tesalia'], titulo: 'Emperador', nac: 1325, nacAprox: true, muer: 1370, muerAprox: true,
      aliases: ['Simeón Uroš Paleólogo', 'Symeon Uroš', 'Simeon Uroš Nemanjić', 'Siniša Nemanjić'], padre: 'STEFANDECANSKI', madre: 'MARIAPALSER', gobiernos: gSym},
    en: {name: 'Symeon Uroš', role: 'Despot of Epirus and Emperor in Thessaly'},
    notesEn: {[gSym[0].nota]: 'Conquers Thessaly in 1359 and reigns at Trikala as Symeon Uroš Palaiologos; the sources no longer mention him after 1369 and he dies between 1369 and 1372.'},
    resumen: 'Hijo de Stefan Uroš III Dečanski y de María Paleóloga, medio hermano de Stefan Dušan, que lo hizo déspota y le confió Epiro. En 1359 conquistó Tesalia y reinó en Trikala como emperador, a la manera bizantina, hasta su muerte hacia 1370.',
    summary: 'A son of Stefan Uroš III Dečanski and Maria Palaiologina, half-brother of Stefan Dušan, who made him despot and entrusted Epirus to him. In 1359 he conquered Thessaly and reigned at Trikala as emperor, in the Byzantine manner, until his death around 1370.',
    part: ['Un emperador serbio en Grecia', 'A Serbian emperor in Greece',
      'Simeón nació hacia 1324–1326, hijo de Stefan Uroš III Dečanski y de su segunda mujer, María Paleóloga. Su medio hermano Stefan Dušan le dio el título de déspota y, según la Historia Epiri, el gobierno de Epiro desde 1349, que aseguró casándose con Tomais Orsini, hija del déspota anterior. Hacia 1355 lo expulsó de Epiro Nicéforo II, y en Kastoria se proclamó rey; disputó entonces el trono serbio a su sobrino Stefan Uroš V. Muerto Nicéforo en 1359, conquistó Tesalia y recuperó Arta y Ioánina, y se instaló en Trikala como Symeon Uroš Paleólogo, con una corte a imitación de la bizantina. Las fuentes no lo mencionan después de 1369; le sucedió su hijo Juan Uroš.',
      'Symeon was born around 1324–1326, the son of Stefan Uroš III Dečanski and his second wife, Maria Palaiologina. His half-brother Stefan Dušan gave him the title of despot and, according to the Historia Epiri, the government of Epirus from 1349, which he secured by marrying Thomais Orsini, the daughter of the previous despot. Around 1355 Nikephoros II drove him out of Epirus, and at Kastoria he proclaimed himself king; he then disputed the Serbian throne with his nephew Stefan Uroš V. When Nikephoros died in 1359, he conquered Thessaly, recovered Arta and Ioannina, and settled at Trikala as Symeon Uroš Palaiologos, with a court modelled on the Byzantine one. The sources no longer mention him after 1369; his son John Uroš succeeded him.'],
    reviews: {
      [key(gSym[0])]: [src('Entrada de Simeón Uroš: «He conquered Thessaly in 1359 after Nikephoros II was killed in battle near Acheloos»; «He established his court at Trikkala, calling himself \'Symeon Uroš Palaiologos\'»; Jireček: «Kaiser Symeon in Trikala wird nach 1369 nicht mehr erwähnt».', 'Entry for Symeon Uroš: “He conquered Thessaly in 1359 after Nikephoros II was killed in battle near Acheloos”; “He established his court at Trikkala, calling himself \'Symeon Uroš Palaiologos\'”; Jireček: “Kaiser Symeon in Trikala wird nach 1369 nicht mehr erwähnt”.')],
      father: [symeon], mother: [symeon], birth: [symeon], death: [symeon],
    },
  },
];

export const LINKS = [
  {id: 'STEFANFIRSTSER', add: {conyuges: ['EUDOKIAANGSER']}, reviews: {'spouse:EUDOKIAANGSER': [eudokia]}},
  {id: 'STEFANRADOSLAVSER', set: {madre: 'EUDOKIAANGSER'}, reviews: {
    mother: [src('Entrada de Stefan el Primer Coronado: «Grand Župan Stefan & his first wife had three children: 1. STEFAN RADOSLAV ([1191/1201]-after 1235)».', 'Entry for Stefan the First-Crowned: “Grand Župan Stefan & his first wife had three children: 1. STEFAN RADOSLAV ([1191/1201]-after 1235)”.')],
  }},
  {id: 'STEFANUROS1SER', set: {madre: 'ANNADANDOLOSER'}, reviews: {
    mother: [src('«STEFAN UROŠ, son of STEFAN "Prvovenčani/the First-Crowned" King [Kralj] of Serbia & his third wife Anna Dandolo (-1 May 1280, bur Sopoćani)».', '“STEFAN UROŠ, son of STEFAN "Prvovenčani/the First-Crowned" King [Kralj] of Serbia & his third wife Anna Dandolo (-1 May 1280, bur Sopoćani)”.')],
  }},
  {id: 'JELISAVANEMBOS', set: {padre: 'DRAGUTINSER', madre: 'CATARPHUNSER'}, reviews: {
    father: [src('Hijos de Stefan Dragutin y Catalina de Hungría: «JELISAVETA (-1331)»; «m (after 1283) STJEPAN Kotroman of Bosnia, son of UBAN PRIJEZDA».', 'Children of Stefan Dragutin and Catherine of Hungary: “JELISAVETA (-1331)”; “m (after 1283) STJEPAN Kotroman of Bosnia, son of UBAN PRIJEZDA”.')],
    mother: [src('Entrada de Stefan Dragutin: «m ([1267/68]) KATALIN of Hungary, daughter of ISTVÁN V King of Hungary»; «Stefan Dragutin & his wife had three children: a) JELISAVETA (-1331)».', 'Entry for Stefan Dragutin: “m ([1267/68]) KATALIN of Hungary, daughter of ISTVÁN V King of Hungary”; “Stefan Dragutin & his wife had three children: a) JELISAVETA (-1331)”.')],
  }},
  {id: 'MILUTINSER', add: {conyuges: ['SIMONIDASER']}, reviews: {'spouse:SIMONIDASER': [simonida]}},
  {id: 'STEFANDECANSKI', add: {conyuges: ['MARIAPALSER']}, reviews: {'spouse:MARIAPALSER': [maria]}},
];
