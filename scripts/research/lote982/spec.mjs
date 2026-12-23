// Lote 982 · Padres que faltaban en fichas importantes del siglo XVIII (V12): los de Carlos Guillermo Fernando de
// Brunswick, Ernesto II de Sajonia-Gotha-Altenburgo y Ernesto Federico de Sajonia-Coburgo-Saalfeld, y las madres de
// Augusto de Sajonia-Gotha-Altenburgo y Francisco de Sajonia-Coburgo-Saalfeld. Cada dato cita la NDB o la ADB.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote982/spec.mjs
const DB = 'https://www.deutsche-biographie.de/';
// [archivo de .cache/v12-mod, autor, título, obra, url]
export const ART = {
  KARL1_NDB: ['KARL1BRUN', 'Rudolf Meier', 'Karl I.', 'Neue Deutsche Biographie 11 (1977), S. 223–224', 'gnd10044220X.html#ndbcontent'],
  KARL1_ADB: ['KARL1BRUN', 'Paul Zimmermann', 'Karl I.', 'Allgemeine Deutsche Biographie 15 (1882), S. 266–272', 'gnd10044220X.html#adbcontent'],
  KWF_NDB: ['KARLWILHFERDBRUNSWICK', 'Joseph König', 'Karl Wilhelm Ferdinand', 'Neue Deutsche Biographie 11 (1977), S. 224–225', 'gnd11913988X.html#ndbcontent'],
  PHIL_GND: ['PHILCHARL', 'Deutsche Biographie', 'Philippine Charlotte, Herzogin von Braunschweig-Lüneburg (ficha de autoridad GND 101423209)', 'Índice de personas', 'pnd101423209.html'],
  FR3_NDB: ['FRIED3SGA', 'Wolfgang Huschke', 'Friedrich III.', 'Neue Deutsche Biographie 5 (1961), S. 578', 'gnd119314002.html#ndbcontent'],
  LUISE_NDB: ['LUISEDOROTHEA', 'Deutsche Biographie', 'Luise Dorothea, Herzogin von Sachsen-Gotha-Altenburg', 'Neue Deutsche Biographie 15 (1987), S. 502', 'sfz55097.html'],
  E2_ADB: ['ERNST2SGA', 'August Beck', 'Ernst II. Ludwig', 'Allgemeine Deutsche Biographie 6 (1877), S. 308–313', 'gnd102109109.html#adbcontent'],
  AUG_ADB: ['AUGUSTSGA', 'A. B.', 'August, Emil Leopold', 'Allgemeine Deutsche Biographie 1 (1875), S. 681–683', 'gnd100289614.html#adbcontent'],
  CHA_GND: ['CHARLAMALIE', 'Deutsche Biographie', 'Charlotte Amalie, Herzogin von Sachsen-Gotha-Altenburg (ficha de autoridad GND 124959571)', 'Índice de personas', 'pnd124959571.html'],
  FJ_ADB: ['FRANZJOSIAS', 'August Beck', 'Franz Josias', 'Allgemeine Deutsche Biographie 7 (1878), S. 296', 'gnd102109079.html#adbcontent'],
  EF_ADB: ['ERNSTFRIEDSCS', 'August Beck', 'Ernst Friedrich', 'Allgemeine Deutsche Biographie 6 (1877), S. 317', 'gnd100265979.html#adbcontent'],
  FZ_ADB: ['FRANZSCS', 'August Beck', 'Franz Friedrich Anton', 'Allgemeine Deutsche Biographie 7 (1878), S. 296–297', 'gnd11940124X.html#adbcontent'],
  SA_GND: ['SOPHANT', 'Deutsche Biographie', 'Sophie Antoinette, Herzogin von Sachsen-Coburg-Saalfeld (ficha de autoridad GND 120998785)', 'Índice de personas', 'pnd120998785.html'],
};
// Pasajes literales (tests/lote-982.test.mjs los comprueba contra la copia de .cache/v12-mod).
export const Q = {
  KARL1: ['KARL1_NDB', 'Karl I. Herzog zu Braunschweig-Lüneburg [-Wolfenbüttel], * 1.8.1713 Braunschweig, † 26.3.1780 Braunschweig', '⚭ Berlin 1733 Philippine Charlotte'],
  KARL1GOV: ['KARL1_ADB', 'kaum nach 6 Monaten machte ein plötzlicher Tod (3. Septbr. 1735) seiner Herrschaft ein Ende. Dieselbe ging nun auf seinen Sohn, den Herzog K. , über'],
  KWF: ['KWF_NDB', 'Genealogie V Hzg. Karl I. v. B. u. L. ( † 1780 , s. NDB XI); M Philippine Charlotte ( † 1801), T d. Kg. Friedrich Wilhelm I. in Preußen'],
  PHIL: ['KARL1_NDB', '⚭ Berlin 1733 Philippine Charlotte (1710–1801), T d. Kg. Friedrich Wilhelm I. in Preußen'],
  PHILGND: ['PHIL_GND', 'Lebensdaten 1716 – 1801 Geburtsort Berlin Sterbeort Braunschweig'],
  FR3: ['FR3_NDB', 'Friedrich III. Herzog von Sachsen-Gotha-Altenburg, * 14.4.1699 Gotha, † 10.3.1772 Gotha', 'V Hzg. Friedrich II. v. S.-G.-A. (1676–1732, s. ADB VIII)', '⚭ 1729 Luise Dorothea (1710–67 , s. ADB 19), T d. Hzg. Ernst Ludw. I. v. S. -Meiningen (1672–1724) ; 4 S , 2 T , u. a. Hzg. Ernst II. Ludwig v. S.-G.-A. (1745–1804 , s. ADB VI)'],
  FR3GOV: ['E2_ADB', 'Als dann (10. März 1772) sein kränkelnder Vater starb, trat er die Regierung des Landes an.'],
  LUISE: ['LUISE_NDB', 'Luise Dorothea , Herzogin von Sachsen-Gotha-Altenburg, geborene Prinzessin von Sachsen-Meiningen * 10.8.1710 Coburg, † 22.10.1767 Gotha.', '⚭ 1729 Hzg. Friedrich III. v. S.-G.-A. ( † 1772 , Vt , s. NDB V); 4 S , 2 T , u. a. Erbprinz Friedrich (1735–56) , Hzg. Ernst II. Ludwig (1745–1804 , s. ADB VI)'],
  E2: ['E2_ADB', 'war der Sohn des Herzogs Friedrich III. und der Prinzessin Louise Dorothea, Tochter Herzog Ernst Ludwigs I. von Sachsen-Meiningen'],
  CHA: ['E2_ADB', 'vermählte sich (21. März 1769) mit der Prinzessin Maria Charlotte Amalie, der ältesten Tochter des Herzogs Anton Ulrich von Sachsen-Meiningen'],
  CHAGND: ['CHA_GND', 'Lebensdaten 1751 – 1827 Geburtsort Frankfurt am Main Sterbeort Genua'],
  AUG: ['AUG_ADB', 'der zweitgeborene Sohn Herzog Ernsts II. und der Prinzessin Charlotte Amalia von Sachsen-Meiningen'],
  FJ: ['FJ_ADB', 'geboren am 25. September 1697 zu Saalfeld, gestorben am 16. September 1764 zu Rodach', 'Nach dem Tode seines Vaters (17. December 1729) regierte er mit seinem Halbbruder Christian Ernst gemeinschaftlich, als dieser aber im J. 1745 starb, allein.'],
  AS: ['FJ_ADB', 'Er ward am 2. Februar 1723 mit der Prinzessin Anna Sophia, Tochter des Fürsten Ludwig Friedrich von Schwarzburg-Rudolstadt vermählt, die nach ihres Gemahles Tode das Schloß Römhild zu ihrem Wittwensitze wählte, wo sie am 12. December 1780 starb.'],
  EF: ['EF_ADB', 'war der Sohn des Herzogs Franz Josias von Sachsen-Saalfeld und der Prinzessin Anna Sophia, Tochter des Fürsten Ludwig Friedrich von Schwarzburg-Rudolstadt'],
  SA: ['EF_ADB', 'Am 23. April 1799 feierte er sein funfzigjähriges Ehejubiläum mit seiner Gemahlin Sophia Antoinette, der dritten Tochter des Herzogs Ferdinand Albrecht von Braunschweig-Wolfenbüttel (gest. am 17. Mai 1802).'],
  SAGND: ['SA_GND', 'Lebensdaten 1724 – 1802 Geburtsort Wolfenbüttel Sterbeort Coburg'],
  FZ: ['FZ_ADB', 'war der Sohn des Herzogs Ernst Friedrich und der Prinzessin Sophia Antonia, der Tochter des Herzogs Ferdinand Albrecht II. von Braunschweig-Wolfenbüttel'],
};
const cite = (...keys) => {
  const byArt = new Map();
  for (const k of keys) { const [art, ...qs] = Q[k]; byArt.set(art, [...(byArt.get(art) || []), ...qs]); }
  return [...byArt].map(([art, qs]) => { const [, autor, titulo, obra, path] = ART[art];
    return {title: `${autor} · ${titulo} · ${obra}`, url: DB + path, locator: qs.map(q => `«${q}»`).join(' … '), locatorEn: qs.map(q => `“${q}”`).join(' … ')}; });
};
export const LOTE = {carpeta: '982-padres-siglo-xviii', titulo: 'Padres que faltaban en fichas importantes del siglo XVIII (V12)', grupoFuentes: 'Padres de los duques de Brunswick, Sajonia-Gotha y Sajonia-Coburgo', revisado: '2026-12-22'};

