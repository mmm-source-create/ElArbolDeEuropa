// 6.8.0 · Third V7 delivery: the governments of 1801–1815 held by people already in the tree. The tree had stopped
// most reigns at 1800 or at the last title before the Napoleonic changes; each new government cites the passage that
// dates it, in the Gregorian calendar the sources use. A bound with only a year says why in NAPOLEONIC_PENDING.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn) => ({title, url, locator, locatorEn});
const DBI = 'Dizionario Biografico degli Italiani · Treccani';

const george3 = source('Archontology · George III', 'https://archontology.org/nations/uk/king_grbritain/george3.php',
  'Rey del Reino Unido de Gran Bretaña e Irlanda del 1 ene. 1801 al 29 ene. 1820; rey de Hannover del 12 oct. 1814 al 29 ene. 1820.',
  'King of the United Kingdom of Great Britain and Ireland from 1 Jan 1801 to 29 Jan 1820; King of Hanover from 12 Oct 1814 to 29 Jan 1820.');
const napoleonConsul = source('Archontology · Napoléon Bonaparte (Primer cónsul)', 'https://archontology.org/nations/france/france_state1/napoleon1b.php',
  'Otros cargos: presidente de la República Italiana del 26 ene. 1802 al 17 mar. 1805; rey de Italia del 17 mar. 1805 al 11 abr. 1814; emperador de los franceses del 18 may. 1804 al 11 abr. 1814 y del 20 mar. al 22 jun. 1815.',
  'Other offices: President of the Italian Republic from 26 Jan 1802 to 17 Mar 1805; King of Italy from 17 Mar 1805 to 11 Apr 1814; Emperor of the French from 18 May 1804 to 11 Apr 1814 and from 20 Mar to 22 Jun 1815.');
const napoleonEmperor = source('Archontology · Napoléon Ier', 'https://archontology.org/nations/france/france_state1/napoleon1c.php',
  'Mandatos: 18 may. 1804 – 11 abr. 1814 (proclamado en Saint-Cloud; abdicación en Fontainebleau) y 1 mar. 1815 – 22 jun. 1815 (reasumió el gobierno al entrar en territorio nacional; abdicación en París).',
  'Terms: 18 May 1804 – 11 Apr 1814 (proclaimed at Saint-Cloud; abdication at Fontainebleau) and 1 Mar 1815 – 22 Jun 1815 (resumed office on entering national territory; abdication in Paris).');
const italianRepublic = source('Archontology · Italian Republic: Heads of State 1802–1805', 'https://archontology.org/nations/italy/italian_republic_1802_1805/00_1802_05.php',
  'Presidente de la República Italiana del 26 ene. 1802 al 17 mar. 1805; aceptó el cargo en la sesión de la Consulta de Lyon del 26 de enero, cuando se adoptó la constitución.',
  'President of the Italian Republic from 26 Jan 1802 to 17 Mar 1805; he accepted the office at the session of the Lyon Consulta of 26 January, when the constitution was adopted.');
const kingdomItaly = source('Archontology · Kingdom of Italy: King 1805–1814', 'https://archontology.org/nations/italy/kingdom_of_italy_1805_1814/00_1805_14.php',
  'Rey de Italia del 17 mar. 1805 al 11 abr. 1814; coronado en Milán el 26 de mayo de 1805.',
  'King of Italy from 17 Mar 1805 to 11 Apr 1814; crowned in Milan on 26 May 1805.');
const naples = source('Archontology · Kingdom of Naples: Kings 1806–1815', 'https://archontology.org/nations/italy/kingdom_of_naples_1806_1815/00_1806_15.php',
  'José, lugarteniente del emperador desde el 15 feb. 1806 y rey del 11 may. 1806 al 8 jul. 1808. Joaquín Murat, rey del 1 ago. 1808 al 19 may. 1815, nombrado por decreto del 15 de julio efectivo el 1 de agosto.',
  'Joseph, lieutenant of the Emperor from 15 Feb 1806 and king from 11 May 1806 to 8 Jul 1808. Joachim Murat, king from 1 Aug 1808 to 19 May 1815, appointed by a decree of 15 July effective on 1 August.');
const josephSpain = source('Archontology · José I Napoleón', 'https://archontology.org/nations/spain/spain_1808_13s/joseph.php',
  'Nombrado por decreto de Napoleón el 6 jun. 1808; mandato hasta el 13 dic. 1813. Dejó de ejercer sus funciones al salir del territorio nacional el 28 jun. 1813.',
  'Appointed by Napoleon’s decree on 6 Jun 1808; term until 13 Dec 1813. He ceased to exercise his functions on leaving national territory on 28 Jun 1813.');
