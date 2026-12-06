// 7.0.3 · Rulers missing from the map before 1806 and in the Serbian uprisings.
// - Brunswick: Duke Charles William Ferdinand, from his father's death (26 March 1780) to his own at Ottensen
//   (10 November 1806), after the wound received at Auerstedt.
// - Serbia: Karađorđe, elected at Orašac (February 1804) until the collapse of the uprising (1813), and Miloš
//   Obrenović, from the rising at Takovo (April 1815) to his abdication (1839), and again from 1858 to his death.
// Serbian days are given by the sources in the Julian calendar with the Gregorian equivalent; the months used
// for the governments are the same in both calendars.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn = locator) => ({title, url, locator, locatorEn});
export const SOURCES_703 = {
  brunswick: source('Joseph König · Karl Wilhelm Ferdinand · Neue Deutsche Biographie 11 (1977)', 'https://www.deutsche-biographie.de/sfz39894.html',
    'Encabezamiento: «* 9.10.1735 Braunschweig, † 10.11.1806 Ottensen»; «Als K. 1780 im Alter von 45 Jahren die Nachfolge seines Vaters antrat».',
    'Heading: “* 9.10.1735 Braunschweig, † 10.11.1806 Ottensen”; “Als K. 1780 im Alter von 45 Jahren die Nachfolge seines Vaters antrat”.'),
  charlesI: source('Neue Deutsche Biographie 11 (1977) · Karl I., Herzog zu Braunschweig-Lüneburg', 'https://www.deutsche-biographie.de/sfz39893.html',
    'Encabezamiento: «* 1.8.1713 Braunschweig, † 26.3.1780 Braunschweig».', 'Heading: “* 1.8.1713 Braunschweig, † 26.3.1780 Braunschweig”.'),
  karadjordje: source('Encyclopaedia Britannica · Karadjordje', 'https://www.britannica.com/biography/Karadjordje',
    '«born Nov. 3 [Nov. 14, New Style], 1762, Viševac, Serbia—died July 13 [July 25], 1817, Radovanje»; en 1804 los serbios «elected Karadjordje their leader»; en 1813 «fled to Austria».',
    '“born Nov. 3 [Nov. 14, New Style], 1762, Viševac, Serbia—died July 13 [July 25], 1817, Radovanje”; in 1804 the Serbs “elected Karadjordje their leader”; in 1813 he “fled to Austria”.'),
  royalSerbia: source('The Royal Family of Serbia · Djordje Petrovic, known as Karadjordje', 'https://royalfamily.org/dinasty/djordje-petrovic-known-as-karadjordje/',
    '«was born on 15 November 1762, in the village of Visevac»; asamblea de Orašac «on 15 February 1804».',
    '“was born on 15 November 1762, in the village of Visevac”; assembly of Orašac “on 15 February 1804”.'),
  orasac: source('Fondacija Srpski legat · Почео је Први српски устанак (2021)', 'https://www.srpskilegat.rs/poceo-je-prvi-srpski-ustanak/',
    'Asamblea de Orašac, «14. фебруара 1804. године»; los otomanos entraron en Belgrado «почетком октобра исте године» (1813). La fuente no indica el calendario; en ambos los meses son los mismos.',
    'Assembly of Orašac, “14. фебруара 1804. године”; the Ottomans entered Belgrade “почетком октобра исте године” (1813). The source does not give the calendar; the months are the same in both.'),
  milos: source('Encyclopaedia Britannica · Miloš', 'https://www.britannica.com/biography/Milos',
    '«born March 7 [March 18, New Style], 1780, Srednja Dobrinja, Serbia—died Sept. 14 [Sept. 26], 1860, Topčider»; «prince of Serbia (1815–39 and 1858–60)»; «on Palm Sunday (April 1815) began his own revolt».',
    '“born March 7 [March 18, New Style], 1780, Srednja Dobrinja, Serbia—died Sept. 14 [Sept. 26], 1860, Topčider”; “prince of Serbia (1815–39 and 1858–60)”; “on Palm Sunday (April 1815) began his own revolt”.'),
};
const S = SOURCES_703;

