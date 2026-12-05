// 6.9.0 · Fourth V7 delivery: the rulers of 1801–1815 who were missing from the tree, and the Napoleonic titles of
// people already in it (Warsaw, Elba, Salzburg, Würzburg). Each government cites the passage that dates it, in the
// Gregorian calendar the sources use. A bound with only a year says why in NAPOLEONIC_PENDING.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn) => ({title, url, locator, locatorEn});
const DBI = 'Dizionario Biografico degli Italiani · Treccani';
const ARCH = 'https://archontology.org/nations/';

const louis18 = source('Archontology · Louis XVIII', `${ARCH}france/france_state1/louis18.php`,
  'Mandatos: 2 may. 1814 – 20 mar. 1815 (la autoridad del rey se reconoce con la Declaración de Saint-Ouen; dejó sus funciones al abandonar París) y 8 jul. 1815 – 16 sep. 1824 (reasumió sus funciones al entrar en París; murió).',
  'Terms: 2 May 1814 – 20 Mar 1815 (the king’s authority acknowledged with the Declaration of Saint-Ouen; he ceased his functions on leaving Paris) and 8 Jul 1815 – 16 Sep 1824 (he resumed his functions on entering Paris; died).');
const ferdinand7 = source('Archontology · Fernando VII', `${ARCH}spain/spain_1808_68s/fernando_vii.php`,
  'Mandatos: 19 mar. 1808 – 6 may. 1808 (proclamado en Aranjuez; abdicó en Bayona) y desde el 11 ago. 1808, cuando el Consejo de Castilla declaró nula la abdicación; el 24 mar. 1814 «resumed the exercise of royal authority» al entrar en territorio del gobierno español; murió el 29 sep. 1833. Rey de Navarra como Fernando III en los mismos periodos.',
  'Terms: 19 Mar 1808 – 6 May 1808 (proclaimed at Aranjuez; abdicated at Bayonne) and from 11 Aug 1808, when the Council of Castile declared the abdication void; on 24 Mar 1814 he “resumed the exercise of royal authority” on entering territory held by the Spanish government; he died on 29 Sep 1833. King of Navarre as Ferdinand III in the same periods.');
const mustafa4 = source('Kemal Beydilli · «Mustafa IV» · TDV İslâm Ansiklopedisi', 'https://islamansiklopedisi.org.tr/mustafa-iv',
  'Subió al trono tras la deposición de Selim III: «padişah oldu (21 Rebîülevvel 1222 / 29 Mayıs 1807)»; Mahmud ocupó su lugar «(4 Cemâziyelâhir 1223 / 28 Temmuz 1808)».',
  'He came to the throne after Selim III was deposed: “padişah oldu (21 Rebîülevvel 1222 / 29 Mayıs 1807)”; Mahmud took his place “(4 Cemâziyelâhir 1223 / 28 Temmuz 1808)”.');
const mahmud2 = source('Kemal Beydilli · «Mahmud II» · TDV İslâm Ansiklopedisi', 'https://islamansiklopedisi.org.tr/mahmud-ii--osmanli',
  '«4 Cemâziyelâhir 1223’te (28 Temmuz 1808) padişah oldu»; «ağırlaşmış ve 28 Haziran 1839’da vefat etmiştir».',
  '“4 Cemâziyelâhir 1223’te (28 Temmuz 1808) padişah oldu”; “ağırlaşmış ve 28 Haziran 1839’da vefat etmiştir”.');
const etruria = source('Archontology · Kingdom of Etruria: Kings 1801–1807', `${ARCH}italy/kingdom_of_etruria/00_1801_07.php`,
  'Ludovico, del 2 ago. 1801 al 27 may. 1803; Carlo Ludovico, del 27 may. 1803 al 10 dic. 1807. El traspaso del poder del gobierno provisional de Toscana al ministro del rey se hizo en Florencia el 2 ago. 1801; el rey llegó a la capital el 12 de agosto.',
  'Ludovico, from 2 Aug 1801 to 27 May 1803; Carlo Ludovico, from 27 May 1803 to 10 Dec 1807. The transfer of authority from the Provisional Government of Tuscany to the king’s minister took place in Florence on 2 Aug 1801; the king arrived in the capital on 12 August.');