const holland = source('Archontology · The Netherlands: Kings 1806–1810', 'https://archontology.org/nations/netherlands/00_1806_1810_s.php',
  'Luis Napoleón, rey de Holanda del 9 jun. 1806 (su representante asumió el cargo en La Haya; aceptó la corona en París el 5 de junio) al 1 jul. 1810; su hijo figuró como rey del 1 al 9 de julio de 1810.',
  'Louis Napoleon, King of Holland from 9 Jun 1806 (his representative took office in The Hague; he accepted the crown in Paris on 5 June) to 1 Jul 1810; his son was styled king from 1 to 9 July 1810.');
const jerome = source('Helmut Berding · Jérôme Bonaparte · Neue Deutsche Biographie 10 (1974)', 'https://www.deutsche-biographie.de/sfz57210.html#ndbcontent',
  'Encabezamiento: «König von Westfalen (1807–13)». Biografía: Napoleón creó el reino en la paz de Tilsit (7.7.1807) y lo puso a él como rey; la fuente no da el día de su entrada ni de su salida.',
  'Heading: “König von Westfalen (1807–13)”. Biography: Napoleon created the kingdom at the Peace of Tilsit (7.7.1807) and made him king; the source gives neither the day he entered nor the day he left.');
const murat = source(`${DBI} · Gioacchino Napoleone Murat, re di Napoli`, 'https://www.treccani.it/enciclopedia/gioacchino-napoleone-murat-re-di-napoli_(Dizionario-Biografico)/',
  '«fu messo a capo (15 marzo 1806) del Granducato di Berg e Clèves»; «Il 15 luglio il trattato di Baiona lo designò formalmente re di Napoli».',
  '“fu messo a capo (15 marzo 1806) del Granducato di Berg e Clèves”; “Il 15 luglio il trattato di Baiona lo designò formalmente re di Napoli”.');
const elisa = source(`${DBI} · Bonaparte, Elisa`, 'https://www.treccani.it/enciclopedia/elisa-bonaparte_(Dizionario-Biografico)/',
  'En junio de 1805 «divenne sovrana del piccolo ducato di Lucca» y entró en la ciudad el 14 de julio. «il 3 marzo 1809» recibió el gobierno general de Toscana «con il titolo di granduchessa»; Murat ocupó Florencia «il 1º febbr. 1814».',
  'In June 1805 she “divenne sovrana del piccolo ducato di Lucca” and entered the city on 14 July. “il 3 marzo 1809” she received the general government of Tuscany “con il titolo di granduchessa”; Murat occupied Florence “il 1º febbr. 1814”.');
const austria = source('Archontology · Austrian Monarchy: Emperors 1804–1918', 'https://archontology.org/nations/austria/au_empire/',
  '«Von Gottes Gnaden, Kaiser von Österreich»: Francisco I, del 11 ago. 1804 al 2 mar. 1835.',
  '“Von Gottes Gnaden, Kaiser von Österreich”: Francis I, from 11 Aug 1804 to 2 Mar 1835.');
const maxJoseph = source('Eberhard Weis · Maximilian I. · Neue Deutsche Biographie 16 (1990)', 'https://www.deutsche-biographie.de/pnd118579428.html#ndbcontent',
  'Biografía: Bayern fue declarada reino «am 1.1.1806».', 'Biography: Bavaria was declared a kingdom “am 1.1.1806”.');
const wurttemberg = source('Robert Uhland · Friedrich I. · Neue Deutsche Biographie 5 (1961)', 'https://www.deutsche-biographie.de/pnd118703218.html',
  '«nahm F. am 1.1.1806 den Königstitel an»; encabezamiento: «† 30.10.1816 Stuttgart».',
  '“nahm F. am 1.1.1806 den Königstitel an”; heading: “† 30.10.1816 Stuttgart”.');
const saxony = source('Allgemeine Deutsche Biographie · Friedrich August I. (als König)', 'https://www.deutsche-biographie.de/sfz56990.html#adbcontent',
  '«Durch den Frieden zu Posen vom 11. Decbr. 1806 trat F. dem Rheinbund bei und nahm den königlichen Titel an».',
  '“Durch den Frieden zu Posen vom 11. Decbr. 1806 trat F. dem Rheinbund bei und nahm den königlichen Titel an”.');
const baden = source('Neue Deutsche Biographie 11 (1977) · Karl Friedrich', 'https://www.deutsche-biographie.de/sfz53394.html#ndbcontent',
  'Encabezamiento: «Markgraf (ab 1803 Kurfürst, ab 1806 Großherzog) von Baden, * 22.11.1728 Karlsruhe, † 10.6.1811 Karlsruhe». La fuente solo da los años de los cambios de rango.',
  'Heading: “Markgraf (ab 1803 Kurfürst, ab 1806 Großherzog) von Baden, * 22.11.1728 Karlsruhe, † 10.6.1811 Karlsruhe”. The source gives only the years of the changes of rank.');
