import {calendarLabel} from './historicalDates.js';
import {gregorianEquivalent, republicanDate, formatRepublicanDate} from './calendars.js';
// ISO-shaped historical dates, in the stated calendar; never converted by Date.
// 6.5.2: a bound may have month precision (YYYY-MM) when the source gives no day.
export function validGovernmentDate(value, calendar) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}(?:-\d{2})?$/.test(value)) return false;
  if (!['juliano', 'gregoriano'].includes(calendar)) return false;
  const [year, month, day] = value.split('-').map(Number);
  if (year <= 0 || month < 1 || month > 12) return false;
  if (day === undefined) return true;
  const leap = year % 4 === 0 && (calendar === 'juliano' || year % 100 !== 0 || year % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day >= 1 && day <= days[month - 1];
}

export const governmentDatePrecision = value => typeof value === 'string' && value.length === 7 ? 'mes' : 'dia';

const monthName = (month, locale) => new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'es-ES', {month: 'long', timeZone: 'UTC'})
  .format(new Date(Date.UTC(2000, month - 1, 1)));

export function formatGovernmentDate(value, locale = 'es') {
  const [year, month, day] = value.split('-').map(Number);
  const name = monthName(month, locale);
  if (day === undefined) return locale === 'en' ? `${name[0].toUpperCase()}${name.slice(1)} ${year}` : `${name} de ${year}`;
  return locale === 'en' ? `${day} ${name} ${year}` : `${day} de ${name} de ${year}`;
}

// Territories whose sources may give dates in the French Republican calendar.
const REPUBLICAN_TERRITORIES = new Set(['Francia', 'República francesa', 'Imperio francés']);

// Calculated equivalents shown next to a source date: the Gregorian day for a Julian date
// after 1582 and the Republican day for French dates between 1792 and 1805.
export function governmentDateEquivalent(value, calendar, territory, locale = 'es') {
  const en = locale === 'en';
  const gregorian = gregorianEquivalent(value, calendar);
  if (gregorian) return en ? `${formatGovernmentDate(gregorian, locale)} Gregorian` : `${formatGovernmentDate(gregorian, locale)} gregoriano`;
  if (calendar === 'gregoriano' && REPUBLICAN_TERRITORIES.has(territory)) {
    const republican = republicanDate(value);
    if (republican) return formatRepublicanDate(republican, locale);
  }
  return '';
}

export function governmentDateRange(government, locale = 'es') {
  if (!government.desdeFecha && !government.hastaFecha) return `${government.desde ?? '?'}–${government.hasta ?? '?'}`;
  const bound = (field, year) => {
    const calendar = government[field === 'desdeFecha' ? 'calendarioDesde' : 'calendarioHasta'] || government.calendarioFechas;
    if (!validGovernmentDate(government[field], calendar)) return government[year] ?? '?';
    const equivalent = governmentDateEquivalent(government[field], calendar, government.territorio, locale);
    return `${formatGovernmentDate(government[field], locale)}${equivalent ? ` (${equivalent})` : ''}`;
  };
  return `${bound('desdeFecha', 'desde')} – ${bound('hastaFecha', 'hasta')}`;
}

export function governmentCalendarLabel(government, locale = 'es') {
  if (!government.desdeFecha && !government.hastaFecha) return '';
  const a=government.calendarioDesde||government.calendarioFechas,b=government.calendarioHasta||government.calendarioFechas;
  return a===b?calendarLabel(a,locale):`${calendarLabel(a,locale)} → ${calendarLabel(b,locale)}`;
}