const mariaLuisa = source(`Elvio Ciferri · ${DBI} · Maria Luisa di Borbone, regina d’Etruria`,
  'https://www.treccani.it/enciclopedia/maria-luisa-di-borbone-regina-d-etruria_(Dizionario-Biografico)/',
  'Asumió «il 27 maggio 1803, alla sua morte, la reggenza per conto del figlio Carlo Ludovico»; «M. fece ingresso in Lucca il 7 dic. 1817, mantenendo il titolo e la dignità di regina»; «M. morì a Roma il 13 marzo 1824».',
  'She took up “il 27 maggio 1803, alla sua morte, la reggenza per conto del figlio Carlo Ludovico”; “M. fece ingresso in Lucca il 7 dic. 1817, mantenendo il titolo e la dignità di regina”; “M. morì a Roma il 13 marzo 1824”.');
const carlo2 = source(`Maria Luisa Trebiliani · ${DBI} · Carlo II di Borbone, duca di Parma`,
  'https://www.treccani.it/enciclopedia/carlo-ii-di-borbone-duca-di-parma_(Dizionario-Biografico)/',
  '«Morta la madre il 13 marzo 1824, C. salì al trono» de Lucca; «Il 17 dic. 1847 moriva Maria Luisa d’Austria» y él tomó Parma con el nombre de Carlo II; «il 14 marzo 1849 firmò l’atto di abdicazione».',
  '“Morta la madre il 13 marzo 1824, C. salì al trono” of Lucca; “Il 17 dic. 1847 moriva Maria Luisa d’Austria” and he took Parma as Carlo II; “il 14 marzo 1849 firmò l’atto di abdicazione”.');
const norway1814 = source('Archontology · Norway: Heads of State 1814', `${ARCH}norway/00_1814_s.php`,
  'Christian Frederik, regente de Noruega del 19 feb. al 19 may. 1814 y rey del 19 may. al 10 oct. 1814. Elegido rey el 17 de mayo por la Asamblea Constituyente, aceptó y juró el 19 de mayo; firmó la abdicación el 10 de octubre.',
  'Christian Frederik, Regent of Norway from 19 Feb to 19 May 1814 and King from 19 May to 10 Oct 1814. Elected king on 17 May by the Constituent Assembly, he accepted and took the oath on 19 May; he signed his abdication on 10 October.');
const christian8 = source('Dansk Biografisk Leksikon · Christian 8.', 'https://biografiskleksikon.lex.dk/Christian_8.',
  'Encabezamiento: «Christian 8., Christian Frederik, 18.9.1786-20.1.1848, konge»; «3. december 1839 besteg Christian tronen».',
  'Heading: “Christian 8., Christian Frederik, 18.9.1786-20.1.1848, konge”; “3. december 1839 besteg Christian tronen”.');
const warsaw = source('Archontology · Duchy of Warsaw: Duke 1807–1815', `${ARCH}poland/duchy_of_warsaw/00_1807_15_s.php`,
  'Federico Augusto, rey de Sajonia y duque de Varsovia, del 17 sep. 1807 al 9 may. 1815. Tras Leipzig (19 oct. 1813) quedó prisionero de los aliados, y un gobernador general nombrado por el emperador de Rusia asumió la administración del ducado.',
  'Frederick Augustus, King of Saxony and Duke of Warsaw, from 17 Sep 1807 to 9 May 1815. After Leipzig (19 Oct 1813) he was a prisoner of the Allies, and a Governor General appointed by the Emperor of Russia took over the administration of the duchy.');
const warsawGovernor = source('Archontology · Duchy of Warsaw: Governor General 1813–1815', `${ARCH}poland/duchy_of_warsaw/00_1813_15_g.php`,
  'Vasili Lanskói, gobernador general del ducado ocupado por Rusia y sus aliados, del 19/31 mar. 1813 al 19 jun. 1815; llegó a Varsovia y tomó posesión el 19/31 de marzo de 1813.',
  'Vasily Lanskoy, Governor General of the duchy occupied by Russia and its allies, from 19/31 Mar 1813 to 19 Jun 1815; he arrived in Warsaw and took office on 19/31 March 1813.');