const hesseKassel = source('Allgemeine Deutsche Biographie · Wilhelm I., Kurfürst von Hessen', 'https://www.deutsche-biographie.de/sfz31218.html#adbcontent',
  'Tomó la dignidad electoral «am 15. Mai 1803»; ante las tropas francesas «floh W. am 1. November 1806»; «am 21. November 1813 konnte W. […] seinen Einzug in der Residenz halten»; murió «am 27. Februar 1821».',
  'He took the electoral dignity “am 15. Mai 1803”; before the French troops “floh W. am 1. November 1806”; “am 21. November 1813 konnte W. […] seinen Einzug in der Residenz halten”; he died “am 27. Februar 1821”.');
const hesseDarmstadt = source('Eckhart G. Franz · Ludwig I. · Neue Deutsche Biographie 15 (1987)', 'https://www.deutsche-biographie.de/sfz54754.html#ndbcontent',
  'Con su adhesión a la Confederación del Rin recibió el 13.8.1806 el título de gran duque; encabezamiento: «† 6.4.1830 Darmstadt».',
  'On joining the Confederation of the Rhine he received the grand-ducal title on 13.8.1806; heading: “† 6.4.1830 Darmstadt”.');
const mecklenburg = source('Allgemeine Deutsche Biographie · Friedrich Franz I.', 'https://www.deutsche-biographie.de/sfz56970.html#adbcontent',
  'Encabezamiento: «seit 17. Juni 1815 Großherzog von Mecklenburg-Schwerin»; «starb am 1. Febr. 1837».',
  'Heading: “seit 17. Juni 1815 Großherzog von Mecklenburg-Schwerin”; “starb am 1. Febr. 1837”.');
const tuscany = source('Archontology · Grand Duchy of Tuscany: Grand Dukes 1814–1849', 'https://archontology.org/nations/italy/grand_duchy_tuscany/00_1814_49.php',
  'Fernando III, del 27 abr. 1814 al 18 jun. 1824; proclamado gran duque ese 27 de abril, sus comisarios recibieron el poder en Florencia el 1 de mayo y él llegó el 17 de septiembre.',
  'Ferdinand III, from 27 Apr 1814 to 18 Jun 1824; proclaimed grand duke on that 27 April, his commissioners received power in Florence on 1 May and he arrived on 17 September.');
const papal = source('Archontology · Papal States: Heads of State 1814–1849', 'https://archontology.org/nations/italy/papal_states/00_1814_49s.php',
  'Pío VII, soberano pontífice del 24 may. 1814 al 20 ago. 1823; antes, delegado apostólico del 11 al 24 de mayo de 1814.',
  'Pius VII, sovereign pontiff from 24 May 1814 to 20 Aug 1823; before him, an apostolic delegate from 11 to 24 May 1814.');
const victorEmmanuel = source(`${DBI} · Vittorio Emanuele I di Savoia, re di Sardegna`,
  'https://www.treccani.it/enciclopedia/vittorio-emanuele-i-di-savoia-re-di-sardegna_(Dizionario-Biografico)/',
  'Preparó «il suo ritorno a Torino, che avvenne solennemente il 20 maggio» de 1814; en 1821 «decise di abdicare al trono nella notte tra il 12 e il 13 marzo».',
  'He prepared “il suo ritorno a Torino, che avvenne solennemente il 20 maggio” 1814; in 1821 he “decise di abdicare al trono nella notte tra il 12 e il 13 marzo”.');
const netherlands = source('Archontology · Netherlands: Heads of State 1813–1940', 'https://archontology.org/nations/netherlands/00_1813_1940_s.php',
  'Guillermo, «Souverein Vorst der Verenigde Nederlanden» del 2 dic. 1813 al 16 mar. 1815, y rey desde el 16 de marzo de 1815.',
  'William, “Souverein Vorst der Verenigde Nederlanden” from 2 Dec 1813 to 16 Mar 1815, and king from 16 March 1815.');

// A government the tree did not have. `fields` are the government's own fields besides the dates.
const add = (person, territorio, titulo, clase, desde, hasta, dates, sources, note, noteEn, fields = {}) =>
  ({person, territorio, titulo, clase, desde, hasta, condicion: 'efectivo', ...fields, calendar: 'gregoriano', dates, sources, note, noteEn});

const SPAIN = [['Castilla', 'Rey', 'reinado'], ['León', 'Rey', 'reinado'], ['Aragón', 'Rey', 'reinado'], ['Navarra', 'Rey', 'reinado'],
  ['Condado de Barcelona', 'Conde', 'condado'], ['Valencia', 'Rey', 'reinado'], ['Mallorca', 'Rey', 'reinado']];

