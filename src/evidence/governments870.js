// 8.7.0 · Habsburg governments missing from the tree, found by the Moving Polygons map of the Habsburgs (1273–1918):
// - Milan from Maria Theresa to the French entry of 1796, and Mantua from its confiscation in 1708 to its
//   capitulation in 1797 (declared hereditary in the House of Austria in 1710, joined to Milan in 1745).
// - Parma: Charles of Bourbon (1731–1736), Charles VI (1736–1740) and Maria Theresa (1740–1748); Marie Louise
//   of Austria from the Treaty of Fontainebleau (1814) to her death (1847).
// - Tyrol and Further Austria: the Peace of Pressburg (26 December 1805) gave Tyrol to Bavaria until the Treaty of
//   Paris of 3 June 1814; Further Austria did not come back.
// Each new government cites the passage that dates it. A bound with only a year has no day in the sources.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn = locator) => ({title, url, locator, locatorEn});
const NDB = (author, name, volume, year, sfz) => `${author} · ${name} · Neue Deutsche Biographie ${volume} (${year})`;

export const SOURCES_870 = {
  milan: source('Treccani · Dizionario di Storia · Milano', 'https://www.treccani.it/enciclopedia/milano_(Dizionario-di-Storia)/',
    '«Il dominio austriaco, iniziato nel 1707 [...] e durato fino alla conquista napoleonica, tranne una parentesi sabauda (1733-36), assunse con Maria Teresa e Giuseppe II il compito di riorganizzare [...] la città»; «Durante la campagna d’Italia (1796), l’arciduca Ferdinando abbandonò la città a Napoleone».',
    '“Il dominio austriaco, iniziato nel 1707 [...] e durato fino alla conquista napoleonica, tranne una parentesi sabauda (1733-36), assunse con Maria Teresa e Giuseppe II il compito di riorganizzare [...] la città”; “Durante la campagna d’Italia (1796), l’arciduca Ferdinando abbandonò la città a Napoleone”.'),
  mantua: source('Treccani · Enciclopedia on line · Mantova', 'https://www.treccani.it/enciclopedia/mantova/',
    '«portò all’annessione del ducato all’Impero, che lo dichiarò ereditario nella casa d’Austria (1710) e lo aggregò definitivamente (1745) al ducato di Milano»; «Nel 1707 M. passò all’Impero [...] capitolò nel 1797 ai Francesi».',
    '“portò all’annessione del ducato all’Impero, che lo dichiarò ereditario nella casa d’Austria (1710) e lo aggregò definitivamente (1745) al ducato di Milano”; “Nel 1707 M. passò all’Impero [...] capitolò nel 1797 ai Francesi”.'),
  joseph1: source(NDB('Max Braubach', 'Joseph I.', 10, 1974), 'https://www.deutsche-biographie.de/sfz57275.html',
    'Encabezamiento: «* 26.7.1678 Wien, † 17.4.1711 Wien».', 'Heading: “* 26.7.1678 Wien, † 17.4.1711 Wien”.'),
  charles6: source(NDB('Max Braubach', 'Karl VI.', 11, 1977), 'https://www.deutsche-biographie.de/sfz57293.html',
    'Encabezamiento: «* 1.10.1685 Wien, † 20.10.1740 Wien»; en la paz con Francia se hizo confirmar «den Besitz der Lombardei mit Mantua, Neapels, Sardiniens und der südlichen Niederlande»; en Italia pudo afirmar su posición «durch Parma».',
    'Heading: “* 1.10.1685 Wien, † 20.10.1740 Wien”; in the peace with France he had “den Besitz der Lombardei mit Mantua, Neapels, Sardiniens und der südlichen Niederlande” confirmed; in Italy he strengthened his position “durch Parma”.'),
  mariaTheresa: source(NDB('Adam Wandruszka', 'Maria Theresia', 16, 1990), 'https://www.deutsche-biographie.de/sfz58288.html',
    'Encabezamiento: «* 13.5.1717 Wien, † 29.11.1780 Wien»; por la paz firmada en Aquisgrana el 23 de octubre de 1748 «Parma, Piacenza und Guastalla für Oesterreich verloren gingen».',
    'Heading: “* 13.5.1717 Wien, † 29.11.1780 Wien”; by the peace signed at Aachen on 23 October 1748 “Parma, Piacenza und Guastalla für Oesterreich verloren gingen”.'),
  joseph2: source(NDB('Hans Wagner', 'Joseph II.', 10, 1974), 'https://www.deutsche-biographie.de/sfz57276.html',
    'Encabezamiento: «Kaiser (seit 1765), * 13.3.1741 Wien, Hofburg, † 20.2.1790 Wien, Hofburg».',
    'Heading: “Kaiser (seit 1765), * 13.3.1741 Wien, Hofburg, † 20.2.1790 Wien, Hofburg”.'),
  leopold2: source(NDB('Adam Wandruszka', 'Leopold II.', 14, 1985), 'https://www.deutsche-biographie.de/sfz70501.html',
    'Encabezamiento: «* 5.5.1747 Schönbrunn bei Wien, † 1.3.1792 Wien»; en su reinado «das Herzogthum Mantua von der Lombardei getrennt» (ADB).',
    'Heading: “* 5.5.1747 Schönbrunn bei Wien, † 1.3.1792 Wien”; in his reign “das Herzogthum Mantua von der Lombardei getrennt” (ADB).'),
  francis2: source(NDB('Hugo Hantsch', 'Franz II.', 5, 1961), 'https://www.deutsche-biographie.de/sfz68336.html',
    'Encabezamiento: «* 12.2.1768 Florenz, † 2.3.1835 Wien»; cada paz «(Campoformio, Lunéville, Preßburg, Schönbrunn) beschnitt das österreichische Territorium», hasta la pérdida «Tirols»; en 1815 renunció a «Belgien und die habsburgischen Vorlande am Oberrhein».',
    'Heading: “* 12.2.1768 Florenz, † 2.3.1835 Wien”; each peace “(Campoformio, Lunéville, Preßburg, Schönbrunn) beschnitt das österreichische Territorium”, down to the loss “Tirols”; in 1815 he renounced “Belgien und die habsburgischen Vorlande am Oberrhein”.'),
  maxJoseph: source('Allgemeine Deutsche Biographie 21 (1885) · Maximilian I. Joseph, König von Bayern', 'https://www.deutsche-biographie.de/pnd118579428.html#adbcontent',
    'Paz de Presburgo, «(26. December 1805)»: Baviera recibió, entre otros, «die Grafschaft Tirol mit Vorarlberg»; «Durch den Pariser Vertrag vom 3. Juni 1814 gelangte gegen Abtretung von Tirol und Vorarlberg das Großherzogthum Würzburg abermals in Besitz Baierns».',
    'Peace of Pressburg, “(26. December 1805)”: Bavaria received, among others, “die Grafschaft Tirol mit Vorarlberg”; “Durch den Pariser Vertrag vom 3. Juni 1814 gelangte gegen Abtretung von Tirol und Vorarlberg das Großherzogthum Würzburg abermals in Besitz Baierns”.'),
  parma: source('Treccani · Enciclopedia Italiana · Parma e Piacenza, Ducato di', 'https://www.treccani.it/enciclopedia/parma-e-piacenza-ducato-di_(Enciclopedia-Italiana)/',
    'Antonio Farnesio «morì nel 1731»; «Nel 1732 il ducato passava nelle mani del minorenne don Carlo»; «Col trattato di Vienna del 13 novembre 1738 Parma e Piacenza passavano all’Austria, alla quale Carlo le aveva rinunciate fin dal 1736»; por el tratado de Aquisgrana de 1748 pasaron a don Felipe. María Luisa «Morì il 17 dicembre 1847».',
    'Antonio Farnese “morì nel 1731”; “Nel 1732 il ducato passava nelle mani del minorenne don Carlo”; “Col trattato di Vienna del 13 novembre 1738 Parma e Piacenza passavano all’Austria, alla quale Carlo le aveva rinunciate fin dal 1736”; by the Treaty of Aachen of 1748 they passed to Don Philip. Marie Louise “Morì il 17 dicembre 1847”.'),
  charlesBourbon: source('Treccani · Dizionario Biografico degli Italiani · Carlo di Borbone, re di Napoli e di Sicilia', 'https://www.treccani.it/enciclopedia/carlo-di-borbone-re-di-napoli-e-di-sicilia_(Dizionario-Biografico)/',
    'A la muerte del último Farnesio, «(20 genn. 1731)»; Carlos fue a tomar posesión «dei ducati di Parma e di Piacenza, già governati per lui dalla duchessa Dorotea, sua nonna materna e tutrice».',
    'On the death of the last Farnese, “(20 genn. 1731)”; Charles went to take possession “dei ducati di Parma e di Piacenza, già governati per lui dalla duchessa Dorotea, sua nonna materna e tutrice”.'),
  marieLouise: source('Treccani · Dizionario Biografico degli Italiani · Maria Luigia d’Asburgo Lorena, imperatrice dei Francesi e regina d’Italia', 'https://www.treccani.it/enciclopedia/maria-luigia-d-asburgo-lorena-imperatrice-dei-francesi-e-regina-d-italia_(Dizionario-Biografico)/',
    'Su derecho «alla sovranità del Ducato di Parma, Piacenza e Guastalla, attribuitole l’11 apr. 1814 dal trattato di Fontainebleau»; «il 20 apr. 1816 fece il suo solenne ingresso a Parma».',
    'Her right “alla sovranità del Ducato di Parma, Piacenza e Guastalla, attribuitole l’11 apr. 1814 dal trattato di Fontainebleau”; “il 20 apr. 1816 fece il suo solenne ingresso a Parma”.'),
  serbelloni: source('Treccani · Dizionario Biografico degli Italiani · Serbelloni, Gian Galeazzo', 'https://www.treccani.it/enciclopedia/gian-galeazzo-serbelloni_(Dizionario-Biografico)/',
    '«Il 10 maggio 1796 fu tra coloro che si recarono a offrire al generale Bonaparte le chiavi della città e, quando il 15 maggio Napoleone entrò con le truppe da Porta Romana, fu alloggiato proprio nella casa» de Serbelloni.',
    '“Il 10 maggio 1796 fu tra coloro che si recarono a offrire al generale Bonaparte le chiavi della città e, quando il 15 maggio Napoleone entrò con le truppe da Porta Romana, fu alloggiato proprio nella casa” of Serbelloni.'),
  napoleon: source('Treccani · Enciclopedia Italiana · Napoleone I imperatore', 'https://www.treccani.it/enciclopedia/napoleone-i-imperatore_(Enciclopedia-Italiana)/',
    '«Il 16 gennaio il Wurmser esce da Mantova ed è battuto [...] alla Favorita: preludio della resa della fortezza, che avverrà infatti il 2 febbraio».',
    '“Il 16 gennaio il Wurmser esce da Mantova ed è battuto [...] alla Favorita: preludio della resa della fortezza, che avverrà infatti il 2 febbraio”.'),
};
const S = SOURCES_870;

