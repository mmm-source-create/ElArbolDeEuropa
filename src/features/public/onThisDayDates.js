// 7.1.0 · Day arithmetic of «Hoy en la Historia», without the page (testable in Node).
export const LENGTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const MONTHS = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

// One day forward or back, on a leap-year calendar so that 29 February can be chosen.
export function stepDay({month, day}, delta) {
  let m = month, d = day + delta;
  if (d < 1) { m = m === 1 ? 12 : m - 1; d = LENGTH[m - 1]; }
  else if (d > LENGTH[m - 1]) { m = m === 12 ? 1 : m + 1; d = 1; }
  return {month: m, day: d};
}

export function formatDay({month, day}, locale) {
  return locale === 'en' ? `${day} ${MONTHS.en[month - 1]}` : `${day} de ${MONTHS.es[month - 1]}`;
}


// 7.2.1 · Labels of each kind of entry and the three groups the filters use.
export const KIND = {
  acontecimiento: ['Acontecimiento', 'Event'], papado: ['Pontificado', 'Pontificate'],
  nacimiento: ['Nacimiento', 'Birth'], fallecimiento: ['Muerte', 'Death'],
  inicio: ['Comienza un gobierno', 'A reign begins'], fin: ['Termina un gobierno', 'A reign ends'],
  sucesion: ['Sucesión', 'Succession'], cambio: ['Cambio de gobierno', 'Change of rule'],
};
export const GROUPS = ['acontecimientos', 'vidas', 'gobiernos'];
export const groupOf = kind => kind === 'acontecimiento' || kind === 'papado' ? 'acontecimientos'
  : kind === 'nacimiento' || kind === 'fallecimiento' ? 'vidas' : 'gobiernos';

// 7.5.0 · A page of its own for each day: /es/hoy-en-la-historia/1-de-enero and /en/today-in-history/1-january.
// The data file of each page is public/catalogos/<slug>.json (dia-01-01, day-01-01), from generate-home.mjs.
export const DAY_BASE = {es: '/es/hoy-en-la-historia', en: '/en/today-in-history'};
const two = n => String(n).padStart(2, '0');
export const dayKey = ({month, day}) => `${two(month)}-${two(day)}`;
export const daySlug = (date, locale) => `${locale === 'en' ? 'day' : 'dia'}-${dayKey(date)}`;
export const dayPath = ({month, day}, locale) => locale === 'en'
  ? `${DAY_BASE.en}/${day}-${MONTHS.en[month - 1].toLowerCase()}` : `${DAY_BASE.es}/${day}-de-${MONTHS.es[month - 1]}`;
export const dayTitle = (date, locale) => locale === 'en' ? `${formatDay(date, 'en')} in History` : `${formatDay(date, 'es')} en la Historia`;
export const ALL_DAYS = Object.freeze(LENGTH.flatMap((n, m) => Array.from({length: n}, (_, d) => Object.freeze({month: m + 1, day: d + 1}))));

// The day a path names, with its locale, or null.
export function dayFromPath(pathname) {
  const match = String(pathname).replace(/(.)\/$/, '$1').match(/^\/(es\/hoy-en-la-historia\/([1-9][0-9]?)-de-([a-z]+)|en\/today-in-history\/([1-9][0-9]?)-([a-z]+))$/);
  if (!match) return null;
  const locale = match[2] ? 'es' : 'en';
  const month = (locale === 'es' ? MONTHS.es.indexOf(match[3]) : MONTHS.en.findIndex(m => m.toLowerCase() === match[5])) + 1;
  const day = Number(match[2] || match[4]);
  if (!month || day > LENGTH[month - 1]) return null;
  return {month, day, locale};
}

// The Julian calendar note shown beside an entry.
export function calendarNote(entry, locale) {
  if (entry.c !== 'juliano') return '';
  const en = locale === 'en';
  if (!entry.g) return en ? 'Julian calendar' : 'calendario juliano';
  const [y, m, d] = entry.g.split('-').map(Number);
  return en ? `Julian calendar; ${d} ${MONTHS.en[m - 1]} ${y} in the Gregorian` : `calendario juliano; ${d} de ${MONTHS.es[m - 1]} de ${y} en el gregoriano`;
}

export function dayDescription(date, count, locale) {
  return locale === 'en'
    ? `What happened on ${formatDay(date, 'en')} in medieval and early modern Europe: ${count} ${count === 1 ? 'date' : 'dates'} of events, births, deaths and changes of government, each with its calendar and source.`
    : `Lo que ocurrió un ${formatDay(date, 'es')} en la Europa medieval y moderna: ${count} ${count === 1 ? 'fecha' : 'fechas'} de acontecimientos, nacimientos, muertes y relevos de gobierno, cada una con su calendario y su fuente.`;
}

// The dates of a day shown on the home page: spread over the centuries, rather than the oldest ones, and with a
// portrait when there are enough.
export function datesToShow(entries, hasPortrait = () => true, size = 5) {
  const pictured = entries.filter(entry => hasPortrait(entry.id)), pool = pictured.length >= size ? pictured : entries;
  if (pool.length <= size) return pool;
  return Array.from({length: size}, (_, i) => pool[Math.round(i * (pool.length - 1) / (size - 1))]);
}