export const GOVERNMENTS_680 = [
  add('GEORGE3GB', 'Reino Unido', 'Rey', 'reinado', 1801, 1820, {desdeFecha: '1801-01-01', hastaFecha: '1820-01-29'}, [george3],
    'Rey del Reino Unido de Gran Bretaña e Irlanda desde que entró en vigor la unión, el 1 de enero de 1801, hasta su muerte.',
    'King of the United Kingdom of Great Britain and Ireland from the union’s entry into force on 1 January 1801 until his death.'),
  add('GEORGE3GB', 'Hannover', 'Rey', 'reinado', 1814, 1820, {desdeFecha: '1814-10-12', hastaFecha: '1820-01-29'}, [george3],
    'Hannover pasó a ser reino el 12 de octubre de 1814.', 'Hanover became a kingdom on 12 October 1814.'),
  add('NAPOLEON1', 'Francia', 'Emperador', 'imperio', 1804, 1814, {desdeFecha: '1804-05-18', hastaFecha: '1814-04-11'}, [napoleonEmperor, napoleonConsul],
    'Proclamado emperador de los franceses en Saint-Cloud el 18 de mayo de 1804 y coronado en Notre-Dame el 2 de diciembre. El Senado lo declaró depuesto el 3 de abril de 1814; abdicó en Fontainebleau el 11 de abril.',
    'Proclaimed Emperor of the French at Saint-Cloud on 18 May 1804 and crowned at Notre-Dame on 2 December. The Senate declared him deposed on 3 April 1814; he abdicated at Fontainebleau on 11 April.'),
  add('NAPOLEON1', 'Francia', 'Emperador', 'imperio', 1815, 1815, {desdeFecha: '1815-03-01', hastaFecha: '1815-06-22'}, [napoleonEmperor, napoleonConsul],
    'Los Cien Días: reasumió el gobierno al desembarcar en Francia el 1 de marzo de 1815; otra página de Archontology lo cuenta desde su llegada a París, el 20 de marzo. Abdicó el 22 de junio, después de Waterloo.',
    'The Hundred Days: he resumed government on landing in France on 1 March 1815; another Archontology page counts it from his arrival in Paris on 20 March. He abdicated on 22 June, after Waterloo.'),
  add('NAPOLEON1', 'República Cisalpina', 'Presidente', 'gobierno', 1802, 1805, {desdeFecha: '1802-01-26', hastaFecha: '1805-03-17'}, [italianRepublic],
    'Aceptó la presidencia en Lyon el 26 de enero de 1802, cuando la constitución dio a la República Cisalpina el nombre de República Italiana. Dejó el cargo al convertirse en rey de Italia.',
    'He accepted the presidency at Lyon on 26 January 1802, when the constitution renamed the Cisalpine Republic the Italian Republic. He left the office on becoming King of Italy.'),
  add('NAPOLEON1', 'Reino de Italia', 'Rey', 'reinado', 1805, 1814, {desdeFecha: '1805-03-17', hastaFecha: '1814-04-11'}, [kingdomItaly],
    'Rey de Italia desde el 17 de marzo de 1805 y coronado en Milán el 26 de mayo. El 11 de abril de 1814 abdicó los tronos de Francia e Italia.',
    'King of Italy from 17 March 1805, crowned in Milan on 26 May. On 11 April 1814 he abdicated the thrones of France and Italy.'),
  add('JOSEBONAPARTE', 'Nápoles', 'Rey', 'reinado', 1806, 1808, {desdeFecha: '1806-05-11', hastaFecha: '1808-07-08'}, [naples],
    'Lugarteniente del emperador en Nápoles desde el 15 de febrero de 1806; recibió en Nápoles, el 11 de mayo, el decreto que lo nombraba rey. Cedió la corona al aceptar la de España, por el tratado de Bayona ratificado el 8 de julio de 1808.',
    'Lieutenant of the Emperor in Naples from 15 February 1806; on 11 May, in Naples, he received the decree appointing him king. He gave up the crown on accepting that of Spain, under the Treaty of Bayonne ratified on 8 July 1808.'),
  ...SPAIN.map(([territorio, titulo, clase]) => add('JOSEBONAPARTE', territorio, titulo, clase, 1808, 1813, {desdeFecha: '1808-06-06', hastaFecha: '1813-12-13'}, [josephSpain],
    'Napoleón lo nombró rey de España el 6 de junio de 1808 con los derechos que le había cedido Carlos IV; las juntas y las Cortes de Cádiz reconocían a Fernando VII. Dejó de ejercer al salir de España el 28 de junio de 1813; Archontology cierra su reinado el 13 de diciembre.',
    'Napoleon appointed him King of Spain on 6 June 1808 with the rights Charles IV had ceded to him; the juntas and the Cortes of Cádiz recognised Ferdinand VII. He ceased to rule on leaving Spain on 28 June 1813; Archontology ends his reign on 13 December.',
    {condicion: 'disputado'})),
  add('LUISBONAPARTE', 'Reino de Holanda', 'Rey', 'reinado', 1806, 1810, {desdeFecha: '1806-06-09', hastaFecha: '1810-07-01'}, [holland],
    'Aceptó la corona en París el 5 de junio de 1806; su representante asumió el cargo en La Haya el 9 de junio. Abdicó el 1 de julio de 1810 en favor de su hijo, que figuró como rey hasta el 9 de julio.',
    'He accepted the crown in Paris on 5 June 1806; his representative took office in The Hague on 9 June. He abdicated on 1 July 1810 in favour of his son, who was styled king until 9 July.'),
  add('JERONIMOBONAPARTE', 'Reino de Westfalia', 'Rey', 'reinado', 1807, 1813, {}, [jerome],
    'Napoleón creó el reino de Westfalia tras la paz de Tilsit con territorios prusianos, Hesse-Kassel, Brunswick y parte de Hannover. Desapareció tras la batalla de Leipzig, en 1813.',
    'Napoleon created the Kingdom of Westphalia after the Peace of Tilsit from Prussian lands, Hesse-Kassel, Brunswick and part of Hanover. It came to an end after the Battle of Leipzig in 1813.'),
  add('JOAQUINMURAT', 'Berg', 'Gran duque', 'gran_ducado', 1806, 1808, {desdeFecha: '1806-03-15'}, [murat],
    'Napoleón le dio el gran ducado de Berg y Cléveris el 15 de marzo de 1806. Lo dejó en 1808, al pasar a Nápoles.',
    'Napoleon gave him the Grand Duchy of Berg and Cleves on 15 March 1806. He left it in 1808, on moving to Naples.'),
  add('JOAQUINMURAT', 'Nápoles', 'Rey', 'reinado', 1808, 1815, {desdeFecha: '1808-08-01', hastaFecha: '1815-05-19'}, [naples, murat],
    'El tratado de Bayona lo designó rey de Nápoles el 15 de julio de 1808; el decreto imperial surtió efecto el 1 de agosto, cuando fue proclamado en Nápoles. Perdió el reino tras sus derrotas de 1815.',
    'The Treaty of Bayonne designated him King of Naples on 15 July 1808; the imperial decree took effect on 1 August, when he was proclaimed in Naples. He lost the kingdom after his defeats of 1815.'),
  add('ELISABONAPARTE', 'Lucca', 'Princesa', 'principado', 1805, 1814, {desdeFecha: '1805-06'}, [elisa],
    'Soberana de Lucca desde junio de 1805; entró en la ciudad el 14 de julio con su marido, Félix Baciocchi. La fuente no da el día en que dejó Lucca en 1814.',
    'Sovereign of Lucca from June 1805; she entered the city on 14 July with her husband, Felice Baciocchi. The source does not give the day she left Lucca in 1814.'),
  add('ELISABONAPARTE', 'Toscana', 'Gran duquesa', 'gran_ducado', 1809, 1814, {desdeFecha: '1809-03-03', hastaFecha: '1814-02-01'}, [elisa],
    'Toscana estaba anexionada a Francia: el 3 de marzo de 1809 Napoleón le dio el gobierno general con el título de gran duquesa. Entró en Florencia el 1 de abril; Murat ocupó la ciudad el 1 de febrero de 1814.',
    'Tuscany had been annexed to France: on 3 March 1809 Napoleon gave her its general government with the title of grand duchess. She entered Florence on 1 April; Murat occupied the city on 1 February 1814.',
    {condicion: 'gobierno delegado', soberano: 'NAPOLEON1'}),
  add('FRAN2HRE', 'Imperio austríaco', 'Emperador', 'imperio', 1804, 1835, {desdeFecha: '1804-08-11', hastaFecha: '1835-03-02'}, [austria],
    'Tomó el título hereditario de emperador de Austria el 11 de agosto de 1804, dos años antes de renunciar a la corona del Sacro Imperio.',
    'He took the hereditary title of Emperor of Austria on 11 August 1804, two years before giving up the crown of the Holy Roman Empire.'),
  add('MAX4JOSEBAV', 'Baviera', 'Rey', 'reinado', 1806, 1825, {desdeFecha: '1806-01-01'}, [maxJoseph],
    'Baviera fue proclamada reino el 1 de enero de 1806; reinó como Maximiliano I José hasta su muerte.',
    'Bavaria was proclaimed a kingdom on 1 January 1806; he reigned as Maximilian I Joseph until his death.'),
  add('FREDERIC1WURTTKING', 'Württemberg', 'Rey', 'reinado', 1806, 1816, {desdeFecha: '1806-01-01', hastaFecha: '1816-10-30'}, [wurttemberg],
    'Tomó el título de rey el 1 de enero de 1806, tras la paz de Presburgo, y reinó hasta su muerte.',
    'He took the royal title on 1 January 1806, after the Peace of Pressburg, and reigned until his death.'),
  add('FREDAUGUST3SAX', 'Sajonia', 'Rey', 'reinado', 1806, 1827, {desdeFecha: '1806-12-11'}, [saxony],
    'Tomó el título de rey al entrar en la Confederación del Rin por la paz de Posen, el 11 de diciembre de 1806; reinó como Federico Augusto I hasta su muerte.',
    'He took the royal title on joining the Confederation of the Rhine by the Peace of Posen, on 11 December 1806, and reigned as Frederick Augustus I until his death.'),
  add('KARLFRIEDRICHBADEN', 'Baden', 'Elector', 'electorado', 1803, 1806, {}, [baden],
    'La reordenación del Imperio de 1803 hizo de Baden un electorado.', 'The reorganisation of the Empire in 1803 made Baden an electorate.'),
  add('KARLFRIEDRICHBADEN', 'Baden', 'Gran duque', 'gran_ducado', 1806, 1811, {hastaFecha: '1811-06-10'}, [baden],
    'Gran duque desde 1806, al entrar en la Confederación del Rin; murió en Karlsruhe el 10 de junio de 1811.',
    'Grand duke from 1806, on joining the Confederation of the Rhine; he died at Karlsruhe on 10 June 1811.'),
  add('WILHELM9HESSEKASS', 'Hesse-Kassel', 'Elector', 'electorado', 1803, 1806, {desdeFecha: '1803-05-15', hastaFecha: '1806-11-01'}, [hesseKassel],
    'Tomó por su cuenta la dignidad electoral el 15 de mayo de 1803. Huyó ante las tropas francesas el 1 de noviembre de 1806; su territorio pasó al reino de Westfalia.',
    'He assumed the electoral dignity on his own authority on 15 May 1803. He fled before the French troops on 1 November 1806; his lands passed to the Kingdom of Westphalia.'),
  add('WILHELM9HESSEKASS', 'Hesse-Kassel', 'Elector', 'electorado', 1813, 1821, {desdeFecha: '1813-11-21', hastaFecha: '1821-02-27'}, [hesseKassel],
    'Volvió a Kassel el 21 de noviembre de 1813, tras la batalla de Leipzig, y gobernó hasta su muerte.',
    'He returned to Kassel on 21 November 1813, after the Battle of Leipzig, and ruled until his death.'),
  add('LUDWIG10HESSEDARM', 'Hesse-Darmstadt', 'Gran duque', 'gran_ducado', 1806, 1830, {desdeFecha: '1806-08-13', hastaFecha: '1830-04-06'}, [hesseDarmstadt],
    'Recibió el título de gran duque el 13 de agosto de 1806, al entrar en la Confederación del Rin, y reinó como Luis I hasta su muerte.',
    'He received the grand-ducal title on 13 August 1806, on joining the Confederation of the Rhine, and reigned as Louis I until his death.'),
  add('FREDFRANZ1MECK', 'Mecklemburgo', 'Gran duque', 'gran_ducado', 1815, 1837, {desdeFecha: '1815-06-17', hastaFecha: '1837-02-01'}, [mecklenburg],
    'Gran duque de Mecklemburgo-Schwerin desde el 17 de junio de 1815 hasta su muerte.', 'Grand Duke of Mecklenburg-Schwerin from 17 June 1815 until his death.'),
  add('FERN3TOSC', 'Toscana', 'Gran duque', 'gran_ducado', 1814, 1824, {desdeFecha: '1814-04-27', hastaFecha: '1824-06-18'}, [tuscany],
    'Proclamado de nuevo gran duque el 27 de abril de 1814; sus comisarios recibieron el poder en Florencia el 1 de mayo y él llegó el 17 de septiembre.',
    'Proclaimed grand duke again on 27 April 1814; his commissioners received power in Florence on 1 May and he arrived on 17 September.'),
  add('PAPA_PIO7', 'Estados Pontificios', 'Papa', 'pontificado', 1814, 1823, {desdeFecha: '1814-05-24', hastaFecha: '1823-08-20'}, [papal],
    'Volvió a Roma el 24 de mayo de 1814, tras su cautiverio en Francia, y gobernó hasta su muerte.',
    'He returned to Rome on 24 May 1814, after his captivity in France, and ruled until his death.'),
  add('VICTOREMANUEL1SAB', 'Piamonte', 'Príncipe', 'principado', 1814, 1821, {desdeFecha: '1814-05-20', hastaFecha: '1821-03-13'}, [victorEmmanuel],
    'Entró solemnemente en Turín el 20 de mayo de 1814. Abdicó en la noche del 12 al 13 de marzo de 1821, durante la revolución liberal.',
    'He made his solemn entry into Turin on 20 May 1814. He abdicated on the night of 12–13 March 1821, during the liberal revolution.'),
  add('WILLIAM1NETHERLANDS', 'Países Bajos', 'Soberano', 'gobierno', 1813, 1815, {desdeFecha: '1813-12-02', hastaFecha: '1815-03-16'}, [netherlands],
    'Príncipe soberano de los Países Bajos Unidos desde el 2 de diciembre de 1813; tomó el título de rey el 16 de marzo de 1815.',
    'Sovereign Prince of the United Netherlands from 2 December 1813; he took the title of king on 16 March 1815.'),
];

