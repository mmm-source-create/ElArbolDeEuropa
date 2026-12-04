// 6.7.0 · Second V7 delivery: the remaining reign bounds of 1789–1815 that a source dates, each tied to the
// passage that states it. When the passage contradicts the year the tree used, the year is corrected and the
// record keeps the previous one, so its reviews can be carried over. Every date here is Gregorian, as in the
// sources: the Ottoman dates are the Gregorian equivalents that Archontology gives.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn) => ({title, url, locator, locatorEn});
const DBI = 'Dizionario Biografico degli Italiani · Treccani';
const papal = 'Enciclopedia dei Papi · Treccani';

const france = source('Archontology · France: Kings 1589–1792', 'https://archontology.org/nations/france/france_roi2/',
  'Luis XVI: «Roi de France et de Navarre» del 10 may. 1774 al 6 nov. 1789; desde esa fecha, «Roi des Français».',
  'Louis XVI: “Roi de France et de Navarre” from 10 May 1774 to 6 Nov 1789; from that date, “Roi des Français”.');
const carlos4 = source('Archontology · Carlos IV', 'https://archontology.org/nations/spain/spain_1700_1808/carlos_iv.php',
  'Mandato: 14 dic. 1788 – 19 mar. 1808; abdicación por decreto fechado en Aranjuez el 19 de marzo de 1808.',
  'Term: 14 Dec 1788 – 19 Mar 1808; abdication by decree dated at Aranjuez on 19 March 1808.');
const ferdinandNaples = source(`${DBI} · Ferdinando I di Borbone, re delle Due Sicilie`,
  'https://www.treccani.it/enciclopedia/ferdinando-i-di-borbone-re-delle-due-sicilie_(Dizionario-Biografico)/',
  'Decidió abandonar Nápoles y «il 23 genn. 1806 si imbarcò pertanto per Palermo». Tras la convención de Casalanza (20 de mayo de 1815), «il 17 giugno il re rientrava a Napoli».',
  'He decided to leave Naples and “il 23 genn. 1806 si imbarcò pertanto per Palermo”. After the convention of Casalanza (20 May 1815), “il 17 giugno il re rientrava a Napoli”.');
const pius6 = source(`${papal} · Pio VI`, 'https://www.treccani.it/enciclopedia/pio-vi_(Enciclopedia-dei-Papi)/',
  'Las tropas de Berthier entraron en Roma el 10 de febrero de 1798 y el 15 de febrero se proclamó la República; el papa murió en Valence el 29 de agosto de 1799.',
  'Berthier’s troops entered Rome on 10 February 1798 and the Republic was proclaimed on 15 February; the pope died at Valence on 29 August 1799.');
const pius7 = source(`${papal} · Pio VII`, 'https://www.treccani.it/enciclopedia/pio-vii_(Enciclopedia-dei-Papi)/',
  '«Le truppe del generale Miollis invasero la città il 2 febbraio 1808. Il papa si considerò prigioniero nel suo palazzo del Quirinale».',
  '“Le truppe del generale Miollis invasero la città il 2 febbraio 1808. Il papa si considerò prigioniero nel suo palazzo del Quirinale”.');
const ferdinandTuscany = source(`${DBI} · Ferdinando III di Asburgo Lorena, granduca di Toscana`,
  'https://www.treccani.it/enciclopedia/ferdinando-iii-di-asburgo-lorena-granduca-di-toscana_(Dizionario-Biografico)/',
  '«Il 21 luglio, Pietro Leopoldo aveva rinunziato alla sovranità toscana in suo favore». En 1799, intimado a salir de Toscana, «il 27 marzo […] il granduca partì per Vienna».',
  '“Il 21 luglio, Pietro Leopoldo aveva rinunziato alla sovranità toscana in suo favore”. In 1799, ordered to leave Tuscany, “il 27 marzo […] il granduca partì per Vienna”.');
