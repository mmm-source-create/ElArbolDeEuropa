// 7.18.0 · References of the rulers of Lippe and Schaumburg-Lippe.
import PEOPLE from './v7180/people.json' with {type:'json'};
const sources=new Map();
for(const [id,record] of Object.entries(PEOPLE))for(const ref of record.refs){
  const entry=sources.get(ref.url)||{titulo:ref.titulo,url:ref.url,grupo:'Gobernantes de la Confederación del Rin (7.18.0)',personas:[],territorios:[]};
  if(!entry.personas.includes(id))entry.personas.push(id);
  sources.set(ref.url,entry);
}
export const SOURCES_7180=[...sources.values()];
