// 6.6.0 · More exact bounds of reigns between 1789 and 1815, each tied to the passage that states it.
// When a hereditary reign starts at the predecessor's death, the passage that dates the death is cited
// and the note says so. Dates keep the calendar of their source; every one here is Gregorian.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn) => ({title, url, locator, locatorEn});
const ARCH_SWEDEN = 'https://archontology.org/nations/sweden/00_1751_1818_s.php';
const sweden = source('Archontology · Sweden: Heads of State 1751–1818', ARCH_SWEDEN,
  'Gustavo III: 12 feb. 1771 – 29 mar. 1792; Gustavo IV Adolfo: 29 mar. 1792 – 10 may. 1809; Carlos XIII, rey: desde el 6 jun. 1809.',
  'Gustaf III: 12 Feb 1771 – 29 Mar 1792; Gustaf IV Adolf: 29 Mar 1792 – 10 May 1809; Carl XIII, king: from 6 Jun 1809.');
const swedenCustody = source('Archontology · Sweden: Heads of State 1751–1818', ARCH_SWEDEN,
  'Nota 2: Gustavo IV Adolfo fue detenido el 13 mar. 1809, cuando Carlos asumió las funciones regias; la abdicación del 29 mar. no fue reconocida y el Riksdag lo depuso el 10 may. 1809.',
  'Note 2: Gustaf IV Adolf was taken into custody on 13 Mar 1809, when Carl assumed royal functions; his abdication of 29 Mar was not acknowledged and the Riksdag deposed him on 10 May 1809.');
const france = source('Archontology · France: Kings 1589–1792', 'https://archontology.org/nations/france/france_roi2/',
  'Luis XVI, rey de los franceses: 6 nov. 1789 – 21 sep. 1792. Nota 5: suspendido del poder ejecutivo del 10 ago. al 21 sep. 1792.',
  'Louis XVI, King of the French: 6 Nov 1789 – 21 Sep 1792. Note 5: suspended from executive authority from 10 Aug to 21 Sep 1792.');
const portugal = source('Archontology · Portugal: Kings and Queens 1640–1826', 'https://archontology.org/nations/portugal/port008/',
  'María I, reina del Reino Unido de Portugal, Brasil y los Algarves: 16 dic. 1815 – 20 mar. 1816.',
  'Maria I, Queen of the United Kingdom of Portugal, Brazil and the Algarves: 16 Dec 1815 – 20 Mar 1816.');
const venice = source('Archontology · Republic of Venice: Doges 1192–1797', 'https://archontology.org/nations/italy/republic_of_venice/00_1192_1797_d.php',
  'Paolo Renier: 14 ene. 1779 – 13 feb. 1789; vacante hasta el 9 mar.; Lodovico Manin: hasta el 12 may. 1797.',
  'Paolo Renier: 14 Jan 1779 – 13 Feb 1789; vacant until 9 Mar; Lodovico Manin: until 12 May 1797.');
const leopold = source('Adam Wandruszka · Leopold II. · Neue Deutsche Biographie 14 (1985)', 'https://www.deutsche-biographie.de/pnd118571877.html',
  'Biografía: la noticia de la muerte de José II (20.2.1790) puso fin a las reformas de Leopoldo en la Toscana.',
  'Biography: the news of Joseph II’s death (20.2.1790) ended Leopold’s reforms in Tuscany.');
const fw2Death = source('Hans Haussherr · Friedrich Wilhelm II. · Neue Deutsche Biographie 5 (1961)', 'https://www.deutsche-biographie.de/pnd11869362X.html',
  'Encabezamiento: «† 16.11.1797 Potsdam».', 'Heading: “† 16.11.1797 Potsdam”.');
const christian7 = source('Dansk Biografisk Leksikon · Christian 7.', 'https://biografiskleksikon.lex.dk/Christian_7.',
  'Encabezamiento: «Christian 7., 29.1.1749-13.3.1808, konge».', 'Heading: “Christian 7., 29.1.1749-13.3.1808, konge”.');
const ludwigEugen = source('Otto von Alberti · Ludwig Eugen · Allgemeine Deutsche Biographie 19 (1884)', 'https://www.deutsche-biographie.de/pnd101076614.html#adbcontent',
  'Accede al trono tras la muerte de su hermano el 24 de octubre de 1793 y muere el 20 de mayo de 1795.', 'He came to the throne on his brother’s death on 24 October 1793 and died on 20 May 1795.');
const ludwig9 = source('Jürgen Rainer Wolf · Ludwig IX. · Neue Deutsche Biographie 15 (1987)', 'https://www.deutsche-biographie.de/sfz54750.html#ndbcontent',
  'Encabezamiento: «† 6.4.1790 Pirmasens».', 'Heading: “† 6.4.1790 Pirmasens”.');