const charlesEmmanuel = source(`${DBI} · Carlo Emanuele IV di Savoia, re di Sardegna`,
  'https://www.treccani.it/enciclopedia/carlo-emanuele-iv-di-savoia-re-di-sardegna_(Dizionario-Biografico)/',
  'Víctor Amadeo III «restò sul trono fino alla morte avvenuta il 16 ott. 1796». Tras la renuncia impuesta por los franceses, «la sera del 9 dicembre» de 1798 partió de Turín. Abdicó en Roma «il 4 giugno 1802».',
  'Victor Amadeus III “restò sul trono fino alla morte avvenuta il 16 ott. 1796”. After the renunciation imposed by the French, he left Turin “la sera del 9 dicembre” 1798. He abdicated in Rome “il 4 giugno 1802”.');
const victorEmmanuel = source(`${DBI} · Vittorio Emanuele I di Savoia, re di Sardegna`,
  'https://www.treccani.it/enciclopedia/vittorio-emanuele-i-di-savoia-re-di-sardegna_(Dizionario-Biografico)/',
  'Carlos Manuel IV decidió abdicar el 4 de junio; «l’8 giugno 1802 Vittorio Emanuele, in esilio, diventò re di Sardegna, siglando a Napoli l’atto di accettazione della corona».',
  'Charles Emmanuel IV decided to abdicate on 4 June; “l’8 giugno 1802 Vittorio Emanuele, in esilio, diventò re di Sardegna, siglando a Napoli l’atto di accettazione della corona”.');
const ercole = source(`${DBI} · Ercole III d’Este, duca di Modena e Reggio`,
  'https://www.treccani.it/enciclopedia/ercole-iii-d-este-duca-di-modena-e-reggio_(Dizionario-Biografico)/',
  '«E. partì da Modena il 7 maggio 1796 alla volta di Venezia»; «E. morì a Treviso il 14 ott. 1803».',
  '“E. partì da Modena il 7 maggio 1796 alla volta di Venezia”; “E. morì a Treviso il 14 ott. 1803”.');
const saxony = source('Allgemeine Deutsche Biographie · Friedrich August I. (als König)', 'https://www.deutsche-biographie.de/sfz56990.html#adbcontent',
  '«Durch den Frieden zu Posen vom 11. Decbr. 1806 trat F. dem Rheinbund bei und nahm den königlichen Titel an».',
  '“Durch den Frieden zu Posen vom 11. Decbr. 1806 trat F. dem Rheinbund bei und nahm den königlichen Titel an”.');
const hesseKassel = source('Allgemeine Deutsche Biographie · Wilhelm I., Kurfürst von Hessen', 'https://www.deutsche-biographie.de/sfz31218.html#adbcontent',
  '«Die Proclamation der Kurwürde seitens des Reiches konnte W. nicht abwarten, sondern nahm sie am 15. Mai 1803 selbständig an».',
  '“Die Proclamation der Kurwürde seitens des Reiches konnte W. nicht abwarten, sondern nahm sie am 15. Mai 1803 selbständig an”.');
const mecklenburg = source('Allgemeine Deutsche Biographie · Friedrich Franz I.', 'https://www.deutsche-biographie.de/sfz56970.html#adbcontent',
  'Encabezamiento: «Friedrich Franz I., Herzog, seit 17. Juni 1815 Großherzog von Mecklenburg-Schwerin».',
  'Heading: “Friedrich Franz I., Herzog, seit 17. Juni 1815 Großherzog von Mecklenburg-Schwerin”.');
const wurttemberg = source('Robert Uhland · Friedrich I. · Neue Deutsche Biographie 5 (1961)', 'https://www.deutsche-biographie.de/pnd118703218.html',
  'Biografía: tras la confirmación de la paz de Presburgo (26.12.1805), «nahm F. am 1.1.1806 den Königstitel an».',
  'Biography: after confirmation by the Peace of Pressburg (26.12.1805), “nahm F. am 1.1.1806 den Königstitel an”.');
const george3 = source('Archontology · George III', 'https://archontology.org/nations/uk/king_grbritain/george3.php',
  'Mandato como rey de Gran Bretaña, Francia e Irlanda: 25 oct. 1760 – 1 ene. 1801; el estilo real cambió por proclamación del 1 ene. 1801, cuando entró en vigor la unión de Gran Bretaña e Irlanda.',
  'Term as King of Great Britain, France and Ireland: 25 Oct 1760 – 1 Jan 1801; the royal style changed by proclamation of 1 Jan 1801, when the union of Great Britain and Ireland took effect.');
