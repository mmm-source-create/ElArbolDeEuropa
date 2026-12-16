// 9.6 · The Kotromanić beyond Bosnia: Elizabeth of Kuyavia, wife of Ban Stephen II and mother of Elizabeth of
// Bosnia, Queen of Hungary and Poland, with her Piast father and grandfather (Casimir of Gniewkowo and Ziemomysł
// of Kuyavia, son of Casimir I); and the family of King Stephen Thomas: his first wife Vojača, mother of Stephen
// Tomašević, and his children by Catherine Kosača, Sigismund and Catherine, taken by the Ottomans in 1463.
// Source: Foundation for Medieval Genealogy (MedLands, Bosnia and Poland), quoted for every new claim.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote940/spec.mjs
const FMG = 'https://fmg.ac/Projects/MedLands/';
const S = {
  bos: ['Foundation for Medieval Genealogy · MedLands, Bosnia', FMG + 'BOSNIA.htm'],
  pol: ['Foundation for Medieval Genealogy · MedLands, Poland', FMG + 'POLAND.htm'],
};
const src = (k, locator, locatorEn) => ({title: S[k][0], url: S[k][1], locator, locatorEn});

export const LOTE = {carpeta: '940-casa-kotromanic', titulo: 'Casa Kotromanić: la rama de Cuyavia y los hijos de Esteban Tomás', grupoFuentes: 'Casa Kotromanić', revisado: '2026-12-16'};

const elzbieta = src('bos', 'Entrada de Esteban II Kotromanić: «m (Jun 1324) ELŹBIETA, daughter of KAZIMIERZ of Kujavia Prince of Inowraclaw and Gnesen [Piast] & his wife --- ([1315/20]-after 22 Aug 1345)»; «Stjepan Kotromanić & his wife had two children: … b) JELISAVETA ([1340]-…1387)».', 'Entry for Stephen II Kotromanić: “m (Jun 1324) ELŹBIETA, daughter of KAZIMIERZ of Kujavia Prince of Inowraclaw and Gnesen [Piast] & his wife --- ([1315/20]-after 22 Aug 1345)”; “Stjepan Kotromanić & his wife had two children: … b) JELISAVETA ([1340]-…1387)”.');
const elzPol = src('pol', 'Hijos de Casimiro, príncipe de Inowrocław y Gniewkowo: «ELŹBIETA ([1315/20]-after 22 Aug 1345). … m (Jun 1324) STJEPAN Kotromanić Ban of Bosnia».', 'Children of Casimir, Prince of Inowrocław and Gniewkowo: “ELŹBIETA ([1315/20]-after 22 Aug 1345). … m (Jun 1324) STJEPAN Kotromanić Ban of Bosnia”.');
const casimir = src('pol', 'Hijos de Ziemomysł: «KAZIMIERZ ([1277/80]-[22 Aug 1345/13 May 1350])»; la Chronica principum Polonie nombra a «ducem Lestkonem, ducem Primsil et ducem Kazimirum» como hijos de «Simisil», hijo de Casimiro; «KAZIMIERZ III Prince of Inowrocław and Gniewkowo».', 'Children of Ziemomysł: “KAZIMIERZ ([1277/80]-[22 Aug 1345/13 May 1350])”; the Chronica principum Polonie names “ducem Lestkonem, ducem Primsil et ducem Kazimirum” as children of “Simisil”, son of Casimir; “KAZIMIERZ III Prince of Inowrocław and Gniewkowo”.');
const ziemomysl = src('pol', 'Hijos de Casimiro I de Cuyavia: «ZIEMOMYSŁ ([1241/45]-[29 Oct/24 Dec] 1287)»; carta de 1252 de «Casimirus Dux Lanciciæ et Cujaviæ» que nombra a «Lestkonis et Semomisli filiorum nostrorum»; «He succeeded his father in 1267 as ZIEMOMYSŁ Prince of northern Kujavia, based at Inowrocław».', 'Children of Casimir I of Kuyavia: “ZIEMOMYSŁ ([1241/45]-[29 Oct/24 Dec] 1287)”; 1252 charter of “Casimirus Dux Lanciciæ et Cujaviæ” naming “Lestkonis et Semomisli filiorum nostrorum”; “He succeeded his father in 1267 as ZIEMOMYSŁ Prince of northern Kujavia, based at Inowrocław”.');
const vojaca = src('bos', 'Entrada de Esteban Tomás: «m firstly (repudiated 1445, marriage annulled in Rome) VOJAČA, daughter of ---»; «Stjepan Toma & his first wife had three children: i) STJEPAN Tomašević (-beheaded Jajce Jun 1463)».', 'Entry for Stephen Thomas: “m firstly (repudiated 1445, marriage annulled in Rome) VOJAČA, daughter of ---”; “Stjepan Toma & his first wife had three children: i) STJEPAN Tomašević (-beheaded Jajce Jun 1463)”.');
const zilmunt = src('bos', 'Entrada de Esteban Tomás: «Stjepan Toma & his second wife had two children: iv) ZILMUNT (1456-)»; «He was captured by the Ottomans in Jun 1463 and taken to Constantinople, where he converted to Islam. He served as Sanjak-Beg at Karas in Asia Minor in 1487».', 'Entry for Stephen Thomas: “Stjepan Toma & his second wife had two children: iv) ZILMUNT (1456-)”; “He was captured by the Ottomans in Jun 1463 and taken to Constantinople, where he converted to Islam. He served as Sanjak-Beg at Karas in Asia Minor in 1487”.');
const stipana = src('bos', 'Entrada de Esteban Tomás: «v) STIPANA [Katharina] (1460-)»; «She was captured by the Turks in Jun 1463 and became a Moslem»; segunda mujer: «KATARINA, daughter of STEFAN Vukčić Kosača».', 'Entry for Stephen Thomas: “v) STIPANA [Katharina] (1460-)”; “She was captured by the Turks in Jun 1463 and became a Moslem”; second wife: “KATARINA, daughter of STEFAN Vukčić Kosača”.');

