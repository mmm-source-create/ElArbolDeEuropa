// V11.5 · The Kazakh khans (c. 1465–1847) and the Töre, the house of Jochi's descendants that gave them.
// Manuel's tree of the Kazakh khans (December 2026) guided the selection; every person, filiation and reign
// below is checked against e-history.kz, the Kazakh national history portal (its biographies, drawn from the
// Kazakh national encyclopedia, and its chapters on the Kazakh Khanate in the 16th and 17th–18th centuries),
// and against Zh. M. Sabitov's study of the genealogy and chronology of the 17th–18th century khans, published
// in the e-history.kz library. Reigns that the sources give only approximately carry that in their note.
// Left out for want of a source reachable from here: Buydash, Ahmed, Togym, Uali, Batyr and the later khans of
// the Junior Zhuz (Eraly, Esim, Aishuak, Zhantore, Shergazy).
//   node scripts/research/aplicar-lote.mjs scripts/research/v11/kazajistan-spec.mjs
const EH = 'https://e-history.kz/en/prominent-figures/show/';
const S = {
  barak: ['e-history.kz · Barak khan', EH + '12799'],
  kerei: ['e-history.kz · Kerey Khan', EH + '12725'],
  janibek: ['e-history.kz · Zhanibek Khan', EH + '12740'],
  burunduk: ['e-history.kz · Burunduk Khan', EH + '12741'],
  kasym: ['e-history.kz · Kasym Khan', EH + '12742'],
  mamash: ['e-history.kz · Mamash Khan', EH + '12745'],
  tahir: ['e-history.kz · Tahir khan', EH + '12760'],
  haqnazar: ['e-history.kz · Aknazar', EH + '12756'],
  tauke: ['e-history.kz · Tauke Khan', EH + '12748'],
  kaip: ['e-history.kz · Kaiyp khan', EH + '12796'],
  sameke: ['e-history.kz · Sameke khan', EH + '12797'],
  abilmambet: ['e-history.kz · Abilmambet khan', EH + '12800'],
  abulkhair: ['e-history.kz · Abulkhair (Abilkhair)', EH + '12716'],
  abylai: ['e-history.kz · Abylay Khan (Abilmansur)', EH + '12717'],
  zholbarys: ['e-history.kz · Zholbarys Khan', EH + '12789'],
  bokei: ['e-history.kz · Bokey Khan', EH + '12801'],
  kenesary: ['e-history.kz · Kenesary Khan', EH + '12724'],
  h16: ['e-history.kz · Kazakh Khanate in the XVI century', 'https://e-history.kz/en/history-of-kazakhstan/show/9555'],
  h17: ['e-history.kz · Socio-economic and political situation of the Kazakh Khanate in XVII–XVIII centuries', 'https://e-history.kz/en/history-of-kazakhstan/show/9557'],
  sabitov: ['Zh. M. Sabitov · Вопросы генеалогии и хронологии правления ханов Казахского ханства 17 – первой трети 18 века (biblioteca de e-history.kz)',
    'https://e-history.kz/storage/upload/library_ru_files/iblock/972/97208d20163847df6742f15632251a03.pdf'],
};
// The sources are in English or Russian: the quotation is the same in both editions.
const q = (key, text) => ({title: S[key][0], url: S[key][1], locator: `«${text}».`, locatorEn: `“${text}”.`});
const T = 'Kanato kazajo', D = 'Töre';
const kan = (desde, hasta, nota, extra = {}) => ({territorio: T, desde, hasta, titulo: 'Kan', clase: 'gobierno', condicion: 'efectivo', nota, ...extra});
const zhuz = (ambito, desde, hasta, nota) => kan(desde, hasta, nota, {condicion: 'rama', ambito});
const key = g => `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`;
const notes = (govs, en) => Object.fromEntries(govs.map((g, i) => [g.nota, en[i]]));
const person = (id, persona, en, govs, govEn, resumen, summary, part, reviews) => ({
  id, persona: {dinastia: D, reinos: [T], titulo: 'Kan', ...persona, ...(govs.length ? {gobiernos: govs} : {})},
  en, notesEn: notes(govs, govEn), resumen, summary, part, reviews: {...Object.fromEntries(govs.map((g, i) => [key(g), reviews.gov[i]])), ...reviews.rest},
});

export const LOTE = {carpeta: '997-janes-kazajos', titulo: 'Los janes kazajos y la casa Töre', grupoFuentes: 'Kanato kazajo: e-history.kz y Sabitov', revisado: '2026-12-21'};

const gKerei = [kan(1465, 1474, 'Funda hacia 1465 el kanato con Janibek Kan en el valle del Chu; muere en la guerra con los shibánidas, en el invierno de 1473 a 1474.')];
const gJanibek = [kan(1474, 1480, 'Gobierna, según la fuente, «presumiblemente» de 1474 a 1480, tras la muerte de Kerei Kan.')];
const gBurunduk = [kan(1480, 1511, 'Hereda de su padre Kerei Kan el poder sobre el kanato hacia 1480 y lo conserva, con el poder real cada vez más en manos de Kasym, hasta 1511.')];
const gKasym = [kan(1511, 1521, 'Gobierna de hacia 1511 a 1521: con él el kanato alcanza su mayor poder. Muere en el duro invierno de 1521 a 1522.')];
const gMamash = [kan(1521, 1522, 'Sucede a su padre Kasym Kan; muere en las luchas entre sultanes en el año 928 de la hégira (diciembre de 1521 a noviembre de 1522).')];
const gTahir = [kan(1523, 1531, 'Gobierna hacia 1523/1524–1531/1532, tras la muerte de Mamash Kan; muere entre sus súbditos kirguises.')];
const gHaqnazar = [kan(1538, 1580, 'Reina de 1538 a 1580 y devuelve al kanato su fuerza tras las guerras y luchas internas.')];
const gShygai = [kan(1580, 1582, 'Kan a la muerte de Haqnazar Kan; su nombre aparece por última vez en las fuentes en 1582.')];
const gTauekel = [kan(1582, 1598, 'Sucede a Shygai Kan, en un año que las fuentes no precisan; muere en Taskent en 1598 de las heridas de una batalla.')];
const gEsim = [kan(1598, 1628, 'Kan de 1598 a 1628, a la muerte de Tauekel Kan; disputa Taskent a los astrajánidas de Bujará.')];
const gZhangir = [kan(1643, 1652, 'Proclamado kan tras las luchas que siguen a la muerte de su padre; muere en 1652.')];
const gTauke = [kan(1680, 1715, 'Gobierna unos treinta y cinco años, de 1680 a 1715 (1718 según otras fuentes), la «edad de oro» de la memoria kazaja.')];
const gKaip = [kan(1715, 1718, 'Kan tras la muerte de Tauke Kan, con residencia en Turkestán, de 1715 a 1718; muere en 1719.')];
const gBolat = [kan(1718, 1723, 'Proclamado kan supremo según las reglas de sucesión a la muerte de su padre Tauke Kan; Sabitov fecha su reinado de 1718 a 1723.')];
const gSameke = [zhuz('Zhuz Medio', 1723, 1738, 'Kan del zhuz Medio, con residencia en Turkestán, desde 1723 (1719 o 1724 según otras fuentes) hasta su muerte, hacia 1738.')];
const gAbilmambet = [zhuz('Zhuz Medio', 1739, 1771, 'Kan del zhuz Medio tras la muerte de Sameke Kan (hacia 1738) hasta su propia muerte en 1771; en 1737–1738 había sido kan del zhuz Mayor.')];
const gAbulkhair = [zhuz('Zhuz Menor', 1710, 1748, 'Kan del zhuz Menor de 1710 a 1748; en octubre de 1731 acepta la soberanía de Rusia. Muere asesinado por el sultán Barak el 12 de agosto de 1748.')];
const gZholbarys = [zhuz('Zhuz Mayor', 1720, 1740, 'Kan del zhuz Mayor, con residencia en Taskent, de 1720 hasta que lo asesinan en una mezquita de la ciudad el 5 de abril de 1740.')];
const gAbylai = [kan(1771, 1781, 'Proclamado kan de los tres zhuzes en 1771 a la muerte de Abilmambet Kan, aunque Rusia y China solo lo reconocen como kan del zhuz Medio; muere en 1781.')];
const gBokei = [zhuz('Horda de Bukéi', 1812, 1815, 'Fundador de la Horda de Bukéi, entre el Ural y el Volga, desde 1801; kan de 1812 a su muerte, el 21 de mayo de 1815.')];
const gZhangirB = [zhuz('Horda de Bukéi', 1828, 1845, 'Jefe de la Horda de Bukéi desde 1828, al llegar a la mayoría de edad; a su muerte, en 1845, el poder de los janes queda abolido.')];
const gKenesary = [kan(1841, 1847, 'Último kan del kanato kazajo, de 1841 a 1847, al frente de la lucha contra el Imperio ruso, en la que muere.')];