// Existing governments: a day the sources give, or a year the tree had cut at 1800. The key keeps the old years.
const update = (person, key, dates, sources, note, noteEn, years = {}) => {
  const [territorio, desde, hasta, titulo] = key.split(':');
  const previous = {desde: Number(desde), hasta: Number(hasta)};
  return {person, territorio, ...previous, ...years, titulo, calendar: 'gregoriano', dates, sources, note, noteEn,
    ...(Object.keys(years).length ? {previous} : {})};
};
export const GOVERNMENT_DATES_680 = [
  update('FRAN2HRE', 'Transilvania habsbúrgica:1792:1800:Soberano', {hastaFecha: '1835-03-02'}, [austria],
    'El fin en 1800 era un corte del modelo territorial: Francisco gobernó Transilvania hasta su muerte, el 2 de marzo de 1835.',
    'The end in 1800 was a cut in the territorial model: Francis ruled Transylvania until his death on 2 March 1835.', {hasta: 1835}),
  update('FRAN2HRE', 'Reino de Galicia y Lodomeria:1792:1800:Rey', {hastaFecha: '1835-03-02'}, [austria],
    'El fin en 1800 era un corte del modelo territorial: Francisco conservó Galitzia hasta su muerte, el 2 de marzo de 1835.',
    'The end in 1800 was a cut in the territorial model: Francis kept Galicia until his death on 2 March 1835.', {hasta: 1835}),
  ...['Austria:1792:1835:Archiduque', 'Bohemia:1792:1835:Rey', 'Hungría:1792:1835:Rey', 'Moravia:1792:1835:Margrave'].map(key =>
    update('FRAN2HRE', key, {hastaFecha: '1835-03-02'}, [austria], 'Gobernó hasta su muerte, el 2 de marzo de 1835.', 'He ruled until his death on 2 March 1835.')),
  update('MAX4JOSEBAV', 'Berg:1799:1806:Duque', {hastaFecha: '1806-03-15'}, [murat],
    'Cedió Berg a Napoleón, que lo entregó a Murat el 15 de marzo de 1806.', 'He ceded Berg to Napoleon, who gave it to Murat on 15 March 1806.'),
  update('VICTOREMANUEL1SAB', 'Cerdeña:1802:1821:Rey', {hastaFecha: '1821-03-13'}, [victorEmmanuel],
    'Abdicó en la noche del 12 al 13 de marzo de 1821.', 'He abdicated on the night of 12–13 March 1821.'),
];

