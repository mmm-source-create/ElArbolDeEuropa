// 9.7 · The Nemanjić branches: Vukan's line in Zeta (Vukan gains his Zeta government and his son Đorđe), Stefan
// Vladislav II of Syrmia (son of Dragutin), and Milutin's Bulgarian and Hungarian wives, Anna Terter and Elizabeth of
// Hungary, with Stefan Konstantin; Anna Angelina, wife of Radoslav. Source: Foundation for Medieval Genealogy
// (MedLands: Serbia and Montenegro), quoted for every new claim.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote950/spec.mjs
const FMG = 'https://fmg.ac/Projects/MedLands/';
const S = {
  ser: ['Foundation for Medieval Genealogy · MedLands, Serbia', FMG + 'SERBIA.htm'],
  mon: ['Foundation for Medieval Genealogy · MedLands, Montenegro', FMG + 'MONTENEGRO.htm'],
};
const src = (k, locator, locatorEn) => ({title: S[k][0], url: S[k][1], locator, locatorEn});
const key = g => `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`;

export const LOTE = {carpeta: '950-nemanjic-ramas', titulo: 'Casa Nemanjić: Zeta, Sirmia y las esposas de Milutin', grupoFuentes: 'Casa Nemanjić', revisado: '2026-12-16'};

const vukanZeta = src('mon', 'Entrada de Vukan: «He was appointed VUKAN Grand Knez of Zeta (Duklja) by his father by 1190, as an appanage of Serbia»; «He abdicated in [1208] in Zeta in favour of his son».', 'Entry for Vukan: “He was appointed VUKAN Grand Knez of Zeta (Duklja) by his father by 1190, as an appanage of Serbia”; “He abdicated in [1208] in Zeta in favour of his son”.');
const djordje = src('mon', 'Hijos de Vukan: «DJORDJE (-after 21 Aug 1242). He succeeded in 1208 as DJORDJE Grand Knez of Zeta on the abdication of his father»; «His uncle Stefan Grand Župan of Serbia appears to have gained control over Zeta by 1216».', 'Children of Vukan: “DJORDJE (-after 21 Aug 1242). He succeeded in 1208 as DJORDJE Grand Knez of Zeta on the abdication of his father”; “His uncle Stefan Grand Župan of Serbia appears to have gained control over Zeta by 1216”.');
const vladislav = src('ser', 'Hijos de Stefan Dragutin y Catalina de Hungría: «VLADISLAV (-in Hungary after 1326)»; «He inherited both his father\'s Serbian and Hungarian appanages on the latter\'s death in 1316, but King Milutin imprisoned him in [1316/17], confiscated his Serbian lands and conquered his Hungarian territories».', 'Children of Stefan Dragutin and Catherine of Hungary: “VLADISLAV (-in Hungary after 1326)”; “He inherited both his father\'s Serbian and Hungarian appanages on the latter\'s death in 1316, but King Milutin imprisoned him in [1316/17], confiscated his Serbian lands and conquered his Hungarian territories”.');
const anaTerter = src('ser', 'Entrada de Milutin: «m secondly (Autumn 1284, repudiated [1294]) as her first husband, ANA of Bulgaria, daughter of GEORGI I Terter Tsar of the Bulgarians & his first wife Maria --- (-after 1304)»; Paquimeres registra la boda de «Terteris filiam» con el «cralis Serbiæ».', 'Entry for Milutin: “m secondly (Autumn 1284, repudiated [1294]) as her first husband, ANA of Bulgaria, daughter of GEORGI I Terter Tsar of the Bulgarians & his first wife Maria --- (-after 1304)”; Pachymeres records the marriage of “Terteris filiam” to the “cralis Serbiæ”.');
const konstantin = src('ser', 'Entrada de Milutin: «Stefan Uroš II Milutin & his second wife had two children: 1. STEFAN KONSTANTIN ([1283/94]-killed in battle in Zeta 1323)»; «He was proclaimed king in Zeta on his father\'s death in 1321».', 'Entry for Milutin: “Stefan Uroš II Milutin & his second wife had two children: 1. STEFAN KONSTANTIN ([1283/94]-killed in battle in Zeta 1323)”; “He was proclaimed king in Zeta on his father\'s death in 1321”.');
const erzsebet = src('ser', 'Entrada de Milutin: «m thirdly ([1295], repudiated [1298/99]) as her second husband, ERZSÉBET of Hungary, widow of ZAVIŠ von Rosenberg, daughter of ISTVÁN V King of Hungary & his wife Erzsébet [née ---] of the Kumans (1255-[1313/26])».', 'Entry for Milutin: “m thirdly ([1295], repudiated [1298/99]) as her second husband, ERZSÉBET of Hungary, widow of ZAVIŠ von Rosenberg, daughter of ISTVÁN V King of Hungary & his wife Erzsébet [née ---] of the Kumans (1255-[1313/26])”.');
const neda = src('ser', 'Entrada de Milutin: «Stefan Uroš II Milutin & his third wife had one child: 3. NEDA ([1295/98]-after 1346)»; casó con Mihail Šišman, señor de Vidin y zar de los búlgaros desde 1323.', 'Entry for Milutin: “Stefan Uroš II Milutin & his third wife had one child: 3. NEDA ([1295/98]-after 1346)”; she married Mihail Šišman, Lord of Vidin and Tsar of the Bulgarians from 1323.');
const anna = src('ser', 'Entrada de Stefan Radoslav: «m [firstly] ([29 Oct 1219/9 Feb 1220], [separated 1234]) ANNA Dukaina Angelina, daughter of THEODOROS Komnenos Dukas Angelos Lord of Epirus»; «Her influence over her husband triggered the 1233 rebellion which led to his deposition. She became a nun»; la fuente advierte que su filiación no está confirmada por una fuente primaria.', 'Entry for Stefan Radoslav: “m [firstly] ([29 Oct 1219/9 Feb 1220], [separated 1234]) ANNA Dukaina Angelina, daughter of THEODOROS Komnenos Dukas Angelos Lord of Epirus”; “Her influence over her husband triggered the 1233 rebellion which led to his deposition. She became a nun”; the source warns that her parentage is not confirmed by a primary source.');

