// 8.8.0 · References of the bishops of Utrecht and their families.
import PEOPLE from './v880/people.json' with {type:'json'};
const sources=new Map();
for(const [id,record] of Object.entries(PEOPLE))for(const ref of record.refs){
  const entry=sources.get(ref.url)||{titulo:ref.titulo,url:ref.url,grupo:'Obispos de Utrecht',personas:[],territorios:[]};
  if(!entry.personas.includes(id))entry.personas.push(id);
  sources.set(ref.url,entry);
}
export const SOURCES_880=[...sources.values()];