const add = (person, territorio, titulo, clase, desde, hasta, dates, sources, note, noteEn, extra = {}) =>
  ({person, territorio, titulo, clase, desde, hasta, condicion: 'efectivo', calendar: 'gregoriano', dates, sources, note, noteEn, ...extra});

const milanNote = (who, whoEn) => [
  `Duque de Milán como soberano hereditario de la casa de Austria${who}. El gobierno lo ejercían en Milán un gobernador y un ministro plenipotenciario.`,
  `Duke of Milan as hereditary sovereign of the House of Austria${whoEn}. Government in Milan was carried on by a governor and a minister plenipotentiary.`];
const mantuaNote = ['Ducado confiscado a los Gonzaga en 1708, declarado hereditario en la casa de Austria en 1710 y unido al de Milán en 1745; conservó su título ducal.',
  'Duchy confiscated from the Gonzaga in 1708, declared hereditary in the House of Austria in 1710 and joined to that of Milan in 1745; it kept its ducal title.'];

export const GOVERNMENTS_870 = [
  // Milan, 1740–1796.
  add('MARIATERESAHAB', 'Milán', 'Duquesa', 'ducado', 1740, 1780, {desdeFecha: '1740-10-20', hastaFecha: '1780-11-29'}, [S.milan, S.charles6, S.mariaTheresa],
    ...milanNote(', desde la muerte de su padre, Carlos VI, el 20 de octubre de 1740, hasta la suya', ', from the death of her father, Charles VI, on 20 October 1740 until her own')),
  add('JOSE2HRE', 'Milán', 'Duque', 'ducado', 1780, 1790, {desdeFecha: '1780-11-29', hastaFecha: '1790-02-20'}, [S.milan, S.mariaTheresa, S.joseph2],
    ...milanNote(', desde la muerte de su madre hasta la suya', ', from his mother’s death until his own')),
  add('LEOP2HRE', 'Milán', 'Duque', 'ducado', 1790, 1792, {desdeFecha: '1790-02-20', hastaFecha: '1792-03-01'}, [S.milan, S.joseph2, S.leopold2],
    ...milanNote(', desde la muerte de su hermano José II hasta la suya', ', from the death of his brother Joseph II until his own')),
  add('FRAN2HRE', 'Milán', 'Duque', 'ducado', 1792, 1796, {desdeFecha: '1792-03-01', hastaFecha: '1796-05-15'}, [S.milan, S.serbelloni, S.leopold2, S.francis2],
    'Duque de Milán desde la muerte de su padre, Leopoldo II. En la campaña de Italia de 1796 su tío el archiduque Fernando, gobernador de Lombardía, dejó la ciudad a Napoleón, que entró en ella el 15 de mayo; la paz de Campoformio confirmó la pérdida en 1797.',
    'Duke of Milan from the death of his father, Leopold II. In the Italian campaign of 1796 his uncle Archduke Ferdinand, governor of Lombardy, abandoned the city to Napoleon, who entered it on 15 May; the Peace of Campo Formio confirmed the loss in 1797.'),
  // Mantua, 1708–1797.
  add('JOSE1HRE', 'Mantua', 'Duque', 'ducado', 1708, 1711, {hastaFecha: '1711-04-17'}, [S.mantua, S.joseph1],
    'El emperador confiscó Mantua a Fernando Carlos Gonzaga en 1708, tras ocuparla sus tropas en 1707. José I la gobernó hasta su muerte.',
    'The emperor confiscated Mantua from Ferdinand Charles Gonzaga in 1708, after his troops had occupied it in 1707. Joseph I ruled it until his death.'),
  add('CARLOS6HRE', 'Mantua', 'Duque', 'ducado', 1711, 1740, {desdeFecha: '1711-04-17', hastaFecha: '1740-10-20'}, [S.mantua, S.joseph1, S.charles6], ...mantuaNote),
  add('MARIATERESAHAB', 'Mantua', 'Duquesa', 'ducado', 1740, 1780, {desdeFecha: '1740-10-20', hastaFecha: '1780-11-29'}, [S.mantua, S.charles6, S.mariaTheresa], ...mantuaNote),
  add('JOSE2HRE', 'Mantua', 'Duque', 'ducado', 1780, 1790, {desdeFecha: '1780-11-29', hastaFecha: '1790-02-20'}, [S.mantua, S.mariaTheresa, S.joseph2], ...mantuaNote),
  add('LEOP2HRE', 'Mantua', 'Duque', 'ducado', 1790, 1792, {desdeFecha: '1790-02-20', hastaFecha: '1792-03-01'}, [S.mantua, S.joseph2, S.leopold2],
    'Separó de nuevo el ducado de Mantua de la Lombardía y lo gobernó hasta su muerte.', 'He separated the Duchy of Mantua from Lombardy again and ruled it until his death.'),
  add('FRAN2HRE', 'Mantua', 'Duque', 'ducado', 1792, 1797, {desdeFecha: '1792-03-01', hastaFecha: '1797-02-02'}, [S.mantua, S.napoleon, S.leopold2, S.francis2],
    'Duque desde la muerte de su padre. Mantua capituló ante los franceses el 2 de febrero de 1797, tras un largo asedio.',
    'Duke from his father’s death. Mantua capitulated to the French on 2 February 1797, after a long siege.'),
  // Parma, 1731–1748.
  add('CARLOS3ESP', 'Parma', 'Duque', 'ducado', 1731, 1736, {}, [S.parma, S.charlesBourbon],
    'Heredó Parma y Piacenza, por su madre Isabel de Farnesio, a la muerte del último Farnesio (20 de enero de 1731); los gobernó en su nombre su abuela Dorotea Sofía hasta que tomó posesión en 1732. Renunció a ellos en 1736 al quedarse con Nápoles.',
    'He inherited Parma and Piacenza through his mother, Elisabeth Farnese, on the death of the last Farnese (20 January 1731); his grandmother Dorothea Sophia ruled them in his name until he took possession in 1732. He renounced them in 1736 when he kept Naples.'),
  add('CARLOS6HRE', 'Parma', 'Duque', 'ducado', 1736, 1740, {hastaFecha: '1740-10-20'}, [S.parma, S.charles6],
    'Carlos de Borbón le cedió Parma y Piacenza en 1736, a cambio de Nápoles y Sicilia; el tratado de Viena del 13 de noviembre de 1738 lo confirmó.',
    'Charles of Bourbon ceded Parma and Piacenza to him in 1736, in exchange for Naples and Sicily; the Treaty of Vienna of 13 November 1738 confirmed it.'),
  add('MARIATERESAHAB', 'Parma', 'Duquesa', 'ducado', 1740, 1748, {desdeFecha: '1740-10-20'}, [S.parma, S.charles6, S.mariaTheresa],
    'Heredó Parma y Piacenza de su padre. La paz de Aquisgrana de 1748 los dio, con Guastalla, al infante don Felipe de Borbón.',
    'She inherited Parma and Piacenza from her father. The Peace of Aachen of 1748 gave them, with Guastalla, to the Infante Philip of Bourbon.'),
  // Parma, 1814–1847.
  add('MARIALUISAAUSTRIAPARMA', 'Parma', 'Duquesa', 'ducado', 1814, 1847, {desdeFecha: '1814-04-11', hastaFecha: '1847-12-17'}, [S.marieLouise, S.parma],
    'El tratado de Fontainebleau del 11 de abril de 1814 le atribuyó la soberanía de Parma, Piacenza y Guastalla, y el congreso de Viena se la confirmó. Hizo su entrada solemne en Parma el 20 de abril de 1816 y reinó hasta su muerte.',
    'The Treaty of Fontainebleau of 11 April 1814 gave her the sovereignty of Parma, Piacenza and Guastalla, and the Congress of Vienna confirmed it. She made her solemn entry into Parma on 20 April 1816 and reigned until her death.'),
  // Tyrol under Bavaria, and back to Austria.
  add('MAX4JOSEBAV', 'Tirol', 'Conde', 'condado', 1805, 1814, {desdeFecha: '1805-12-26', hastaFecha: '1814-06-03'}, [S.maxJoseph],
    'La paz de Presburgo del 26 de diciembre de 1805 dio a Baviera el condado de Tirol con Vorarlberg. El levantamiento de 1809 lo sacó de su control durante unos meses. Lo devolvió a Austria por el tratado de París del 3 de junio de 1814.',
    'The Peace of Pressburg of 26 December 1805 gave Bavaria the County of Tyrol with Vorarlberg. The rising of 1809 took it out of his control for some months. He returned it to Austria by the Treaty of Paris of 3 June 1814.',
    {controlDisputado: [{desde: 1809, hasta: 1809}]}),
  add('FRAN2HRE', 'Tirol', 'Conde', 'condado', 1814, 1835, {desdeFecha: '1814-06-03', hastaFecha: '1835-03-02'}, [S.maxJoseph, S.francis2],
    'Recuperó Tirol por el tratado de París con Baviera del 3 de junio de 1814 y lo conservó hasta su muerte.',
    'He recovered Tyrol by the Treaty of Paris with Bavaria of 3 June 1814 and kept it until his death.'),
];