const elba = source('Archontology · Napoléon Ier', `${ARCH}france/france_state1/napoleon1c.php`,
  '«Souverain de l’Île d’Elbe = Signore dell’Elba (Sovereign of Elba) [19 Apr 1814 - 26 Feb 1815]»; desembarcó en Portoferraio el 3 may. 1814 y asumió el gobierno; huyó de Elba el 26 feb. 1815.',
  '“Souverain de l’Île d’Elbe = Signore dell’Elba (Sovereign of Elba) [19 Apr 1814 - 26 Feb 1815]”; he landed at Portoferraio on 3 May 1814 and assumed the government; he escaped from Elba on 26 Feb 1815.');
const ferdinand3 = source('Alfred Wendehorst · Ferdinand III. · Neue Deutsche Biographie 5 (1961)', 'https://www.deutsche-biographie.de/sfz69773.html#ndbcontent',
  'Encabezamiento: «Kurfürst von Salzburg (1803–05), Großherzog von Würzburg (1806–14)». Cambió Salzburgo por Würzburg en la paz de Presburgo «(26.12.1805)»; «erst am 1.5.1806» entró en Würzburg; entrada en la Confederación del Rin «(25.9.1806)»; perdió el país por el tratado bávaro-austríaco «(3.6.1814)».',
  'Heading: “Kurfürst von Salzburg (1803–05), Großherzog von Würzburg (1806–14)”. He exchanged Salzburg for Würzburg at the Peace of Pressburg “(26.12.1805)”; he entered Würzburg “erst am 1.5.1806”; admission to the Confederation of the Rhine “(25.9.1806)”; he lost the country by the Bavarian-Austrian treaty “(3.6.1814)”.');

const add = (person, territorio, titulo, clase, desde, hasta, dates, sources, note, noteEn, fields = {}) =>
  ({person, territorio, titulo, clase, desde, hasta, condicion: 'efectivo', ...fields, calendar: 'gregoriano', dates, sources, note, noteEn});

const SPAIN = [['Castilla', 'Rey', 'reinado'], ['León', 'Rey', 'reinado'], ['Aragón', 'Rey', 'reinado'], ['Navarra', 'Rey', 'reinado'],
  ['Condado de Barcelona', 'Conde', 'condado'], ['Valencia', 'Rey', 'reinado'], ['Mallorca', 'Rey', 'reinado']];

