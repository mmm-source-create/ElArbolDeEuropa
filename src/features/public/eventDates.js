// 8.1.0 · Labels and dates of the event pages, without the page (testable in Node).
import {MONTHS} from './onThisDayDates.js';

const KINDS = {batalla: ['Batalla', 'Battle'], conquista: ['Conquista', 'Conquest'], tratado: ['Tratado', 'Treaty'], revuelta: ['Revuelta', 'Uprising'], coronacion: ['Coronación', 'Coronation'], concilio: ['Concilio', 'Council']};
export const eventKind = (tipo, locale) => (KINDS[tipo] || ['Acontecimiento', 'Event'])[locale === 'en' ? 1 : 0];

// «27 de julio de 1214», with the calendar of the source when it is the Julian one.
export function formatEventDate(fecha, locale) {
  if (!fecha?.valor) return '';
  const [y, m, d] = fecha.valor.split('-').map(Number);
  const en = locale === 'en';
  const text = fecha.precision === 'dia' && d ? (en ? `${d} ${MONTHS.en[m - 1]} ${y}` : `${d} de ${MONTHS.es[m - 1]} de ${y}`)
    : fecha.precision === 'mes' && m ? (en ? `${MONTHS.en[m - 1]} ${y}` : `${MONTHS.es[m - 1]} de ${y}`) : String(y);
  return text;
}
