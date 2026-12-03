// 6.5.2 · Exact bounds of reigns that change between 1786 and 1808, each tied to the passage that states it.
// Dates keep the calendar of the source: Russian dates are Julian; the Gregorian day is calculated on display.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn) => ({title, url, locator, locatorEn});
const joseph = source('Hans Wagner · Joseph II. · Neue Deutsche Biographie 10 (1974)', 'https://www.deutsche-biographie.de/pnd118558404.html',
  'Encabezamiento: «† 20.2.1790 Wien, Hofburg».', 'Heading: “† 20.2.1790 Wien, Hofburg”.');
const leopold = source('Adam Wandruszka · Leopold II. · Neue Deutsche Biographie 14 (1985)', 'https://www.deutsche-biographie.de/pnd118571877.html',
  'Encabezamiento: «† 1.3.1792 Wien».', 'Heading: “† 1.3.1792 Wien”.');
const franzAccession = source('Hugo Hantsch · Franz II. · Neue Deutsche Biographie 5 (1961)', 'https://www.deutsche-biographie.de/pnd118534955.html',
  'Biografía: sucedió a su padre Leopoldo en el trono el 1.3.1792.', 'Biography: he succeeded his father Leopold on the throne on 1.3.1792.');
const franzEmpire = source('Hugo Hantsch · Franz II. · Neue Deutsche Biographie 5 (1961)', 'https://www.deutsche-biographie.de/pnd118534955.html',
  'Biografía: declaró disuelto el Imperio y extinguida la dignidad imperial romana el 6.8.1806.', 'Biography: he declared the Empire dissolved and the Roman imperial dignity extinct on 6.8.1806.');
const fw2Accession = source('Hans Haussherr · Friedrich Wilhelm II. · Neue Deutsche Biographie 5 (1961)', 'https://www.deutsche-biographie.de/pnd11869362X.html',
  'Biografía: «Am 17.8.1786 bestieg F. den Thron».', 'Biography: “Am 17.8.1786 bestieg F. den Thron”.');
const fw2Death = source('Hans Haussherr · Friedrich Wilhelm II. · Neue Deutsche Biographie 5 (1961)', 'https://www.deutsche-biographie.de/pnd11869362X.html',
  'Encabezamiento: «† 16.11.1797 Potsdam».', 'Heading: “† 16.11.1797 Potsdam”.');
const karlTheodor = source('Peter Fuchs · Karl (IV.) Theodor · Neue Deutsche Biographie 11 (1977)', 'https://www.deutsche-biographie.de/pnd118560190.html#ndbcontent',
  'Encabezamiento: «† 16.2.1799 München».', 'Heading: “† 16.2.1799 München”.');
const maxJoseph = source('Eberhard Weis · Maximilian I. · Neue Deutsche Biographie 16 (1990)', 'https://www.deutsche-biographie.de/pnd118579428.html#ndbcontent',
  'Biografía: asumió Pfalzbayern como elector en febrero de 1799; la fuente no da el día.', 'Biography: he took over Palatinate-Bavaria as elector in February 1799; the source gives no day.');
const karlEugen = source('Neue Deutsche Biographie · Karl Eugen', 'https://www.deutsche-biographie.de/pnd118560158.html#ndbcontent',
  'Encabezamiento: «† 24.10.1793 Hohenheim bei Stuttgart».', 'Heading: “† 24.10.1793 Hohenheim bei Stuttgart”.');
const ludwigEugen = source('Otto von Alberti · Ludwig Eugen · Allgemeine Deutsche Biographie 19 (1884)', 'https://www.deutsche-biographie.de/pnd101076614.html#adbcontent',
  'Accede al trono tras la muerte de su hermano el 24 de octubre de 1793 y muere el 20 de mayo de 1795.', 'He came to the throne on his brother’s death on 24 October 1793 and died on 20 May 1795.');
const friedrichEugen = source('Neue Deutsche Biographie · Friedrich Eugen', 'https://www.deutsche-biographie.de/pnd117753416.html#ndbcontent',
  'Encabezamiento: «† 23.12.1797 Hohenheim bei Stuttgart».', 'Heading: “† 23.12.1797 Hohenheim bei Stuttgart”.');