export const GOVERNMENTS_690 = [
  add('LUIS18FRA', 'Francia', 'Rey', 'reinado', 1814, 1815, {desdeFecha: '1814-05-02', hastaFecha: '1815-03-20'}, [louis18],
    'El Senado le ofreció el trono el 6 de abril de 1814; asumió el gobierno el 2 de mayo con la Declaración de Saint-Ouen y entró en París al día siguiente. Abandonó París el 20 de marzo de 1815, ante el regreso de Napoleón.',
    'The Senate offered him the throne on 6 April 1814; he assumed the government on 2 May with the Declaration of Saint-Ouen and entered Paris the next day. He left Paris on 20 March 1815, as Napoleon returned.'),
  add('LUIS18FRA', 'Francia', 'Rey', 'reinado', 1815, 1824, {desdeFecha: '1815-07-08', hastaFecha: '1824-09-16'}, [louis18],
    'Volvió a París el 8 de julio de 1815, después de Waterloo y de la abdicación de Napoleón, y reinó hasta su muerte.',
    'He returned to Paris on 8 July 1815, after Waterloo and Napoleon’s abdication, and reigned until his death.'),
  ...SPAIN.flatMap(([territorio, titulo, clase]) => [
    add('FERN7ESP', territorio, titulo, clase, 1808, 1808, {desdeFecha: '1808-03-19', hastaFecha: '1808-05-06'}, [ferdinand7],
      'Proclamado rey en Aranjuez el 19 de marzo de 1808, cuando Carlos IV abdicó en él; abdicó en su padre en Bayona el 6 de mayo.',
      'Proclaimed king at Aranjuez on 19 March 1808, when Charles IV abdicated in his favour; he abdicated in favour of his father at Bayonne on 6 May.'),
    add('FERN7ESP', territorio, titulo, clase, 1808, 1814, {desdeFecha: '1808-08-11', hastaFecha: '1814-03-24'}, [ferdinand7],
      'El Consejo de Castilla declaró nula la abdicación de Bayona el 11 de agosto de 1808. Las juntas y la Regencia gobernaron en su nombre mientras estuvo cautivo en Francia; José Bonaparte reinaba en la parte ocupada.',
      'The Council of Castile declared the Bayonne abdication void on 11 August 1808. The juntas and the Regency governed in his name while he was a captive in France; Joseph Bonaparte reigned in the occupied part.',
      {condicion: 'titular'}),
    add('FERN7ESP', territorio, titulo, clase, 1814, 1833, {desdeFecha: '1814-03-24', hastaFecha: '1833-09-29'}, [ferdinand7],
      'Reasumió la autoridad real el 24 de marzo de 1814, al entrar en territorio del gobierno español. Reinó como monarca constitucional de 1820 a 1823 y murió el 29 de septiembre de 1833.',
      'He resumed royal authority on 24 March 1814, on entering territory held by the Spanish government. He reigned as a constitutional monarch from 1820 to 1823 and died on 29 September 1833.'),
  ]),
  add('MUSTAFA4OSM', 'Imperio otomano', 'Sultán', 'sultanato', 1807, 1808, {desdeFecha: '1807-05-29', hastaFecha: '1808-07-28'}, [mustafa4],
    'Subió al trono cuando la revuelta de Kabakçı Mustafa depuso a Selim III; Alemdar Mustafa Pachá lo derrocó y puso en su lugar a su hermano Mahmud.',
    'He came to the throne when the Kabakçı Mustafa revolt deposed Selim III; Alemdar Mustafa Pasha overthrew him and put his brother Mahmud in his place.'),
  add('MAHMUD2OSM', 'Imperio otomano', 'Sultán', 'sultanato', 1808, 1839, {desdeFecha: '1808-07-28', hastaFecha: '1839-06-28'}, [mahmud2],
    'Reinó desde la caída de su hermano Mustafá IV hasta su muerte. La TDV da el 28 de junio de 1839 como fecha de su muerte.',
    'He reigned from the fall of his brother Mustafa IV until his death. The TDV gives 28 June 1839 as the date of his death.'),
  add('LUDOVICO1ETR', 'Reino de Etruria', 'Rey', 'reinado', 1801, 1803, {desdeFecha: '1801-08-02', hastaFecha: '1803-05-27'}, [etruria],
    'Toscana le fue cedida por los tratados de Lunéville y Aranjuez de 1801; tomó el título de rey de Etruria. Su ministro recibió el poder en Florencia el 2 de agosto de 1801 y él llegó el 12 de agosto. Reinó hasta su muerte.',
    'Tuscany was ceded to him by the treaties of Lunéville and Aranjuez of 1801; he took the title of King of Etruria. His minister received power in Florence on 2 August 1801 and he arrived on 12 August. He reigned until his death.'),
  add('CARLOLUDOVICOETR', 'Reino de Etruria', 'Rey', 'reinado', 1803, 1807, {desdeFecha: '1803-05-27', hastaFecha: '1807-12-10'}, [etruria, mariaLuisa],
    'Heredó el reino a los tres años; su madre, María Luisa, gobernó como regente. Napoleón ocupó el reino en 1807 y lo anexionó al Imperio francés.',
    'He inherited the kingdom at the age of three; his mother, Maria Luisa, governed as regent. Napoleon occupied the kingdom in 1807 and annexed it to the French Empire.'),
  add('MARIALUISAETR', 'Reino de Etruria', 'Regente', 'regencia', 1803, 1807, {desdeFecha: '1803-05-27', hastaFecha: '1807-12-10'}, [mariaLuisa, etruria],
    'Regente por su hijo Carlos Luis desde la muerte de su marido hasta la ocupación francesa de 1807.',
    'Regent for her son Charles Louis from her husband’s death until the French occupation of 1807.', {condicion: 'regencia'}),
  add('MARIALUISAETR', 'Lucca', 'Duquesa', 'ducado', 1817, 1824, {desdeFecha: '1817-12-07', hastaFecha: '1824-03-13'}, [mariaLuisa],
    'El Congreso de Viena le asignó el ducado de Lucca; entró en la ciudad el 7 de diciembre de 1817, conservando el título y la dignidad de reina, y gobernó hasta su muerte.',
    'The Congress of Vienna assigned her the Duchy of Lucca; she entered the city on 7 December 1817, keeping the title and dignity of queen, and governed until her death.'),
  add('CARLOLUDOVICOETR', 'Lucca', 'Duque', 'ducado', 1824, 1847, {desdeFecha: '1824-03-13'}, [carlo2],
    'Sucedió a su madre el 13 de marzo de 1824. En 1847 Lucca se reunió con Toscana, como había previsto el acta adicional de 1817.',
    'He succeeded his mother on 13 March 1824. In 1847 Lucca was reunited with Tuscany, as the additional act of 1817 had provided.'),
  add('CARLOLUDOVICOETR', 'Parma', 'Duque', 'ducado', 1847, 1849, {desdeFecha: '1847-12-17', hastaFecha: '1849-03-14'}, [carlo2],
    'Duque de Parma como Carlos II desde la muerte de María Luisa de Austria, el 17 de diciembre de 1847; abdicó el 14 de marzo de 1849.',
    'Duke of Parma as Charles II from the death of Marie Louise of Austria on 17 December 1847; he abdicated on 14 March 1849.'),
  add('CHRISTIAN8DEN', 'Noruega', 'Regente', 'regencia', 1814, 1814, {desdeFecha: '1814-02-19', hastaFecha: '1814-05-19'}, [norway1814],
    'Gobernador de Noruega desde 1813, asumió la regencia del reino después de que el tratado de Kiel lo separara de Dinamarca.',
    'Governor of Norway since 1813, he assumed the regency of the kingdom after the Treaty of Kiel separated it from Denmark.', {condicion: 'regencia'}),
  add('CHRISTIAN8DEN', 'Noruega', 'Rey', 'reinado', 1814, 1814, {desdeFecha: '1814-05-19', hastaFecha: '1814-10-10'}, [norway1814],
    'La Asamblea de Eidsvoll lo eligió rey el 17 de mayo de 1814; aceptó y juró el 19 de mayo. Abdicó el 10 de octubre, tras la guerra con Suecia.',
    'The Eidsvoll Assembly elected him king on 17 May 1814; he accepted and took the oath on 19 May. He abdicated on 10 October, after the war with Sweden.'),
  add('CHRISTIAN8DEN', 'Dinamarca', 'Rey', 'reinado', 1839, 1848, {desdeFecha: '1839-12-03', hastaFecha: '1848-01-20'}, [christian8],
    'Rey de Dinamarca como Cristián VIII desde la muerte de Federico VI hasta la suya.', 'King of Denmark as Christian VIII from the death of Frederick VI until his own.'),
  add('FREDAUGUST3SAX', 'Ducado de Varsovia', 'Duque', 'ducado', 1807, 1813, {desdeFecha: '1807-09-17', hastaFecha: '1813-03-31'}, [warsaw, warsawGovernor],
    'Duque de Varsovia por los tratados de Tilsit. En marzo de 1813 el ducado quedó bajo ocupación rusa y su gobernador general tomó posesión el 31 de marzo (19 de marzo en el calendario juliano).',
    'Duke of Warsaw under the treaties of Tilsit. In March 1813 the duchy came under Russian occupation and its governor general took office on 31 March (19 March in the Julian calendar).'),
  add('FREDAUGUST3SAX', 'Ducado de Varsovia', 'Duque', 'ducado', 1813, 1815, {desdeFecha: '1813-03-31', hastaFecha: '1815-05-09'}, [warsaw, warsawGovernor],
    'Conservó el título mientras Rusia administraba el ducado; quedó prisionero de los aliados tras Leipzig. Archontology cierra su mandato el 9 de mayo de 1815.',
    'He kept the title while Russia administered the duchy; he was a prisoner of the Allies after Leipzig. Archontology ends his term on 9 May 1815.',
    {condicion: 'titular'}),
  add('NAPOLEON1', 'Principado de Elba', 'Soberano', 'principado', 1814, 1815, {desdeFecha: '1814-05-03', hastaFecha: '1815-02-26'}, [elba],
    'Los aliados le dieron la isla como principado soberano en 1814; Archontology cuenta el título desde el 19 de abril. Desembarcó en Portoferraio y asumió el gobierno el 3 de mayo de 1814, y huyó de Elba el 26 de febrero de 1815.',
    'The Allies gave him the island as a sovereign principality in 1814; Archontology counts the title from 19 April. He landed at Portoferraio and assumed the government on 3 May 1814, and escaped from Elba on 26 February 1815.'),
  add('FERN3TOSC', 'Electorado de Salzburgo', 'Elector', 'electorado', 1803, 1805, {hastaFecha: '1805-12-26'}, [ferdinand3],
    'Napoleón le dio el nuevo electorado de Salzburgo como compensación por Toscana; lo cambió por Würzburg en la paz de Presburgo, el 26 de diciembre de 1805.',
    'Napoleon gave him the new Electorate of Salzburg as compensation for Tuscany; he exchanged it for Würzburg at the Peace of Pressburg on 26 December 1805.'),
  add('FERN3TOSC', 'Gran Ducado de Würzburg', 'Elector', 'electorado', 1805, 1806, {desdeFecha: '1805-12-26', hastaFecha: '1806-09-25'}, [ferdinand3],
    'Recibió Würzburg en la paz de Presburgo, pero no entró en la ciudad hasta el 1 de mayo de 1806.',
    'He received Würzburg at the Peace of Pressburg, but did not enter the city until 1 May 1806.'),
  add('FERN3TOSC', 'Gran Ducado de Würzburg', 'Gran duque', 'gran_ducado', 1806, 1814, {desdeFecha: '1806-09-25', hastaFecha: '1814-06-03'}, [ferdinand3],
    'Gran duque desde la entrada de Würzburg en la Confederación del Rin. Se separó de Napoleón el 26 de octubre de 1813 y perdió el país en favor de Baviera por el tratado del 3 de junio de 1814; volvió entonces a Toscana.',
    'Grand Duke from Würzburg’s admission to the Confederation of the Rhine. He broke with Napoleon on 26 October 1813 and lost the country to Bavaria by the treaty of 3 June 1814; he then returned to Tuscany.'),
];

