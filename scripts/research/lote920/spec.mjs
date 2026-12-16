// 9.6 · The Přemyslids around Otakar I: his parents (Vladislav II and Judith of Thuringia), his half-brother
// Frederick, his first wife Adelaide of Meissen and her father Otto the Rich, his daughter Agnes of Prague, and the
// Opava branch founded by Nicholas I, the son of Otakar II. Until now Otakar I, Vladislav Henry, Dagmar, Ludmila and
// Margaret of Opava had no parents in the tree. Source: Foundation for Medieval Genealogy (MedLands), quoted for
// every new claim.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote920/spec.mjs
const FMG = 'https://fmg.ac/Projects/MedLands/';
const S = {
  boh: ['Foundation for Medieval Genealogy · MedLands, Bohemia', FMG + 'BOHEMIA.htm'],
  sil: ['Foundation for Medieval Genealogy · MedLands, Silesia (duques de Opava)', FMG + 'SILESIA.htm'],
  mei: ['Foundation for Medieval Genealogy · MedLands, Meissen', FMG + 'MEISSEN.htm'],
};
const src = (key, locator, locatorEn) => ({title: S[key][0], url: S[key][1], locator, locatorEn});
const key = g => `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`;
const J = 'juliano';

export const LOTE = {carpeta: '920-casa-premysl', titulo: 'Casa de Přemysl: Vladislav II, Otakar I y la rama de Opava', grupoFuentes: 'Casa de Přemysl', revisado: '2026-12-16'};

// Sourced passages used more than once.
const vladChildren = src('boh', 'Entrada de Jutta de Turingia: la Historia Brevis Principum Thuringiæ dice que casó con el rey de Bohemia y nombra a sus hijos «regem Odakarum et comitem Heinricum».', 'Entry for Jutta of Thuringia: the Historia Brevis Principum Thuringiæ says she married the king of Bohemia and names her sons “regem Odakarum et comitem Heinricum”.');
const adelaide = src('boh', 'Entrada de Otakar I: «m firstly (1187, divorced [1198/99]) ADELHEID von Meissen, daughter of OTTO "der Reicher" Markgraf von Meissen»; la Genealogica Wettinensis nombra a su marido «Odacarus qui postea fuit dux Bohemie».', 'Entry for Otakar I: “m firstly (1187, divorced [1198/99]) ADELHEID von Meissen, daughter of OTTO "der Reicher" Markgraf von Meissen”; the Genealogica Wettinensis names her husband “Odacarus qui postea fuit dux Bohemie”.');
const ottoKids = src('mei', 'Entrada de Otón «el Rico»: la Genealogica Wettinensis nombra «filios Albertum et Tidericum et filias Adela et Sophiam» como hijos de «Otho Misnensis marchio».', 'Entry for Otto “the Rich”: the Genealogica Wettinensis names “filios Albertum et Tidericum et filias Adela et Sophiam” as the children of “Otho Misnensis marchio”.');
const secondWife = src('boh', 'Entrada de Otakar I: «King Přemysl Otakar I & his second wife had nine children», entre ellos Wenceslao, Vladislav (margrave de Moravia 1224–1228), Přemysl (margrave 1228–1239) e Inés.', 'Entry for Otakar I: “King Přemysl Otakar I & his second wife had nine children”, among them Wenceslas, Vladislav (Margrave of Moravia 1224–1228), Přemysl (Margrave 1228–1239) and Agnes.');
const nicholas1 = src('sil', 'Capítulo «Dukes of Troppau»: «NIKOLAUS, illegitimate son of OTAKAR PŘEMYSL King of Bohemia & his mistress --- ([1255]-25 Jul 1318)»; «He was installed in 1281 as NIKOLAUS I Duke of Troppau».', 'Chapter “Dukes of Troppau”: “NIKOLAUS, illegitimate son of OTAKAR PŘEMYSL King of Bohemia & his mistress --- ([1255]-25 Jul 1318)”; “He was installed in 1281 as NIKOLAUS I Duke of Troppau”.');
const nicholas2 = src('sil', '«NIKOLAUS von Troppau, son of NIKOLAUS I Duke of Troppau [Přemyslid] & his wife Adelheid von Habsburg ([1288]-8 Dec 1365)»; «He succeeded his father in 1318 as NIKOLAUS II Duke of Troppau».', '“NIKOLAUS von Troppau, son of NIKOLAUS I Duke of Troppau [Přemyslid] & his wife Adelheid von Habsburg ([1288]-8 Dec 1365)”; “He succeeded his father in 1318 as NIKOLAUS II Duke of Troppau”.');
const margaret = src('sil', 'Hijos de Nicolás II y Ana de Ratibor: «MARGARETA ([1330]-[1363])»; la crónica de Beneš de Weitmil registra en 1350 la boda de Juan, hermano del rey Carlos, con «Margaretham, filiam Nicolai Ducis Oppauiæ».', 'Children of Nicholas II and Anna of Ratibor: “MARGARETA ([1330]-[1363])”; the chronicle of Beneš of Weitmil records in 1350 the marriage of John, brother of King Charles, to “Margaretham, filiam Nicolai Ducis Oppauiæ”.');

