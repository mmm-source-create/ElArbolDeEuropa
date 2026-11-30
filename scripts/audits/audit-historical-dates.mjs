import {pathToFileURL} from 'node:url';
import {HISTORICAL_EVENTS} from '../../src/data/historicalEvents.js';
import {validHistoricalEvent} from '../../src/domain/time/historicalDates.js';
import {PERSONAS} from '../../src/data/personas.js';
export function auditHistoricalDates(events=HISTORICAL_EVENTS){
 const ids=new Set(),people=new Set(PERSONAS.map(p=>p.id)),errors=[];
 for(const event of events){
  if(ids.has(event.id))errors.push(`${event.id}: identificador duplicado`);ids.add(event.id);
  if(!validHistoricalEvent(event))errors.push(`${event.id}: fecha, calendario, extremos o fuente incompletos`);
  if(event.personas?.some(id=>!people.has(id))||!people.has(event.destino?.id))errors.push(`${event.id}: destino sin ficha`);
 }
 return errors;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const errors=auditHistoricalDates();console.log(`${HISTORICAL_EVENTS.length} acontecimientos fechados; ${errors.length} errores.`);for(const e of errors)console.error(e);if(errors.length)process.exitCode=1;}