// Existing governments that now get a day from the sources read for this release.
const update = (person, key, dates, sources, note, noteEn) => {
  const [territorio, desde, hasta, titulo] = key.split(':');
  return {person, territorio, desde: Number(desde), hasta: Number(hasta), titulo, calendar: 'gregoriano', dates, sources, note, noteEn};
};
export const GOVERNMENT_DATES_690 = [
  update('FRED6DEN', 'Dinamarca:1808:1839:Rey', {hastaFecha: '1839-12-03'}, [christian8],
    'Reinó hasta su muerte; Cristián VIII subió al trono el 3 de diciembre de 1839.', 'He reigned until his death; Christian VIII came to the throne on 3 December 1839.'),
];

// New territories, with their English names and notes.
export const TERRITORIES_690 = {
  'Reino de Etruria': {clase: 'reino', naturaleza: 'entidad', desde: 1801, hasta: 1807, componentes: [],
    nota: 'Reino creado en 1801 con el antiguo gran ducado de Toscana para Luis de Borbón-Parma; Napoleón lo anexionó al Imperio francés en 1807.',
    en: 'Kingdom of Etruria', slug: 'kingdom-of-etruria', notaEn: 'Kingdom created in 1801 from the former Grand Duchy of Tuscany for Louis of Bourbon-Parma; Napoleon annexed it to the French Empire in 1807.'},
  'Ducado de Varsovia': {clase: 'ducado', naturaleza: 'entidad', desde: 1807, hasta: 1815, componentes: [],
    nota: 'Estado polaco creado por los tratados de Tilsit en 1807 y unido en la persona del rey de Sajonia; Rusia lo ocupó en 1813 y el Congreso de Viena lo repartió en 1815.',
    en: 'Duchy of Warsaw', slug: 'duchy-of-warsaw', notaEn: 'Polish state created by the treaties of Tilsit in 1807 and held in personal union by the King of Saxony; Russia occupied it in 1813 and the Congress of Vienna partitioned it in 1815.'},
  'Principado de Elba': {clase: 'principado', naturaleza: 'entidad', desde: 1814, hasta: 1815, componentes: [],
    nota: 'Principado soberano que los aliados dieron a Napoleón en 1814 tras su abdicación; lo gobernó desde Portoferraio hasta su huida en febrero de 1815.',
    en: 'Principality of Elba', slug: 'principality-of-elba', notaEn: 'Sovereign principality that the Allies gave Napoleon in 1814 after his abdication; he governed it from Portoferraio until his escape in February 1815.'},
  'Electorado de Salzburgo': {clase: 'electorado', naturaleza: 'entidad', desde: 1803, hasta: 1805, componentes: [],
    nota: 'Electorado secular creado en 1803 con el antiguo arzobispado de Salzburgo para Fernando III de Toscana; pasó a Austria por la paz de Presburgo de 1805.',
    en: 'Electorate of Salzburg', slug: 'electorate-of-salzburg', notaEn: 'Secular electorate created in 1803 from the former Archbishopric of Salzburg for Ferdinand III of Tuscany; it passed to Austria by the Peace of Pressburg in 1805.'},
  'Gran Ducado de Würzburg': {clase: 'gran_ducado', naturaleza: 'entidad', desde: 1805, hasta: 1814, componentes: [],
    etapas: [{desde: 1805, hasta: 1806, clase: 'electorado'}, {desde: 1806, hasta: 1814, clase: 'gran_ducado'}],
    nota: 'Estado secular formado con el antiguo principado episcopal de Würzburg y dado a Fernando III de Toscana en la paz de Presburgo de 1805; gran ducado desde su entrada en la Confederación del Rin en 1806, pasó a Baviera en 1814.',
    en: 'Grand Duchy of Würzburg', slug: 'grand-duchy-of-wurzburg', notaEn: 'Secular state formed from the former prince-bishopric of Würzburg and given to Ferdinand III of Tuscany at the Peace of Pressburg in 1805; a grand duchy from its admission to the Confederation of the Rhine in 1806, it passed to Bavaria in 1814.'},
};

