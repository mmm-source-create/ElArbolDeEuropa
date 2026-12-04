// 6.6.0 · Precision of every date in the tree, to follow progress towards V7 and the «on this day»
// feature. Informative: it lists how many births, deaths and government bounds are known to the day,
// to the month or only to the year, and how many anniversaries the index can already offer.
import {pathToFileURL} from 'node:url';
import {PERSONAS} from '../../src/data/personas.js';
import {HISTORICAL_EVENTS} from '../../src/data/historicalEvents.js';
import {ephemeridesIndex} from '../../src/domain/time/ephemerides.js';
import {boundDays} from '../../src/domain/time/dayModel.js';
import {gobiernosDe} from '../../src/domain/genealogy/personAccessors.js';

export function datePrecision(people = PERSONAS, events = HISTORICAL_EVENTS) {
  const vital = {dia: 0, mes: 0, ano: 0, otra: 0, sinDocumentar: 0}, bounds = {dia: 0, mes: 0, ano: 0};
  for (const person of people) {
    for (const field of ['nac', 'muer']) {
      const date = person.documentacion?.fechas?.[field];
      if (!date) { if (person[field] !== undefined) vital.sinDocumentar++; continue; }
      if (date.tipo !== 'precisa') vital.otra++; else vital[date.precision]++;
    }
    for (const government of gobiernosDe(person)) for (const side of ['desde', 'hasta']) {
      const bound = boundDays(government, side);
      if (bound) bounds[bound.precision]++;
    }
  }
  const index = ephemeridesIndex(people, events);
  return {vital, bounds, ephemerides: index.length, daysCovered: new Set(index.map(item => item.mesDia)).size};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const {vital, bounds, ephemerides, daysCovered} = datePrecision();
  console.log(`Nacimientos y muertes documentados: día ${vital.dia}, mes ${vital.mes}, año ${vital.ano}, intervalo o aproximación ${vital.otra}; sin documentar ${vital.sinDocumentar}.`);
  console.log(`Límites de gobierno: día ${bounds.dia}, mes ${bounds.mes}, solo año ${bounds.ano}.`);
  console.log(`Efemérides: ${ephemerides} fechas exactas en ${daysCovered} de los 366 días del año.`);
}
