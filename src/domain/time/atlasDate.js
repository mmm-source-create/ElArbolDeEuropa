// 7.0.0 · The date of the Atlas: a year, or a month from January 1789 to
// December 1815 (V7 proposal, §3–4). The month is the civil month of western
// Europe (Gregorian after 1582) and shows the situation on its last day. Without
// a month, a year in the monthly range shows December, which is the end of the
// year that the annual map already draws, so links with only `anio` open the
// same map as before.
export const MONTHLY_FROM = 1789;
export const MONTHLY_THROUGH = 1815;
export const isMonthlyYear = year => Number.isInteger(year) && year >= MONTHLY_FROM && year <= MONTHLY_THROUGH;

const MONTH = /^(\d{4})-(0[1-9]|1[0-2])$/;
const pad = n => String(n).padStart(2, '0');

// A `fecha` value (YYYY-MM) inside the monthly range, or null.
export function parseMonth(value) {
  const match = MONTH.exec(typeof value === 'string' ? value : '');
  return match && isMonthlyYear(Number(match[1])) ? value : null;
}

export const monthYear = month => Number(month.slice(0, 4));

// The month the map shows for a year: the one chosen if it belongs to the year,
// otherwise December. Null outside the monthly range.
export function effectiveMonth(year, month) {
  if (!isMonthlyYear(year)) return null;
  return parseMonth(month) && monthYear(month) === year ? month : `${year}-12`;
}

// One step of the date bar. Inside the monthly range a step is a month (or a
// year with `unit: 'year'`); outside it, a year. Leaving the range below
// January 1789 lands on 1788; entering it from 1788 lands on January 1789.
// Returns {year, month} with month null outside the range.
export function stepAtlasDate({year, month}, delta, {unit = 'month', min, max = MONTHLY_THROUGH} = {}) {
  const current = effectiveMonth(year, month);
  const clamp = value => Math.max(min ?? -Infinity, Math.min(max, value));
  if (!current || unit === 'year') {
    const next = clamp(year + delta);
    if (!isMonthlyYear(next)) return {year: next, month: null};
    // Moving by years keeps the month of the year; arriving from 1788 starts in January.
    const m = current ? current.slice(5) : delta > 0 ? '01' : '12';
    return {year: next, month: `${next}-${m}`};
  }
  const index = monthYear(current) * 12 + Number(current.slice(5)) - 1 + delta;
  const y = Math.floor(index / 12), m = index % 12 + 1;
  if (y < MONTHLY_FROM) return {year: clamp(MONTHLY_FROM - 1), month: null};
  // After December 1815 the bar goes on by years only if the range allows it.
  if (y > MONTHLY_THROUGH) return max > MONTHLY_THROUGH ? {year: MONTHLY_THROUGH + 1, month: null} : {year: MONTHLY_THROUGH, month: `${MONTHLY_THROUGH}-12`};
  return {year: y, month: `${y}-${pad(m)}`};
}

const MONTHS = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

// «marzo de 1808» / “March 1808”.
export function formatMonth(month, locale = 'es') {
  const [y, m] = month.split('-').map(Number);
  const name = MONTHS[locale === 'en' ? 'en' : 'es'][m - 1];
  return locale === 'en' ? `${name} ${y}` : `${name} de ${y}`;
}

// «19 de marzo de 1808» / “19 March 1808”; a YYYY-MM value is a month.
export function formatAtlasDate(value, locale = 'es') {
  if (value.length === 7) return formatMonth(value, locale);
  const day = Number(value.slice(8));
  return locale === 'en' ? `${day} ${formatMonth(value.slice(0, 7), 'en')}` : `${day} de ${formatMonth(value.slice(0, 7), 'es')}`;
}