// Changes of rank. Each list replaces the territory's stages.
export const RANKS_690 = {
  Lucca: [{desde: 1327, hasta: 1328, clase: 'ducado'}, {desde: 1805, hasta: 1814, clase: 'principado'}, {desde: 1815, hasta: 1847, clase: 'ducado'}],
};

export const GOVERNMENT_SOURCES_690 = (() => {
  const byUrl = new Map();
  for (const item of [...GOVERNMENTS_690, ...GOVERNMENT_DATES_690]) for (const reference of item.sources) {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const entry = byUrl.get(reference.url);
    if (!entry.personas.includes(item.person)) entry.personas.push(item.person);
    if (!entry.territorios.includes(item.territorio)) entry.territorios.push(item.territorio);
  }
  return [...byUrl.values()];
})();

export const ENGLISH_TERRITORY_NOTES_690 = Object.fromEntries(Object.values(TERRITORIES_690).map(t => [t.nota, t.notaEn]));
export const NOTES_690 = Object.fromEntries(GOVERNMENTS_690.map(item => [item.note, item.noteEn]));

export function withGovernments690(reviews) {
  const result = {...reviews};
  for (const item of [...GOVERNMENTS_690, ...GOVERNMENT_DATES_690]) {
    const id = datedGovernmentClaimId(item);
    const previous = result[id] || {};
    const sources = [...(previous.sources || []), ...item.sources];
    result[id] = {...previous, certainty: previous.certainty && !['pending', 'inferred'].includes(previous.certainty) ? previous.certainty : 'documented',
      sources: sources.filter((s, i) => sources.findIndex(x => x.url === s.url && x.locator === s.locator) === i),
      note: previous.note || item.note, noteEn: previous.noteEn || item.noteEn,
      dateSources: {...(previous.dateSources || {}), ...Object.fromEntries(Object.keys(item.dates).map(field => [field, item.sources]))},
      reviewedAt: '2026-12-05', editor: 'El Árbol de Europa'};
  }
  return result;
}