// ── Vladislav II, Duke (1140) and King (1158) of Bohemia ────────────────────
const gVlad = [
  {territorio: 'Bohemia', desde: 1140, hasta: 1158, titulo: 'Duque', clase: 'ducado', condicion: 'efectivo', nota: 'Sucede como duque de Bohemia en 1140.'},
  {territorio: 'Bohemia', desde: 1158, hasta: 1172, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo', nota: 'Coronado rey de Bohemia en Ratisbona el 18 de enero de 1158; su hijo Federico le sucede en 1172.', desdeFecha: '1158-01-18', calendarioFechas: J},
];
const gFed = [{territorio: 'Bohemia', desde: 1172, hasta: 1173, titulo: 'Duque', clase: 'ducado', condicion: 'efectivo', nota: 'Sucede a su padre en 1172 y es depuesto en 1173; vuelve brevemente en 1178.'}];
const gOtto = [{territorio: 'Meißen', desde: 1156, hasta: 1190, titulo: 'Margrave', clase: 'margraviato', condicion: 'efectivo', nota: 'Margrave de Meißen desde 1156; muere el 18 de febrero de 1190.', hastaFecha: '1190-02-18', calendarioFechas: J}];

export const PEOPLE = [
  {
    id: 'VLAD2BOH',
    persona: {nombre: 'Vladislav II de Bohemia', dinastia: 'Přemysl', reinos: ['Bohemia', 'Moravia'], titulo: 'Rey', muer: 1174, muerFecha: '1174-01-18', calendario: J,
      aliases: ['Vladislav II Přemyslovec'], conyuges: ['JUTTATURBOH'], gobiernos: gVlad},
    en: {name: 'Vladislaus II of Bohemia', role: 'Duke and King of Bohemia'},
    notesEn: {[gVlad[0].nota]: 'Succeeds as Duke of Bohemia in 1140.', [gVlad[1].nota]: 'Crowned King of Bohemia at Regensburg on 18 January 1158; his son Frederick succeeds him in 1172.'},
    resumen: 'Duque de Bohemia desde 1140 y rey desde 1158, el segundo Přemysl que llevó la corona. De su segundo matrimonio, con Judit de Turingia, nacieron Otakar I de Bohemia, el primer rey hereditario, y Vladislav Enrique de Moravia.',
    summary: 'Duke of Bohemia from 1140 and king from 1158, the second Přemyslid to wear the crown. His second marriage, to Judith of Thuringia, produced Ottokar I of Bohemia, the first hereditary king, and Vladislaus Henry of Moravia.',
    part: ['La primera corona de la dinastía', 'The dynasty’s first crown',
      'Vladislav era hijo del duque Vladislav I de Bohemia y de Richenza de Berg. En 1140 sucedió como duque de Bohemia, fundó el monasterio de Strahov y en 1147 partió a la segunda cruzada con Conrado III de Alemania. El emperador le dio la corona real, y fue coronado en Ratisbona el 18 de enero de 1158. Casó primero con Gertrudis de Austria, hija de Leopoldo III, madre de Federico de Bohemia y de Adalberto, arzobispo de Salzburgo, y en 1153 con Judit de Turingia, hija del landgrave Luis I. De este segundo matrimonio nacieron Otakar I de Bohemia y Vladislav Enrique de Moravia. En 1172 le sucedió Federico, y murió el 18 de enero de 1174.',
      'Vladislaus was the son of Duke Vladislaus I of Bohemia and Richenza of Berg. In 1140 he succeeded as Duke of Bohemia, founded the monastery of Strahov and in 1147 left on the Second Crusade with Conrad III of Germany. The emperor granted him the royal crown, and he was crowned at Regensburg on 18 January 1158. He married first Gertrude of Austria, daughter of Leopold III, mother of Frederick, Duke of Bohemia, and of Adalbert, Archbishop of Salzburg, and in 1153 Judith of Thuringia, daughter of Landgrave Louis I. From this second marriage came Ottokar I of Bohemia and Vladislaus Henry of Moravia. Frederick succeeded him in 1172, and he died on 18 January 1174.'],
    reviews: {
      [key(gVlad[0])]: [src('boh', 'Entrada de Vladislav II: «He succeeded in 1140 as VLADISLAV II Duke of Bohemia».', 'Entry for Vladislaus II: “He succeeded in 1140 as VLADISLAV II Duke of Bohemia”.')],
      [key(gVlad[1])]: [src('boh', 'Entrada de Vladislav II: «He was crowned King of Bohemia at Regensburg 18 Jan 1158»; entrada de Federico: «He succeeded in 1172 as FRIEDRICH Duke of Bohemia».', 'Entry for Vladislaus II: “He was crowned King of Bohemia at Regensburg 18 Jan 1158”; entry for Frederick: “He succeeded in 1172 as FRIEDRICH Duke of Bohemia”.')],
      'spouse:JUTTATURBOH': [src('boh', 'Entrada de Vladislav II: «m secondly (1153) JUTTA von Thüringen, daughter of LUDWIG I Landgraf of Thuringia».', 'Entry for Vladislaus II: “m secondly (1153) JUTTA von Thüringen, daughter of LUDWIG I Landgraf of Thuringia”.')],
      death: [src('boh', 'Entrada de Vladislav II: «(-18 Jan 1174, bur Strahow)»; necrologios de Windberg y Pernegg: «XV Kal Feb».', 'Entry for Vladislaus II: “(-18 Jan 1174, bur Strahow)”; necrologies of Windberg and Pernegg: “XV Kal Feb”.')],
    },
  },
  {
    id: 'JUTTATURBOH',
    persona: {nombre: 'Judit de Turingia', dinastia: 'Ludovingios', reinos: ['Bohemia'], titulo: 'Consorte', aliases: ['Judita Durynská'], conyuges: ['VLAD2BOH']},
    en: {name: 'Judith of Thuringia', role: 'Queen consort of Bohemia'},
    resumen: 'Hija del landgrave Luis I de Turingia y segunda esposa de Vladislav II de Bohemia, con quien casó en 1153. Fue la madre de Otakar I de Bohemia y de Vladislav Enrique de Moravia.',
    summary: 'A daughter of Landgrave Louis I of Thuringia and second wife of Vladislaus II of Bohemia, whom she married in 1153. She was the mother of Ottokar I of Bohemia and Vladislaus Henry of Moravia.',
    part: ['Una landgravina en Praga', 'A landgrave’s daughter in Prague',
      'Judit, llamada Jutta en las fuentes alemanas, era hija de Luis I, landgrave de Turingia, y de Eduviges de Gudensberg. En 1153 se casó con Vladislav II de Bohemia, entonces duque y desde 1158 rey. La Historia Brevis Principum Thuringiæ, que la cuenta entre las cuatro hijas del landgrave, nombra a sus hijos: el rey Otakar I de Bohemia y el conde Enrique, es decir, Vladislav Enrique de Moravia. Seguía viva después de 1174, y murió un 9 de septiembre.',
      'Judith, called Jutta in German sources, was the daughter of Louis I, Landgrave of Thuringia, and Hedwig of Gudensberg. In 1153 she married Vladislaus II of Bohemia, then duke and from 1158 king. The Historia Brevis Principum Thuringiæ, which counts her among the landgrave’s four daughters, names her sons: King Ottokar I of Bohemia and Count Henry, that is, Vladislaus Henry of Moravia. She was still alive after 1174, and died on a 9 September.'],
    reviews: {'spouse:VLAD2BOH': [src('boh', 'Entrada de Vladislav II: «m secondly (1153) JUTTA von Thüringen, daughter of LUDWIG I Landgraf of Thuringia & his wife Hedwig von Gudensberg (-9 Sep after 1174)».', 'Entry for Vladislaus II: “m secondly (1153) JUTTA von Thüringen, daughter of LUDWIG I Landgraf of Thuringia & his wife Hedwig von Gudensberg (-9 Sep after 1174)”.')]},
  },
  {
    id: 'FEDERICOBOH',
    persona: {nombre: 'Federico de Bohemia', dinastia: 'Přemysl', reinos: ['Bohemia', 'Moravia'], titulo: 'Duque', muer: 1189, muerFecha: '1189-03-25', calendario: J,
      aliases: ['Bedřich de Bohemia', 'Bedřich Přemyslovec'], padre: 'VLAD2BOH', gobiernos: gFed},
    en: {name: 'Frederick, Duke of Bohemia', role: 'Duke of Bohemia'},
    notesEn: {[gFed[0].nota]: 'Succeeds his father in 1172 and is deposed in 1173; he returns briefly in 1178.'},
    resumen: 'Hijo mayor de Vladislav II de Bohemia y de Gertrudis de Austria, duque de Bohemia en 1172–1173 y de nuevo desde 1178. Su hija Ludmila de Bohemia fue duquesa de Baviera por su boda con Luis I de Baviera.',
    summary: 'Eldest son of Vladislaus II of Bohemia and Gertrude of Austria, Duke of Bohemia in 1172–1173 and again from 1178. His daughter Ludmila of Bohemia became Duchess of Bavaria by her marriage to Louis I of Bavaria.',
    part: ['El hijo del primer matrimonio', 'The son of the first marriage',
      'Federico, en checo Bedřich, era hijo de Vladislav II de Bohemia y de su primera mujer, Gertrudis de Austria. En 1157 se casó con Isabel, hija del rey Géza II de Hungría. Fue duque de Olomouc desde 1169 y en 1172 sucedió a su padre como duque de Bohemia, pero fue depuesto al año siguiente; volvió en 1178 y en 1180 era también duque de Moravia. Murió el 25 de marzo de 1189. De sus hijas, Sofía casó con Alberto de Meißen, hijo de Otón de Meißen, y Ludmila de Bohemia con Luis I de Baviera, de quien descienden los Wittelsbach.',
      'Frederick, in Czech Bedřich, was the son of Vladislaus II of Bohemia and his first wife, Gertrude of Austria. In 1157 he married Elizabeth, daughter of King Géza II of Hungary. He was Duke of Olomouc from 1169 and in 1172 succeeded his father as Duke of Bohemia, but was deposed the next year; he returned in 1178 and in 1180 was also Duke of Moravia. He died on 25 March 1189. Of his daughters, Sophia married Albert of Meissen, son of Otto the Rich of Meissen, and Ludmila of Bohemia married Louis I of Bavaria, from whom the Wittelsbachs descend.'],
    reviews: {
      [key(gFed[0])]: [src('boh', 'Entrada de Federico: «Duke of Olmütz 1169. He succeeded in 1172 as FRIEDRICH Duke of Bohemia, was deposed in 1173, and restored briefly in 1178. Duke of Moravia 1180».', 'Entry for Frederick: “Duke of Olmütz 1169. He succeeded in 1172 as FRIEDRICH Duke of Bohemia, was deposed in 1173, and restored briefly in 1178. Duke of Moravia 1180”.')],
      father: [src('boh', 'Hijos de Vladislav II y Gertrudis: «FRIEDRICH (-25 Mar 1189)»; la Genealogia Ottonis II Ducis Bavariæ nombra a «Fridericus dux Boemie, frater Otakari Regis Boemie».', 'Children of Vladislaus II and Gertrude: “FRIEDRICH (-25 Mar 1189)”; the Genealogia Ottonis II Ducis Bavariæ names “Fridericus dux Boemie, frater Otakari Regis Boemie”.')],
      death: [src('boh', 'Entrada de Federico: «(-25 Mar 1189)»; necrologios de Windberg y Oberaltaich: «VIII Kal Apr».', 'Entry for Frederick: “(-25 Mar 1189)”; necrologies of Windberg and Oberaltaich: “VIII Kal Apr”.')],
    },
  },
  {
    id: 'OTTORICOMEISSEN',
    persona: {nombre: 'Otón de Meißen', sobrenombre: 'el Rico', dinastia: 'Wettin', reinos: ['Meißen'], titulo: 'Margrave', nac: 1125, nacAprox: true, muer: 1190, muerFecha: '1190-02-18', calendario: J,
      aliases: ['Otón el Rico', 'Otto der Reiche'], gobiernos: gOtto},
    en: {name: 'Otto the Rich of Meissen', role: 'Margrave of Meissen'},
    notesEn: {[gOtto[0].nota]: 'Margrave of Meissen from 1156; dies on 18 February 1190.'},
    resumen: 'Margrave de Meißen de 1156 a 1190, de la casa de Wettin, fundador del monasterio de Altzelle. Fue padre de Dietrich de Meißen y de Adela de Meißen, primera esposa de Otakar I de Bohemia.',
    summary: 'Margrave of Meissen from 1156 to 1190, of the house of Wettin, founder of the monastery of Altzelle. He was the father of Dietrich of Meissen and of Adelaide of Meissen, first wife of Ottokar I of Bohemia.',
    part: ['El margrave de la plata', 'The silver margrave',
      'Otón, hijo de Conrado el Grande de Wettin, nació hacia 1125 y sucedió en 1156 como margrave de Meißen. En 1162 fundó el monasterio cisterciense de Altzelle, donde fue enterrado. En 1167 firmó la alianza de Magdeburgo contra Enrique el León; en 1182 lo capturó el landgrave Luis de Turingia, y el emperador Federico I del Sacro Imperio lo hizo liberar. Su hijo Alberto llegó a encarcelarlo en 1188–1189. Casado con Eduviges de Brandeburgo, hija de Alberto el Oso, fue padre de Alberto, de Dietrich de Meißen, de Sofía y de Adela de Meißen. Murió el 18 de febrero de 1190.',
      'Otto, son of Conrad the Great of Wettin, was born around 1125 and succeeded in 1156 as Margrave of Meissen. In 1162 he founded the Cistercian monastery of Altzelle, where he was buried. In 1167 he signed the alliance of Magdeburg against Henry the Lion; in 1182 Landgrave Louis of Thuringia captured him, and Emperor Frederick I of the Holy Roman Empire had him released. His son Albert even imprisoned him in 1188–1189. Married to Hedwig of Brandenburg, daughter of Albert the Bear, he was the father of Albert, of Dietrich of Meissen, of Sophia and of Adelaide of Meissen. He died on 18 February 1190.'],
    reviews: {
      [key(gOtto[0])]: [src('mei', 'Entrada de Otón: «He succeeded in 1156 as OTTO "der Reiche" Markgraf von Meissen»; «([1125]-18 Feb 1190, bur Meissen Cathedral, Kloster Altzelle)».', 'Entry for Otto: “He succeeded in 1156 as OTTO "der Reiche" Markgraf von Meissen”; “([1125]-18 Feb 1190, bur Meissen Cathedral, Kloster Altzelle)”.')],
      birth: [src('mei', 'Entrada de Otón: «([1125]-18 Feb 1190 …)»; el año de nacimiento es una estimación de la fuente.', 'Entry for Otto: “([1125]-18 Feb 1190 …)”; the birth year is the source’s estimate.')],
      death: [src('mei', 'Entrada de Otón: el Chronicon Montis Serreni registra la muerte «1189 XII Kal Mar» (estilo antiguo) de «Otto Misnensis marchio»: 18 de febrero de 1190.', 'Entry for Otto: the Chronicon Montis Serreni records the death “1189 XII Kal Mar” (old style) of “Otto Misnensis marchio”: 18 February 1190.')],
    },
  },
  {
    id: 'ADELAMEISSEN',
    persona: {nombre: 'Adela de Meißen', dinastia: 'Wettin', reinos: ['Bohemia', 'Meißen'], titulo: 'Consorte', muer: 1211, muerFecha: '1211-02-01', calendario: J,
      aliases: ['Adelaida de Meißen', 'Adléta Míšeňská'], padre: 'OTTORICOMEISSEN', conyuges: ['OTAK1']},
    en: {name: 'Adelaide of Meissen', role: 'Queen consort of Bohemia'},
    resumen: 'Hija de Otón de Meißen y primera esposa de Otakar I de Bohemia, que la repudió en 1198–1199 por consanguinidad. Fue la madre de Dagmar de Bohemia, reina de Dinamarca.',
    summary: 'A daughter of Otto the Rich of Meissen and first wife of Ottokar I of Bohemia, who repudiated her in 1198–1199 on grounds of consanguinity. She was the mother of Dagmar of Bohemia, Queen of Denmark.',
    part: ['La reina repudiada', 'The repudiated queen',
      'Adela era hija de Otón de Meißen y de Eduviges de Brandeburgo. En 1187 se casó con Otakar I de Bohemia, entonces un príncipe sin trono. Tuvieron un hijo, Vratislav, y tres hijas: Dagmar de Bohemia, que casó en 1205 con Valdemar II de Dinamarca; Božislava, esposa del conde Enrique de Ortenburg, y Eduviges, monja en Gernrode. Ya rey, Otakar la repudió en 1198–1199 alegando su parentesco y se casó con Constanza de Hungría. Adela murió en Meißen el 1 de febrero de 1211.',
      'Adelaide was the daughter of Otto the Rich of Meissen and Hedwig of Brandenburg. In 1187 she married Ottokar I of Bohemia, then a prince without a throne. They had a son, Vratislaus, and three daughters: Dagmar of Bohemia, who married Valdemar II of Denmark in 1205; Božislava, wife of Count Henry of Ortenburg; and Hedwig, a nun at Gernrode. Once king, Ottokar repudiated her in 1198–1199 on the grounds of their kinship and married Constance of Hungary. Adelaide died at Meissen on 1 February 1211.'],
    reviews: {
      father: [ottoKids, adelaide],
      'spouse:OTAK1': [adelaide],
      death: [src('boh', 'Entrada de Otakar I, sobre su primera mujer: «(-Meissen 1 Feb 1211)».', 'Entry for Otakar I, on his first wife: “(-Meissen 1 Feb 1211)”.')],
    },
  },
  {
    id: 'INESPRAGA',
    persona: {nombre: 'Inés de Praga', dinastia: 'Přemysl', reinos: ['Bohemia'], titulo: 'Abadesa', nac: 1211, muer: 1282, muerFecha: '1282-03-02', calendario: J,
      aliases: ['Santa Inés de Praga', 'Anežka Česká', 'Agnes of Prague'], padre: 'OTAK1', madre: 'CONSTHUNBOH'},
    en: {name: 'Agnes of Prague', role: 'Princess of Bohemia and Poor Clare'},
    resumen: 'Hija de Otakar I de Bohemia y de Constanza de Hungría. Renunció a las bodas reales, entró en 1234 en el convento franciscano que había fundado en Praga y lo dirigió hasta su muerte en 1282. Fue canonizada en 1989.',
    summary: 'A daughter of Ottokar I of Bohemia and Constance of Hungary. She gave up royal marriages, entered in 1234 the Franciscan convent she had founded in Prague and led it until her death in 1282. She was canonised in 1989.',
    part: ['La princesa clarisa', 'The Poor Clare princess',
      'Inés, en checo Anežka, nació en 1211, la menor de los hijos de Otakar I de Bohemia y Constanza de Hungría, y hermana de Wenceslao I de Bohemia. Según los continuadores de Cosmas de Praga, en 1233 tomó el hábito franciscano, y desde 1234 vivió en el convento de San Francisco de Praga, del que fue superiora. Con su hermano el rey fundó el hospital de los cruzados de la estrella roja junto al puente de Praga. Murió el 2 de marzo de 1282 y fue canonizada el 12 de noviembre de 1989.',
      'Agnes, in Czech Anežka, was born in 1211, the youngest child of Ottokar I of Bohemia and Constance of Hungary and a sister of Wenceslaus I of Bohemia. According to the continuators of Cosmas of Prague, she took the Franciscan habit in 1233, and from 1234 she lived in the convent of St Francis in Prague, of which she was superior. With her brother the king she founded the hospital of the Crusaders of the Red Star by the Prague bridge. She died on 2 March 1282 and was canonised on 12 November 1989.'],
    reviews: {
      father: [src('boh', 'Hija 13 de Otakar I: «ANEZKA [Agnes] (1211-Prague St Franciscus 2 Mar 1282)»; los continuadores de Cosmas registran que «Agnes filia regis Prziemysl» se hizo monja franciscana en 1233.', 'Child 13 of Otakar I: “ANEZKA [Agnes] (1211-Prague St Franciscus 2 Mar 1282)”; the continuators of Cosmas record that “Agnes filia regis Prziemysl” became a Franciscan nun in 1233.')],
      mother: [src('boh', 'La Cronica Principum Regni Boemiæ la llama «Agnes filia Przyemisl dicti Ottagari Regis Boemiæ et filia Constantiæ sororis Andreæ Regis Ungariæ».', 'The Cronica Principum Regni Boemiæ calls her “Agnes filia Przyemisl dicti Ottagari Regis Boemiæ et filia Constantiæ sororis Andreæ Regis Ungariæ”.'), secondWife],
      birth: [src('boh', 'Entrada de Inés: «(1211-Prague St Franciscus 2 Mar 1282)».', 'Entry for Agnes: “(1211-Prague St Franciscus 2 Mar 1282)”.')],
      death: [src('boh', 'Entrada de Inés: muerte el «VI Non Mar» de 1281 (estilo antiguo) según la Cronica Principum Regni Boemiæ: 2 de marzo de 1282; canonizada el 12 de noviembre de 1989.', 'Entry for Agnes: death on “VI Non Mar” 1281 (old style) according to the Cronica Principum Regni Boemiæ: 2 March 1282; canonised on 12 November 1989.')],
    },
  },
  {
    id: 'NICOLAS1OPAVA',
    persona: {nombre: 'Nicolás I de Opava', dinastia: 'Přemysl-Opava', reinos: ['Moravia', 'Bohemia'], titulo: 'Duque', nac: 1255, nacAprox: true, muer: 1318, muerFecha: '1318-07-25', calendario: J,
      aliases: ['Mikuláš I. Opavský', 'Nikolaus I von Troppau'], padre: 'OTAK2'},
    en: {name: 'Nicholas I of Opava', role: 'Duke of Opava'},
    resumen: 'Hijo natural de Otakar II de Bohemia, legitimado en 1260 pero excluido del trono. Señor de Opava desde 1269 y duque desde 1281, fundó la rama de los Přemysl que gobernó Opava hasta el siglo XVI.',
    summary: 'An illegitimate son of Ottokar II of Bohemia, legitimised in 1260 but excluded from the throne. Lord of Opava from 1269 and duke from 1281, he founded the branch of the Přemyslids that ruled Opava until the sixteenth century.',
    part: ['El bastardo del rey de oro y hierro', 'The bastard of the iron and golden king',
      'Nicolás nació hacia 1255, hijo de Otakar II de Bohemia y de una amante cuyo nombre las crónicas no aclaran. Fue legitimado en 1260, pero ese mismo año se le excluyó de la sucesión. Su padre le dio Opava (Troppau), un territorio moravo en el borde de Silesia, en 1269, y en 1281 fue investido duque. En 1278 cayó prisionero en la batalla en la que murió Otakar II de Bohemia y fue llevado a Hungría. Hacia 1283 se casó con Adelaida, sobrina, según se cree, de Rodolfo I de Habsburgo. Murió el 25 de julio de 1318; su hijo Nicolás II de Opava le sucedió.',
      'Nicholas was born around 1255, the son of Ottokar II of Bohemia and a mistress whom the chronicles do not clearly name. He was legitimised in 1260, but excluded from the succession that same year. His father gave him Opava (Troppau), a Moravian territory on the edge of Silesia, in 1269, and in 1281 he was invested as duke. In 1278 he was captured in the battle in which Ottokar II of Bohemia was killed and taken to Hungary. Around 1283 he married Adelaide, believed to be a niece of Rudolf I of Germany. He died on 25 July 1318; his son Nicholas II of Opava succeeded him.'],
    reviews: {
      father: [nicholas1, src('sil', 'La Chronica Pragensis nombra «filium Nicolaum» entre los hijos del rey Přemysl y su amante, y añade que fue investido «Dux Oppaviæ»; «He was legitimated 6 Oct 1260, but excluded from succession to the throne of Bohemia 20 Oct 1260».', 'The Chronica Pragensis names “filium Nicolaum” among the children of King Přemysl and his mistress, adding that he was invested as “Dux Oppaviæ”; “He was legitimated 6 Oct 1260, but excluded from succession to the throne of Bohemia 20 Oct 1260”.')],
      birth: [nicholas1],
      death: [nicholas1],
    },
  },
  {
    id: 'NICOLAS2OPAVA',
    persona: {nombre: 'Nicolás II de Opava', dinastia: 'Přemysl-Opava', reinos: ['Moravia', 'Bohemia'], titulo: 'Duque', nac: 1288, nacAprox: true, muer: 1365, muerFecha: '1365-12-08', calendario: J,
      aliases: ['Mikuláš II. Opavský', 'Nikolaus II von Troppau'], padre: 'NICOLAS1OPAVA'},
    en: {name: 'Nicholas II of Opava', role: 'Duke of Opava and Racibórz'},
    resumen: 'Hijo de Nicolás I de Opava, duque de Opava desde 1318 y de Racibórz desde 1337. Fue el padre de Margarita de Opava, esposa de Juan Enrique de Moravia, el hermano de Carlos IV de Luxemburgo.',
    summary: 'Son of Nicholas I of Opava, Duke of Opava from 1318 and of Racibórz from 1337. He was the father of Margaret of Opava, wife of John Henry of Moravia, the brother of Charles IV of Luxembourg.',
    part: ['Opava y Racibórz', 'Opava and Racibórz',
      'Nicolás nació hacia 1288, hijo de Nicolás I de Opava y de Adelaida de Habsburgo. En 1318 el rey de Bohemia lo invistió del ducado de Opava. Ese año se casó con Ana, hija del duque piasta Premislao de Racibórz, y cuando murió su cuñado Leszek, en 1337, Juan I de Bohemia le confió Racibórz, que defendió en 1345 frente al rey de Polonia. Casó después con Eduviges de Oleśnica y con Jutta de Niemodlin. De su primer matrimonio nacieron Hanuš, duque de Racibórz, y Margarita de Opava, que en 1350 se casó con Juan Enrique de Moravia, hermano de Carlos IV de Luxemburgo. Murió el 8 de diciembre de 1365.',
      'Nicholas was born around 1288, the son of Nicholas I of Opava and Adelaide of Habsburg. In 1318 the King of Bohemia invested him with the duchy of Opava. That year he married Anna, daughter of the Piast duke Przemysław of Racibórz, and when his brother-in-law Leszek died in 1337, John of Bohemia entrusted Racibórz to him, which he defended in 1345 against the King of Poland. He later married Hedwig of Oleśnica and Jutta of Niemodlin. His first marriage produced Hanuš, Duke of Racibórz, and Margaret of Opava, who in 1350 married John Henry of Moravia, brother of Charles IV of Luxembourg. He died on 8 December 1365.'],
    reviews: {father: [nicholas2], birth: [nicholas2], death: [nicholas2]},
  },
];

// Existing people who gain parents or spouses.
export const LINKS = [
  {id: 'OTAK1', set: {padre: 'VLAD2BOH', madre: 'JUTTATURBOH'}, add: {conyuges: ['ADELAMEISSEN']}, reviews: {
    father: [src('boh', 'Entrada de Otakar I: «PŘEMYSL OTAKAR of Bohemia, son of WLADISLAW II King of Bohemia & his second wife Jutta of Thuringia (before 1170-15 Dec 1230)».', 'Entry for Otakar I: “PŘEMYSL OTAKAR of Bohemia, son of WLADISLAW II King of Bohemia & his second wife Jutta of Thuringia (before 1170-15 Dec 1230)”.')],
    mother: [vladChildren],
    'spouse:ADELAMEISSEN': [adelaide],
  }},
  {id: 'VLADHENMOR', set: {padre: 'VLAD2BOH', madre: 'JUTTATURBOH'}, reviews: {
    father: [src('boh', 'Hijos de Vladislav II y Jutta: «VLADISLAV HEINRICH (-12 Aug 1222)»; «Duke of Olmütz 1193-1194 and 1197-1222».', 'Children of Vladislaus II and Jutta: “VLADISLAV HEINRICH (-12 Aug 1222)”; “Duke of Olmütz 1193-1194 and 1197-1222”.')],
    mother: [vladChildren],
  }},
  {id: 'DAGMARBOH', set: {madre: 'ADELAMEISSEN'}, reviews: {
    mother: [src('boh', 'Hijos de Otakar I y su primera mujer, Adela: «MARGARETA (-Ribe 24 May 1212)»; la Genealogica Wettinensis dice que una de las hijas casó con el «regi Dacie»; «She was known as DAGMAR in Denmark».', 'Children of Otakar I and his first wife, Adelaide: “MARGARETA (-Ribe 24 May 1212)”; the Genealogica Wettinensis says one of the daughters married the “regi Dacie”; “She was known as DAGMAR in Denmark”.')],
  }},
  {id: 'LUDMILABOHBAV', set: {padre: 'FEDERICOBOH'}, reviews: {
    father: [src('boh', 'Hijos de Federico: «LUDMILLA ([1170]-4 Aug 1240, bur Seligenthal)»; la Genealogia Ottonis II Ducis Bavariæ nombra a «Ludmilam» como hija de «Fridericus dux Boemie» y a su segundo marido «Ludwicus dux Bawarie».', 'Children of Frederick: “LUDMILLA ([1170]-4 Aug 1240, bur Seligenthal)”; the Genealogia Ottonis II Ducis Bavariæ names “Ludmilam” as daughter of “Fridericus dux Boemie” and her second husband “Ludwicus dux Bawarie”.')],
  }},
  {id: 'VLAD2MOR', set: {madre: 'CONSTHUNBOH'}, reviews: {mother: [secondWife]}},
  {id: 'PREMYSLMOR', set: {madre: 'CONSTHUNBOH'}, reviews: {mother: [secondWife]}},
  {id: 'VLAD3MOR', set: {madre: 'CUNS'}, reviews: {
    mother: [src('boh', 'Entrada de Wenceslao I y Cunegunda de Suabia: «King Wenzel I & his wife had five children: 1. VLADISLAV (-3 Jan 1247)»; la Chronica Pragensis añade que Vladislav tuvo «Morauiæ Marchionatum».', 'Entry for Wenceslas I and Kunigunde of Swabia: “King Wenzel I & his wife had five children: 1. VLADISLAV (-3 Jan 1247)”; the Chronica Pragensis adds that Vladislav held “Morauiæ Marchionatum”.')],
  }},
  {id: 'DIETRICHMEISSEN', set: {padre: 'OTTORICOMEISSEN'}, reviews: {father: [ottoKids]}},
  {id: 'MARGOPAVA', set: {padre: 'NICOLAS2OPAVA'}, reviews: {father: [margaret]}},
];
