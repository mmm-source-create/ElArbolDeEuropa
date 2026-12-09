// 7.5.2 · References of the Colleoni family.
import PEOPLE from './v752/people.json' with {type:'json'};
const sources=new Map();
for(const [id,record] of Object.entries(PEOPLE))for(const ref of record.refs){
  const entry=sources.get(ref.url)||{titulo:ref.titulo,url:ref.url,grupo:'Casa Colleoni',personas:[],territorios:[]};
  if(!entry.personas.includes(id))entry.personas.push(id);
  sources.set(ref.url,entry);
}
export const SOURCES_752=[...sources.values()];