const friedrichI = source('Robert Uhland · Friedrich I. · Neue Deutsche Biographie 5 (1961)', 'https://www.deutsche-biographie.de/pnd118703218.html',
  'Biografía: «Nach dem Regierungsantritt am 23.12.1797».', 'Biography: “Nach dem Regierungsantritt am 23.12.1797”.');
const christian7 = source('Dansk Biografisk Leksikon · Christian 7.', 'https://biografiskleksikon.lex.dk/Christian_7.',
  'Encabezamiento: «Christian 7., 29.1.1749-13.3.1808, konge».', 'Heading: “Christian 7., 29.1.1749-13.3.1808, konge”.');
const russia = source('Archontology · Emperors and Empresses: 1721–1917', 'https://archontology.org/nations/rus/rus_state1721_1917/',
  'Catalina II: 28 jun./9 jul. 1762 – 6/17 nov. 1796; Pablo I: 6/17 nov. 1796 – 12/24 mar. 1801; Alejandro I desde 12/24 mar. 1801. La fecha juliana va primero.',
  'Catherine II: 28 Jun/9 Jul 1762 – 6/17 Nov 1796; Paul I: 6/17 Nov 1796 – 12/24 Mar 1801; Alexander I from 12/24 Mar 1801. The Julian date comes first.');
const carlos4 = source('Archontology · Carlos IV', 'https://archontology.org/nations/spain/spain_1700_1808/carlos_iv.php',
  'Mandato: 14 dic. 1788 – 19 mar. 1808; abdicación por decreto fechado en Aranjuez el 19 de marzo de 1808.', 'Term: 14 Dec 1788 – 19 Mar 1808; abdication by decree dated at Aranjuez on 19 March 1808.');
const consul = source('Archontology · Napoléon Bonaparte', 'https://archontology.org/nations/france/france_state1/napoleon1b.php',
  'Primer cónsul, mandato: 25 dic. 1799 – 18 may. 1804; entra en funciones según la ley del 3 de nivoso del año VIII.', 'First Consul, term: 25 Dec 1799 – 18 May 1804; took office under the law of 3 Nivôse Year VIII.');
const empire = source('Fondation Napoléon · Vie et règne de Napoléon', 'https://www.napoleon.org/histoire-des-2-empires/chronologies/vie-et-regne-de-napoleon/',
  '«18 mai 1804-28 floréal an XII»: Napoleón es proclamado emperador de los franceses.', '“18 mai 1804-28 floréal an XII”: Napoleon is proclaimed Emperor of the French.');
const pius6 = source('Santa Sede · Pontiffs', 'https://www.vatican.va/content/vatican/en/holy-father.html',
  'Fila 250, Pío VI: comienzo 15,22.II.1775 (elección y coronación).', 'Row 250, Pius VI: beginning 15,22.II.1775 (election and coronation).');
const pius7 = source('Santa Sede · Pontiffs', 'https://www.vatican.va/content/vatican/en/holy-father.html',
  'Fila 251, Pío VII: comienzo 14,21.III.1800 (elección y coronación).', 'Row 251, Pius VII: beginning 14,21.III.1800 (election and coronation).');

const JOSEPH_LANDS = ['Alemania:1765:1790:Rey de Romanos', 'Sacro Imperio:1765:1790:Emperador', 'Austria:1780:1790:Archiduque', 'Bohemia:1780:1790:Rey',
  'Hungría:1780:1790:Rey', 'Croacia:1780:1790:Rey', 'Moravia:1780:1790:Margrave', 'Silesia:1780:1790:Soberano', 'Austria Interior:1780:1790:Soberano',
  'Tirol:1780:1790:Conde', 'Transilvania habsbúrgica:1780:1790:Soberano', 'Reino de Galicia y Lodomeria:1780:1790:Rey', 'Brabante:1780:1790:Duque',
  'Limburgo:1780:1790:Duque', 'Luxemburgo:1780:1790:Duque', 'Flandes:1780:1790:Conde', 'Henao:1780:1790:Conde', 'Namur:1780:1790:Conde',
  'Señorío de Malinas:1780:1790:Señor', 'Tournai:1780:1790:Señor', 'Güeldres:1780:1790:Duque', 'Eslavonia:1780:1790:Rey', 'Austria Anterior:1780:1790:Archiduque'];
