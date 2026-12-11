// 7.17.0 · References of the Napoleonic rulers Dalberg, Berthier and Talleyrand.
import PEOPLE from './v7170/people.json' with {type:'json'};
const sources=new Map();
for(const [id,record] of Object.entries(PEOPLE))for(const ref of record.refs){
  const entry=sources.get(ref.url)||{titulo:ref.titulo,url:ref.url,grupo:'Gobernantes napoleónicos (7.17.0)',personas:[],territorios:[]};
  if(!entry.personas.includes(id))entry.personas.push(id);
  sources.set(ref.url,entry);
}
export const SOURCES_7170=[...sources.values()];