const william5 = source('Allgemeine Deutsche Biographie · Wilhelm V.', 'https://www.deutsche-biographie.de/sfz85612.html#adbcontent',
  '«Am 18. Januar 1795 setzte W. auf einem Fischerboot nach England über». Murió en Brunswick «im April 1806»; la fuente no da el día.',
  '“Am 18. Januar 1795 setzte W. auf einem Fischerboot nach England über”. He died at Brunswick “im April 1806”; the source gives no day.');
const netherlands = source('Archontology · Netherlands: Heads of State 1813–1940', 'https://archontology.org/nations/netherlands/00_1813_1940_s.php',
  'Willem, rey de los Países Bajos: desde el 16 mar. 1815, cuando asumió el título por proclamación de esa fecha.',
  'Willem, King of the Netherlands: from 16 Mar 1815, when he assumed the title by proclamation of that date.');
const norwayDenmark = source('Archontology · Norway: Heads of State 1449–1814', 'https://archontology.org/nations/norway/00_1450_1814_s.php',
  'Frederik VI: 13 mar. 1808 – 7 feb. 1814; la ratificación del tratado de Kiel, el 7 feb. 1814, liberó a los noruegos de su obediencia. El 4 nov. 1814 la corona noruega se unió a la sueca.',
  'Frederik VI: 13 Mar 1808 – 7 Feb 1814; the ratification of the Treaty of Kiel on 7 Feb 1814 released the Norwegians from their allegiance. On 4 Nov 1814 the Norwegian crown was united with the Swedish one.');
const norwaySweden = source('Archontology · Norway: Heads of State 1814–1905', 'https://archontology.org/nations/norway/00_1814_1905_s.php',
  'Karl XIII: elegido por el Storting el 4 nov. 1814; la aceptación y el juramento se presentaron al Storting el 10 nov. 1814.',
  'Karl XIII: elected by the Storting on 4 Nov 1814; his acceptance and oath were submitted to the Storting on 10 Nov 1814.');
const ottoman = source('Archontology · Ottoman Empire: Sultans 1453–1922', 'https://archontology.org/nations/ottoman_empire/00_1453_1922_s.php',
  'Abdülhamid I: 21 ene. 1774 – 7 abr. 1789; Selim III: 7 abr. 1789 – 29 may. 1807 (fechas gregorianas).',
  'Abdülhamid I: 21 Jan 1774 – 7 Apr 1789; Selim III: 7 Apr 1789 – 29 May 1807 (Gregorian dates).');
const maxJoseph = source('Eberhard Weis · Maximilian I. · Neue Deutsche Biographie 16 (1990)', 'https://www.deutsche-biographie.de/pnd118579428.html#ndbcontent',
  'Biografía: asumió Pfalzbayern como elector en febrero de 1799; la fuente no da el día.',
  'Biography: he took over Palatinate-Bavaria as elector in February 1799; the source gives no day.');

// key: territory:from:to:title as the tree had it. `years` corrects a year that the cited passage contradicts.
const record = (person, key, dates, sources, note, noteEn, years = {}) => {
  const [territorio, desde, hasta, titulo] = key.split(':');
  const previous = {desde: Number(desde), hasta: Number(hasta)};
  return {person, territorio, ...previous, ...years, titulo, calendar: 'gregoriano', dates, sources, note, noteEn,
    ...(Object.keys(years).length ? {previous} : {})};
};

