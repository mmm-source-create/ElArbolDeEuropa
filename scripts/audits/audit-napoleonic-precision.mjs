// 6.5.2 · Progress towards V7: every government bound between 1789 and 1815 needs at least a month.
// Informative report; it does not fail the build until V7 makes monthly precision mandatory.
import {pathToFileURL} from 'node:url';
import {PERSONAS} from '../../src/data/personas.js';

export const NAPOLEONIC_WINDOW = {from: 1789, through: 1815};

export function napoleonicPrecision(people = PERSONAS, {from, through} = NAPOLEONIC_WINDOW) {
  const bounds = [];
  for (const person of people) for (const government of person.gobiernos || []) {
    for (const [field, year] of [['desdeFecha', 'desde'], ['hastaFecha', 'hasta']]) {
      const value = government[year];
      if (!Number.isInteger(value) || value < from || value > through) continue;
      const exact = government[field];
      bounds.push({person: person.id, territorio: government.territorio, condicion: government.condicion || 'efectivo',
        bound: field === 'desdeFecha' ? 'inicio' : 'fin', year: value,
        precision: !exact ? 'ano' : exact.length === 7 ? 'mes' : 'dia'});
    }
  }
  const count = precision => bounds.filter(b => b.precision === precision).length;
  return {total: bounds.length, dia: count('dia'), mes: count('mes'), ano: count('ano'), bounds};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const report = napoleonicPrecision();
  console.log(`Límites de gobierno ${NAPOLEONIC_WINDOW.from}–${NAPOLEONIC_WINDOW.through}: ${report.total}; con día ${report.dia}, con mes ${report.mes}, solo año ${report.ano}.`);
  if (process.argv.includes('--pending')) for (const b of report.bounds.filter(b => b.precision === 'ano'))
    console.log(`${b.year} ${b.bound.padEnd(6)} ${b.person.padEnd(22)} ${b.territorio} (${b.condicion})`);
}