const shift = (keys, from, to) => keys.map(k => k.replace(`:${from[0]}:${from[1]}:`, `:${to[0]}:${to[1]}:`));
const LEOPOLD_LANDS = shift(JOSEPH_LANDS.slice(2), [1780, 1790], [1790, 1792]).concat(['Alemania:1790:1792:Rey de Romanos', 'Sacro Imperio:1790:1792:Emperador']);
const FRANZ_HEREDITARY = ['Austria:1792:1835:Archiduque', 'Bohemia:1792:1835:Rey', 'Hungría:1792:1835:Rey', 'Croacia:1792:1835:Rey', 'Moravia:1792:1835:Margrave',
  'Silesia:1792:1835:Soberano', 'Austria Interior:1792:1835:Soberano', 'Tirol:1792:1835:Conde', 'Transilvania habsbúrgica:1792:1800:Soberano',
  'Reino de Galicia y Lodomeria:1792:1800:Rey', 'Brabante:1792:1794:Duque', 'Limburgo:1792:1794:Duque', 'Luxemburgo:1792:1794:Duque', 'Flandes:1792:1794:Conde',
  'Henao:1792:1794:Conde', 'Namur:1792:1794:Conde', 'Señorío de Malinas:1792:1794:Señor', 'Tournai:1792:1794:Señor', 'Güeldres:1792:1794:Duque',
  'Eslavonia:1792:1835:Rey', 'Austria Anterior:1792:1835:Archiduque'];
const CARLOS4_LANDS = ['Castilla:1788:1808:Rey', 'León:1788:1808:Rey', 'Aragón:1788:1808:Rey', 'Condado de Barcelona:1788:1808:Conde', 'Valencia:1788:1808:Rey', 'Mallorca:1788:1808:Rey'];

const record = (person, key, calendar, dates, sources, note, noteEn) => {
  const [territorio, desde, hasta, titulo] = key.split(':');
  return {person, territorio, desde: Number(desde), hasta: Number(hasta), titulo, calendar, dates, sources, note, noteEn};
};
const many = (person, keys, calendar, dates, sources, note, noteEn) => keys.map(key => record(person, key, calendar, dates, sources, note, noteEn));

