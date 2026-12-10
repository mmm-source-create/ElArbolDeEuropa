// 7.11.1 · References of the extended Habsburg biographies, from the Deutsche Biographie.
import PEOPLE from './v7111/people.json' with {type:'json'};
const sources=new Map();
for(const [id,record] of Object.entries(PEOPLE))for(const ref of record.refs){const entry=sources.get(ref.url)||{titulo:ref.titulo,url:ref.url,grupo:'Casa de Habsburgo (7.11.1)',personas:[],territorios:[]};if(!entry.personas.includes(id))entry.personas.push(id);sources.set(ref.url,entry);}
export const SOURCES_7111=[...sources.values()];