const add = (person, territorio, titulo, clase, desde, hasta, dates, sources, note, noteEn) =>
  ({person, territorio, titulo, clase, desde, hasta, condicion: 'efectivo', calendar: 'gregoriano', dates, sources, note, noteEn});

export const GOVERNMENTS_703 = [
  add('KARLWILHFERDBRUNSWICK', 'Principado de Brunswick-Wolfenbüttel', 'Duque', 'ducado', 1780, 1806, {desdeFecha: '1780-03-26', hastaFecha: '1806-11-10'}, [S.brunswick, S.charlesI],
    'Sucedió a su padre, Carlos I, muerto el 26 de marzo de 1780. Herido en Auerstedt, murió en Ottensen el 10 de noviembre de 1806.',
    'He succeeded his father, Charles I, who died on 26 March 1780. Wounded at Auerstedt, he died at Ottensen on 10 November 1806.'),
  add('KARADJORDJE', 'Serbia', 'Jefe supremo', 'gobierno', 1804, 1813, {desdeFecha: '1804-02', hastaFecha: '1813-10'}, [S.orasac, S.royalSerbia, S.karadjordje],
    'Elegido jefe del levantamiento en la asamblea de Orašac, en febrero de 1804 (el 14 o el 15 según la fuente); en 1808 el Consejo de Estado lo declaró jefe supremo hereditario. Huyó a Austria al caer el levantamiento, que terminó formalmente con la entrada otomana en Belgrado a comienzos de octubre de 1813.',
    'Elected leader of the uprising at the assembly of Orašac, in February 1804 (on the 14th or the 15th depending on the source); in 1808 the State Council declared him hereditary supreme leader. He fled to Austria when the uprising collapsed; it formally ended with the Ottoman entry into Belgrade at the beginning of October 1813.'),
  add('MILOSOBRENOVIC', 'Serbia', 'Príncipe', 'principado', 1815, 1839, {desdeFecha: '1815-04'}, [S.milos],
    'Dirigió el levantamiento de Takovo desde el Domingo de Ramos de abril de 1815; la paz de diciembre de 1815 lo reconoció como príncipe. Abdicó en su hijo Milan en 1839.',
    'He led the rising of Takovo from Palm Sunday in April 1815; the peace of December 1815 recognised him as prince. He abdicated in favour of his son Milan in 1839.'),
  add('MILOSOBRENOVIC', 'Serbia', 'Príncipe', 'principado', 1858, 1860, {hastaFecha: '1860-09-26'}, [S.milos],
    'La Skupština lo llamó de nuevo al trono en 1858, al deponer a Alejandro Karađorđević. Murió en Topčider el 26 de septiembre de 1860 (14 de septiembre juliano).',
    'The Skupština recalled him to the throne in 1858, on deposing Alexander Karađorđević. He died at Topčider on 26 September 1860 (14 September Julian).'),
];

export const GOVERNMENT_SOURCES_703 = (() => {
  const byUrl = new Map();
  for (const item of GOVERNMENTS_703) for (const reference of item.sources) {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const entry = byUrl.get(reference.url);
    if (!entry.personas.includes(item.person)) entry.personas.push(item.person);
    if (!entry.territorios.includes(item.territorio)) entry.territorios.push(item.territorio);
  }
  return [...byUrl.values()];
})();

export const NOTES_703 = Object.fromEntries(GOVERNMENTS_703.map(item => [item.note, item.noteEn]));

export function withGovernments703(reviews) {
  const result = {...reviews};
  for (const item of GOVERNMENTS_703) {
    const id = datedGovernmentClaimId(item);
    const previous = result[id] || {};
    const sources = [...(previous.sources || []), ...item.sources];
    result[id] = {...previous, certainty: 'documented',
      sources: sources.filter((s, i) => sources.findIndex(x => x.url === s.url && x.locator === s.locator) === i),
      note: item.note, noteEn: item.noteEn,
      dateSources: {...(previous.dateSources || {}), ...Object.fromEntries(Object.keys(item.dates).map(field => [field, item.sources]))},
      reviewedAt: '2026-12-06', editor: 'El Árbol de Europa'};
  }
  return result;
}