const gov = (territorio, desde, hasta, extra = {}) => ({territorio, desde, hasta, titulo: 'Duque', clase: 'ducado', condicion: 'efectivo', ...extra});
const W = (nombre, extra) => ({titulo: 'Consorte', gobiernos: [], ...extra, nombre});
// [id, persona, en, reviews, resumen, summary, parts]
const raw = [
 ['KARL1BRUN', {nombre: 'Carlos I de Brunswick-Wolfenbüttel', dinastia: 'Welf', reinos: ['Principado de Brunswick-Wolfenbüttel'], titulo: 'Duque', nac: 1713, nacFecha: '1713-08-01', muer: 1780, muerFecha: '1780-03-26', calendario: 'gregoriano', conyuges: ['PHILCHARLPRU'],
   gobiernos: [gov('Principado de Brunswick-Wolfenbüttel', 1735, 1780, {desdeFecha: '1735-09-03', hastaFecha: '1780-03-26', calendarioFechas: 'gregoriano', nota: 'Sucedió a su padre, Fernando Alberto II, muerto el 3 de septiembre de 1735, y gobernó hasta su muerte.'})],
   aliases: ['Karl I. von Braunschweig-Wolfenbüttel', 'Charles I of Brunswick-Wolfenbüttel', 'Carlos I de Brunswick']},
  {name: 'Charles I, Duke of Brunswick-Wolfenbüttel', role: 'Duke of Brunswick-Wolfenbüttel'},
  {birth: cite('KARL1'), death: cite('KARL1'), 'spouse:PHILCHARLPRU': cite('KARL1'), 'government:Principado de Brunswick-Wolfenbüttel:1735:1780:Duque': cite('KARL1GOV', 'KARL1')},
  'Duque de Brunswick-Wolfenbüttel de 1735 a 1780, cuñado de Federico II de Prusia, fue el padre de Carlos Guillermo Fernando de Brunswick.',
  'Duke of Brunswick-Wolfenbüttel from 1735 to 1780 and brother-in-law of Frederick II of Prussia, he was the father of Charles William Ferdinand, Duke of Brunswick.',
  [['Un duque endeudado', 'A duke in debt',
   'Nació en Brunswick el 1 de agosto de 1713, hijo mayor del duque Fernando Alberto II y sobrino de la emperatriz Isabel Cristina de Brunswick-Wolfenbüttel. En 1733 se casó en Berlín con Filipina Carlota de Prusia, hija de Federico Guillermo I de Prusia; ese mismo año su hermana se casó con el futuro Federico II de Prusia. Su padre murió el 3 de septiembre de 1735, apenas seis meses después de heredar el ducado, y Carlos le sucedió. Fundó el Collegium Carolinum de Brunswick, pero sus proyectos y su corte dispararon las deudas hasta obligarle en 1770 a convocar de nuevo a los estamentos. Murió en Brunswick el 26 de marzo de 1780; le sucedió su hijo Carlos Guillermo Fernando de Brunswick.',
   'He was born at Brunswick on 1 August 1713, the eldest son of Duke Ferdinand Albert II and a nephew of Empress Elizabeth Christina of Brunswick-Wolfenbüttel. In 1733 he married Philippine Charlotte of Prussia, daughter of Frederick William I of Prussia, in Berlin; that same year his sister married the future Frederick II of Prussia. His father died on 3 September 1735, barely six months after inheriting the duchy, and Charles succeeded him. He founded the Collegium Carolinum at Brunswick, but his projects and his court drove up the debts until in 1770 he had to summon the estates again. He died at Brunswick on 26 March 1780 and was succeeded by his son Charles William Ferdinand, Duke of Brunswick.']]],
 ['PHILCHARLPRU', W('Filipina Carlota de Prusia', {dinastia: 'Hohenzollern', reinos: ['Principado de Brunswick-Wolfenbüttel'], nac: 1716, muer: 1801, padre: 'FREDWIL1PRU', madre: 'SOPHIADOROTHEAHAN', conyuges: ['KARL1BRUN'], aliases: ['Philippine Charlotte von Preußen', 'Philippine Charlotte of Prussia']}),
  {name: 'Philippine Charlotte of Prussia', role: 'Duchess consort of Brunswick-Wolfenbüttel'},
  {father: cite('PHIL'), 'spouse:KARL1BRUN': cite('PHIL')},
  'Hija del rey Federico Guillermo I de Prusia y hermana de Federico II, fue duquesa de Brunswick-Wolfenbüttel y madre de Carlos Guillermo Fernando de Brunswick.',
  'A daughter of King Frederick William I of Prussia and sister of Frederick II, she was duchess of Brunswick-Wolfenbüttel and the mother of Charles William Ferdinand, Duke of Brunswick.',
  [['La hermana de Federico el Grande', 'The sister of Frederick the Great',
   'Hija de Federico Guillermo I de Prusia y de Sofía Dorotea de Hannover, nació en Berlín. En 1733 se casó en Berlín con Carlos I de Brunswick-Wolfenbüttel, que heredó el ducado dos años después. La NDB llama a su hijo mayor, Carlos Guillermo Fernando de Brunswick, sobrino de Federico II de Prusia. Murió en Brunswick en 1801. Las fuentes no coinciden en su año de nacimiento: la ficha de autoridad de la Biblioteca Nacional Alemana da 1716 y el artículo de la NDB sobre su marido, 1710; aquí se sigue la primera.',
   'The daughter of Frederick William I of Prussia and Sophia Dorothea of Hanover, she was born in Berlin. In 1733 she married Charles I, Duke of Brunswick-Wolfenbüttel, in Berlin; he inherited the duchy two years later. The NDB calls her eldest son, Charles William Ferdinand, Duke of Brunswick, a nephew of Frederick II of Prussia. She died at Brunswick in 1801. The sources disagree on her year of birth: the authority record of the German National Library gives 1716 and the NDB article on her husband 1710; the first is followed here.']]],
 ['FRIED3SGA', {nombre: 'Federico III de Sajonia-Gotha-Altenburgo', dinastia: 'Wettin', padre: 'FED2GOTHA', madre: 'MAGDALENAAUGANH', reinos: ['Sajonia-Gotha'], titulo: 'Duque', nac: 1699, nacFecha: '1699-04-14', muer: 1772, muerFecha: '1772-03-10', calendario: 'gregoriano', conyuges: ['LUISEDOROTHEASM'],
   gobiernos: [gov('Sajonia-Gotha', 1732, 1772, {hastaFecha: '1772-03-10', calendarioFechas: 'gregoriano', nota: 'Sucedió a su padre, Federico II, muerto en 1732, y gobernó hasta su muerte.'})],
   aliases: ['Friedrich III. von Sachsen-Gotha-Altenburg', 'Frederick III of Saxe-Gotha-Altenburg']},
  {name: 'Frederick III, Duke of Saxe-Gotha-Altenburg', role: 'Duke of Saxe-Gotha-Altenburg'},
  {birth: cite('FR3'), death: cite('FR3'), 'spouse:LUISEDOROTHEASM': cite('FR3'), 'government:Sajonia-Gotha:1732:1772:Duque': cite('FR3', 'FR3GOV')},
  'Duque de Sajonia-Gotha-Altenburgo de 1732 a 1772, gobernó con prudencia el más ordenado de los Estados de Turingia; fue el padre de Ernesto II.',
  'Duke of Saxe-Gotha-Altenburg from 1732 to 1772, he prudently ruled the best-ordered of the Thuringian states; he was the father of Ernest II.',
  [['Cuarenta años en Gotha', 'Forty years at Gotha',
   'Nació en Gotha el 14 de abril de 1699, hijo del duque Federico II y de Magdalena Augusta de Anhalt-Zerbst; su hermana Augusta de Sajonia-Gotha fue madre de Jorge III de Gran Bretaña. Sucedió a su padre en 1732. La NDB lo describe como un príncipe bienintencionado, ordenado y de fuerte sentido del derecho, aunque pedante y reacio a las novedades, que durante cuarenta años conservó, gracias sobre todo a sus consejeros, la posición de Sajonia-Gotha-Altenburgo como el Estado mejor administrado y militarmente más fuerte de Turingia. En 1729 se casó con Luisa Dorotea de Sajonia-Meiningen, con quien tuvo cuatro hijos y dos hijas, entre ellos Ernesto II de Sajonia-Gotha-Altenburgo. Murió en Gotha el 10 de marzo de 1772.',
   'He was born at Gotha on 14 April 1699, the son of Duke Frederick II and Magdalena Augusta of Anhalt-Zerbst; his sister Augusta of Saxe-Gotha was the mother of George III of Great Britain. He succeeded his father in 1732. The NDB describes him as a well-meaning, orderly prince with a strong sense of justice, though pedantic and averse to novelty, who over forty years preserved, mostly thanks to his councillors, the standing of Saxe-Gotha-Altenburg as the best-administered and militarily strongest of the Thuringian states. In 1729 he married Luise Dorothea of Saxe-Meiningen, with whom he had four sons and two daughters, among them Ernest II of Saxe-Gotha-Altenburg. He died at Gotha on 10 March 1772.']]],
 ['LUISEDOROTHEASM', W('Luisa Dorotea de Sajonia-Meiningen', {dinastia: 'Wettin', padre: 'ERNLUIS1MEI', madre: 'DOROTEAMARIAGOTHA', reinos: ['Sajonia-Gotha'], nac: 1710, nacFecha: '1710-08-10', muer: 1767, muerFecha: '1767-10-22', calendario: 'gregoriano', conyuges: ['FRIED3SGA'], aliases: ['Luise Dorothea von Sachsen-Meiningen', 'Luise Dorothea of Saxe-Meiningen']}),
  {name: 'Luise Dorothea of Saxe-Meiningen', role: 'Duchess consort of Saxe-Gotha-Altenburg'},
  {birth: cite('LUISE'), death: cite('LUISE'), 'spouse:FRIED3SGA': cite('LUISE')},
  'Duquesa de Sajonia-Gotha-Altenburgo, corresponsal de Voltaire y alma de la corte ilustrada de Gotha, fue la madre de Ernesto II.',
  'Duchess of Saxe-Gotha-Altenburg, a correspondent of Voltaire and the soul of the enlightened court of Gotha, she was the mother of Ernest II.',
  [['La corte ilustrada de Gotha', 'The enlightened court of Gotha',
   'Nació en Coburgo el 10 de agosto de 1710, hija del duque Ernesto Luis I de Sajonia-Meiningen y de Dorotea María de Sajonia-Gotha; perdió a su madre a los tres años. En 1729 se casó con su primo Federico III de Sajonia-Gotha-Altenburgo. La NDB une su nombre a la época de esplendor cultural de la corte de Gotha bajo el signo de la Ilustración. Según la ADB, educó ella misma a su hijo Ernesto II de Sajonia-Gotha-Altenburgo, para quien escribió reglas de vida, y le inculcó el gusto francés y el amor por las artes y las ciencias. Murió en Gotha el 22 de octubre de 1767.',
   'She was born at Coburg on 10 August 1710, the daughter of Duke Ernest Louis I of Saxe-Meiningen and Dorothea Maria of Saxe-Gotha; she lost her mother at the age of three. In 1729 she married her cousin Frederick III, Duke of Saxe-Gotha-Altenburg. The NDB links her name to the age of cultural flowering of the Gotha court under the sign of the Enlightenment. According to the ADB she herself educated her son Ernest II of Saxe-Gotha-Altenburg, writing rules of life for him, and instilled in him French taste and a love of the arts and sciences. She died at Gotha on 22 October 1767.']]],
 ['CHARLAMALIESGA', W('Carlota Amalia de Sajonia-Meiningen', {dinastia: 'Wettin', padre: 'ANTULRMEI', madre: 'CARLOTAAMHESSE', reinos: ['Sajonia-Gotha'], nac: 1751, muer: 1827, conyuges: ['ERNST2SGA'], aliases: ['Charlotte Amalie von Sachsen-Meiningen', 'Charlotte Amalie of Saxe-Meiningen', 'Carlota de Sajonia-Meiningen']}),
  {name: 'Charlotte Amalie of Saxe-Meiningen', role: 'Duchess consort of Saxe-Gotha-Altenburg'},
  {'spouse:ERNST2SGA': cite('CHA')},
  'Hija del duque Antonio Ulrico de Sajonia-Meiningen, fue esposa de Ernesto II de Sajonia-Gotha-Altenburgo y madre del duque Augusto.',
  'The daughter of Duke Anthony Ulrich of Saxe-Meiningen, she was the wife of Ernest II of Saxe-Gotha-Altenburg and the mother of Duke Augustus.',
  [['Duquesa de Gotha', 'Duchess of Gotha',
   'Nacida en Fráncfort del Meno en 1751, era la hija mayor del duque Antonio Ulrico de Sajonia-Meiningen. El 21 de marzo de 1769 se casó con Ernesto II de Sajonia-Gotha-Altenburgo, que tres años después heredó el ducado; la ADB dice que compartía con él el amor por las ciencias y las artes. Fue madre de Augusto de Sajonia-Gotha-Altenburgo, que llegó a heredero tras la muerte de su hermano mayor Ernesto en 1779. Murió en Génova en 1827.',
   'Born at Frankfurt am Main in 1751, she was the eldest daughter of Duke Anthony Ulrich of Saxe-Meiningen. On 21 March 1769 she married Ernest II of Saxe-Gotha-Altenburg, who inherited the duchy three years later; the ADB says she shared his love of the sciences and the arts. She was the mother of Augustus of Saxe-Gotha-Altenburg, who became heir after the death of his elder brother Ernest in 1779. She died at Genoa in 1827.']]],
 ['FRANZJOSIASSCS', {nombre: 'Francisco Josías de Sajonia-Coburgo-Saalfeld', dinastia: 'Wettin', padre: 'JUANERNSAALF', reinos: ['Sajonia-Coburgo'], titulo: 'Duque', nac: 1697, nacFecha: '1697-09-25', muer: 1764, muerFecha: '1764-09-16', calendario: 'gregoriano', conyuges: ['ANNASOPHIASCS'],
   gobiernos: [gov('Sajonia-Coburgo', 1729, 1745, {condicion: 'corregente', desdeFecha: '1729-12-17', calendarioFechas: 'gregoriano', nota: 'Gobernó junto con su medio hermano Cristián Ernesto hasta la muerte de este en 1745.'}),
     gov('Sajonia-Coburgo', 1745, 1764, {hastaFecha: '1764-09-16', calendarioFechas: 'gregoriano', nota: 'Solo desde la muerte de su medio hermano Cristián Ernesto, hasta su propia muerte.'})],
   aliases: ['Franz Josias von Sachsen-Coburg-Saalfeld', 'Francis Josias of Saxe-Coburg-Saalfeld']},
  {name: 'Francis Josias, Duke of Saxe-Coburg-Saalfeld', role: 'Duke of Saxe-Coburg-Saalfeld'},
  {birth: cite('FJ'), death: cite('FJ'), 'spouse:ANNASOPHIASCS': cite('AS'), 'government:Sajonia-Coburgo:1729:1745:Duque': cite('FJ'), 'government:Sajonia-Coburgo:1745:1764:Duque': cite('FJ')},
  'Duque de Sajonia-Coburgo-Saalfeld desde 1729, primero con su medio hermano y solo desde 1745, fue el padre de Ernesto Federico.',
  'Duke of Saxe-Coburg-Saalfeld from 1729, first with his half-brother and alone from 1745, he was the father of Ernest Frederick.',
  [['El soldado de Saalfeld', 'The soldier from Saalfeld',
   'Nació en Saalfeld el 25 de septiembre de 1697, hijo del duque Juan Ernesto de Sajonia-Saalfeld y de Carlota Juana de Waldeck. De joven sirvió en el ejército imperial y se distinguió en los asedios de Mesina y Palermo, hasta que en 1720 su padre lo hizo volver a Coburgo. El 2 de febrero de 1723 se casó con Ana Sofía de Schwarzburgo-Rudolstadt, con quien tuvo cuatro hijos; el mayor fue Ernesto Federico de Sajonia-Coburgo-Saalfeld. Tras la muerte de su padre, el 17 de diciembre de 1729, gobernó con su medio hermano Cristián Ernesto, y solo desde la muerte de este en 1745. Murió en Rodach el 16 de septiembre de 1764.',
   'He was born at Saalfeld on 25 September 1697, the son of Duke John Ernest of Saxe-Saalfeld and Charlotte Johanna of Waldeck. As a young man he served in the imperial army and distinguished himself at the sieges of Messina and Palermo, until in 1720 his father called him back to Coburg. On 2 February 1723 he married Anna Sophie of Schwarzburg-Rudolstadt, with whom he had four sons; the eldest was Ernest Frederick of Saxe-Coburg-Saalfeld. After his father’s death on 17 December 1729 he ruled jointly with his half-brother Christian Ernest, and alone from the latter’s death in 1745. He died at Rodach on 16 September 1764.']]],
 ['ANNASOPHIASCS', W('Ana Sofía de Schwarzburgo-Rudolstadt', {dinastia: 'Schwarzburgo', reinos: ['Sajonia-Coburgo'], nac: 1700, muer: 1780, muerFecha: '1780-12-12', calendario: 'gregoriano', conyuges: ['FRANZJOSIASSCS'], aliases: ['Anna Sophia von Schwarzburg-Rudolstadt', 'Anna Sophie of Schwarzburg-Rudolstadt']}),
  {name: 'Anna Sophie of Schwarzburg-Rudolstadt', role: 'Duchess consort of Saxe-Coburg-Saalfeld'},
  {death: cite('AS'), 'spouse:FRANZJOSIASSCS': cite('AS')},
  'Hija del príncipe Luis Federico de Schwarzburgo-Rudolstadt, fue duquesa de Sajonia-Coburgo-Saalfeld y madre de Ernesto Federico.',
  'The daughter of Prince Louis Frederick of Schwarzburg-Rudolstadt, she was duchess of Saxe-Coburg-Saalfeld and the mother of Ernest Frederick.',
  [['La viuda de Römhild', 'The widow of Römhild',
   'Hija de Luis Federico, príncipe de Schwarzburgo-Rudolstadt, nació en 1700 y el 2 de febrero de 1723 se casó con Francisco Josías de Sajonia-Coburgo-Saalfeld, con quien tuvo cuatro hijos; el mayor, Ernesto Federico de Sajonia-Coburgo-Saalfeld, nació en Saalfeld en 1724. Viuda en 1764, eligió el castillo de Römhild como residencia, y allí murió el 12 de diciembre de 1780.',
   'The daughter of Louis Frederick, prince of Schwarzburg-Rudolstadt, she was born in 1700 and on 2 February 1723 married Francis Josias, Duke of Saxe-Coburg-Saalfeld, with whom she had four sons; the eldest, Ernest Frederick of Saxe-Coburg-Saalfeld, was born at Saalfeld in 1724. Widowed in 1764, she chose Römhild castle as her dower seat, and died there on 12 December 1780.']]],
 ['SOPHANTSCS', W('Sofía Antonieta de Brunswick-Wolfenbüttel', {dinastia: 'Welf', reinos: ['Sajonia-Coburgo'], nac: 1724, muer: 1802, muerFecha: '1802-05-17', calendario: 'gregoriano', conyuges: ['ERNSTFRIEDSCS'], aliases: ['Sophie Antoinette von Braunschweig-Wolfenbüttel', 'Sophie Antoinette of Brunswick-Wolfenbüttel']}),
  {name: 'Sophie Antoinette of Brunswick-Wolfenbüttel', role: 'Duchess consort of Saxe-Coburg-Saalfeld'},
  {death: cite('SA'), 'spouse:ERNSTFRIEDSCS': cite('SA')},
  'Hija del duque Fernando Alberto II de Brunswick-Wolfenbüttel, fue duquesa de Sajonia-Coburgo-Saalfeld y madre del duque Francisco.',
  'The daughter of Duke Ferdinand Albert II of Brunswick-Wolfenbüttel, she was duchess of Saxe-Coburg-Saalfeld and the mother of Duke Francis.',
  [['Cincuenta años de matrimonio', 'Fifty years of marriage',
   'Nació en Wolfenbüttel en 1724, tercera hija del duque Fernando Alberto II de Brunswick-Wolfenbüttel; era hermana de Carlos I de Brunswick-Wolfenbüttel. Se casó con Ernesto Federico de Sajonia-Coburgo-Saalfeld, con quien celebró en 1799 las bodas de oro. De sus siete hijos le sobrevivieron pocos; el mayor, Francisco de Sajonia-Coburgo-Saalfeld, sucedió a su padre en 1800. Murió en Coburgo el 17 de mayo de 1802.',
   'She was born at Wolfenbüttel in 1724, the third daughter of Duke Ferdinand Albert II of Brunswick-Wolfenbüttel; she was a sister of Charles I, Duke of Brunswick-Wolfenbüttel. She married Ernest Frederick of Saxe-Coburg-Saalfeld, with whom she celebrated their golden wedding in 1799. Few of their seven children outlived him; the eldest, Francis of Saxe-Coburg-Saalfeld, succeeded his father in 1800. She died at Coburg on 17 May 1802.']]],
];

