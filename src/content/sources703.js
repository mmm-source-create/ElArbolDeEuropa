// 7.0.3 · References of the rulers new to the tree.
import PEOPLE from './v703/people.json' with {type:'json'};
import {GOVERNMENT_SOURCES_703} from '../evidence/governments703.js';
const sources=new Map(GOVERNMENT_SOURCES_703.map(source=>[source.url,{...source,personas:[...source.personas],territorios:[...source.territorios]}]));
for(const [id,record] of Object.entries(PEOPLE))for(const ref of record.refs){
  const entry=sources.get(ref.url)||{titulo:ref.titulo,url:ref.url,grupo:'Casas y filiaciones',personas:[],territorios:[]};
  if(!entry.personas.includes(id))entry.personas.push(id);
  sources.set(ref.url,entry);
}
export const SOURCES_703=[...sources.values()];