export const NAPOLEONIC_DATES_652 = [
  ...many('JOSE2HRE', JOSEPH_LANDS, 'gregoriano', {hastaFecha: '1790-02-20'}, [joseph],
    'José II gobernó hasta su muerte en Viena el 20 de febrero de 1790.', 'Joseph II ruled until his death in Vienna on 20 February 1790.'),
  ...many('LEOP2HRE', LEOPOLD_LANDS, 'gregoriano', {hastaFecha: '1792-03-01'}, [leopold],
    'Leopoldo II gobernó hasta su muerte en Viena el 1 de marzo de 1792.', 'Leopold II ruled until his death in Vienna on 1 March 1792.'),
  ...many('FRAN2HRE', FRANZ_HEREDITARY, 'gregoriano', {desdeFecha: '1792-03-01'}, [franzAccession],
    'Francisco sucedió a su padre en los dominios hereditarios el 1 de marzo de 1792.', 'Francis succeeded his father in the hereditary lands on 1 March 1792.'),
  ...many('FRAN2HRE', ['Alemania:1792:1806:Rey de Romanos', 'Sacro Imperio:1792:1806:Emperador'], 'gregoriano', {hastaFecha: '1806-08-06'}, [franzEmpire],
    'Francisco II declaró disuelto el Sacro Imperio el 6 de agosto de 1806. La fecha de su elección imperial queda pendiente de una fuente concreta.',
    'Francis II declared the Holy Roman Empire dissolved on 6 August 1806. The date of his imperial election awaits a specific source.'),
  ...many('FREDWIL2PRU', ['Prusia:1786:1797:Rey', 'Brandeburgo:1786:1797:Elector', 'Silesia:1786:1797:Soberano'], 'gregoriano',
    {desdeFecha: '1786-08-17', hastaFecha: '1797-11-16'}, [fw2Accession, fw2Death],
    'Federico Guillermo II subió al trono el 17 de agosto de 1786 y murió en Potsdam el 16 de noviembre de 1797.',
    'Frederick William II came to the throne on 17 August 1786 and died at Potsdam on 16 November 1797.'),
  record('FREDWIL2PRU', 'Cléveris:1786:1794:Duque', 'gregoriano', {desdeFecha: '1786-08-17'}, [fw2Accession],
    'Federico Guillermo II subió al trono el 17 de agosto de 1786.', 'Frederick William II came to the throne on 17 August 1786.'),
  ...many('CARLOSTEODOROPAL', ['Palatinado-Neoburgo:1742:1799:Duque', 'Palatinado:1742:1799:Elector', 'Jülich:1742:1799:Duque', 'Berg:1742:1799:Duque', 'Baviera:1777:1799:Elector'],
    'gregoriano', {hastaFecha: '1799-02-16'}, [karlTheodor],
    'Carlos Teodoro gobernó hasta su muerte en Múnich el 16 de febrero de 1799.', 'Charles Theodore ruled until his death in Munich on 16 February 1799.'),
  ...many('MAX4JOSEBAV', ['Baviera:1799:1806:Elector', 'Palatinado:1799:1803:Elector'], 'gregoriano', {desdeFecha: '1799-02'}, [maxJoseph],
    'Maximiliano José asumió Baviera y el Palatinado como elector en febrero de 1799. La fuente no da el día.',
    'Maximilian Joseph took over Bavaria and the Palatinate as elector in February 1799. The source gives no day.'),
  record('KARLEUGENWURTT', 'Württemberg:1737:1793:Duque', 'gregoriano', {hastaFecha: '1793-10-24'}, [karlEugen],
    'Carlos Eugenio gobernó hasta su muerte el 24 de octubre de 1793.', 'Charles Eugene ruled until his death on 24 October 1793.'),
  record('LUDWIGEUGENWURTT', 'Württemberg:1793:1795:Duque', 'gregoriano', {desdeFecha: '1793-10-24', hastaFecha: '1795-05-20'}, [ludwigEugen],
    'Luis Eugenio sucedió a su hermano el 24 de octubre de 1793 y murió el 20 de mayo de 1795.', 'Louis Eugene succeeded his brother on 24 October 1793 and died on 20 May 1795.'),
  record('FREDEUGENWURTT', 'Württemberg:1795:1797:Duque', 'gregoriano', {hastaFecha: '1797-12-23'}, [friedrichEugen],
    'Federico Eugenio gobernó hasta su muerte el 23 de diciembre de 1797.', 'Frederick Eugene ruled until his death on 23 December 1797.'),
  record('FREDERIC1WURTTKING', 'Württemberg:1797:1805:Duque', 'gregoriano', {desdeFecha: '1797-12-23'}, [friedrichI],
    'Federico comenzó a gobernar el 23 de diciembre de 1797.', 'Frederick began to rule on 23 December 1797.'),
  ...many('CHRISTIAN7DEN', ['Dinamarca:1766:1808:Rey', 'Noruega:1766:1808:Rey', 'Holstein:1773:1808:Duque', 'Schleswig:1766:1808:Duque'], 'gregoriano',
    {hastaFecha: '1808-03-13'}, [christian7], 'Cristián VII reinó hasta su muerte el 13 de marzo de 1808.', 'Christian VII reigned until his death on 13 March 1808.'),
  record('CATHERINE2RUS', 'Rusia:1762:1796:Emperatriz', 'juliano', {desdeFecha: '1762-06-28', hastaFecha: '1796-11-06'}, [russia],
    'Catalina II fue proclamada el 28 de junio de 1762 y murió el 6 de noviembre de 1796, fechas del calendario juliano usado en Rusia.',
    'Catherine II was proclaimed on 28 June 1762 and died on 6 November 1796, dates in the Julian calendar used in Russia.'),
  record('PAUL1RUS', 'Rusia:1796:1801:Emperador', 'juliano', {desdeFecha: '1796-11-06', hastaFecha: '1801-03-12'}, [russia],
    'Pablo I sucedió a su madre el 6 de noviembre de 1796 y murió asesinado en la noche del 11 al 12 de marzo de 1801 (calendario juliano).',
    'Paul I succeeded his mother on 6 November 1796 and was murdered on the night of 11 to 12 March 1801 (Julian calendar).'),
  record('ALEXANDER1RUS', 'Rusia:1801:1825:Emperador', 'juliano', {desdeFecha: '1801-03-12'}, [russia],
    'Alejandro I sucedió a su padre el 12 de marzo de 1801 (calendario juliano).', 'Alexander I succeeded his father on 12 March 1801 (Julian calendar).'),
  ...many('CARLOS4ESP', CARLOS4_LANDS, 'gregoriano', {desdeFecha: '1788-12-14', hastaFecha: '1808-03-19'}, [carlos4],
    'Carlos IV sucedió a su padre el 14 de diciembre de 1788 y abdicó en Aranjuez el 19 de marzo de 1808. En mayo cedió sus derechos a Napoleón en Bayona.',
    'Charles IV succeeded his father on 14 December 1788 and abdicated at Aranjuez on 19 March 1808. In May he ceded his rights to Napoleon at Bayonne.'),
  record('NAPOLEON1', 'República francesa:1799:1804:Primer cónsul', 'gregoriano', {desdeFecha: '1799-12-25', hastaFecha: '1804-05-18'}, [consul, empire],
    'Primer cónsul desde la entrada en vigor de la Constitución del año VIII hasta su proclamación como emperador.',
    'First Consul from the entry into force of the Constitution of Year VIII until his proclamation as emperor.'),
  record('PAPA_PIO6', 'Estados Pontificios:1775:1797:Papa', 'gregoriano', {desdeFecha: '1775-02-15'}, [pius6],
    'Elegido el 15 de febrero de 1775 y coronado el 22.', 'Elected on 15 February 1775 and crowned on the 22nd.'),
  record('PAPA_PIO7', 'Estados Pontificios:1800:1808:Papa', 'gregoriano', {desdeFecha: '1800-03-14'}, [pius7],
    'Elegido el 14 de marzo de 1800 y coronado el 21.', 'Elected on 14 March 1800 and crowned on the 21st.'),
];

