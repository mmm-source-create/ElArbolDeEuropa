// 7.0.2 · Rulers missing from the map of 1808–1818, and nicknames of the Napoleonic era.
// - Berg: Napoleon held the grand duchy from Murat's departure for Naples (1 August 1808) until he gave it
//   to his nephew Napoléon Louis (3 March 1809), who held it, under the Emperor's regency, until the Allies
//   declared it dissolved (15 November 1813).
// - Baden: Grand Duke Charles, from his grandfather's death (1811) to his own (1818).
// - Brunswick: Duke Frederick William, the "Black Duke", from his return (22 December 1813) to his death at
//   Quatre-Bras (16 June 1815).
// All dates are Gregorian, as the sources give them.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn = locator) => ({title, url, locator, locatorEn});
const BERG_URL = 'https://napoleon-online.de/Dokumente/Berg_Landesherren1806-1813.pdf';
const BERG_TITLE = 'Christian Hallen y Karl-Heinz Kieckers · Drei Landesherren 1806 bis 1813 (napoleon-online.de)';
export const SOURCES_702 = {
  napoleonLouis: source('Fiorella Bartoccini · Dizionario Biografico degli Italiani 11 (1969) · Bonaparte, Napoleone Luigi',
    'https://www.treccani.it/enciclopedia/napoleone-luigi-bonaparte_(Dizionario-Biografico)/',
    '«Nacque a Parigi l’11 ott. 1804 da Luigi e da Ortensia Beauharnais»; «A Forlì […] decedeva il 17 marzo 1831».',
    '“Nacque a Parigi l’11 ott. 1804 da Luigi e da Ortensia Beauharnais”; “A Forlì […] decedeva il 17 marzo 1831”.'),
  bergNapoleon: source(BERG_TITLE, BERG_URL,
    '«Mit Wirkung zum 1. August 1808 übertrug Murat […] das Großherzogtum an Kaiser Napoléon».',
    '“Mit Wirkung zum 1. August 1808 übertrug Murat […] das Großherzogtum an Kaiser Napoléon”.'),
  bergNapoleonLouis: source(BERG_TITLE, BERG_URL,
    '«Mit Urkunde vom 3. März 1809 wurde das Großherzogtum an den Vierjährigen […] übertragen»; tras la ocupación aliada, el gran ducado se declaró disuelto el 15 de noviembre de 1813.',
    '“Mit Urkunde vom 3. März 1809 wurde das Großherzogtum an den Vierjährigen […] übertragen”; after the Allied occupation the grand duchy was declared dissolved on 15 November 1813.'),
  charlesBaden: source('Friedrich von Weech · Karl Ludwig Friedrich · Allgemeine Deutsche Biographie 15 (1882)',
    'https://www.deutsche-biographie.de/pnd102285020.html',
    '«geb. zu Karlsruhe am 8. Juni 1786, † zu Rastatt am 8. Decbr. 1818»; «Nach dessen Tode, am 11. Juni 1811, trat er die Regierung des Großherzogthums an».',
    '“geb. zu Karlsruhe am 8. Juni 1786, † zu Rastatt am 8. Decbr. 1818”; “Nach dessen Tode, am 11. Juni 1811, trat er die Regierung des Großherzogthums an”.'),
  brunswick: source('Robert F. Multhoff · Friedrich Wilhelm · Neue Deutsche Biographie 5 (1961); L. F. Spehr · Allgemeine Deutsche Biographie 7 (1878)',
    'https://www.deutsche-biographie.de/sfz39259.html',
    'Encabezamiento de la NDB: «Schwarzer Herzog», «9.10.1771 Braunschweig», «16.6.1815 Quatrebras (Belgien)»; ADB: volvió a Brunswick «Am 22. Decbr. 1813».',
    'NDB heading: “Schwarzer Herzog”, “9.10.1771 Braunschweig”, “16.6.1815 Quatrebras (Belgien)”; ADB: he returned to Brunswick “Am 22. Decbr. 1813”.'),
};
const S = SOURCES_702;

const add = (person, territorio, titulo, clase, desde, hasta, dates, sources, note, noteEn) =>
  ({person, territorio, titulo, clase, desde, hasta, condicion: 'efectivo', calendar: 'gregoriano', dates, sources, note, noteEn});

export const GOVERNMENTS_702 = [
  add('NAPOLEON1', 'Berg', 'Gran duque', 'gran_ducado', 1808, 1809, {desdeFecha: '1808-08-01', hastaFecha: '1809-03-03'}, [S.bergNapoleon, S.bergNapoleonLouis],
    'Murat le cedió el gran ducado con efecto del 1 de agosto de 1808, al pasar a Nápoles. Napoleón lo dio a su sobrino Napoleón Luis el 3 de marzo de 1809.',
    'Murat ceded the grand duchy to him with effect from 1 August 1808, on moving to Naples. Napoleon gave it to his nephew Napoléon Louis on 3 March 1809.'),
  add('NAPOLEONLUIS', 'Berg', 'Gran duque', 'gran_ducado', 1809, 1813, {desdeFecha: '1809-03-03', hastaFecha: '1813-11-15'}, [S.bergNapoleonLouis, S.napoleonLouis],
    'Gran duque desde los cuatro años, bajo la regencia del emperador, hasta que los aliados declararon disuelto el gran ducado el 15 de noviembre de 1813.',
    'Grand Duke from the age of four, under the Emperor’s regency, until the Allies declared the grand duchy dissolved on 15 November 1813.'),
  add('KARLBADEN', 'Baden', 'Gran duque', 'gran_ducado', 1811, 1818, {desdeFecha: '1811-06-11', hastaFecha: '1818-12-08'}, [S.charlesBaden],
    'Sucedió a su abuelo Carlos Federico y gobernó hasta su muerte. La Allgemeine Deutsche Biographie fecha su subida al gobierno el 11 de junio de 1811.',
    'He succeeded his grandfather Charles Frederick and ruled until his death. The Allgemeine Deutsche Biographie dates his accession to 11 June 1811.'),
  add('FEDGUILLBRUNSWICK', 'Brunswick', 'Duque', 'ducado', 1813, 1815, {desdeFecha: '1813-12-22', hastaFecha: '1815-06-16'}, [S.brunswick],
    'Heredó el ducado en 1806, cuando ya estaba ocupado por Francia; lo recuperó al volver a Brunswick el 22 de diciembre de 1813. Murió en Quatre-Bras el 16 de junio de 1815.',
    'He inherited the duchy in 1806, when it was already occupied by France; he recovered it on returning to Brunswick on 22 December 1813. He died at Quatre-Bras on 16 June 1815.'),
];