// Existing governments whose end was wrong: the key keeps the old years.
const update = (person, key, dates, sources, note, noteEn, years) => {
  const [territorio, desde, hasta, titulo] = key.split(':');
  const previous = {desde: Number(desde), hasta: Number(hasta)};
  return {person, territorio, ...previous, ...years, titulo, calendar: 'gregoriano', dates, sources, note, noteEn, previous};
};
export const GOVERNMENT_DATES_870 = [
  update('FRAN2HRE', 'Tirol:1792:1835:Conde', {hastaFecha: '1805-12-26'}, [S.francis2, S.maxJoseph],
    'Perdió Tirol por la paz de Presburgo del 26 de diciembre de 1805; lo recuperó en 1814.',
    'He lost Tyrol by the Peace of Pressburg of 26 December 1805; he recovered it in 1814.', {hasta: 1805}),
  update('FRAN2HRE', 'Austria Anterior:1792:1835:Archiduque', {hastaFecha: '1805-12-26'}, [S.francis2, S.maxJoseph],
    'La paz de Presburgo del 26 de diciembre de 1805 repartió las tierras anteriores entre Baden, Württemberg y Baviera; en 1815 renunció definitivamente a ellas.',
    'The Peace of Pressburg of 26 December 1805 divided the Further Austrian lands between Baden, Württemberg and Bavaria; in 1815 he gave them up for good.', {hasta: 1805}),
];