const ludwig1 = source('Eckhart G. Franz · Ludwig I. · Neue Deutsche Biographie 15 (1987)', 'https://www.deutsche-biographie.de/sfz54754.html#ndbcontent',
  'Biografía: con su adhesión a la Confederación del Rin recibió el 13.8.1806 el título de gran duque.',
  'Biography: on joining the Confederation of the Rhine he received the grand-ducal title on 13.8.1806.');
const maxJoseph = source('Eberhard Weis · Maximilian I. · Neue Deutsche Biographie 16 (1990)', 'https://www.deutsche-biographie.de/pnd118579428.html#ndbcontent',
  'Biografía: Baviera fue declarada reino el 1.1.1806.', 'Biography: Bavaria was declared a kingdom on 1.1.1806.');

const record = (person, key, dates, sources, note, noteEn) => {
  const [territorio, desde, hasta, titulo] = key.split(':');
  return {person, territorio, desde: Number(desde), hasta: Number(hasta), titulo, calendar: 'gregoriano', dates, sources, note, noteEn};
};
const many = (person, keys, dates, sources, note, noteEn) => keys.map(key => record(person, key, dates, sources, note, noteEn));

// The Austrian Netherlands are left out: in 1790 they were in revolt against the Habsburgs.
const LEOPOLD_LANDS = ['Austria:1790:1792:Archiduque', 'Bohemia:1790:1792:Rey', 'Hungría:1790:1792:Rey', 'Croacia:1790:1792:Rey',
  'Moravia:1790:1792:Margrave', 'Silesia:1790:1792:Soberano', 'Austria Interior:1790:1792:Soberano', 'Tirol:1790:1792:Conde',
  'Transilvania habsbúrgica:1790:1792:Soberano', 'Reino de Galicia y Lodomeria:1790:1792:Rey', 'Luxemburgo:1790:1792:Duque',
  'Eslavonia:1790:1792:Rey', 'Austria Anterior:1790:1792:Archiduque'];