export const GOVERNMENT_DATES_670 = [
  record('LUIS16FRA', 'Navarra:1774:1791:Rey', {hastaFecha: '1789-11-06'}, [france],
    'El título de rey de Francia y de Navarra se sustituyó por el de rey de los franceses el 6 de noviembre de 1789.',
    'The title of King of France and Navarre was replaced by that of King of the French on 6 November 1789.', {hasta: 1789}),
  record('CARLOS4ESP', 'Navarra:1788:1808:Rey', {hastaFecha: '1808-03-19'}, [carlos4],
    'Abdicó en Aranjuez el 19 de marzo de 1808, como en el resto de sus reinos.', 'He abdicated at Aranjuez on 19 March 1808, as in his other kingdoms.'),
  record('FERN4NAP', 'Nápoles:1759:1805:Rey', {hastaFecha: '1806-01-23'}, [ferdinandNaples],
    'Gobernó Nápoles hasta que se embarcó hacia Palermo el 23 de enero de 1806.', 'He governed Naples until he sailed for Palermo on 23 January 1806.', {hasta: 1806}),
  record('FERN4NAP', 'Nápoles:1806:1815:Rey', {desdeFecha: '1806-01-23', hastaFecha: '1815-06-17'}, [ferdinandNaples],
    'Conservó el título desde Sicilia entre su salida de Nápoles, el 23 de enero de 1806, y su regreso, el 17 de junio de 1815.',
    'He kept the title in Sicily between leaving Naples on 23 January 1806 and returning on 17 June 1815.'),
  record('FERN4NAP', 'Nápoles:1815:1816:Rey', {desdeFecha: '1815-06-17'}, [ferdinandNaples],
    'Volvió a Nápoles el 17 de junio de 1815, después de la convención de Casalanza del 20 de mayo.',
    'He returned to Naples on 17 June 1815, after the convention of Casalanza of 20 May.'),
  record('PAPA_PIO6', 'Estados Pontificios:1775:1797:Papa', {hastaFecha: '1798-02-15'}, [pius6],
    'Gobernó Roma hasta la proclamación de la República Romana, el 15 de febrero de 1798. La paz de Tolentino (1797) le había quitado las Legaciones, no Roma.',
    'He governed Rome until the Roman Republic was proclaimed on 15 February 1798. The Peace of Tolentino (1797) had taken the Legations from him, not Rome.', {hasta: 1798}),
  record('PAPA_PIO6', 'Estados Pontificios:1798:1799:Papa', {desdeFecha: '1798-02-15', hastaFecha: '1799-08-29'}, [pius6],
    'Papa sin control de Roma desde la proclamación de la República, el 15 de febrero de 1798, hasta su muerte en Valence el 29 de agosto de 1799.',
    'Pope without control of Rome from the proclamation of the Republic on 15 February 1798 until his death at Valence on 29 August 1799.'),
  record('PAPA_PIO7', 'Estados Pontificios:1800:1808:Papa', {hastaFecha: '1808-02-02'}, [pius7],
    'Las tropas francesas ocuparon Roma el 2 de febrero de 1808 y el papa se consideró prisionero en el Quirinal.',
    'French troops occupied Rome on 2 February 1808 and the pope considered himself a prisoner in the Quirinal.'),
  record('LEOP2HRE', 'Toscana:1765:1790:Gran duque', {hastaFecha: '1790-07-21'}, [ferdinandTuscany],
    'Renunció a la soberanía de Toscana en favor de su hijo Fernando el 21 de julio de 1790.', 'He renounced the sovereignty of Tuscany in favour of his son Ferdinand on 21 July 1790.'),
  record('FERN3TOSC', 'Toscana:1790:1799:Gran duque', {desdeFecha: '1790-07-21', hastaFecha: '1799-03-27'}, [ferdinandTuscany],
    'Gran duque desde la renuncia de su padre, el 21 de julio de 1790, hasta que partió hacia Viena el 27 de marzo de 1799, expulsado por los franceses.',
    'Grand duke from his father’s renunciation on 21 July 1790 until he left for Vienna on 27 March 1799, expelled by the French.'),
  ...['Cerdeña:1773:1796:Rey', 'Piamonte:1773:1796:Príncipe'].map(key => record('VICTORAMADEO3SAB', key, {hastaFecha: '1796-10-16'}, [charlesEmmanuel],
    'Reinó hasta su muerte el 16 de octubre de 1796.', 'He reigned until his death on 16 October 1796.')),
  record('CARLOSEMANUEL4SAB', 'Cerdeña:1796:1802:Rey', {desdeFecha: '1796-10-16', hastaFecha: '1802-06-04'}, [charlesEmmanuel, victorEmmanuel],
    'Sucedió a su padre el 16 de octubre de 1796 y abdicó en Roma el 4 de junio de 1802.', 'He succeeded his father on 16 October 1796 and abdicated in Rome on 4 June 1802.'),
  record('CARLOSEMANUEL4SAB', 'Piamonte:1796:1798:Príncipe', {desdeFecha: '1796-10-16', hastaFecha: '1798-12-09'}, [charlesEmmanuel],
    'Sucedió a su padre el 16 de octubre de 1796. Obligado por los franceses a renunciar al gobierno, salió de Turín la noche del 9 de diciembre de 1798.',
    'He succeeded his father on 16 October 1796. Forced by the French to give up the government, he left Turin on the evening of 9 December 1798.'),
  record('VICTOREMANUEL1SAB', 'Cerdeña:1802:1821:Rey', {desdeFecha: '1802-06-08'}, [victorEmmanuel],
    'Rey desde el 8 de junio de 1802, cuando firmó en Nápoles la aceptación de la corona tras la abdicación de su hermano.',
    'King from 8 June 1802, when he signed his acceptance of the crown at Naples after his brother’s abdication.'),
  record('HERCULES3ESTE', 'Módena:1780:1796:Duque', {hastaFecha: '1796-05-07'}, [ercole],
    'Gobernó hasta que salió de Módena hacia Venecia el 7 de mayo de 1796, ante el avance francés.', 'He governed until he left Modena for Venice on 7 May 1796, as the French advanced.'),
  record('HERCULES3ESTE', 'Módena:1797:1803:Duque', {desdeFecha: '1796-05-07', hastaFecha: '1803-10-14'}, [ercole],
    'Conservó el título sin gobierno desde su salida de Módena, el 7 de mayo de 1796, hasta su muerte en Treviso el 14 de octubre de 1803.',
    'He kept the title without governing from leaving Modena on 7 May 1796 until his death at Treviso on 14 October 1803.', {desde: 1796}),
  record('FREDAUGUST3SAX', 'Sajonia:1763:1806:Elector', {hastaFecha: '1806-12-11'}, [saxony],
    'Elector hasta la paz de Posen, del 11 de diciembre de 1806, por la que entró en la Confederación del Rin y tomó el título de rey.',
    'Elector until the Peace of Posen of 11 December 1806, by which he joined the Confederation of the Rhine and took the royal title.'),
  record('WILHELM9HESSEKASS', 'Hesse-Kassel:1785:1803:Landgrave', {hastaFecha: '1803-05-15'}, [hesseKassel],
    'Landgrave hasta que asumió por sí mismo la dignidad de elector el 15 de mayo de 1803, sin esperar la proclamación del Imperio.',
    'Landgrave until he assumed the electoral dignity on his own on 15 May 1803, without waiting for its proclamation by the Empire.'),
  record('FREDFRANZ1MECK', 'Mecklemburgo:1785:1815:Duque', {hastaFecha: '1815-06-17'}, [mecklenburg],
    'Duque hasta que tomó el título de gran duque el 17 de junio de 1815.', 'Duke until he took the grand-ducal title on 17 June 1815.'),
  record('FREDERIC1WURTTKING', 'Württemberg:1797:1805:Duque', {hastaFecha: '1806-01-01'}, [wurttemberg],
    'Duque, y elector desde 1803, hasta que tomó el título de rey el 1 de enero de 1806.', 'Duke, and elector from 1803, until he took the royal title on 1 January 1806.', {hasta: 1806}),
  ...['Gran Bretaña:1760:1800:Rey', 'Escocia:1760:1800:Rey', 'Irlanda:1760:1800:Rey'].map(key => record('GEORGE3GB', key, {hastaFecha: '1801-01-01'}, [george3],
    'Título vigente hasta el 1 de enero de 1801, cuando entró en vigor la unión de Gran Bretaña e Irlanda y cambió el estilo real.',
    'Title in force until 1 January 1801, when the union of Great Britain and Ireland took effect and the royal style changed.', {hasta: 1801})),
  record('WILLIAM5ORANGE', 'Países Bajos:1766:1795:Estatúder', {hastaFecha: '1795-01-18'}, [william5],
    'Ejerció el cargo hasta que huyó a Inglaterra el 18 de enero de 1795, ante el avance francés.', 'He held the office until he fled to England on 18 January 1795, as the French advanced.'),
  record('WILLIAM5ORANGE', 'Nassau:1751:1806:Príncipe', {hastaFecha: '1806-04'}, [william5],
    'Murió en Brunswick en abril de 1806; la fuente no da el día.', 'He died at Brunswick in April 1806; the source gives no day.'),
  record('WILLIAM1NETHERLANDS', 'Países Bajos:1815:1840:Rey', {desdeFecha: '1815-03-16'}, [netherlands],
    'Asumió el título de rey de los Países Bajos por la proclamación del 16 de marzo de 1815.', 'He assumed the title of King of the Netherlands by the proclamation of 16 March 1815.'),
  record('FRED6DEN', 'Noruega:1808:1814:Rey', {hastaFecha: '1814-02-07'}, [norwayDenmark],
    'Rey de Noruega hasta la ratificación del tratado de Kiel, el 7 de febrero de 1814, que liberó a los noruegos de su obediencia.',
    'King of Norway until the ratification of the Treaty of Kiel on 7 February 1814, which released the Norwegians from their allegiance.'),
  record('CARLOS13SUE', 'Noruega:1814:1818:Rey', {desdeFecha: '1814-11-04'}, [norwayDenmark, norwaySweden],
    'Elegido rey por el Storting el 4 de noviembre de 1814, cuando la corona noruega se unió a la sueca. Presentó su aceptación y juramento el 10 de noviembre.',
    'Elected king by the Storting on 4 November 1814, when the Norwegian crown was united with the Swedish one. He submitted his acceptance and oath on 10 November.'),
  record('ABDULHAMID1OSM', 'Imperio otomano:1774:1789:Sultán', {hastaFecha: '1789-04-07'}, [ottoman],
    'Sultán hasta su muerte el 7 de abril de 1789.', 'Sultan until his death on 7 April 1789.'),
  record('SELIM3OSM', 'Imperio otomano:1789:1807:Sultán', {desdeFecha: '1789-04-07', hastaFecha: '1807-05-29'}, [ottoman],
    'Sultán desde el 7 de abril de 1789 hasta su deposición el 29 de mayo de 1807.', 'Sultan from 7 April 1789 until his deposition on 29 May 1807.'),
  record('MAX4JOSEBAV', 'Berg:1799:1806:Duque', {desdeFecha: '1799-02'}, [maxJoseph],
    'Heredó Berg con los demás estados de Carlos Teodoro en febrero de 1799; la fuente no da el día.',
    'He inherited Berg with Charles Theodore’s other lands in February 1799; the source gives no day.'),
];

