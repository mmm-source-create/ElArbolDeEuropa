// 7.11.0 · References of the Habsburg expansion, from the Deutsche Biographie.
import PEOPLE from './v7110/people.json' with {type:'json'};
import {RELEASE_7110_REVIEWS} from '../evidence/release7110Reviews.js';
const sources=new Map();
const add=(id,ref)=>{const entry=sources.get(ref.url)||{titulo:ref.titulo,url:ref.url,grupo:'Casa de Habsburgo (7.11.0)',personas:[],territorios:[]};if(!entry.personas.includes(id))entry.personas.push(id);sources.set(ref.url,entry);};
for(const [id,record] of Object.entries(PEOPLE))for(const ref of record.refs)add(id,ref);
for(const [key,review] of Object.entries(RELEASE_7110_REVIEWS))for(const source of review.sources)add(key.split(':')[1],{titulo:source.title,url:source.url});
export const SOURCES_7110=[...sources.values()];