export const GOVERNMENT_DATES_660 = [
  record('GUSTAV3SUE', 'Suecia:1771:1792:Rey', {hastaFecha: '1792-03-29'}, [sweden],
    'Reinó hasta su muerte el 29 de marzo de 1792, días después de ser herido en un baile de máscaras.',
    'He reigned until his death on 29 March 1792, days after being shot at a masked ball.'),
  record('GUSTAV4ADOLF', 'Suecia:1792:1809:Rey', {desdeFecha: '1792-03-29', hastaFecha: '1809-03-13'}, [sweden, swedenCustody],
    'Sucedió a su padre el 29 de marzo de 1792. Fue detenido el 13 de marzo de 1809, cuando su tío Carlos asumió las funciones regias; el Riksdag lo depuso formalmente el 10 de mayo.',
    'He succeeded his father on 29 March 1792. He was taken into custody on 13 March 1809, when his uncle Charles assumed royal functions; the Riksdag formally deposed him on 10 May.'),
  record('CARLOS13SUE', 'Suecia:1809:1818:Rey', {desdeFecha: '1809-06-06'}, [sweden, swedenCustody],
    'Rey desde el 6 de junio de 1809. Desde el 13 de marzo había gobernado como regente.',
    'King from 6 June 1809. He had governed as regent since 13 March.'),
  record('LUIS16FRA', 'Francia:1774:1792:Rey', {hastaFecha: '1792-09-21'}, [france],
    'La monarquía fue abolida el 21 de septiembre de 1792. El rey estaba suspendido del poder ejecutivo desde el 10 de agosto.',
    'The monarchy was abolished on 21 September 1792. The king had been suspended from executive authority since 10 August.'),
  record('MARIA1PORT', 'Portugal:1777:1816:Reina', {hastaFecha: '1816-03-20'}, [portugal],
    'Reinó hasta su muerte el 20 de marzo de 1816.', 'She reigned until her death on 20 March 1816.'),
  record('MARIA1PORT', 'Brasil:1815:1816:Reina', {desdeFecha: '1815-12-16', hastaFecha: '1816-03-20'}, [portugal],
    'Reina de Brasil desde la creación del Reino Unido de Portugal, Brasil y los Algarves, el 16 de diciembre de 1815, hasta su muerte el 20 de marzo de 1816.',
    'Queen of Brazil from the creation of the United Kingdom of Portugal, Brazil and the Algarves on 16 December 1815 until her death on 20 March 1816.'),
  record('PAOLO_RENIER_DOGE', 'Venecia:1779:1789:Dogo', {hastaFecha: '1789-02-13'}, [venice],
    'Dogo hasta su muerte el 13 de febrero de 1789.', 'Doge until his death on 13 February 1789.'),
  record('LODOVICO_MANIN_DOGE', 'Venecia:1789:1797:Dogo', {hastaFecha: '1797-05-12'}, [venice],
    'El Gran Consejo abdicó en favor de un gobierno provisional el 12 de mayo de 1797. La fecha de su elección se discute (9 de marzo o 9 de mayo de 1789) y sigue sin día.',
    'The Great Council abdicated in favour of a provisional government on 12 May 1797. The date of his election is disputed (9 March or 9 May 1789) and still has no day.'),
  ...many('LEOP2HRE', LEOPOLD_LANDS, {desdeFecha: '1790-02-20'}, [leopold],
    'Sucesión hereditaria: reinó desde la muerte de su hermano José II, el 20 de febrero de 1790. Sus coronaciones fueron posteriores (Presburgo, 15 de noviembre de 1790; Praga, 6 de septiembre de 1791).',
    'Hereditary succession: he reigned from the death of his brother Joseph II on 20 February 1790. His coronations came later (Pressburg, 15 November 1790; Prague, 6 September 1791).'),
  ...many('FREDWIL3PRU', ['Prusia:1797:1840:Rey', 'Brandeburgo:1797:1840:Elector', 'Silesia:1797:1840:Soberano'], {desdeFecha: '1797-11-16'}, [fw2Death],
    'Sucesión hereditaria: reinó desde la muerte de su padre, Federico Guillermo II, el 16 de noviembre de 1797.',
    'Hereditary succession: he reigned from the death of his father, Frederick William II, on 16 November 1797.'),
  ...many('FRED6DEN', ['Dinamarca:1808:1839:Rey', 'Noruega:1808:1814:Rey'], {desdeFecha: '1808-03-13'}, [christian7],
    'Sucesión hereditaria: reinó desde la muerte de su padre, Cristián VII, el 13 de marzo de 1808. Gobernaba ya como regente desde 1784.',
    'Hereditary succession: he reigned from the death of his father, Christian VII, on 13 March 1808. He had already governed as regent since 1784.'),
  record('FREDEUGENWURTT', 'Württemberg:1795:1797:Duque', {desdeFecha: '1795-05-20'}, [ludwigEugen],
    'Sucesión hereditaria: duque desde la muerte de su hermano Luis Eugenio, el 20 de mayo de 1795.',
    'Hereditary succession: duke from the death of his brother Louis Eugene on 20 May 1795.'),
  record('LUDWIG9HESSEDARM', 'Hesse-Darmstadt:1768:1790:Landgrave', {hastaFecha: '1790-04-06'}, [ludwig9],
    'Landgrave hasta su muerte en Pirmasens el 6 de abril de 1790.', 'Landgrave until his death at Pirmasens on 6 April 1790.'),
  record('LUDWIG10HESSEDARM', 'Hesse-Darmstadt:1790:1806:Landgrave', {desdeFecha: '1790-04-06', hastaFecha: '1806-08-13'}, [ludwig9, ludwig1],
    'Landgrave desde la muerte de su padre, el 6 de abril de 1790, hasta que tomó el título de gran duque el 13 de agosto de 1806.',
    'Landgrave from his father’s death on 6 April 1790 until he took the grand-ducal title on 13 August 1806.'),
  record('MAX4JOSEBAV', 'Baviera:1799:1806:Elector', {hastaFecha: '1806-01-01'}, [maxJoseph],
    'Elector hasta que Baviera fue declarada reino el 1 de enero de 1806.', 'Elector until Bavaria was declared a kingdom on 1 January 1806.'),
];

export const GOVERNMENT_SOURCES_660 = (() => {
  const byUrl = new Map();
  for (const item of GOVERNMENT_DATES_660) for (const reference of item.sources) {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const people = byUrl.get(reference.url).personas;
    if (!people.includes(item.person)) people.push(item.person);
  }
  return [...byUrl.values()];
})();

// Adds each bound's sources to the government claim, as 6.5.2 does.
export function withGovernmentDates660(reviews) {
  const result = {...reviews};
  for (const item of GOVERNMENT_DATES_660) {
    const id = datedGovernmentClaimId(item), previous = result[id] || {};
    const sources = [...(previous.sources || []), ...item.sources];
    result[id] = {...previous, certainty: previous.certainty && previous.certainty !== 'pending' ? previous.certainty : 'documented',
      sources: sources.filter((s, i) => sources.findIndex(x => x.url === s.url && x.locator === s.locator) === i),
      note: previous.note || item.note, noteEn: previous.noteEn || item.noteEn,
      dateSources: {...(previous.dateSources || {}), ...Object.fromEntries(Object.keys(item.dates).map(field => [field, item.sources]))},
      reviewedAt: '2026-12-04', editor: 'El Árbol de Europa'};
  }
  return result;
}
