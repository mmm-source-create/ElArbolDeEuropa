import {pathToFileURL} from 'node:url';
import {HISTORICAL_EVENTS} from '../../src/data/historicalEvents.js';
import {validHistoricalEvent} from '../../src/domain/time/historicalDates.js';
import {dayNumber, GREGORIAN_REFORM_DAY} from '../../src/domain/time/calendars.js';
import {PERSONAS} from '../../src/data/personas.js';

// 6.5.2: a Gregorian date earlier than 15 October 1582 would be a silent proleptic conversion.
const proleptic = d => d?.calendario === 'gregoriano' && d.precision === 'dia' && dayNumber(d.valor, 'gregoriano') < GREGORIAN_REFORM_DAY
  || d?.calendario === 'gregoriano' && d.precision !== 'dia' && d.valor < '1582-10';
const datesOf = d => d ? [d, ...(d.alternativas || []), ...(d.equivalencias || [])] : [];

export function auditHistoricalDates(events=HISTORICAL_EVENTS, people=PERSONAS){
 const ids=new Set(),personIds=new Set(people.map(p=>p.id)),errors=[];
 for(const event of events){
  if(ids.has(event.id))errors.push(`${event.id}: identificador duplicado`);ids.add(event.id);
  if(!validHistoricalEvent(event))errors.push(`${event.id}: fecha, calendario, extremos o fuente incompletos`);
  if(event.personas?.some(id=>!personIds.has(id))||!personIds.has(event.destino?.id))errors.push(`${event.id}: destino sin ficha`);
  for(const d of [...datesOf(event.inicio),...datesOf(event.fin),...(event.hitos||[]).flatMap(h=>datesOf(h.fecha))])
   if(proleptic(d))errors.push(`${event.id}: fecha gregoriana anterior a la reforma de 1582 (${d.valor})`);
 }
 for(const person of people)for(const [field,d] of Object.entries(person.documentacion?.fechas||{}))
  if(d.tipo==='precisa')for(const date of datesOf(d))if(proleptic(date))errors.push(`${person.id}.${field}: fecha gregoriana anterior a la reforma de 1582 (${date.valor})`);
 return errors;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const errors=auditHistoricalDates();console.log(`${HISTORICAL_EVENTS.length} acontecimientos fechados; ${errors.length} errores.`);for(const e of errors)console.error(e);if(errors.length)process.exitCode=1;}