export const PEOPLE = [
  {
    id: 'ZIEMOMYSLKUY',
    persona: {nombre: 'Ziemomysł de Cuyavia', dinastia: 'Piast', reinos: ['Polonia'], titulo: 'Duque', nac: 1243, nacAprox: true, muer: 1287,
      aliases: ['Ziemomysł inowrocławski', 'Siemomysł de Inowrocław'], padre: 'CASIM1KUY'},
    en: {name: 'Ziemomysł of Kuyavia', role: 'Duke of Inowrocław'},
    resumen: 'Hijo de Casimiro I de Cuyavia, príncipe de Inowrocław, en el norte de Cuyavia, de 1267 a 1287. Por su hijo Casimiro fue bisabuelo de Isabel de Bosnia, reina de Hungría y de Polonia.',
    summary: 'A son of Casimir I of Kuyavia, Prince of Inowrocław, in northern Kuyavia, from 1267 to 1287. Through his son Casimir he was the great-grandfather of Elizabeth of Bosnia, Queen of Hungary and Poland.',
    part: ['El príncipe de Inowrocław', 'The prince of Inowrocław',
      'Ziemomysł nació hacia 1241–1245, hijo de Casimiro I de Cuyavia y de su mujer Constanza; una carta de su padre de 1252 lo nombra junto a su hermano Leszek. En 1267 heredó el norte de Cuyavia, con capital en Inowrocław. En 1268 se casó con Salomé, hija del duque Sambor II de Pomerelia. Su hija Fenenna fue la primera esposa de Andrés III de Hungría, y su hijo menor, Casimiro de Gniewkowo, fue el padre de Isabel de Cuyavia, esposa de Esteban II Kotromanić. Murió a finales de 1287.',
      'Ziemomysł was born around 1241–1245, the son of Casimir I of Kuyavia and his wife Constance; a charter of his father from 1252 names him with his brother Leszek. In 1267 he inherited northern Kuyavia, with its seat at Inowrocław. In 1268 he married Salome, daughter of Duke Sambor II of Pomerelia. His daughter Fenenna was the first wife of Andrew III of Hungary, and his youngest son, Casimir of Gniewkowo, was the father of Elizabeth of Kuyavia, wife of Stephen II Kotromanić. He died at the end of 1287.'],
    reviews: {father: [ziemomysl], birth: [ziemomysl], death: [ziemomysl]},
  },
  {
    id: 'CASIMGNIEWKOWO',
    persona: {nombre: 'Casimiro de Gniewkowo', dinastia: 'Piast', reinos: ['Polonia'], titulo: 'Duque', nac: 1278, nacAprox: true, muer: 1350, muerAprox: true,
      aliases: ['Kazimierz gniewkowski', 'Casimiro de Inowrocław'], padre: 'ZIEMOMYSLKUY'},
    en: {name: 'Casimir of Gniewkowo', role: 'Duke of Inowrocław and Gniewkowo'},
    resumen: 'Hijo de Ziemomysł de Cuyavia, duque de Inowrocław y de Gniewkowo. Su hija Isabel de Cuyavia se casó en 1324 con Esteban II Kotromanić, ban de Bosnia, y fue la madre de Isabel de Bosnia.',
    summary: 'A son of Ziemomysł of Kuyavia, Duke of Inowrocław and Gniewkowo. His daughter Elizabeth of Kuyavia married Stephen II Kotromanić, Ban of Bosnia, in 1324 and was the mother of Elizabeth of Bosnia.',
    part: ['El duque de Gniewkowo', 'The duke of Gniewkowo',
      'Casimiro nació hacia 1277–1280, el menor de los hijos varones de Ziemomysł de Cuyavia y de Salomé de Pomerelia. Fue duque de Inowrocław y de Gniewkowo, un pequeño principado de Cuyavia. Se casó antes de 1309, aunque no se conoce el nombre de su mujer. Su hija Isabel de Cuyavia se casó en junio de 1324 con Esteban II Kotromanić, ban de Bosnia, y su hijo Ladislao el Blanco fue el último duque de Gniewkowo. Murió entre 1345 y 1350.',
      'Casimir was born around 1277–1280, the youngest son of Ziemomysł of Kuyavia and Salome of Pomerelia. He was Duke of Inowrocław and of Gniewkowo, a small principality in Kuyavia. He married before 1309, though his wife’s name is not known. His daughter Elizabeth of Kuyavia married Stephen II Kotromanić, Ban of Bosnia, in June 1324, and his son Władysław the White was the last Duke of Gniewkowo. He died between 1345 and 1350.'],
    reviews: {father: [casimir], birth: [casimir], death: [casimir]},
  },
  {
    id: 'ELZBIETAKUYBOS',
    persona: {nombre: 'Isabel de Cuyavia', dinastia: 'Piast', reinos: ['Polonia', 'Bosnia'], titulo: 'Consorte', nac: 1317, nacAprox: true,
      aliases: ['Elżbieta kujawska', 'Isabel de Gniewkowo'], padre: 'CASIMGNIEWKOWO', conyuges: ['STEPHEN2BOS']},
    en: {name: 'Elizabeth of Kuyavia', role: 'Consort of the Ban of Bosnia'},
    resumen: 'Hija de Casimiro de Gniewkowo, de los Piast de Cuyavia. En 1324 se casó con Esteban II Kotromanić, ban de Bosnia, y fue la madre de Isabel de Bosnia, esposa de Luis I de Hungría.',
    summary: 'A daughter of Casimir of Gniewkowo, of the Piasts of Kuyavia. In 1324 she married Stephen II Kotromanić, Ban of Bosnia, and was the mother of Elizabeth of Bosnia, wife of Louis I of Hungary.',
    part: ['Una Piast en Bosnia', 'A Piast in Bosnia',
      'Isabel, en polaco Elżbieta, nació hacia 1315–1320, hija de Casimiro de Gniewkowo y nieta de Ziemomysł de Cuyavia. En junio de 1324 se casó con Esteban II Kotromanić, ban de Bosnia, cuyo compromiso anterior con una hija del conde Meinhard de Ortenburg no había llegado a boda. Tuvieron un hijo, muerto niño, y una hija, Isabel de Bosnia, que en 1353 se casó en Cracovia con Luis I de Hungría y fue madre de las reinas María de Hungría y Eduvigis de Polonia. La última noticia de Isabel de Cuyavia es de agosto de 1345.',
      'Elizabeth, in Polish Elżbieta, was born around 1315–1320, the daughter of Casimir of Gniewkowo and granddaughter of Ziemomysł of Kuyavia. In June 1324 she married Stephen II Kotromanić, Ban of Bosnia, whose earlier betrothal to a daughter of Count Meinhard of Ortenburg had not ended in marriage. They had a son, who died young, and a daughter, Elizabeth of Bosnia, who married Louis I of Hungary at Kraków in 1353 and was the mother of the queens Mary of Hungary and Jadwiga of Poland. The last record of Elizabeth of Kuyavia dates from August 1345.'],
    reviews: {father: [elzPol, elzbieta], 'spouse:STEPHEN2BOS': [elzbieta, elzPol], birth: [elzbieta]},
  },
  {
    id: 'VOJACABOS',
    persona: {nombre: 'Vojača', reinos: ['Bosnia'], titulo: 'Consorte', aliases: ['Vojača de Bosnia'], conyuges: ['STEPHENTHOMASBOS']},
    en: {name: 'Vojača', role: 'First wife of Stephen Thomas of Bosnia'},
    resumen: 'Primera esposa de Esteban Tomás de Bosnia y madre de Esteban Tomašević, el último rey de Bosnia. Su marido la repudió en 1445 para casarse con Catalina Kosača, y Roma anuló el matrimonio.',
    summary: 'The first wife of Stephen Thomas of Bosnia and mother of Stephen Tomašević, the last King of Bosnia. Her husband repudiated her in 1445 to marry Catherine Kosača, and Rome annulled the marriage.',
    part: ['La esposa sacrificada a la paz', 'The wife sacrificed to peace',
      'De Vojača no se conoce la familia. Fue la primera mujer de Esteban Tomás de Bosnia, que reinaba desde 1443, y le dio tres hijos, entre ellos Esteban Tomašević, que heredó el trono en 1461. Para cerrar la guerra civil con el gran señor Esteban Vukčić Kosača, el rey la repudió en 1445 y al año siguiente se casó con la hija de este, Catalina Kosača; el matrimonio con Vojača fue anulado en Roma.',
      'Nothing is known of Vojača’s family. She was the first wife of Stephen Thomas of Bosnia, who reigned from 1443, and bore him three sons, among them Stephen Tomašević, who inherited the throne in 1461. To end the civil war with the great lord Stefan Vukčić Kosača, the king repudiated her in 1445 and the next year married Kosača’s daughter, Catherine Kosača; the marriage with Vojača was annulled in Rome.'],
    reviews: {'spouse:STEPHENTHOMASBOS': [vojaca]},
  },
  {
    id: 'SEGISMUNDOTOMBOS',
    persona: {nombre: 'Segismundo Tomašević', dinastia: 'Kotromanić', reinos: ['Bosnia', 'Imperio otomano'], titulo: 'Príncipe', nac: 1456,
      aliases: ['Žigmund Tomašević', 'Ishak Bey Kraloğlu'], padre: 'STEPHENTHOMASBOS', madre: 'KATARINAKOSACABOS'},
    en: {name: 'Sigismund Tomašević', role: 'Prince of Bosnia, Ottoman sanjak-bey'},
    resumen: 'Hijo de Esteban Tomás de Bosnia y de Catalina Kosača. Capturado por los otomanos en 1463, cuando cayó el reino, fue llevado a Constantinopla, se convirtió al islam y en 1487 era sanjak-bey de Karasi, en Asia Menor.',
    summary: 'A son of Stephen Thomas of Bosnia and Catherine Kosača. Captured by the Ottomans in 1463, when the kingdom fell, he was taken to Constantinople, converted to Islam and by 1487 was sanjak-bey of Karasi in Asia Minor.',
    part: ['El príncipe cautivo', 'The captive prince',
      'Segismundo nació en 1456, hijo de Esteban Tomás de Bosnia y de su segunda mujer, Catalina Kosača, y medio hermano de Esteban Tomašević. En junio de 1463, cuando los otomanos invadieron Bosnia y su hermano fue decapitado, él y su hermana Catalina Tomašević cayeron prisioneros. Llevado a Constantinopla, se convirtió al islam y entró al servicio del sultán: en 1487 gobernaba el sanjak de Karasi, en Asia Menor.',
      'Sigismund was born in 1456, the son of Stephen Thomas of Bosnia and his second wife, Catherine Kosača, and a half-brother of Stephen Tomašević. In June 1463, when the Ottomans invaded Bosnia and his brother was beheaded, he and his sister Catherine Tomašević were taken prisoner. Taken to Constantinople, he converted to Islam and entered the sultan’s service: in 1487 he governed the sanjak of Karasi in Asia Minor.'],
    reviews: {father: [zilmunt], mother: [zilmunt, stipana], birth: [zilmunt]},
  },
  {
    id: 'CATALINATOMBOS',
    persona: {nombre: 'Catalina Tomašević', dinastia: 'Kotromanić', reinos: ['Bosnia', 'Imperio otomano'], titulo: 'Princesa', nac: 1460,
      aliases: ['Katarina Tomašević', 'Stipana Tomašević'], padre: 'STEPHENTHOMASBOS', madre: 'KATARINAKOSACABOS'},
    en: {name: 'Catherine Tomašević', role: 'Princess of Bosnia'},
    resumen: 'Hija de Esteban Tomás de Bosnia y de Catalina Kosača. Cayó prisionera de los otomanos en 1463 junto a su hermano Segismundo Tomašević y se convirtió al islam.',
    summary: 'A daughter of Stephen Thomas of Bosnia and Catherine Kosača. She was taken prisoner by the Ottomans in 1463 with her brother Sigismund Tomašević and converted to Islam.',
    part: ['La princesa perdida', 'The lost princess',
      'Catalina, llamada también Stipana, nació en 1460, la hija menor de Esteban Tomás de Bosnia y de Catalina Kosača. Tenía tres años cuando los otomanos conquistaron Bosnia en junio de 1463: la capturaron con su hermano Segismundo Tomašević y la educaron en la fe musulmana.',
      'Catherine, also called Stipana, was born in 1460, the youngest child of Stephen Thomas of Bosnia and Catherine Kosača. She was three when the Ottomans conquered Bosnia in June 1463: she was captured with her brother Sigismund Tomašević and raised in the Muslim faith.'],
    reviews: {father: [stipana], mother: [stipana], birth: [stipana]},
  },
];

export const LINKS = [
  {id: 'STEPHEN2BOS', add: {conyuges: ['ELZBIETAKUYBOS']}, reviews: {'spouse:ELZBIETAKUYBOS': [elzbieta, elzPol]}},
  {id: 'ISABBOS', set: {madre: 'ELZBIETAKUYBOS'}, reviews: {mother: [elzbieta]}},
  {id: 'STEPHENTHOMASBOS', add: {conyuges: ['VOJACABOS']}, reviews: {'spouse:VOJACABOS': [vojaca]}},
  {id: 'STEPHENTOMASEVICBOS', set: {madre: 'VOJACABOS'}, reviews: {mother: [vojaca]}},
];
