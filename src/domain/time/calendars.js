// 6.5.2 · Calendar coherence. Every full date keeps the calendar of its source;
// conversions go through an absolute day number (Julian Day Number), never through
// JavaScript Date. Equivalents are computed, so they cannot drift from the source date.
import {historicalDay} from './historicalDates.js';

// First day of the Gregorian calendar (15 October 1582, Gregorian) as a day number.
export const GREGORIAN_REFORM_DAY = 2299161;

const pad = (n, width = 2) => String(n).padStart(width, '0');

export function dayNumber(valor, calendario) {
  return historicalDay({valor, calendario, precision: 'dia', certeza: 'documentada'});
}

// Inverse of historicalDay for full dates (Fliegel–Van Flandern / Richards).
export function civilFromDay(day, calendario) {
  if (!Number.isInteger(day) || !['juliano', 'gregoriano'].includes(calendario)) return null;
  let a = day + 32044, b = 0, c = 0;
  if (calendario === 'gregoriano') { b = Math.floor((4 * a + 3) / 146097); c = a - Math.floor(146097 * b / 4); }
  else { b = 0; c = day + 32082; }
  const d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor(1461 * d / 4), m = Math.floor((5 * e + 2) / 153);
  const dia = e - Math.floor((153 * m + 2) / 5) + 1, mes = m + 3 - 12 * Math.floor(m / 10);
  const anio = 100 * b + d - 4800 + Math.floor(m / 10);
  return `${pad(anio, 4)}-${pad(mes)}-${pad(dia)}`;
}

export function convertDate(valor, from, to) {
  if (from === to) return valor;
  const day = dayNumber(valor, from);
  return day === null ? null : civilFromDay(day, to);
}

// A Julian date after the reform is shown with its Gregorian equivalent; earlier ones are not,
// because a proleptic Gregorian date would be anachronistic.
export function gregorianEquivalent(valor, calendario) {
  if (calendario !== 'juliano' || typeof valor !== 'string' || valor.length !== 10) return null;
  const day = dayNumber(valor, 'juliano');
  return day !== null && day >= GREGORIAN_REFORM_DAY ? civilFromDay(day, 'gregoriano') : null;
}

// French Republican calendar (in force from 22 September 1792 to 31 December 1805).
// Years began on the autumn equinox; the first days of years I–XIV are fixed historical facts.
const REPUBLICAN_YEAR_START = ['1792-09-22', '1793-09-22', '1794-09-22', '1795-09-23', '1796-09-22', '1797-09-22',
  '1798-09-22', '1799-09-23', '1800-09-23', '1801-09-23', '1802-09-23', '1803-09-24', '1804-09-23', '1805-09-23'];
const REPUBLICAN_END = '1805-12-31';
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV'];
const REPUBLICAN_MONTHS = {
  es: ['vendimiario', 'brumario', 'frimario', 'nivoso', 'pluvioso', 'ventoso', 'germinal', 'floreal', 'pradial', 'mesidor', 'termidor', 'fructidor'],
  en: ['Vendémiaire', 'Brumaire', 'Frimaire', 'Nivôse', 'Pluviôse', 'Ventôse', 'Germinal', 'Floréal', 'Prairial', 'Messidor', 'Thermidor', 'Fructidor'],
};

export function republicanDate(valor) {
  if (typeof valor !== 'string' || valor.length !== 10 || valor < REPUBLICAN_YEAR_START[0] || valor > REPUBLICAN_END) return null;
  const day = dayNumber(valor, 'gregoriano');
  if (day === null) return null;
  let year = REPUBLICAN_YEAR_START.length;
  while (year > 1 && dayNumber(REPUBLICAN_YEAR_START[year - 1], 'gregoriano') > day) year -= 1;
  const offset = day - dayNumber(REPUBLICAN_YEAR_START[year - 1], 'gregoriano');
  return {anio: year, mes: Math.floor(offset / 30) + 1, dia: offset % 30 + 1};
}

export function formatRepublicanDate(date, locale = 'es') {
  if (!date) return '';
  const en = locale === 'en', year = ROMAN[date.anio - 1];
  if (date.mes === 13) return en ? `complementary day ${date.dia}, year ${year}` : `día complementario ${date.dia} del año ${year}`;
  const month = REPUBLICAN_MONTHS[en ? 'en' : 'es'][date.mes - 1];
  return en ? `${date.dia} ${month} Year ${year}` : `${date.dia} de ${month} del año ${year}`;
}

// Civil calendar in force, by territory: the first Gregorian day of each adoption.
// Only adoptions that are settled in the literature are listed; other territories return null
// and are not judged. See docs/v7/fechas-mensuales-y-mapas.md.
const ADOPTION = [
  ['1582-10-15', ['Estados Pontificios', 'Castilla', 'León', 'Aragón', 'Valencia', 'Mallorca', 'Condado de Barcelona', 'España', 'Portugal', 'Polonia', 'Lituania', 'Polonia-Lituania', 'Nápoles', 'Sicilia', 'Trinacria', 'Toscana', 'Venecia']],
  ['1582-12-20', ['Francia', 'República francesa', 'Imperio francés']],
  ['1700-03-01', ['Dinamarca', 'Noruega', 'Brandeburgo', 'Württemberg', 'Sajonia', 'Hesse-Kassel', 'Hesse-Darmstadt', 'Baden', 'Mecklemburgo']],
  ['1752-09-14', ['Inglaterra', 'Escocia', 'Irlanda', 'Gran Bretaña', 'Reino Unido']],
  ['1753-03-01', ['Suecia']],
  ['1918-02-14', ['Rusia']],
];
const ADOPTION_BY_TERRITORY = new Map(ADOPTION.flatMap(([start, territories]) => territories.map(t => [t, start])));

export function civilCalendarOn(territorio, valor) {
  const start = ADOPTION_BY_TERRITORY.get(territorio);
  if (!start || typeof valor !== 'string' || valor.length < 7) return null;
  const year = Number(valor.slice(0, 4));
  // Sweden followed its own calendar between 1700 and 1712; dates there are not judged.
  if (territorio === 'Suecia' && year >= 1700 && year <= 1712) return null;
  // The day of each switch is compared in the target calendar, so a day-precise check is exact.
  if (valor.length === 10) {
    const g = dayNumber(valor, 'gregoriano'), j = dayNumber(valor, 'juliano'), first = dayNumber(start, 'gregoriano');
    if (g !== null && g >= first && (j === null || j >= first)) return 'gregoriano';
    if (j !== null && j < first && (g === null || g < first)) return 'juliano';
    return null;
  }
  // Month precision: undecidable during the month of the switch.
  if (valor.slice(0, 7) < start.slice(0, 7)) return 'juliano';
  if (valor.slice(0, 7) > start.slice(0, 7)) return 'gregoriano';
  return null;
}

export const CALENDAR_TERRITORIES = Object.freeze([...ADOPTION_BY_TERRITORY.keys()]);