export const GOVERNMENT_SOURCES_870 = (() => {
  const byUrl = new Map();
  for (const item of [...GOVERNMENTS_870, ...GOVERNMENT_DATES_870]) for (const reference of item.sources) {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const entry = byUrl.get(reference.url);
    if (!entry.personas.includes(item.person)) entry.personas.push(item.person);
    if (!entry.territorios.includes(item.territorio)) entry.territorios.push(item.territorio);
  }
  return [...byUrl.values()];
})();

// The Spanish government notes and their English text, for the profile pages.
export const NOTES_870 = Object.fromEntries([...GOVERNMENTS_870, ...GOVERNMENT_DATES_870].map(item => [item.note, item.noteEn]));

// Documents each new government and each corrected bound. A claim whose year changed takes over the review
// written for its previous id.
export function withGovernments870(reviews) {
  const result = {...reviews};
  for (const item of [...GOVERNMENTS_870, ...GOVERNMENT_DATES_870]) {
    const id = datedGovernmentClaimId(item);
    const previousId = item.previous ? datedGovernmentClaimId({...item, ...item.previous}) : null;
    const previous = result[id] || (previousId && result[previousId]) || {};
    if (previousId) delete result[previousId];
    const sources = [...(previous.sources || []), ...item.sources];
    result[id] = {...previous, certainty: 'documented',
      sources: sources.filter((s, i) => sources.findIndex(x => x.url === s.url && x.locator === s.locator) === i),
      note: item.note, noteEn: item.noteEn,
      dateSources: {...(previous.dateSources || {}), ...Object.fromEntries(Object.keys(item.dates).map(field => [field, item.sources]))},
      reviewedAt: '2026-12-14', editor: 'El Árbol de Europa'};
  }
  return result;
}
