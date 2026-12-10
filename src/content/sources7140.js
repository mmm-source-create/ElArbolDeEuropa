// 7.14.0 · References of the third batch of reference biographies.
import PEOPLE from './v7140/people.json' with {type:'json'};
const sources=new Map();
for(const [id,record] of Object.entries(PEOPLE))for(const ref of record.refs){
  const entry=sources.get(ref.url)||{titulo:ref.titulo,url:ref.url,grupo:'Biografías de referencia',personas:[],territorios:[]};
  if(!entry.personas.includes(id))entry.personas.push(id);
  sources.set(ref.url,entry);
}
export const SOURCES_7140=[...sources.values()];