// New territories, with their English names and notes.
export const TERRITORIES_680 = {
  'Reino Unido': {clase: 'reino', naturaleza: 'entidad', desde: 1801, componentes: [],
    nota: 'Reino creado por la unión de Gran Bretaña e Irlanda, en vigor desde el 1 de enero de 1801.',
    en: 'United Kingdom', slug: 'united-kingdom', notaEn: 'Kingdom formed by the union of Great Britain and Ireland, in force from 1 January 1801.'},
  'Imperio austríaco': {clase: 'imperio', naturaleza: 'entidad', desde: 1804, componentes: [],
    nota: 'Título hereditario de emperador que Francisco II tomó en 1804 para el conjunto de los dominios de los Habsburgo; los reinos y países que lo formaban conservan sus propios gobiernos en el árbol.',
    en: 'Austrian Empire', slug: 'austrian-empire', notaEn: 'Hereditary imperial title that Francis II took in 1804 for the whole of the Habsburg dominions; the kingdoms and lands that formed it keep their own governments in the tree.'},
  'Reino de Italia': {clase: 'reino', naturaleza: 'entidad', desde: 1805, hasta: 1814, componentes: [],
    nota: 'Reino napoleónico que sucedió a la República Italiana en 1805, con capital en Milán; desapareció en 1814. No es el reino de Italia de 1861.',
    en: 'Kingdom of Italy', slug: 'kingdom-of-italy', notaEn: 'Napoleonic kingdom that succeeded the Italian Republic in 1805, with its capital at Milan; it ended in 1814. It is not the Kingdom of Italy of 1861.'},
  'Reino de Holanda': {clase: 'reino', naturaleza: 'entidad', desde: 1806, hasta: 1810, componentes: [],
    nota: 'Reino que Napoleón creó en 1806 en lugar de la República Bátava; en 1810 se incorporó al Imperio francés.',
    en: 'Kingdom of Holland', slug: 'kingdom-of-holland', notaEn: 'Kingdom that Napoleon created in 1806 in place of the Batavian Republic; in 1810 it was incorporated into the French Empire.'},
  'Reino de Westfalia': {clase: 'reino', naturaleza: 'entidad', desde: 1807, hasta: 1813, componentes: [],
    nota: 'Reino napoleónico con capital en Kassel, formado en 1807 con territorios prusianos, Hesse-Kassel, Brunswick y parte de Hannover; desapareció en 1813.',
    en: 'Kingdom of Westphalia', slug: 'kingdom-of-westphalia', notaEn: 'Napoleonic kingdom with its capital at Kassel, formed in 1807 from Prussian lands, Hesse-Kassel, Brunswick and part of Hanover; it ended in 1813.'},
};

