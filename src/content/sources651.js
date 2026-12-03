// 6.5.1 · References of Henry VI, registered once with every person they support. They are personal, not territorial.
import PEOPLE from './v651/people.json' with {type:'json'};
import {RELEASE_651_REVIEWS} from '../evidence/release651Reviews.js';
const sources=new Map();
const add=(ref,id)=>{const old=sources.get(ref.url)||{titulo:ref.titulo||ref.title,url:ref.url,grupo:'Casa de Hohenstaufen',personas:[],territorios:[]};if(id&&!old.personas.includes(id))old.personas.push(id);sources.set(ref.url,old);};
for(const [id,r] of Object.entries(PEOPLE))for(const ref of r.refs)add(ref,id);
for(const [claim,review] of Object.entries(RELEASE_651_REVIEWS))for(const ref of review.sources)add(ref,claim.split(':')[1]);
export const SOURCES_651=[...sources.values()];
