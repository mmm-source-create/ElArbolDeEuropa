// 6.6.0 · Index for a future «on this day» feature. Only dates known to the day enter it: documented
// births and deaths, exact government bounds and dated historical events. Approximate or disputed
// dates stay out.
// Rule: an anniversary is the day and month as written in the date's own calendar, which is how the
// sources and commemorations count it. A Julian date after 1582 also carries its Gregorian day, so a
// later interface can show both; nothing is converted silently.
import {gregorianEquivalent} from './calendars.js';
import {gobiernosDe} from '../genealogy/personAccessors.js';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const entry = (fields, valor, calendario) => ({...fields, valor, calendario, mesDia: valor.slice(5), anio: Number(valor.slice(0, 4)),
  ...(gregorianEquivalent(valor, calendario) ? {gregoriano: gregorianEquivalent(valor, calendario)} : {})});
const known = calendar => calendar === 'juliano' || calendar === 'gregoriano';

export function ephemeridesIndex(personas = [], eventos = []) {
  const items = [];
  for (const persona of personas) {
    for (const [field, tipo] of [['nac', 'nacimiento'], ['muer', 'fallecimiento']]) {
      const date = persona.documentacion?.fechas?.[field];
      if (date?.tipo === 'precisa' && date.precision === 'dia' && date.certeza === 'documentada' && known(date.calendario) && DAY.test(date.valor))
        items.push(entry({tipo, persona: persona.id}, date.valor, date.calendario));
    }
    for (const gobierno of gobiernosDe(persona)) for (const [field, tipo, side] of [['desdeFecha', 'inicio', 'calendarioDesde'], ['hastaFecha', 'fin', 'calendarioHasta']]) {
      const valor = gobierno[field], calendario = gobierno[side] || gobierno.calendarioFechas;
      if (DAY.test(valor || '') && known(calendario))
        items.push(entry({tipo, persona: persona.id, territorio: gobierno.territorio, titulo: gobierno.titulo, condicion: gobierno.condicion || 'efectivo'}, valor, calendario));
    }
  }
  for (const evento of eventos) {
    const date = evento.inicio;
    if (date?.precision === 'dia' && date.certeza === 'documentada' && known(date.calendario))
      items.push(entry({tipo: 'acontecimiento', evento: evento.id, personas: evento.personas || []}, date.valor, date.calendario));
  }
  // A coronation and the death of the predecessor are separate anniversaries; exact duplicates are not.
  const seen = new Set();
  return items.filter(item => { const key = [item.tipo, item.persona, item.evento, item.territorio, item.condicion, item.valor].join('|'); return !seen.has(key) && seen.add(key); })
    .sort((a, b) => a.mesDia.localeCompare(b.mesDia) || a.anio - b.anio);
}

export const ephemeridesOn = (index, month, day) => {
  const key = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return index.filter(item => item.mesDia === key);
};