// Changes of rank in 1803–1815. Each list replaces the territory's stages.
export const RANKS_680 = {
  Francia: [{desde: null, clase: 'reino'}, {desde: 1804, clase: 'imperio'}, {desde: 1814, clase: 'reino'}],
  Baviera: [{desde: null, clase: 'ducado'}, {desde: 1623, clase: 'electorado'}, {desde: 1806, clase: 'reino'}],
  Württemberg: [{desde: null, clase: 'condado'}, {desde: 1495, clase: 'ducado'}, {desde: 1806, clase: 'reino'}],
  Sajonia: [{desde: null, clase: 'ducado'}, {desde: 1356, clase: 'electorado'}, {desde: 1806, clase: 'reino'}],
  Hannover: [{desde: null, clase: 'principado'}, {desde: 1692, clase: 'electorado'}, {desde: 1814, clase: 'reino'}],
  Baden: [{desde: null, clase: 'margraviato'}, {desde: 1803, clase: 'electorado'}, {desde: 1806, clase: 'gran_ducado'}],
  'Hesse-Kassel': [{desde: null, clase: 'landgraviato'}, {desde: 1803, clase: 'electorado'}],
  'Hesse-Darmstadt': [{desde: null, clase: 'landgraviato'}, {desde: 1806, clase: 'gran_ducado'}],
  Mecklemburgo: [{desde: null, clase: 'ducado'}, {desde: 1815, clase: 'gran_ducado'}],
  Berg: [{desde: null, clase: 'ducado'}, {desde: 1806, clase: 'gran_ducado'}],
  Lucca: [{desde: 1327, hasta: 1328, clase: 'ducado'}, {desde: 1805, hasta: 1814, clase: 'principado'}],
};