const gVukan = {territorio: 'Zeta', desde: 1190, hasta: 1208, titulo: 'Señor', clase: 'señorío', condicion: 'efectivo', nota: 'Gran knez de Zeta (Duklja) como infantado de Serbia desde 1190; desde 1196 se titula rey de Duklja y Dalmacia. Abdica hacia 1208 en su hijo Đorđe.'};
const gDjordje = {territorio: 'Zeta', desde: 1208, hasta: 1216, titulo: 'Señor', clase: 'señorío', condicion: 'efectivo', nota: 'Gran knez de Zeta desde la abdicación de su padre en 1208; reconoce la soberanía veneciana. Hacia 1216 su tío Stefan Nemanjić se hace con Zeta.'};
const gVlad = {territorio: 'Sirmia', desde: 1316, hasta: 1317, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo', nota: 'Hereda en 1316 los dominios de su padre; su tío Milutin lo encarcela en 1316–1317 y conquista sus tierras húngaras.'};

export const PEOPLE = [
  {
    id: 'DJORDJEZETA',
    persona: {nombre: 'Đorđe de Zeta', dinastia: 'Nemanjić', reinos: ['Zeta', 'Serbia'], titulo: 'Señor', muer: 1242, muerAprox: true,
      aliases: ['Đorđe Nemanjić', 'Jorge de Zeta', 'Djordje Nemanjić'], padre: 'VUKANSER', gobiernos: [gDjordje]},
    en: {name: 'Đorđe of Zeta', role: 'Grand Knez of Zeta'},
    notesEn: {[gDjordje.nota]: 'Grand Knez of Zeta from his father’s abdication in 1208; he recognises Venetian suzerainty. Around 1216 his uncle Stefan the First-Crowned takes control of Zeta.'},
    resumen: 'Hijo de Vukan Nemanjić, gran knez de Zeta desde 1208. Para sostenerse frente a su tío Stefan Nemanjić se puso bajo la soberanía de Venecia, pero hacia 1216 perdió Zeta; volvió a gobernarla bajo Stefan Radoslav. Vivía aún en 1242.',
    summary: 'A son of Vukan Nemanjić, Grand Knez of Zeta from 1208. To hold out against his uncle Stefan Nemanjić he placed himself under Venetian suzerainty, but around 1216 he lost Zeta; he governed it again under Stefan Radoslav. He was still alive in 1242.',
    part: ['El rey de Zeta y Venecia', 'The king of Zeta and Venice',
      'Đorđe era hijo de Vukan Nemanjić, el primogénito de Stefan Nemanja, que había gobernado Zeta, la antigua Duklja, y se titulaba rey. Cuando su padre abdicó hacia 1208, Đorđe le sucedió como gran knez de Zeta. En julio de 1208, como «rex Georgius», juró fidelidad con su hermano Vladin y sus primos al dux de Venecia, Pietro Ziani, para protegerse de su tío Stefan Nemanjić, que hacia 1216 se adueñó de Zeta. Tras la subida al trono de Stefan Radoslav reapareció como gobernador de Zeta, con título de príncipe, hasta que Stefan Uroš I de Serbia la recuperó en 1243. La última noticia suya es de agosto de 1242.',
      'Đorđe was the son of Vukan Nemanjić, the eldest son of Stefan Nemanja, who had ruled Zeta, the old Duklja, and styled himself king. When his father abdicated around 1208, Đorđe succeeded him as Grand Knez of Zeta. In July 1208, as “rex Georgius”, he swore allegiance with his brother Vladin and his cousins to the Doge of Venice, Pietro Ziani, to protect himself from his uncle Stefan Nemanjić, who took control of Zeta around 1216. After Stefan Radoslav came to the throne he reappeared as governor of Zeta, with the title of prince, until Stefan Uroš I of Serbia recovered it in 1243. The last record of him dates from August 1242.'],
    reviews: {[key(gDjordje)]: [djordje], father: [djordje], death: [djordje]},
  },
  {
    id: 'STEFANVLAD2SIR',
    persona: {nombre: 'Stefan Vladislav II de Sirmia', dinastia: 'Nemanjić', reinos: ['Sirmia', 'Serbia', 'Hungría'], titulo: 'Rey', muer: 1326, muerAprox: true,
      aliases: ['Vladislav II de Sirmia', 'Vladislav Nemanjić'], padre: 'DRAGUTINSER', madre: 'CATARPHUNSER', gobiernos: [gVlad]},
    en: {name: 'Stefan Vladislav II of Syrmia', role: 'King of Syrmia'},
    notesEn: {[gVlad.nota]: 'Inherits his father’s lands in 1316; his uncle Milutin imprisons him in 1316–1317 and conquers his Hungarian territories.'},
    resumen: 'Hijo de Stefan Dragutin y de Catalina de Hungría. Pretendió el trono húngaro en 1301 y heredó en 1316 los dominios de su padre en Serbia y Sirmia, pero su tío Stefan Uroš II Milutin lo encarceló. Huyó en 1321, se hizo rey en Rudnik y acabó sus días en Hungría.',
    summary: 'A son of Stefan Dragutin and Catherine of Hungary. He claimed the Hungarian throne in 1301 and inherited his father’s lands in Serbia and Syrmia in 1316, but his uncle Stefan Uroš II Milutin imprisoned him. He escaped in 1321, made himself king at Rudnik and ended his days in Hungary.',
    part: ['El heredero preso', 'The imprisoned heir',
      'Vladislav era hijo de Stefan Dragutin y de Catalina de Hungría, hija de Esteban V de Hungría, y hermano de Jelisava Nemanjić. Tras la muerte de Andrés III de Hungría en 1301 reclamó la corona húngara por derecho de su madre. En 1293 se casó con Constanza Morosini, de un linaje patricio de Venecia. A la muerte de su padre, en 1316, heredó sus dominios serbios y húngaros, pero su tío Stefan Uroš II Milutin lo encarceló, le confiscó las tierras serbias y conquistó las húngaras. Al morir Milutin en 1321 escapó y reinó en torno a Rudnik, hasta que su primo Stefan Uroš III Dečanski lo derrotó en 1323. Murió en Hungría después de 1326.',
      'Vladislav was the son of Stefan Dragutin and Catherine of Hungary, daughter of Stephen V of Hungary, and a brother of Jelisava Nemanjić. After the death of Andrew III of Hungary in 1301 he claimed the Hungarian crown by right of his mother. In 1293 he married Costanza Morosini, of a Venetian patrician family. On his father’s death in 1316 he inherited his Serbian and Hungarian lands, but his uncle Stefan Uroš II Milutin imprisoned him, confiscated his Serbian lands and conquered the Hungarian ones. When Milutin died in 1321 he escaped and reigned around Rudnik, until his cousin Stefan Uroš III Dečanski defeated him in 1323. He died in Hungary after 1326.'],
    reviews: {[key(gVlad)]: [vladislav], father: [vladislav], mother: [vladislav], death: [vladislav]},
  },
  {
    id: 'ANATERTERSER',
    persona: {nombre: 'Ana Terter', dinastia: 'Terter', reinos: ['Bulgaria', 'Serbia'], titulo: 'Consorte',
      aliases: ['Ana de Bulgaria', 'Anna Terter'], padre: 'GEORGE1TERTERBUL', conyuges: ['MILUTINSER']},
    en: {name: 'Anna Terter', role: 'Queen consort of Serbia'},
    resumen: 'Hija del zar Jorge I Terter de Bulgaria. Fue la segunda esposa de Stefan Uroš II Milutin, desde 1284 hasta que este la repudió hacia 1294, y madre de Stefan Konstantin.',
    summary: 'A daughter of Tsar George I Terter of Bulgaria. She was the second wife of Stefan Uroš II Milutin, from 1284 until he repudiated her around 1294, and the mother of Stefan Konstantin.',
    part: ['Una princesa búlgara en Serbia', 'A Bulgarian princess in Serbia',
      'Ana era hija de Jorge I Terter, zar de los búlgaros, y de su primera mujer, María. En el otoño de 1284 se casó con Stefan Uroš II Milutin, que acababa de repudiar a su primera esposa; Paquimeres anota la boda de «la hija de Terter» con el kral de Serbia. Le dio un hijo, Stefan Konstantin, y quizá otro hijo. Hacia 1294 Milutin la repudió a su vez para casarse con Isabel de Hungría, la hija de Esteban V de Hungría. En 1301 Ana casó con el déspota Miguel Ducas Ángelo Kutrules; vivía aún en 1304.',
      'Anna was the daughter of George I Terter, Tsar of the Bulgarians, and his first wife, Maria. In the autumn of 1284 she married Stefan Uroš II Milutin, who had just repudiated his first wife; Pachymeres records the marriage of “Terter’s daughter” to the kral of Serbia. She bore him a son, Stefan Konstantin, and perhaps another child. Around 1294 Milutin repudiated her in turn to marry Elizabeth of Hungary, the daughter of Stephen V of Hungary. In 1301 Anna married the despot Michael Doukas Angelos Koutroules; she was still alive in 1304.'],
    reviews: {father: [anaTerter], 'spouse:MILUTINSER': [anaTerter]},
  },
  {
    id: 'STEFANKONSTSER',
    persona: {nombre: 'Stefan Konstantin', dinastia: 'Nemanjić', reinos: ['Serbia', 'Zeta'], titulo: 'Príncipe', nac: 1288, nacAprox: true, muer: 1323,
      aliases: ['Konstantin Nemanjić', 'Stefan Constantino'], padre: 'MILUTINSER', madre: 'ANATERTERSER'},
    en: {name: 'Stefan Konstantin', role: 'King in Zeta'},
    resumen: 'Hijo de Stefan Uroš II Milutin y de Ana Terter. Su padre le dio Zeta; a su muerte, en 1321, se proclamó rey y se negó a someterse a su medio hermano Stefan Uroš III Dečanski, que lo derrotó y lo mató en 1323.',
    summary: 'A son of Stefan Uroš II Milutin and Anna Terter. His father gave him Zeta; on his death in 1321 he proclaimed himself king and refused to submit to his half-brother Stefan Uroš III Dečanski, who defeated and killed him in 1323.',
    part: ['La guerra de los hijos de Milutin', 'The war of Milutin’s sons',
      'Konstantin nació entre 1283 y 1294, hijo de Stefan Uroš II Milutin y de su segunda mujer, Ana Terter. Fue knez de Zahumlje hacia 1303–1306, y después de 1314 su padre le dio Zeta. Milutin murió en 1321 sin designar sucesor, y Konstantin se proclamó rey en Zeta. Se negó a reconocer a su medio hermano Stefan Uroš III Dečanski, que invadió Zeta y lo derrotó y mató en 1323; así Dečanski recuperó Zeta y quedó solo en el trono.',
      'Konstantin was born between 1283 and 1294, the son of Stefan Uroš II Milutin and his second wife, Anna Terter. He was knez of Zahumlje around 1303–1306, and after 1314 his father gave him Zeta. Milutin died in 1321 without naming a successor, and Konstantin proclaimed himself king in Zeta. He refused to recognise his half-brother Stefan Uroš III Dečanski, who invaded Zeta and defeated and killed him in 1323; thus Dečanski recovered Zeta and was left alone on the throne.'],
    reviews: {father: [konstantin], mother: [konstantin], birth: [konstantin], death: [konstantin]},
  },
  {
    id: 'JELISAVETAHUNSER',
    persona: {nombre: 'Jelisaveta de Hungría', dinastia: 'Árpád', reinos: ['Hungría', 'Serbia'], titulo: 'Consorte', nac: 1255, muer: 1320, muerAprox: true,
      aliases: ['Isabel de Hungría, reina de Serbia', 'Erzsébet de Hungría'], padre: 'ESTEBV', conyuges: ['MILUTINSER']},
    en: {name: 'Elizabeth of Hungary, Queen of Serbia', role: 'Queen consort of Serbia'},
    resumen: 'Hija de Esteban V de Hungría y hermana de Catalina de Hungría, la esposa de Stefan Dragutin. Hacia 1295 fue la tercera esposa de Stefan Uroš II Milutin, que la repudió en 1298–1299, y madre de Ana Neda de Serbia, zarina de Bulgaria.',
    summary: 'A daughter of Stephen V of Hungary and sister of Catherine of Hungary, wife of Stefan Dragutin. Around 1295 she became the third wife of Stefan Uroš II Milutin, who repudiated her in 1298–1299, and was the mother of Anne Neda of Serbia, Tsaritsa of Bulgaria.',
    part: ['Dos hermanas para dos hermanos', 'Two sisters for two brothers',
      'Jelisaveta, en húngaro Erzsébet, nació en 1255, hija de Esteban V de Hungría y de su mujer cumana. Casó primero con el noble bohemio Záviš de Rosenberg. Hacia 1295 se convirtió en la tercera esposa de Stefan Uroš II Milutin, pese a que el hermano de este, Stefan Dragutin, estaba casado con su hermana Catalina de Hungría, un parentesco que Paquimeres señala. Milutin la repudió en 1298–1299 para casarse con Simonida Paleóloga. Su hija Ana Neda de Serbia casó con Miguel III Shishman y fue zarina de Bulgaria. Murió entre 1313 y 1326.',
      'Jelisaveta, in Hungarian Erzsébet, was born in 1255, the daughter of Stephen V of Hungary and his Cuman wife. She first married the Bohemian nobleman Záviš of Rosenberg. Around 1295 she became the third wife of Stefan Uroš II Milutin, even though his brother Stefan Dragutin was married to her sister Catherine of Hungary, a kinship Pachymeres points out. Milutin repudiated her in 1298–1299 to marry Simonida Palaiologina. Her daughter Anne Neda of Serbia married Michael Shishman and became Tsaritsa of Bulgaria. She died between 1313 and 1326.'],
    reviews: {father: [erzsebet], 'spouse:MILUTINSER': [erzsebet], birth: [erzsebet], death: [erzsebet]},
  },
  {
    id: 'ANAANGELINASER',
    persona: {nombre: 'Ana Ducas Ángelo', reinos: ['Epiro', 'Serbia'], titulo: 'Consorte', aliases: ['Ana Angelina', 'Anna Dukaina Angelina'], conyuges: ['STEFANRADOSLAVSER']},
    en: {name: 'Anna Doukaina Angelina', role: 'Queen consort of Serbia'},
    resumen: 'Esposa de Stefan Radoslav, rey de Serbia, con quien se casó en 1219–1220 para sellar la paz entre Serbia y Epiro. Su influencia sobre su marido provocó la rebelión de 1233 que lo derrocó; acabó como monja.',
    summary: 'The wife of Stefan Radoslav, King of Serbia, whom she married in 1219–1220 to seal the peace between Serbia and Epirus. Her influence over her husband provoked the rebellion of 1233 that overthrew him; she ended her life as a nun.',
    part: ['Una princesa del Epiro en Serbia', 'An Epirote princess in Serbia',
      'Ana es, según la genealogía tradicional, hija de Teodoro Comneno Ducas, señor de Epiro y después emperador en Tesalónica, y de María Petraliphaina, aunque la fuente advierte que esa filiación no está confirmada. Entre octubre de 1219 y febrero de 1220 se casó con Stefan Radoslav, el hijo mayor de Stefan Nemanjić y de Eudoxia Ángelo, como parte de la paz entre Serbia y Epiro. La vida de San Sava cuenta la boda con «la hija del emperador griego». Su ascendiente sobre el rey hizo estallar la rebelión de 1233, que obligó a Radoslav a huir a Dubrovnik en 1234; se separaron y ella tomó el hábito.',
      'Anna is, according to the traditional genealogy, the daughter of Theodore Komnenos Doukas, lord of Epirus and later emperor at Thessaloniki, and Maria Petraliphaina, though the source warns that this parentage is not confirmed. Between October 1219 and February 1220 she married Stefan Radoslav, the eldest son of Stefan Nemanjić and Eudokia Angelina, as part of the peace between Serbia and Epirus. The life of St Sava tells of the marriage with “the daughter of the Greek emperor”. Her sway over the king set off the rebellion of 1233, which forced Radoslav to flee to Dubrovnik in 1234; they separated and she took the veil.'],
    reviews: {'spouse:STEFANRADOSLAVSER': [anna]},
  },
];

export const LINKS = [
  {id: 'VUKANSER', set: {reinos: ['Serbia', 'Zeta'], gobiernos: [gVukan, {territorio: 'Serbia', desde: 1202, hasta: 1203, titulo: 'Gran župan', clase: 'principado', condicion: 'efectivo', nota: 'Gobierno temporal con apoyo húngaro; no se prolonga después de la recuperación deStefan.'}]}, notesEn: {[gVukan.nota]: 'Grand Knez of Zeta (Duklja) as an appanage of Serbia from 1190; from 1196 he styles himself King of Duklja and Dalmatia. He abdicates around 1208 in favour of his son Đorđe.'},
    reviews: {[key(gVukan)]: [vukanZeta]}},
  {id: 'MILUTINSER', add: {conyuges: ['ANATERTERSER', 'JELISAVETAHUNSER']}, reviews: {'spouse:ANATERTERSER': [anaTerter], 'spouse:JELISAVETAHUNSER': [erzsebet]}},
  {id: 'ANANEDASERBUL', set: {madre: 'JELISAVETAHUNSER'}, reviews: {mother: [neda, erzsebet]}},
  {id: 'STEFANRADOSLAVSER', add: {conyuges: ['ANAANGELINASER']}, reviews: {'spouse:ANAANGELINASER': [anna]}},
];
