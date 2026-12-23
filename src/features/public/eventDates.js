// 8.1.0 · Labels and dates of the event pages, without the page (testable in Node).
import {MONTHS} from './onThisDayDates.js';

const KINDS = {eleccion:['Elección','Election'], sucesion:['Sucesión','Succession'], ley:['Ley fundamental','Fundamental law'], union:['Unión','Union'], sancion:['Ley sucesoria','Succession law'], reparto:['Repartos','Partitions'], matrimonio: ['Matrimonio dinástico','Dynastic marriage'], batalla: ['Batalla', 'Battle'], conquista: ['Conquista', 'Conquest'], tratado: ['Tratado', 'Treaty'], revuelta: ['Revuelta', 'Uprising'], coronacion: ['Coronación', 'Coronation'], concilio: ['Concilio', 'Council'], dieta: ['Dieta', 'Diet']};
export const eventKind = (tipo, locale) => (KINDS[tipo] || ['Acontecimiento', 'Event'])[locale === 'en' ? 1 : 0];

// «27 de julio de 1214», with the calendar of the source when it is the Julian one.
export function formatEventDate(fecha, locale) {
  if (!fecha?.valor) return '';
  if (fecha.fin && fecha.fin !== fecha.valor) return `${formatEventDate({...fecha, fin: undefined}, locale)} — ${formatEventDate({...fecha, valor: fecha.fin, fin: undefined}, locale)}`;
  const [y, m, d] = fecha.valor.split('-').map(Number);
  const en = locale === 'en';
  const text = fecha.precision === 'dia' && d ? (en ? `${d} ${MONTHS.en[m - 1]} ${y}` : `${d} de ${MONTHS.es[m - 1]} de ${y}`)
    : fecha.precision === 'mes' && m ? (en ? `${MONTHS.en[m - 1]} ${y}` : `${MONTHS.es[m - 1]} de ${y}`) : String(y);
  return `${fecha.certeza === 'aproximada' ? 'c. ' : ''}${text}${fecha.certeza === 'discutida' ? ' (?)' : ''}`;
}

export const eventCalendarLabel = (fecha, locale) => ({juliano: ['calendario juliano', 'Julian calendar'], gregoriano: ['calendario gregoriano', 'Gregorian calendar']}[fecha?.calendario] || ['', ''])[locale === 'en' ? 1 : 0];

// A disputed date is not a conversion; both remain distinct from documented equivalents.
export function eventDateNotes(fecha, locale) {
  const en = locale === 'en', notes = [];
  if (fecha?.certeza === 'discutida') notes.push(en ? 'Disputed date.' : 'Fecha discutida.');
  if (fecha?.certeza === 'aproximada') notes.push(en ? 'Approximate date.' : 'Fecha aproximada.');
  for (const date of fecha?.alternativas || []) notes.push(`${en ? 'Alternative date' : 'Fecha alternativa'}: ${formatEventDate(date, locale)} (${eventCalendarLabel(date, locale)}).`);
  for (const date of fecha?.equivalencias || []) notes.push(`${en ? 'Equivalent date' : 'Fecha equivalente'}: ${formatEventDate(date, locale)} (${eventCalendarLabel(date, locale)}).`);
  return notes;
}