export const PEOPLE = [
  person('KZBARAK', {nombre: 'Barak Kan', aliases: ['Barak Khan', 'Barak Khan of the White Horde'], muer: 1428},
    {name: 'Barak Khan', role: 'Khan of the White Horde'}, [], [],
    'Kan de la Horda Blanca (Ak Orda) de 1423 a 1428, hijo de Koirichak y nieto de Urus Kan. Recuperó las tierras del Sir Daria frente a Ulugh Beg y fue el padre de Janibek Kan, uno de los fundadores del kanato kazajo.',
    'Khan of the White Horde (Ak Orda) from 1423 to 1428, a son of Koirichak and grandson of Urus Khan. He won back the Syr Darya lands from Ulugh Beg and was the father of Janibek Khan, one of the founders of the Kazakh Khanate.',
    ['El kan de Sygnak', 'The khan of Sygnak',
      'Barak era hijo de Koirichak y nieto de Urus Kan, descendientes de Jochi, el hijo mayor de Gengis Kan. En la descomposición de la Horda de Oro se impuso a sus rivales y en 1422 dominaba la mayor parte de la estepa del Kipchak, del bajo Sir Daria al mar de Aral. Kan de la Horda Blanca desde 1423, reclamó a Ulugh Beg las tierras del Sir Daria que habían sido de su abuelo y lo derrotó en 1427 junto a Sygnak. Murió en 1428 luchando contra Mahmud oglan, sultán de Mogolistán. Su hijo Janibek Kan fundaría con Kerei Kan el kanato kazajo.',
      'Barak was a son of Koirichak and a grandson of Urus Khan, descendants of Jochi, Genghis Khan’s eldest son. As the Golden Horde broke up he overcame his rivals, and by 1422 he held most of the Kipchak steppe, from the lower Syr Darya to the Aral Sea. Khan of the White Horde from 1423, he claimed from Ulugh Beg the Syr Darya lands that had been his grandfather’s and defeated him in 1427 near Sygnak. He died in 1428 fighting Mahmud oglan, sultan of Moghulistan. His son Janibek Khan would found the Kazakh Khanate with Kerei Khan.'],
    {gov: [], rest: {death: [q('barak', 'Date of birth is unknown, died in 1428. From 1423 to 1428 was the khan of Ak Orda (White Horde). He was the son of Kuyrshik khan and grandson of Urys khan')]}}),

  person('KZKEREI', {nombre: 'Kerei Kan', aliases: ['Kerey Khan', 'Kerei Khan', 'Giray Khan'], muer: 1474, muerAprox: true},
    {name: 'Kerei Khan', role: 'Khan of the Kazakhs'}, gKerei,
    ['Founds the khanate with Janibek Khan in the Chu valley around 1465; dies in the war with the Shibanids in the winter of 1473–1474.'],
    'Primer kan del kanato kazajo, que fundó hacia 1465 con su primo Janibek Kan tras dejar con sus súbditos el ulus de Abulkhair el shibánida. Bisnieto de Urus Kan, murió hacia 1474 en la guerra por el dominio de la estepa; le sucedió su hijo Burunduk Kan.',
    'The first khan of the Kazakh Khanate, which he founded around 1465 with his cousin Janibek Khan after leaving the ulus of Abulkhair the Shibanid with their followers. A great-grandson of Urus Khan, he died around 1474 in the war for the steppe; his son Burunduk Khan succeeded him.',
    ['La fundación del kanato', 'The founding of the khanate',
      'Kerei era hijo único de Bolat, hijo de Toqtaqiya, y bisnieto de Urus Kan. Tras la muerte de Barak Kan, el shibánida Abulkhair se hizo con el poder en la Horda Blanca. Hacia 1455–1465 Kerei y Janibek Kan emigraron con sus súbditos al Zhetisu occidental, donde Esen Buga, kan de Mogolistán, les dio tierras junto al río Chu. Hacia 1465–1466 fundaron allí el kanato kazajo, un paso decisivo en la formación del pueblo kazajo. Muerto Abulkhair hacia 1468, lucharon con sus sucesores por la estepa del Kipchak oriental. Kerei murió en esa guerra: las fuentes lo nombran por última vez en el invierno de 1473 a 1474. De sus hijos solo Burunduk Kan llegó a kan.',
      'Kerei was the only son of Bolat, son of Toqtaqiya, and a great-grandson of Urus Khan. After the death of Barak Khan the Shibanid Abulkhair took power in the White Horde. Between about 1455 and 1465 Kerei and Janibek Khan migrated with their followers to western Zhetysu, where Esen Buqa, khan of Moghulistan, gave them land by the Chu river. Around 1465–1466 they founded the Kazakh Khanate there, a decisive step in the formation of the Kazakh people. After Abulkhair’s death around 1468 they fought his successors for the eastern Kipchak steppe. Kerei died in that war: the sources last mention him in the winter of 1473–1474. Of his sons only Burunduk Khan became khan.'],
    {gov: [[q('kerei', 'All this led to the formation of about 1465/66 Kerey.-Hanmi and Janibek Khan of the Kazakh Khanate'), q('kerei', 'His name istricheskih sources for the last time mentioned in connection with the events of winter 1473/74')]],
      rest: {death: [q('kerei', 'In the course of this struggle Kerey Khan was killed. His name istricheskih sources for the last time mentioned in connection with the events of winter 1473/74')]}}),

  person('KZJANIBEK', {nombre: 'Janibek Kan', aliases: ['Zhanibek Khan', 'Janibek Khan', 'Abu Said', 'Abu Sa’id'], muer: 1480, muerAprox: true, padre: 'KZBARAK'},
    {name: 'Janibek Khan', role: 'Khan of the Kazakhs'}, gJanibek,
    ['Rules, according to the source, “presumably” from 1474 to 1480, after the death of Kerei Khan.'],
    'Cofundador del kanato kazajo con Kerei Kan y su kan, según parece, de 1474 a 1480. Hijo de Barak Kan, su nombre de nacimiento era Abu Said. De sus nueve hijos descienden casi todos los janes kazajos posteriores, entre ellos Kasym Kan.',
    'Co-founder of the Kazakh Khanate with Kerei Khan and, it seems, its khan from 1474 to 1480. A son of Barak Khan, his birth name was Abu Said. Nearly all later Kazakh khans, Kasym Khan among them, descend from his nine sons.',
    ['El padre de los janes', 'The father of the khans',
      'Según la genealogía de Abu al-Ghazi, Janibek, de nombre Abu Said, era hijo de Barak Kan, nieto de Koirichak y bisnieto de Urus Kan, en la línea de Tuqa-Timur, el decimotercer hijo de Jochi. Con Kerei Kan dejó el ulus del shibánida Abulkhair y fundó hacia 1465 el kanato kazajo junto al río Chu. A la muerte de Kerei gobernó el kanato, presumiblemente de 1474 a 1480. Tuvo nueve hijos: entre ellos Kasym Kan, Adik y Zhadik, de quienes descienden Tahir Kan, Shygai Kan y los janes de los siglos XVII y XVIII; de otro hijo, Usek, descendía Abulkhair Kan.',
      'According to the genealogy of Abu al-Ghazi, Janibek, named Abu Said, was a son of Barak Khan, a grandson of Koirichak and a great-grandson of Urus Khan, in the line of Tuqa-Timur, Jochi’s thirteenth son. With Kerei Khan he left the ulus of the Shibanid Abulkhair and founded the Kazakh Khanate by the Chu river around 1465. On Kerei’s death he ruled the khanate, presumably from 1474 to 1480. He had nine sons: among them Kasym Khan, Adik and Zhadik, from whom Tahir Khan, Shygai Khan and the khans of the 17th and 18th centuries descend; Abulkhair Khan descended from another son, Usek.'],
    {gov: [[q('janibek', 'Kazakh Khan, one of the founders of the Kazakh Khanate and its ruler, presumably, in the years 1474-1480')]],
      rest: {father: [q('janibek', 'his son Urus Khan, his son Koirchak Khan, his son Barak-Khan, his son of Abu Said, surnamed Jani Beg Khan')]}}),

  person('KZBURUNDUK', {nombre: 'Burunduk Kan', aliases: ['Burunduk Khan', 'Buryndyk Khan', 'Baranduk Khan'], muer: 1511, padre: 'KZKEREI'},
    {name: 'Burunduk Khan', role: 'Khan of the Kazakhs'}, gBurunduk, ['Inherits power over the khanate from his father Kerei Khan around 1480 and keeps it, with real power ever more in Kasym’s hands, until 1511.'],
    'Tercer kan kazajo, de hacia 1480 a 1511, hijo de Kerei Kan. En su reinado el poder real pasó poco a poco a su primo Kasym, que acabó desterrándolo; murió en Samarcanda.',
    'The third Kazakh khan, from about 1480 to 1511, a son of Kerei Khan. During his reign real power passed gradually to his cousin Kasym, who in the end sent him into exile; he died at Samarkand.',
    ['Kan entre sultanes', 'A khan among sultans',
      'Burunduk heredó el poder de su padre Kerei Kan, según la Tarij-i Rashidi, y gobernó el kanato kazajo presumiblemente de 1480 a 1511. Las fuentes de su reinado nombran a varios sultanes poderosos que mandaban sobre sus propias tribus bajo el kan supremo, sobre todo los hijos de Janibek Kan. El más influyente, Kasym, mandaba la caballería de Burunduk en las guerras con el shibánida Muhammad Shaybani y lo derrotó en Sygnak en 1510. Kasym acabó con el poder en sus manos y desterró a Burunduk, que murió en Samarcanda en 1511.',
      'Burunduk inherited power from his father Kerei Khan, according to the Tarikh-i Rashidi, and ruled the Kazakh Khanate presumably from 1480 to 1511. The sources for his reign name several powerful sultans who led their own tribes under the supreme khan, above all the sons of Janibek Khan. The most influential, Kasym, led Burunduk’s cavalry in the wars with the Shibanid Muhammad Shaybani and defeated him at Sygnak in 1510. Kasym ended up holding power and sent Burunduk into exile; he died at Samarkand in 1511.'],
    {gov: [[q('burunduk', 'Third Khan of the Kazakh Khanate, the ruler of the Kazakh Khanate presumably in the years 1480-1511, the son of Kerey Khan')]],
      rest: {father: [q('burunduk', 'the son of Kerey Khan. According to the "Tarikh-i-Rashidi" Chipmunk Khan inherited the power of the Kazakh Khanate after his father Kerey Khan')],
        death: [q('burunduk', 'Death day 1511'), q('kasym', 'Eventually he sent Baranduk Khan into exile who died at Samarkand')]}}),

  person('KZKASYM', {nombre: 'Kasym Kan', aliases: ['Kasym Khan', 'Qasim Khan', 'Kasym Beg'], muer: 1521, muerAprox: true, padre: 'KZJANIBEK'},
    {name: 'Kasym Khan', role: 'Khan of the Kazakhs'}, gKasym,
    ['Rules from about 1511 to 1521: under him the khanate reaches its greatest power. He dies in the harsh winter of 1521–1522.'],
    'Kan kazajo de hacia 1511 a 1521 e hijo de Janibek Kan, el primero que unió de verdad a las tribus kazajas. Con él el kanato alcanzó su mayor poder, cerca de un millón de habitantes, y la tradición le atribuye las leyes llamadas «el camino claro de Kasym».',
    'Kazakh khan from about 1511 to 1521 and a son of Janibek Khan, the first to truly unite the Kazakh tribes. Under him the khanate reached its greatest power, with about a million people, and tradition credits him with the laws called “Kasym’s bright road”.',
    ['La cumbre del kanato', 'The height of the khanate',
      'Kasym era hijo de Janibek Kan. Las fuentes lo citan por primera vez en la década de 1480, al frente de la caballería de Burunduk Kan en las guerras con Muhammad Shaybani, a quien derrotó en Sygnak en 1510. Impuesto a Burunduk, gobernó de hacia 1511 a 1521 y afirmó su dominio sobre la estepa kazaja; en su tiempo el kanato llegó a un millón de habitantes y Europa occidental conoció a los kazajos por los escritos del diplomático austríaco Segismundo de Herberstein. La tradición le atribuye las leyes del «camino claro de Kasym». Se casó con la viuda de su hermano Adik. Murió en el duro invierno de 1521 a 1522 y le sucedió su hijo Mamash Kan.',
      'Kasym was a son of Janibek Khan. The sources first mention him in the 1480s, leading Burunduk Khan’s cavalry in the wars with Muhammad Shaybani, whom he defeated at Sygnak in 1510. Having prevailed over Burunduk, he ruled from about 1511 to 1521 and asserted his dominance over the Kazakh steppe; in his time the khanate reached a million people, and western Europe learned of the Kazakhs from the writings of the Austrian diplomat Sigismund von Herberstein. Tradition credits him with the laws of “Kasym’s bright road”. He married the widow of his brother Adik. He died in the harsh winter of 1521–1522 and his son Mamash Khan succeeded him.'],
    {gov: [[q('kasym', 'Kasym Khan, Kasym Beg was the leader of the Kazakh Khanate from about 1511 to 1523'), q('h16', 'Kazakh Khanate reached its greatest power in the first quarter of the XVI century, especially under the rule of Kasym Khan (1512 - 1521 years)')]],
      rest: {father: [q('kasym', 'He was the son of Jani Beg Khan who was one of the founding fathers of Kazakh Khanate')],
        death: [q('mamash', 'The harsh winter in 1522 and in this cold winter of seventy-six year-old Kasim Khan died'), q('h16', 'after the death of Kasym Khan his son Mamash (1521-1522 years) established himself on the throne')]}}),

  person('KZADIK', {nombre: 'Adik', titulo: 'Sultán', aliases: ['Adik Sultan', 'Adik Khan'], padre: 'KZJANIBEK'},
    {name: 'Adik', role: 'Kazakh sultan'}, [], [],
    'Sultán kazajo, hijo de Janibek Kan y hermano mayor de Kasym Kan. Su hijo Tahir Kan gobernó el kanato tras la muerte de Mamash Kan.',
    'A Kazakh sultan, son of Janibek Khan and elder brother of Kasym Khan. His son Tahir Khan ruled the khanate after the death of Mamash Khan.',
    ['El hermano de Kasym', 'Kasym’s brother',
      'Adik era hijo de Janibek Kan y el mayor de los hermanos de Kasym Kan. Se casó con Sultan Nigar Khanim, hija de Yunus, kan de Mogolistán; a su muerte, Kasym tomó a la viuda por esposa. Su hijo Tahir Kan fue kan de los kazajos de hacia 1523 a 1531.',
      'Adik was a son of Janibek Khan and the eldest of Kasym Khan’s brothers. He married Sultan Nigar Khanim, daughter of Yunus, khan of Moghulistan; on his death Kasym took the widow as his wife. His son Tahir Khan was khan of the Kazakhs from about 1523 to 1531.'],
    {gov: [], rest: {father: [q('kasym', 'Kasym Khan had a brother named Adik Khan who was married to Sultana Nigar Khanim, daughter of Yunus Khan of Moghulistan')]}}),

  person('KZMAMASH', {nombre: 'Mamash Kan', aliases: ['Mamash Khan', 'Muhammad-Husain'], muer: 1522, muerAprox: true, padre: 'KZKASYM'},
    {name: 'Mamash Khan', role: 'Khan of the Kazakhs'}, gMamash, ['Succeeds his father Kasym Khan; dies in the struggles among the sultans in the year 928 of the Hijra (December 1521 to November 1522).'],
    'Quinto kan kazajo, hijo y sucesor de Kasym Kan. Su breve reinado, en 1521 y 1522, coincidió con las luchas entre sultanes que debilitaron el kanato; murió en ellas.',
    'The fifth Kazakh khan, son and successor of Kasym Khan. His short reign, in 1521 and 1522, coincided with the struggles among the sultans that weakened the khanate; he died in them.',
    ['Un reinado breve', 'A short reign',
      'Mamash sucedió a su padre Kasym Kan, muerto en el duro invierno de 1521 a 1522, según Muhammad Haidar. Su reinado fue corto: las disputas entre los sultanes descendientes de Jochi debilitaban el kanato, y la alianza de los janes de Mogolistán y de los uzbekos lo amenazaba desde fuera. Murió en esas luchas en el año 928 de la hégira, entre diciembre de 1521 y noviembre de 1522; según la fuente, ahogado por el peso de sus armas en el tumulto. Le sucedió su primo Tahir Kan.',
      'Mamash succeeded his father Kasym Khan, who died in the harsh winter of 1521–1522, according to Muhammad Haidar. His reign was short: quarrels among the sultans descended from Jochi weakened the khanate, and the alliance of the khans of Moghulistan and the Uzbeks threatened it from outside. He died in those struggles in the year 928 of the Hijra, between December 1521 and November 1522; according to the source, crushed by the weight of his armour in the throng. His cousin Tahir Khan succeeded him.'],
    {gov: [[q('h16', 'after the death of Kasym Khan his son Mamash (1521-1522 years) established himself on the throne')]],
      rest: {father: [q('mamash', 'Moms-Sultan became Khan of the Kazakh Khanate after the death of his father - Kasim Khan')],
        death: [q('mamash', 'in 928 AH, that is, in the period between December 1, 1521 and November 19, 1522')]}}),

  person('KZTAHIR', {nombre: 'Tahir Kan', aliases: ['Tahir Khan', 'Takhir Khan'], muer: 1531, muerAprox: true, padre: 'KZADIK'},
    {name: 'Tahir Khan', role: 'Khan of the Kazakhs'}, gTahir, ['Rules from about 1523/1524 to 1531/1532, after the death of Mamash Khan; dies among his Kyrgyz subjects.'],
    'Sexto kan kazajo, de hacia 1523 a 1531, hijo de Adik y sobrino de Kasym Kan. Sus derrotas ante los shibánidas, los nogais y los janes de Mogolistán y su crueldad debilitaron el kanato; murió entre sus súbditos kirguises.',
    'The sixth Kazakh khan, from about 1523 to 1531, a son of Adik and nephew of Kasym Khan. His defeats by the Shibanids, the Nogais and the khans of Moghulistan, and his cruelty, weakened the khanate; he died among his Kyrgyz subjects.',
    ['Un kan sin fortuna', 'A khan without fortune',
      'Tahir era hijo de Adik, el hermano mayor de Kasym Kan, y gobernó tras la muerte de Mamash Kan, de hacia 1523/1524 a 1531/1532. No logró acabar con las luchas entre sultanes; sus guerras con los shibánidas del Sir Daria fracasaron y la relación con la Horda de Nogái fue tensa. Buscó amparo en Sultán Said, kan de Mogolistán, con cuyo hijo casó a su hermana, pero en 1524 rompió con él al atraerse a parte de los kirguises. Hacia 1526 solo conservaba su influencia en el Zhetisu. Según la fuente, su crueldad le enajenó a sus súbditos, que lo abandonaron; murió entre 1529 y 1531 entre los kirguises.',
      'Tahir was a son of Adik, Kasym Khan’s elder brother, and ruled after the death of Mamash Khan, from about 1523/1524 to 1531/1532. He failed to end the struggles among the sultans; his wars with the Shibanids of the Syr Darya failed and relations with the Nogai Horde were tense. He sought the protection of Sultan Said, khan of Moghulistan, whose son married his sister, but in 1524 he broke with him by winning over part of the Kyrgyz. By 1526 he kept his influence only in Zhetysu. According to the source, his cruelty alienated his subjects, who deserted him; he died between 1529 and 1531 among the Kyrgyz.'],
    {gov: [[q('h16', 'Takhir Khan ruled in about 1523/24- 1531/32 years')]],
      rest: {father: [q('tahir', 'He was the son of Adik sultan, the eldest brother of Kasym khan')],
        death: [q('tahir', 'He died between 1529-1531 among his Kyrgyz servants')]}}),

  person('KZHAQNAZAR', {nombre: 'Haqnazar Kan', aliases: ['Haqnazar Khan', 'Aknazar', 'Khaknazar', 'Hak-Nazar Khan'], nac: 1515, nacAprox: true, muer: 1580, padre: 'KZKASYM'},
    {name: 'Haqnazar Khan', role: 'Khan of the Kazakhs'}, gHaqnazar, ['Reigns from 1538 to 1580 and restores the khanate’s strength after the wars and internal strife.'],
    'Kan kazajo de 1538 a 1580, hijo de Kasym Kan. Tras años de guerras y luchas internas devolvió la fuerza al kanato: venció a los oirates y a Mogolistán, dominó a la mayoría de los clanes del zhuz Mayor y amenazó Taskent.',
    'Kazakh khan from 1538 to 1580, a son of Kasym Khan. After years of wars and internal strife he restored the khanate’s strength: he beat the Oirats and Moghulistan, brought most of the clans of the Senior Zhuz under his rule and threatened Tashkent.',
    ['Cuarenta y dos años de reinado', 'Forty-two years on the throne',
      'Haqnazar, hijo de Kasym Kan, nació hacia 1510–1520 y reinó de 1538 a 1580, más que ningún otro kan. Fue proclamado según el viejo rito: alzado sobre un fieltro blanco por cuatro nobles. Venció a los oirates en 1554 y al sultán Abd al-Latif, hijo del kan de Mogolistán, en 1555, con lo que dominó la mayor parte de los clanes del zhuz Mayor; algunos kirguises lo reconocieron también como kan. En 1560 derrotó por completo a las fuerzas de Mogolistán y sus tropas amenazaron Taskent. Los kazajos, los baskires y los nogais guardaron su memoria; la formación de los tres zhuzes se remonta a su reinado. Le sucedió Shygai Kan.',
      'Haqnazar, a son of Kasym Khan, was born around 1510–1520 and reigned from 1538 to 1580, longer than any other khan. He was proclaimed by the old rite: raised on a white felt by four nobles. He beat the Oirats in 1554 and Sultan Abd al-Latif, son of the khan of Moghulistan, in 1555, and so ruled most of the clans of the Senior Zhuz; some Kyrgyz also recognised him as khan. In 1560 he routed the forces of Moghulistan and his troops threatened Tashkent. Kazakhs, Bashkirs and Nogais kept his memory; the formation of the three zhuzes goes back to his reign. Shygai Khan succeeded him.'],
    {gov: [[q('haqnazar', '(around 1510/20 — 80) (reigned in 1538-1580) — statesman, military leader, khan. Son of Kasym Khan'), q('h16', 'Entering the imperial throne, Hak-Nazar Khan (1538 - 1580 years) battled Oirats and Abdur-Rashid Khan of Mogulistan')]],
      rest: {father: [q('haqnazar', 'statesman, military leader, khan. Son of Kasym Khan')],
        birth: [q('haqnazar', 'Birthday 1510/20 Death day 1580')], death: [q('haqnazar', 'Birthday 1510/20 Death day 1580')]}}),

  person('KZZHADIK', {nombre: 'Zhadik', titulo: 'Sultán', aliases: ['Zhadik Sultan', 'Jadik'], padre: 'KZJANIBEK'},
    {name: 'Zhadik', role: 'Kazakh sultan'}, [], [],
    'Sultán kazajo, hijo de Janibek Kan y padre de Shygai Kan. De su línea, la rama mayor de la casa, salieron casi todos los janes kazajos desde 1580.',
    'A Kazakh sultan, son of Janibek Khan and father of Shygai Khan. Nearly all Kazakh khans from 1580 came from his line, the senior branch of the house.',
    ['La rama de Zhadik', 'The line of Zhadik',
      'Zhadik era hijo de Janibek Kan. Él no llegó a reinar, pero su hijo Shygai Kan sucedió a Haqnazar Kan en 1580, y de Shygai descienden Tauekel Kan, Esim Kan, Tauke Kan, Abilmambet Kan y Abylai Kan. Las fuentes kazajas llaman por eso «dinastía de Zhadik» a la rama mayor de los janes.',
      'Zhadik was a son of Janibek Khan. He did not reign himself, but his son Shygai Khan succeeded Haqnazar Khan in 1580, and Tauekel Khan, Esim Khan, Tauke Khan, Abilmambet Khan and Abylai Khan descend from Shygai. Kazakh sources therefore call the senior branch of the khans the “Zhadik dynasty”.'],
    {gov: [], rest: {father: [q('h16', 'Shigay became a khan; he was the son of Zhadik Sultan, grandson of Janinek Khan')]}}),

  person('KZSHYGAI', {nombre: 'Shygai Kan', aliases: ['Shygai Khan', 'Shigai Khan', 'Shigay Khan'], muer: 1582, muerAprox: true, padre: 'KZZHADIK'},
    {name: 'Shygai Khan', role: 'Khan of the Kazakhs'}, gShygai, ['Khan on the death of Haqnazar Khan; his name appears in the sources for the last time in 1582.'],
    'Kan kazajo a la muerte de Haqnazar Kan, en 1580, hijo de Zhadik y nieto de Janibek Kan. Aliado del shibánida Abd Allah, que le dio Jujand en 1581, murió hacia 1582 a los ochenta años y fue enterrado cerca de Bujará.',
    'Kazakh khan on the death of Haqnazar Khan in 1580, a son of Zhadik and grandson of Janibek Khan. An ally of the Shibanid Abd Allah, who gave him Khujand in 1581, he died around 1582 at about eighty and was buried near Bukhara.',
    ['El aliado de Bujará', 'Bukhara’s ally',
      'Shygai era hijo de Zhadik y nieto de Janibek Kan. A la muerte de Haqnazar Kan, en 1580, fue proclamado kan. Él y sus hijos lucharon junto al shibánida Abd Allah contra Nauruz Ahmad y los suyos, y en junio de 1581 Abd Allah le dio en herencia Jujand por su ayuda. Las fuentes lo mencionan por última vez en 1582; murió hacia los ochenta años y fue enterrado en Kumushkent, cerca de Bujará. Le sucedió su hijo Tauekel Kan, y otro hijo, Esim Kan, reinaría después.',
      'Shygai was a son of Zhadik and a grandson of Janibek Khan. On the death of Haqnazar Khan in 1580 he was proclaimed khan. He and his sons fought alongside the Shibanid Abd Allah against Nauruz Ahmad and his sons, and in June 1581 Abd Allah gave him Khujand in inheritance for his help. The sources last mention him in 1582; he died at about eighty and was buried at Kumushkent, near Bukhara. His son Tauekel Khan succeeded him, and another son, Esim Khan, would reign later.'],
    {gov: [[q('h16', 'After the death of Hak-Nazar Khan, Shigay became a khan'), q('h16', 'For the last time name of Shigay Khan is mentioned in 1582 according to the sources')]],
      rest: {father: [q('h16', 'Shigay became a khan; he was the son of Zhadik Sultan, grandson of Janinek Khan')],
        death: [q('h16', 'For the last time name of Shigay Khan is mentioned in 1582 according to the sources. He died at the age of about 80 years')]}}),

  person('KZTAUEKEL', {nombre: 'Tauekel Kan', aliases: ['Tauekel Khan', 'Tawakkul Khan', 'Tavekel Khan'], muer: 1598, padre: 'KZSHYGAI'},
    {name: 'Tauekel Khan', role: 'Khan of the Kazakhs'}, gTauekel, ['Succeeds Shygai Khan, in a year the sources do not give; dies at Tashkent in 1598 of wounds from a battle.'],
    'Kan kazajo de hacia 1582 a 1598, hijo de Shygai Kan. Rompió con el protectorado de Bujará e invadió el Estado shibánida; murió en Taskent en 1598 de las heridas de una batalla.',
    'Kazakh khan from about 1582 to 1598, a son of Shygai Khan. He broke away from Bukhara’s patronage and invaded the Shibanid state; he died at Tashkent in 1598 of wounds from a battle.',
    ['La guerra con los shibánidas', 'The war with the Shibanids',
      'Tauekel, hijo de Shygai Kan, gobernó tras su padre, aunque las fuentes no precisan el año. Enérgico y ambicioso, no se resignó a seguir bajo la tutela del shibánida Abd Allah de Bujará y aprovechó la crisis de su Estado para invadirlo. En una de las batallas siguientes cayó gravemente herido; se retiró a Taskent y murió allí en 1598. Le sucedió su hermano Esim Kan.',
      'Tauekel, a son of Shygai Khan, ruled after his father, though the sources do not give the year. Energetic and ambitious, he would not stay under the patronage of the Shibanid Abd Allah of Bukhara and used the crisis of his state to invade it. In one of the battles that followed he was badly wounded; he withdrew to Tashkent and died there in 1598. His brother Esim Khan succeeded him.'],
    {gov: [[q('h16', 'Tauekel Khan ruled after Shigay Khan. Exact starting year of his reign is not defined in sources'), q('h16', 'Tauekel Khan was seriously wounded, went to Tashkent and died there in 1598')]],
      rest: {father: [q('sabitov', 'По сообщению посла хана Таваккуля, сына Шигая')],
        death: [q('h16', 'In one of the next battles, Tauekel Khan was seriously wounded, went to Tashkent and died there in 1598')]}}),

  person('KZESIM', {nombre: 'Esim Kan', aliases: ['Esim Khan', 'Yesim Khan', 'Ishim Khan'], muer: 1628, muerAprox: true, padre: 'KZSHYGAI'},
    {name: 'Esim Khan', role: 'Khan of the Kazakhs'}, gEsim, ['Khan from 1598 to 1628, on the death of Tauekel Khan; contests Tashkent with the Ashtarkhanids of Bukhara.'],
    'Kan kazajo de 1598 a 1628, hijo de Shygai Kan y hermano de Tauekel Kan. Disputó Taskent a los astrajánidas de Bujará y a otro kan kazajo, Tursun; la tradición une sus costumbres a las de Kasym Kan en las leyes de Tauke Kan.',
    'Kazakh khan from 1598 to 1628, a son of Shygai Khan and brother of Tauekel Khan. He contested Tashkent with the Ashtarkhanids of Bukhara and with another Kazakh khan, Tursun; tradition joins his customs to Kasym Khan’s in the laws of Tauke Khan.',
    ['Taskent disputada', 'Tashkent contested',
      'Esim, hijo de Shygai Kan, fue kan de los kazajos a la muerte de su hermano Tauekel Kan, de 1598 a 1628, mientras otro kan, Batyr, hijo de Tauekel, gobernaba también una parte del kanato. Taskent pasó varias veces de sus manos a las de los astrajánidas de Bujará, Wali Muhammad e Imam Quli, y a las de otro kan kazajo, Tursun. A su muerte siguieron años de luchas internas, hasta que su hijo Zhangir Kan fue proclamado kan. La tradición kazaja recuerda las «antiguas costumbres» de Esim, que los jueces de Tauke Kan fundieron después con las de Kasym Kan.',
      'Esim, a son of Shygai Khan, was khan of the Kazakhs on the death of his brother Tauekel Khan, from 1598 to 1628, while another khan, Batyr, a son of Tauekel, also ruled part of the khanate. Tashkent passed several times from his hands to those of the Ashtarkhanids of Bukhara, Wali Muhammad and Imam Quli, and to another Kazakh khan, Tursun. His death was followed by years of internal strife, until his son Zhangir Khan was proclaimed khan. Kazakh tradition remembers Esim’s “ancient customs”, which Tauke Khan’s judges later merged with Kasym Khan’s.'],
    {gov: [[q('h17', 'After the death of Tauekel Khan, Esim Khan (1598 - 1628) became the Khan of the Kazakhs')]],
      rest: {father: [q('sabitov', 'Ишим (1598-1628), сын Шигая, сына Джадика')],
        death: [q('sabitov', 'Ишим-хан (1627-28)')]}}),

  person('KZZHANGIR', {nombre: 'Zhangir Kan', aliases: ['Zhangir Khan', 'Jangir Khan', 'Jahangir Khan', 'Salqam Zhangir'], muer: 1652, padre: 'KZESIM'},
    {name: 'Zhangir Khan', role: 'Khan of the Kazakhs'}, gZhangir, ['Proclaimed khan after the struggles that followed his father’s death; dies in 1652.'],
    'Kan kazajo de 1643 a 1652, hijo de Esim Kan. Se enfrentó a la expansión de los yungares: fue su prisionero y, liberado, los contuvo en 1643 en Orbulak. Murió en 1652 en la guerra con ellos y fue enterrado en Turkestán; le sucedería su hijo Tauke Kan.',
    'Kazakh khan from 1643 to 1652, a son of Esim Khan. He faced the expansion of the Dzungars: he was their prisoner and, once free, held them back at Orbulak in 1643. He died in 1652 in the war with them and was buried at Turkestan; his son Tauke Khan would succeed him.',
    ['La batalla de Orbulak', 'The battle of Orbulak',
      'Zhangir, hijo de Esim Kan, fue proclamado kan tras los años de luchas que siguieron a la muerte de su padre. En la guerra con los yungares, los kalmukos de las fuentes, cayó prisionero y recobró la libertad por fortuna. En 1643, en Orbulak, resistió con una fuerza pequeña al gran ejército yungar del kontaishi Batur, y en 1647 se hizo la paz. Murió en 1652 en otra batalla contra los yungares y fue enterrado en Turkestán. De su matrimonio con una hija de Batur nació Tauke Kan, que reinó desde 1680.',
      'Zhangir, a son of Esim Khan, was proclaimed khan after the years of strife that followed his father’s death. In the war with the Dzungars, the Kalmyks of the sources, he was taken prisoner and regained his freedom by chance. In 1643 at Orbulak he held off the great Dzungar army of the khong tayiji Batur with a small force, and peace was made in 1647. He died in 1652 in another battle against the Dzungars and was buried at Turkestan. His marriage to a daughter of Batur produced Tauke Khan, who reigned from 1680.'],
    {gov: [[q('sabitov', 'Джангир (1643-1652), сын Ишима'), q('h17', 'In the end, Esim Khan’s son, Jangir (Jahangir,Yangir, Yangar) was proclaimed Khan')]],
      rest: {father: [q('h17', 'In the end, Esim Khan’s son, Jangir (Jahangir,Yangir, Yangar) was proclaimed Khan')],
        death: [q('sabitov', 'Джангир (?-1652), сын Ишима'), q('tauke', 'In 1652 after the death of Jangir khan, the son of Khan Esim')]}}),

  person('KZTAUKE', {nombre: 'Tauke Kan', aliases: ['Tauke Khan', 'Tauke the Wise', 'Az Tauke'], muer: 1715, muerAprox: true, padre: 'KZZHANGIR'},
    {name: 'Tauke Khan', role: 'Khan of the Kazakhs'}, gTauke, ['Rules for some thirty-five years, from 1680 to 1715 (1718 in other sources), the “golden age” of Kazakh memory.'],
    'Kan kazajo de 1680 a 1715, hijo de Zhangir Kan y nieto de Esim Kan. Mantuvo unidos los tres zhuzes frente a los yungares y dio a los kazajos el código de las «siete leyes» (Zheti Zhargy); la memoria kazaja llama a su reinado la «edad de oro». Tras su muerte el kanato se dividió en tres zhuzes.',
    'Kazakh khan from 1680 to 1715, a son of Zhangir Khan and grandson of Esim Khan. He kept the three zhuzes united against the Dzungars and gave the Kazakhs the code of the “seven laws” (Zheti Zhargy); Kazakh memory calls his reign the “golden age”. After his death the khanate split into three zhuzes.',
    ['Las siete leyes', 'The seven laws',
      'Tauke, hijo y sucesor de Zhangir Kan y nieto de Esim Kan, encabezó la sociedad kazaja unos treinta y cinco años, de 1680 a 1715 o 1718. Cuando los kazajos se dividían ya en zhuzes, siguió siendo kan de los tres y quiso limitar el poder de los sultanes gobernando cada zhuz mediante sus jueces, los biys. Luchó a la vez con los astrajánidas por las ciudades del Sir Daria y con los yungares, a los que venció hacia 1710 tras reunir a los tres zhuzes, y en 1692 entró en relación con Pedro I de Rusia. La tradición le atribuye el código Zheti Zhargy, que siete biys reunidos en Kultobe formaron con las viejas costumbres de Kasym Kan y Esim Kan. A su muerte, el kanato se repartió entre los janes de los tres zhuzes; su hijo Bolat Kan fue proclamado kan supremo.',
      'Tauke, son and successor of Zhangir Khan and grandson of Esim Khan, led Kazakh society for some thirty-five years, from 1680 to 1715 or 1718. With the Kazakhs already dividing into zhuzes, he remained khan of all three and sought to limit the sultans’ power by governing each zhuz through its judges, the biys. He fought at once the Ashtarkhanids for the towns of the Syr Darya and the Dzungars, whom he beat around 1710 after uniting the three zhuzes, and in 1692 he entered into relations with Peter I of Russia. Tradition credits him with the Zheti Zhargy code, which seven biys gathered at Kultobe drew from the old customs of Kasym Khan and Esim Khan. On his death the khanate was shared among the khans of the three zhuzes; his son Bolat Khan was proclaimed supreme khan.'],
    {gov: [[q('h17', 'the son and successor of Jangir Khan, Tauke was the head of the Kazakh society for about 35 years (1680 - 1715/18\'s)'), q('sabitov', 'Тауке (1680-1715), сын Джангира, сына Ишима')]],
      rest: {father: [q('sabitov', 'Тауке (1680-1715), сын Джангира, сына Ишима')],
        death: [q('sabitov', 'Тауке-хан (1715), сын Джангир-хана')]}}),

  person('KZKAIP', {nombre: 'Kaip Kan', aliases: ['Kaip Khan', 'Kaiyp Khan', 'Qaip Khan'], muer: 1719},
    {name: 'Kaip Khan', role: 'Khan of the Kazakhs'}, gKaip, ['Khan after the death of Tauke Khan, residing at Turkestan, from 1715 to 1718; dies in 1719.'],
    'Kan kazajo tras la muerte de Tauke Kan, de 1715 a 1718, con residencia en Turkestán; descendía de Esim Kan por otra rama. Buscó una alianza militar con Rusia contra los yungares y murió en 1719.',
    'Kazakh khan after the death of Tauke Khan, from 1715 to 1718, residing at Turkestan; he descended from Esim Khan by another line. He sought a military alliance with Russia against the Dzungars and died in 1719.',
    ['Entre los yungares y Rusia', 'Between the Dzungars and Russia',
      'Kaip, descendiente de Esim Kan por su hijo Syrdak, gobernó el kanato tras la muerte de Tauke Kan, de 1715 a 1718, según Sabitov, con residencia en la ciudad de Turkestán. Su posición era difícil: los yungares amenazaban por el este y los baskires y los kalmukos por el oeste. En 1716 sus embajadores comunicaron en Tobolsk al gobernador de Siberia, Matvéi Gagarin, su deseo de una alianza militar con Rusia contra el kanato yungar y de comercio libre en Siberia. Murió en 1719. En esos años Abulkhair Kan aparecía ya también como kan de la estepa.',
      'Kaip, a descendant of Esim Khan through his son Syrdak, ruled the khanate after the death of Tauke Khan, from 1715 to 1718 according to Sabitov, residing at the town of Turkestan. His position was difficult: the Dzungars threatened from the east and the Bashkirs and Kalmyks from the west. In 1716 his envoys told the governor of Siberia, Matvei Gagarin, at Tobolsk of his wish for a military alliance with Russia against the Dzungar Khanate and for free trade in Siberia. He died in 1719. In those years Abulkhair Khan also already appeared as a khan of the steppe.'],
    {gov: [[q('sabitov', 'Каип (1715-1718), сын Хисроу, сына Сырдака, сына Ишима'), q('kaip', 'He governed the Kazakh khanate after Tauke khan')]],
      rest: {death: [q('kaip', 'Kaiyp (GaiypMukambetov) is the Kazakh khan during (mid.17 century – 1719)')]}}),

  person('KZBOLAT', {nombre: 'Bolat Kan', aliases: ['Bolat Khan', 'Pulad Khan'], muer: 1723, muerAprox: true, padre: 'KZTAUKE'},
    {name: 'Bolat Khan', role: 'Khan of the Kazakhs'}, gBolat, ['Proclaimed supreme khan under the rules of succession on the death of his father Tauke Khan; Sabitov dates his reign from 1718 to 1723.'],
    'Hijo de Tauke Kan, proclamado kan supremo de los kazajos a la muerte de su padre según las reglas de sucesión, frente a las aspiraciones de Abulkhair Kan. Sabitov fecha su reinado de 1718 a 1723; su hijo Abilmambet Kan fue kan del zhuz Medio.',
    'A son of Tauke Khan, proclaimed supreme khan of the Kazakhs on his father’s death under the rules of succession, against the ambitions of Abulkhair Khan. Sabitov dates his reign from 1718 to 1723; his son Abilmambet Khan was khan of the Middle Zhuz.',
    ['El heredero de Tauke', 'Tauke’s heir',
      'Bolat era hijo de Tauke Kan. A la muerte de su padre, Abulkhair Kan aspiró a encabezar los tres zhuzes, pero, según las costumbres de sucesión, fue Bolat el proclamado kan supremo. Sabitov fecha su reinado de 1718 a 1723 y su muerte en 1723, en vísperas de la gran invasión yungar que los kazajos llamaron los «años de la gran desgracia». Su hermano Sameke Kan fue kan del zhuz Medio, y su hijo mayor, Abilmambet Kan, lo sería después.',
      'Bolat was a son of Tauke Khan. On his father’s death Abulkhair Khan sought to head the three zhuzes, but under the customs of succession it was Bolat who was proclaimed supreme khan. Sabitov dates his reign from 1718 to 1723 and his death to 1723, on the eve of the great Dzungar invasion the Kazakhs called the “years of great disaster”. His brother Sameke Khan was khan of the Middle Zhuz, and his eldest son, Abilmambet Khan, would be later.'],
    {gov: [[q('sabitov', 'Болат (1718-1723), сын Тауке'), q('abulkhair', 'However, according to the views on succession, Tauke’s son Bolat was declared the Supreme Khan')]],
      rest: {father: [q('sabitov', 'Болат (1718-1723), сын Тауке')], death: [q('sabitov', 'Болат-хан (1723), сын Тауке-хана')]}}),

  person('KZSAMEKE', {nombre: 'Sameke Kan', aliases: ['Sameke Khan', 'Shahmuhamed Khan', 'Shah-Muhammad'], muer: 1738, muerAprox: true, padre: 'KZTAUKE'},
    {name: 'Sameke Khan', role: 'Khan of the Middle Zhuz'}, gSameke, ['Khan of the Middle Zhuz, residing at Turkestan, from 1723 (1719 or 1724 in other sources) until his death around 1738.'],
    'Kan del zhuz Medio, con residencia en Turkestán, de 1723 a hacia 1738, hijo de Tauke Kan. Luchó con Abulkhair Kan contra los kalmukos del Volga y buscó el apoyo de Rusia.',
    'Khan of the Middle Zhuz, residing at Turkestan, from 1723 to about 1738, a son of Tauke Khan. He fought with Abulkhair Khan against the Volga Kalmyks and sought Russia’s support.',
    ['Kan del zhuz Medio', 'Khan of the Middle Zhuz',
      'Sameke, Shah Muhammad en las fuentes persas y Shemiaka en las rusas, era hijo de Tauke Kan. Fue kan del zhuz Medio, con residencia en Turkestán, y mandaba a varias tribus naimanas, kipchakas y arguinas. En 1723 se unió a Abulkhair Kan contra los kalmukos del Volga, y en 1726 dirigió otra gran campaña contra ellos que acabó en una tregua tras cuatro días de asedio. El 15 de diciembre de 1731 negoció con el enviado ruso Alekséi Tevkelev. Murió hacia 1738; le sucedió en el zhuz Medio su sobrino Abilmambet Kan.',
      'Sameke, Shah Muhammad in Persian sources and Shemyaka in Russian ones, was a son of Tauke Khan. He was khan of the Middle Zhuz, residing at Turkestan, and led several Naiman, Kipchak and Argyn tribes. In 1723 he joined Abulkhair Khan against the Volga Kalmyks, and in 1726 he led another great campaign against them that ended in a truce after a four-day siege. On 15 December 1731 he negotiated with the Russian envoy Alexei Tevkelev. He died around 1738; his nephew Abilmambet Khan succeeded him in the Middle Zhuz.'],
    {gov: [[q('sabitov', 'Самеке (1723-1738), сын Тауке'), q('sameke', 'was the khan of Middle horde (1724–1738) and the son of Tauke khan. Sameke’s headquarter was in Turkestan')]],
      rest: {father: [q('sameke', 'Sameke khan was the son of Tauke khan')], death: [q('sameke', '(date of birth unknown – around 1738)')]}}),

  person('KZABILMAMBET', {nombre: 'Abilmambet Kan', aliases: ['Abilmambet Khan', 'Abulmambet Khan', 'Abu’l-Muhammad'], nac: 1690, nacAprox: true, muer: 1771, padre: 'KZBOLAT'},
    {name: 'Abilmambet Khan', role: 'Khan of the Middle Zhuz'}, gAbilmambet, ['Khan of the Middle Zhuz after the death of Sameke Khan (around 1738) until his own death in 1771; in 1737–1738 he had been khan of the Senior Zhuz.'],
    'Kan del zhuz Medio hasta su muerte en 1771, hijo mayor de Bolat Kan y nieto de Tauke Kan. En 1740 juró fidelidad a Rusia en Orenburgo junto con Abylai, que le sucedió.',
    'Khan of the Middle Zhuz until his death in 1771, the eldest son of Bolat Khan and grandson of Tauke Khan. In 1740 he swore allegiance to Russia at Orenburg together with Abylai, who succeeded him.',
    ['El kan de Turkestán', 'The khan of Turkestan',
      'Abilmambet, nacido hacia 1690, era el hijo mayor de Bolat Kan y nieto de Tauke Kan, de la rama mayor de los janes, la de Zhadik. En 1737 y 1738 fue kan del zhuz Mayor y después, a la muerte de su tío Sameke Kan, del zhuz Medio. Partidario de las relaciones con Rusia, en agosto de 1740 fue a Orenburgo con el sultán Abylai y ciento veinte notables a jurar fidelidad a la emperatriz. Mientras Abylai Kan crecía en autoridad, se retiró a Turkestán. Murió en 1771 y Abylai fue proclamado kan en su lugar.',
      'Abilmambet, born around 1690, was the eldest son of Bolat Khan and a grandson of Tauke Khan, of the senior branch of the khans, Zhadik’s. In 1737 and 1738 he was khan of the Senior Zhuz and then, on the death of his uncle Sameke Khan, of the Middle Zhuz. A supporter of relations with Russia, in August 1740 he went to Orenburg with Sultan Abylai and a hundred and twenty notables to swear allegiance to the empress. As Abylai Khan grew in authority he withdrew to Turkestan. He died in 1771 and Abylai was proclaimed khan in his place.'],
    {gov: [[q('abilmambet', 'Abilmambet (Abulmambet) khan (near 1690-1771) is a Middle Zhuz khan'), q('abilmambet', 'After his death Abylai khan became the ruler of the Middle Zhuz'), q('sameke', '(date of birth unknown – around 1738) was the khan of Middle horde (1724–1738)')]],
      rest: {father: [q('abilmambet', 'elder son of Bolat khan, grandson of Tauke khan and a descendant of the senior branch of the Kazakh khans from Zhadik dynasty')],
        birth: [q('abilmambet', 'Birthday 1690 Death day 1771')], death: [q('abylai', 'In 1771 Abilmambet passed away')]}}),

  person('KZABULKHAIR', {nombre: 'Abulkhair Kan', aliases: ['Abulkhair Khan', 'Abilkhair Khan', 'Abu’l-Khayr Khan'], nac: 1693, muer: 1748},
    {name: 'Abulkhair Khan', role: 'Khan of the Junior Zhuz'}, gAbulkhair, ['Khan of the Junior Zhuz from 1710 to 1748; in October 1731 he accepts the sovereignty of Russia. He is murdered by Sultan Barak on 12 August 1748.'],
    'Kan del zhuz Menor de 1710 a 1748 y caudillo de la resistencia kazaja contra los yungares, a los que venció en Bulanty (1728) y Anyrakai (1729). En octubre de 1731 aceptó la soberanía rusa, que pidió a Ana de Rusia; lo mató el sultán Barak en 1748.',
    'Khan of the Junior Zhuz from 1710 to 1748 and leader of the Kazakh resistance against the Dzungars, whom he beat at Bulanty (1728) and Anyrakay (1729). In October 1731 he accepted Russian sovereignty, which he had asked of Anna of Russia; Sultan Barak killed him in 1748.',
    ['La protección rusa', 'Russian protection',
      'Abulkhair nació en 1693 y descendía de Janibek Kan por su hijo Usek. Kan del zhuz Menor desde 1710, aspiró a la muerte de Tauke Kan a encabezar los tres zhuzes, pero fue proclamado Bolat Kan. En la guerra contra los yungares de 1723 a 1729 se hizo con el mando: en 1726 la asamblea de Ordabasy lo eligió jefe de las milicias kazajas y venció en el río Bulanty en 1728 y en Anyrakai en 1729. En 1730 envió embajadas a San Petersburgo a Ana de Rusia, y en octubre de 1731 aceptó ante el enviado Alekséi Tevkelev la soberanía rusa, a cambio de una fortaleza en la desembocadura del Or y de la garantía del título para sus descendientes. Orenburgo, fundada a petición suya, se convirtió sin embargo en el centro de la colonización de la estepa. El sultán Barak lo mató el 12 de agosto de 1748. Su hijo Nuraly le sucedió, y su nieto Bokéi Kan fundó la Horda de Bukéi.',
      'Abulkhair was born in 1693 and descended from Janibek Khan through his son Usek. Khan of the Junior Zhuz from 1710, on the death of Tauke Khan he sought to head the three zhuzes, but Bolat Khan was proclaimed instead. In the war against the Dzungars from 1723 to 1729 he took command: in 1726 the assembly of Ordabasy chose him leader of the Kazakh militias, and he won on the Bulanty river in 1728 and at Anyrakay in 1729. In 1730 he sent embassies to Anna of Russia at Saint Petersburg, and in October 1731 he accepted Russian sovereignty before the envoy Alexei Tevkelev, in exchange for a fortress at the mouth of the Or and a guarantee of the title for his descendants. Orenburg, founded at his request, nevertheless became the centre of the colonisation of the steppe. Sultan Barak killed him on 12 August 1748. His son Nuraly succeeded him, and his grandson Bokei Khan founded the Bukey Horde.'],
    {gov: [[q('abulkhair', 'Abulkhair (Abilkhair, Abylkair), Abilkhair Mukhambet Gazi Bakhadur-Khan (1693 — 12 August 1748), military leader, Khan of the Junior Zhuz (1710–1748)'), q('abulkhair', 'In October 1731 Abulkhair accepted the sovereignty of Russia')]],
      rest: {birth: [q('abulkhair', '(1693 – 12 August 1748), descendant of Chingizid Osek, Khan of the Junior Zhuz')],
        death: [q('abulkhair', '(1693 – 12 August 1748)'), q('abulkhair', 'In 1748 Abulkhair was killed by Sultan Barak')]}}),

  person('KZNURALY', {nombre: 'Nuraly Kan', aliases: ['Nuraly Khan', 'Nur Ali Khan'], padre: 'KZABULKHAIR'},
    {name: 'Nuraly Khan', role: 'Khan of the Junior Zhuz'}, [], [],
    'Hijo de Abulkhair Kan y padre de Bokéi Kan, el fundador de la Horda de Bukéi.',
    'A son of Abulkhair Khan and father of Bokei Khan, the founder of the Bukey Horde.',
    ['El hijo de Abulkhair', 'Abulkhair’s son',
      'Nuraly era hijo de Abulkhair Kan y le sucedió al frente del zhuz Menor. Las fuentes consultadas recogen sobre todo su lugar en la familia: su hijo Bokéi Kan, nieto por tanto de Abulkhair, llevó en 1801 a una parte del zhuz Menor a las tierras entre el Ural y el Volga y fundó allí la Horda de Bukéi. Las fechas de su reinado quedan pendientes de fuente.',
      'Nuraly was a son of Abulkhair Khan and succeeded him at the head of the Junior Zhuz. The sources consulted mainly record his place in the family: his son Bokei Khan, and so Abulkhair’s grandson, led part of the Junior Zhuz in 1801 to the lands between the Ural and the Volga and founded the Bukey Horde there. The dates of his reign still need a source.'],
    {gov: [], rest: {father: [q('bokei', 'The grandson of Abulkhair Khan, the son of Nuraly')]}}),

  person('KZBOKEI', {nombre: 'Bokéi Kan', aliases: ['Bokey Khan', 'Bokei Khan', 'Bukey Khan'], muer: 1815, padre: 'KZNURALY'},
    {name: 'Bokei Khan', role: 'Khan of the Bukey Horde'}, gBokei, ['Founder of the Bukey Horde, between the Ural and the Volga, from 1801; khan from 1812 until his death on 21 May 1815.'],
    'Fundador y primer kan de la Horda de Bukéi o Interior, entre el Ural y el Volga, nieto de Abulkhair Kan e hijo de Nuraly Kan. Con permiso de Pablo I de Rusia llevó allí en 1801 a cinco mil familias del zhuz Menor; fue kan de 1812 a su muerte en 1815.',
    'Founder and first khan of the Bukey or Inner Horde, between the Ural and the Volga, a grandson of Abulkhair Khan and son of Nuraly Khan. With the leave of Paul I of Russia he led five thousand families of the Junior Zhuz there in 1801; he was khan from 1812 until his death in 1815.',
    ['Al otro lado del Ural', 'Beyond the Ural',
      'Bokéi era hijo de Nuraly Kan y nieto de Abulkhair Kan, sultán del zhuz Menor. A comienzos de 1801 obtuvo por una orden de Pablo I de Rusia, del 11 de marzo, permiso para que sus clanes acamparan de forma permanente en la estepa de Narynkum, entre el Ural y el Volga, y ese año se estableció allí con cinco mil familias. Las fronteras de la horda se fijaron en 1806, y desde 1808 quedó bajo el gobernador militar de Astracán y la comisión fronteriza de Orenburgo. Bokéi fue su kan desde 1812 hasta su muerte, el 21 de mayo de 1815; hasta la mayoría de edad de su hijo Zhangir Bokéiuly gobernó su hermano Shygai.',
      'Bokei was a son of Nuraly Khan and a grandson of Abulkhair Khan, and a sultan of the Junior Zhuz. Early in 1801 he obtained, by an order of Paul I of Russia of 11 March, leave for his clans to camp permanently on the Narynkum steppe, between the Ural and the Volga, and that year he settled there with five thousand families. The horde’s borders were fixed in 1806, and from 1808 it came under the military governor of Astrakhan and the Orenburg border commission. Bokei was its khan from 1812 until his death on 21 May 1815; until his son Zhangir Bokeiuly came of age, his brother Shygai governed.'],
    {gov: [[q('bokei', 'founder of the Bokey Horde (or the Inner Horde, the territory located behind the border, "inside" the Russian Empire; existed in 1801-1876) [1], Khan of the Bokey Horde (1812-1815)')]],
      rest: {father: [q('bokei', 'The grandson of Abulkhair Khan, the son of Nuraly')], death: [q('bokei', 'BOKEY (year of birth is unknown, date of death — May 21, 1815)')]}}),

  person('KZZHANGIRBOKEI', {nombre: 'Zhangir Bokéiuly', aliases: ['Zhangir Khan of the Bukey Horde', 'Jangir Bukeikhanov', 'Jahangir-Kerei'], muer: 1845, padre: 'KZBOKEI'},
    {name: 'Zhangir Bokeiuly', role: 'Khan of the Bukey Horde'}, gZhangirB, ['Head of the Bukey Horde from 1828, on coming of age; on his death in 1845 the power of the khans is abolished.'],
    'Kan de la Horda de Bukéi desde 1828, hijo de Bokéi Kan. Centralizó el poder y con él la horda alcanzó su apogeo; a su muerte, en 1845, Rusia abolió el poder de los janes.',
    'Khan of the Bukey Horde from 1828, a son of Bokei Khan. He centralised power and under him the horde reached its peak; on his death in 1845 Russia abolished the power of the khans.',
    ['El último kan de la Horda Interior', 'The last khan of the Inner Horde',
      'Zhangir era hijo de Bokéi Kan. A la muerte de su padre, en 1815, su tío Shygai gobernó la Horda de Bukéi hasta que él alcanzó la mayoría de edad; en 1828 tomó el mando. Desde 1826 la capital era la ciudad de Orda, rodeada de fortalezas del ejército ruso. Zhangir quiso centralizar y reforzar su poder, y con él la horda vivió su apogeo: a fines de la década de 1830 contaba con veinte mil haciendas y ochenta mil habitantes, y en 1841 abrió una escuela en ruso y kazajo. El reparto desigual de la tierra provocó la rebelión de Isatai Taimanov en 1836 y 1837. A su muerte, en 1845, se abolió el poder de los janes y la horda pasó a un consejo provisional presidido por un funcionario ruso.',
      'Zhangir was a son of Bokei Khan. On his father’s death in 1815 his uncle Shygai governed the Bukey Horde until he came of age; in 1828 he took charge. From 1826 the capital was the town of Orda, ringed by fortresses of the Russian army. Zhangir sought to centralise and strengthen his power, and under him the horde reached its peak: by the end of the 1830s it had twenty thousand farms and eighty thousand people, and in 1841 he opened a school teaching in Russian and Kazakh. The unequal distribution of land provoked Isatay Taymanov’s rebellion in 1836 and 1837. On his death in 1845 the power of the khans was abolished and the horde passed to a provisional council chaired by a Russian official.'],
    {gov: [[q('bokei', 'In 1828 Zhangir became the Head of the Khanate'), q('bokei', 'After the death of Zhangir (1845) power of Khans was abolished')]],
      rest: {father: [q('bokei', 'After the death of Bokey (1815) until the age of majority of his son Zhangir the Bokey Horde was ruled by Sultan Shygay')],
        death: [q('bokei', 'After the death of Zhangir (1845) power of Khans was abolished')]}}),

  person('KZZHOLBARYS', {nombre: 'Zholbarys Kan', aliases: ['Zholbarys Khan', 'Jolbarys Khan', 'Zholbarys-Muhammad'], nac: 1690, muer: 1740},
    {name: 'Zholbarys Khan', role: 'Khan of the Senior Zhuz'}, gZholbarys, ['Khan of the Senior Zhuz, residing at Tashkent, from 1720 until he is murdered in a mosque of the city on 5 April 1740.'],
    'Kan del zhuz Mayor de 1720 a 1740, con residencia en Taskent, hijo de Abdulla. Osciló entre la sumisión a los yungares y el acercamiento a Rusia, cuya ciudadanía le confirmó Ana de Rusia en 1738; lo asesinaron en Taskent en 1740.',
    'Khan of the Senior Zhuz from 1720 to 1740, residing at Tashkent, a son of Abdulla. He wavered between submission to the Dzungars and rapprochement with Russia, whose citizenship Anna of Russia confirmed to him in 1738; he was murdered at Tashkent in 1740.',
    ['El kan de Taskent', 'The khan of Tashkent',
      'Zholbarys nació en 1690, hijo de Abdulla, de quien heredó Taskent. Sus tribus pastaban en los valles del Chirchik y del Arys y entre Taskent y Turkestán. En 1723, en los «años de la gran desgracia», tuvo que aceptar en nombre de sus súbditos la dependencia de los yungares; recobró la independencia a fines de la década de 1720 y volvió a perderla en 1734–1735. En otoño de 1726 participó en la asamblea kazaja de Ordabasy. En 1738 escribió a los gobernadores rusos que deseaba la ciudadanía rusa, y Ana de Rusia se la confirmó por carta el 19 de septiembre. En 1739, aliado con Abylai, recuperó Taskent y Sairam de los yungares. El 5 de abril de 1740 lo mató un joya local en una mezquita de Taskent; fue enterrado en Turkestán.',
      'Zholbarys was born in 1690, a son of Abdulla, from whom he inherited Tashkent. His tribes grazed in the valleys of the Chirchik and the Arys and between Tashkent and Turkestan. In 1723, in the “years of great disaster”, he had to accept dependence on the Dzungars on behalf of his subjects; he regained independence at the end of the 1720s and lost it again in 1734–1735. In autumn 1726 he took part in the Kazakh assembly at Ordabasy. In 1738 he wrote to the Russian governors that he wished to take Russian citizenship, and Anna of Russia confirmed it to him by letter on 19 September. In 1739, allied with Abylai, he won back Tashkent and Sairam from the Dzungars. On 5 April 1740 a local khoja killed him in a Tashkent mosque; he was buried at Turkestan.'],
    {gov: [[q('sabitov', 'Жолбарс (1720-1740), сын Абдуллы'), q('zholbarys', 'April 5, 1740, Zholbarys was killed by local khoja in Tashkent mosque')]],
      rest: {birth: [q('zholbarys', 'Zholbarys khan (1690-1740) was the khan of Great juz and son of Abdullah')],
        death: [q('zholbarys', 'April 5, 1740, Zholbarys was killed by local khoja in Tashkent mosque. He was buried in Turkestan')]}}),

  person('KZABYLAI', {nombre: 'Abylai Kan', aliases: ['Abylai Khan', 'Ablai Khan', 'Abilmansur'], nac: 1711, muer: 1781},
    {name: 'Abylai Khan', role: 'Khan of the Kazakhs'}, gAbylai, ['Proclaimed khan of the three zhuzes in 1771 on the death of Abilmambet Khan, though Russia and China recognise him only as khan of the Middle Zhuz; dies in 1781.'],
    'Héroe de las guerras contra los yungares y kan de los kazajos de 1771 a 1781. Descendiente de Zhangir Kan en quinta generación, juró fidelidad a Rusia en 1740 y otra vez en 1772, y supo moverse entre Rusia y China; Catalina II de Rusia solo lo reconoció como kan del zhuz Medio.',
    'Hero of the wars against the Dzungars and khan of the Kazakhs from 1771 to 1781. A descendant of Zhangir Khan in the fifth generation, he swore allegiance to Russia in 1740 and again in 1772, and moved skilfully between Russia and China; Catherine II of Russia recognised him only as khan of the Middle Zhuz.',
    ['Entre Rusia y China', 'Between Russia and China',
      'Abylai, de nombre Abilmansur, nació en 1711 y descendía de Zhangir Kan en quinta generación. Huérfano en los «años de la gran desgracia», se hizo famoso como guerrero en las batallas contra los yungares de la década de 1730 y fue reconocido sultán del zhuz Medio. En agosto de 1740 fue a Orenburgo con Abilmambet Kan a aceptar la soberanía rusa; cautivo de los yungares desde 1741, fue liberado en 1743. En las décadas siguientes rechazó a yungares, kirguises y tropas chinas y ocupó Turkestán, Sairam y Shymkent. A la muerte de Abilmambet, en 1771, los tres zhuzes lo proclamaron kan, aunque el emperador de China y Catalina II de Rusia solo lo trataron como kan del zhuz Medio. En 1772 renovó su juramento a Rusia, pero después se acercó a China. Murió en 1781 junto al río Arys y fue enterrado en el mausoleo de Ahmad Yasawi, en Turkestán. Su nieto Kenesary Kan sería el último kan.',
      'Abylai, named Abilmansur, was born in 1711 and descended from Zhangir Khan in the fifth generation. Orphaned in the “years of great disaster”, he won fame as a warrior in the battles against the Dzungars of the 1730s and was recognised as a sultan of the Middle Zhuz. In August 1740 he went to Orenburg with Abilmambet Khan to accept Russian sovereignty; a captive of the Dzungars from 1741, he was freed in 1743. In the following decades he drove back Dzungars, Kyrgyz and Chinese troops and took Turkestan, Sayram and Shymkent. On Abilmambet’s death in 1771 the three zhuzes proclaimed him khan, although the emperor of China and Catherine II of Russia treated him only as khan of the Middle Zhuz. In 1772 he renewed his oath to Russia, but later drew closer to China. He died in 1781 by the Arys river and was buried in the mausoleum of Ahmad Yasawi at Turkestan. His grandson Kenesary Khan would be the last khan.'],
    {gov: [[q('abylai', 'However, upon the wish of main sultans, elders and Abilpeiz, influential representatives of all three Zhuzes proclaimed Abylay Khan'), q('abylai', 'Chinese Emperor, Dzungarian Khong Tayiji, Central Asian rulers and Russian Empress Catherine II treated him as a Khan on the Middle Zhuz only')]],
      rest: {birth: [q('abylai', 'ABYLAY, Abilmansur (1711 (in Russian sources — 1713) — 23.05.1781)')], death: [q('abylai', 'ABYLAY, Abilmansur (1711 (in Russian sources — 1713) — 23.05.1781)')]}}),

  person('KZKASYMSULTAN', {nombre: 'Kasym Abylaiuly', titulo: 'Sultán', aliases: ['Kasym Sultan', 'Kasym Abylaiuly'], padre: 'KZABYLAI'},
    {name: 'Kasym Abylaiuly', role: 'Kazakh sultan'}, [], [],
    'Sultán kazajo, hijo de Abylai Kan y padre de Kenesary Kan, el último kan de los kazajos.',
    'A Kazakh sultan, son of Abylai Khan and father of Kenesary Khan, the last khan of the Kazakhs.',
    ['El padre de Kenesary', 'Kenesary’s father',
      'Kasym era hijo de Abylai Kan, sultán rico y noble de la casa de los descendientes de Gengis Kan, y tuvo varias esposas y numerosos hijos. De su primera esposa, Aikumis, nacieron seis, entre ellos Sarzhan, Esengeldi y Kenesary Kan, que encabezaría la lucha contra el Imperio ruso y sería el último kan.',
      'Kasym was a son of Abylai Khan, a rich and noble sultan of the house of Genghis Khan’s descendants, and had several wives and many children. His senior wife, Aikumis, bore six, among them Sarzhan, Esengeldi and Kenesary Khan, who would lead the struggle against the Russian Empire and be the last khan.'],
    {gov: [], rest: {father: [q('kenesary', 'Chingizid, the grandson of Khan Abylai. Father Kenesary-Kasim Sultan')]}}),

  person('KZKENESARY', {nombre: 'Kenesary Kan', aliases: ['Kenesary Khan', 'Kenesary Kasymov', 'Kenesary Kasymuly'], nac: 1802, muer: 1847, padre: 'KZKASYMSULTAN'},
    {name: 'Kenesary Khan', role: 'Khan of the Kazakhs'}, gKenesary, ['Last khan of the Kazakh Khanate, from 1841 to 1847, at the head of the struggle against the Russian Empire, in which he dies.'],
    'Último kan del kanato kazajo, de 1841 a 1847, nieto de Abylai Kan. Dirigió de 1837 a 1847 la lucha de los kazajos contra el Imperio ruso y murió en ella.',
    'The last khan of the Kazakh Khanate, from 1841 to 1847, a grandson of Abylai Khan. He led the Kazakhs’ struggle against the Russian Empire from 1837 to 1847 and died in it.',
    ['El último kan', 'The last khan',
      'Kenesary nació en 1802 cerca del monte Burabai, en Kokshetau, hijo del sultán Kasym Abylaiuly y nieto de Abylai Kan. De 1837 a 1847 fue el jefe militar y político de la lucha de los kazajos contra el Imperio ruso, con su hermano Sarzhan y el batyr Nauryzbai, y en 1841 fue proclamado kan. Murió en 1847 en la colina de Chukar Sengir, junto al río Karasu; con él terminó el kanato kazajo.',
      'Kenesary was born in 1802 near Mount Burabai, in Kokshetau, a son of Sultan Kasym Abylaiuly and a grandson of Abylai Khan. From 1837 to 1847 he was the military and political leader of the Kazakhs’ struggle against the Russian Empire, with his brother Sarzhan and the batyr Nauryzbai, and in 1841 he was proclaimed khan. He died in 1847 on the hill of Chukar Sengir, by the Karasu river; the Kazakh Khanate ended with him.'],
    {gov: [[q('kenesary', 'the last khan of the Kazakh Khanate (1841-1847)')]],
      rest: {father: [q('kenesary', 'Chingizid, the grandson of Khan Abylai. Father Kenesary-Kasim Sultan')],
        birth: [q('kenesary', 'Kenesary Kassymov (1802 near Mount Burabai, Kokshetau - 1847 Chukar Sengir hill near the river Karasu)')],
        death: [q('kenesary', 'Kenesary Kassymov (1802 near Mount Burabai, Kokshetau - 1847 Chukar Sengir hill near the river Karasu)')]}}),
];