// Existing governments that gain a closing day.
export const GOVERNMENT_DATES_702 = [
  {person: 'JOAQUINMURAT', territorio: 'Berg', titulo: 'Gran duque', desde: 1806, hasta: 1808, dates: {hastaFecha: '1808-08-01'}, sources: [S.bergNapoleon],
    note: 'Napoleón le dio el gran ducado de Berg y Cléveris el 15 de marzo de 1806. Lo cedió a Napoleón con efecto del 1 de agosto de 1808, al pasar a Nápoles.',
    noteEn: 'Napoleon gave him the Grand Duchy of Berg and Cleves on 15 March 1806. He ceded it to Napoleon with effect from 1 August 1808, on moving to Naples.'},
];

// Nicknames documented by the sources; English as the source gives it, or its usual English form.
const nick = (es, en, sources, alias = []) => ({es, en, sources, alias});
export const NICKNAMES_702 = {
  JOSEBONAPARTE: nick('Pepe Botella', 'Pepe Botella', [source('Patrimonio Nacional · Galería de las Colecciones Reales · Joseph Bonaparte',
    'https://www.galeriadelascoleccionesreales.es/en/monarch/joseph-bonaparte/936370da-611a-9b91-662b-406a4462fca6',
    'Los madrileños lo apodaron «Pepe Botella»; «Another popular nickname was Rey Plazuelas».',
    'The people of Madrid “nicknamed him Pepe Botella or Joe Bottle”; “Another popular nickname was Rey Plazuelas”.')], ['Rey Plazuelas', 'Joe Bottle']),
  FERN7ESP: nick('el Deseado', 'the Desired', [source('Encyclopaedia Britannica · Ferdinand VII Facts', 'https://www.britannica.com/facts/Ferdinand-VII',
    '«Also Known As: Fernando el Deseado • Ferdinand the Desired».')]),
  NAPOLEON1: nick('el Pequeño Cabo', 'the Little Corporal', [source('Karine Huguenaud · Lodi (Fondation Napoléon)', 'https://www.napoleon.org/magazine/lieux/lodi/',
    'La victoria de Lodi (10 de mayo de 1796) le valió el apodo: «son surnom de « Petit Caporal »».',
    'The victory of Lodi (10 May 1796) earned him the nickname: “son surnom de « Petit Caporal »”.')], ['le Petit Caporal']),
  JERONIMOBONAPARTE: nick('König Lustik', 'König Lustik', [source('Paul Possel-Dölken · Bonaparte, Jérôme (Stadtarchiv Montabaur)',
    'https://digitalarchive.montabaur.de/lexikon/domainimage/BonaparteJerome.pdf', '«mit dem später als „König Lustik“ bezeichneten Jérome».')]),
  LUISBONAPARTE: nick('el Bueno', 'the Good', [source('NOS · Museum toont tragiek Lodewijk Napoleon, «konijn» van Holland (11 de octubre de 2016)',
    'https://nos.nl/l/2137183', 'En Holanda «verwierf er zijn bijnaam mee: Lodewijk de Goede».',
    'In Holland he “verwierf er zijn bijnaam mee: Lodewijk de Goede”.')], ['Lodewijk de Goede']),
  FEDGUILLBRUNSWICK: nick('el Duque Negro', 'the Black Duke', [S.brunswick], ['Schwarzer Herzog']),
};

export const GOVERNMENT_SOURCES_702 = (() => {
  const byUrl = new Map();
  const put = (reference, person, territorio) => {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const entry = byUrl.get(reference.url);
    if (person && !entry.personas.includes(person)) entry.personas.push(person);
    if (territorio && !entry.territorios.includes(territorio)) entry.territorios.push(territorio);
  };
  for (const item of [...GOVERNMENTS_702, ...GOVERNMENT_DATES_702]) for (const reference of item.sources) put(reference, item.person, item.territorio);
  for (const [person, entry] of Object.entries(NICKNAMES_702)) for (const reference of entry.sources) put(reference, person);
  return [...byUrl.values()];
})();

export const NOTES_702 = Object.fromEntries([...GOVERNMENTS_702, ...GOVERNMENT_DATES_702].map(item => [item.note, item.noteEn]));

export function withGovernments702(reviews) {
  const result = {...reviews};
  for (const item of [...GOVERNMENTS_702, ...GOVERNMENT_DATES_702]) {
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