export const GOVERNMENT_SOURCES_670 = (() => {
  const byUrl = new Map();
  for (const item of GOVERNMENT_DATES_670) for (const reference of item.sources) {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const people = byUrl.get(reference.url).personas;
    if (!people.includes(item.person)) people.push(item.person);
  }
  return [...byUrl.values()];
})();

// Adds each bound's sources to the government claim, as 6.6.0 does. A claim whose year was corrected
// takes over the review written for its previous id.
export function withGovernmentDates670(reviews) {
  const result = {...reviews};
  for (const item of GOVERNMENT_DATES_670) {
    const id = datedGovernmentClaimId(item);
    const previousId = item.previous ? datedGovernmentClaimId({...item, ...item.previous}) : null;
    const previous = result[id] || (previousId && result[previousId]) || {};
    if (previousId) delete result[previousId];
    const sources = [...(previous.sources || []), ...item.sources];
    result[id] = {...previous, certainty: previous.certainty && !['pending', 'inferred'].includes(previous.certainty) ? previous.certainty : 'documented',
      sources: sources.filter((s, i) => sources.findIndex(x => x.url === s.url && x.locator === s.locator) === i),
      note: item.previous ? item.note : previous.note || item.note, noteEn: item.previous ? item.noteEn : previous.noteEn || item.noteEn,
      dateSources: {...(previous.dateSources || {}), ...Object.fromEntries(Object.keys(item.dates).map(field => [field, item.sources]))},
      reviewedAt: '2026-12-04', editor: 'El Árbol de Europa'};
  }
  return result;
}