// Notas de gobierno en inglés (src/lotes/982-padres-siglo-xviii/notas-fechas.json).
const NOTES_EN = {
  'Sucedió a su padre, Fernando Alberto II, muerto el 3 de septiembre de 1735, y gobernó hasta su muerte.': 'Succeeded his father, Ferdinand Albert II, who died on 3 September 1735, and ruled until his death.',
  'Sucedió a su padre, Federico II, muerto en 1732, y gobernó hasta su muerte.': 'Succeeded his father, Frederick II, who died in 1732, and ruled until his death.',
  'Gobernó junto con su medio hermano Cristián Ernesto hasta la muerte de este en 1745.': 'Ruled jointly with his half-brother Christian Ernest until the latter’s death in 1745.',
  'Solo desde la muerte de su medio hermano Cristián Ernesto, hasta su propia muerte.': 'Alone from the death of his half-brother Christian Ernest until his own death.',
};
// Fichas de autoridad que dan los lugares y años de nacimiento y muerte de las consortes.
const EXTRA = {PHILCHARLPRU: 'PHILGND', CHARLAMALIESGA: 'CHAGND', SOPHANTSCS: 'SAGND'};
export const PEOPLE = raw.map(([id, persona, en, reviews, resumen, summary, parts]) => {
  const refs = [...new Map([...Object.values(reviews).flat(), ...(EXTRA[id] ? cite(EXTRA[id]) : [])].map(s => [s.url, {titulo: s.title, url: s.url}])).values()];
  return {id, persona: {reinos: [], ...persona}, en, notesEn: NOTES_EN, refs, resumen, summary, parts, reviews};
});