export const NAPOLEONIC_SOURCES_652 = (() => {
  const byUrl = new Map();
  for (const item of NAPOLEONIC_DATES_652) for (const reference of item.sources) {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const people = byUrl.get(reference.url).personas;
    if (!people.includes(item.person)) people.push(item.person);
  }
  return [...byUrl.values()];
})();

// Adds each bound's sources to the government claim; the record's note does not replace an existing one.
export function withNapoleonicDates652(reviews) {
  const result = {...reviews};
  for (const item of NAPOLEONIC_DATES_652) {
    const id = datedGovernmentClaimId(item), previous = result[id] || {};
    const sources = [...(previous.sources || []), ...item.sources];
    // A sourced bound documents a pending claim, but does not raise an inferred, approximate or disputed one.
    result[id] = {...previous, certainty: previous.certainty && previous.certainty !== 'pending' ? previous.certainty : 'documented',
      sources: sources.filter((s, i) => sources.findIndex(x => x.url === s.url && x.locator === s.locator) === i),
      note: previous.note || item.note, noteEn: previous.noteEn || item.noteEn,
      dateSources: {...(previous.dateSources || {}), ...Object.fromEntries(Object.keys(item.dates).map(field => [field, item.sources]))},
      reviewedAt: '2026-12-03', editor: 'El Árbol de Europa'};
  }
  return result;
}