export const GOVERNMENT_SOURCES_680 = (() => {
  const byUrl = new Map();
  for (const item of [...GOVERNMENTS_680, ...GOVERNMENT_DATES_680]) for (const reference of item.sources) {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const entry = byUrl.get(reference.url);
    if (!entry.personas.includes(item.person)) entry.personas.push(item.person);
    if (!entry.territorios.includes(item.territorio)) entry.territorios.push(item.territorio);
  }
  return [...byUrl.values()];
})();

// The English text of the new territories' notes.
export const ENGLISH_TERRITORY_NOTES_680 = Object.fromEntries(Object.values(TERRITORIES_680).map(t => [t.nota, t.notaEn]));

// The Spanish government notes and their English text, for the profile pages.
export const NOTES_680 = Object.fromEntries(GOVERNMENTS_680.map(item => [item.note, item.noteEn]));

// Documents each new government and each newly dated bound, as 6.7.0 does. A claim whose year changed takes
// over the review written for its previous id.
export function withGovernments680(reviews) {
  const result = {...reviews};
  for (const item of [...GOVERNMENTS_680, ...GOVERNMENT_DATES_680]) {
    const id = datedGovernmentClaimId(item);
    const previousId = item.previous ? datedGovernmentClaimId({...item, ...item.previous}) : null;
    const previous = result[id] || (previousId && result[previousId]) || {};
    if (previousId) delete result[previousId];
    const sources = [...(previous.sources || []), ...item.sources];
    result[id] = {...previous, certainty: previous.certainty && !['pending', 'inferred'].includes(previous.certainty) ? previous.certainty : 'documented',
      sources: sources.filter((s, i) => sources.findIndex(x => x.url === s.url && x.locator === s.locator) === i),
      note: item.previous || !previous.note ? item.note : previous.note, noteEn: item.previous || !previous.noteEn ? item.noteEn : previous.noteEn,
      dateSources: {...(previous.dateSources || {}), ...Object.fromEntries(Object.keys(item.dates).map(field => [field, item.sources]))},
      reviewedAt: '2026-12-04', editor: 'El Árbol de Europa'};
  }
  return result;
}