const husband = (id, wife, key) => ({id, add: {conyuges: [wife]}, reviews: {[`spouse:${wife}`]: cite(key)}});
const child = (id, set, ...keys) => ({id, set, reviews: Object.fromEntries(Object.keys(set).map(k => [k === 'padre' ? 'father' : 'mother', cite(...keys)]))});
const merge = list => [...list.reduce((m, l) => { const o = m.get(l.id) || {id: l.id};
  m.set(l.id, {...o, ...(l.set || o.set ? {set: {...o.set, ...l.set}} : {}), ...(l.add || o.add ? {add: {...o.add, ...l.add}} : {}), reviews: {...o.reviews, ...l.reviews}}); return m; }, new Map()).values()];
export const LINKS = merge([
  child('KARLWILHFERDBRUNSWICK', {padre: 'KARL1BRUN', madre: 'PHILCHARLPRU'}, 'KWF'),
  child('ERNST2SGA', {padre: 'FRIED3SGA', madre: 'LUISEDOROTHEASM'}, 'E2'),
  husband('ERNST2SGA', 'CHARLAMALIESGA', 'CHA'), child('AUGUSTSGA', {madre: 'CHARLAMALIESGA'}, 'AUG'),
  child('ERNSTFRIEDSCS', {padre: 'FRANZJOSIASSCS', madre: 'ANNASOPHIASCS'}, 'EF'),
  husband('ERNSTFRIEDSCS', 'SOPHANTSCS', 'SA'), child('FRANZSCS', {madre: 'SOPHANTSCS'}, 'FZ'),
]);
