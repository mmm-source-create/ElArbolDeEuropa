// 6.5.2 · References of Constance I of Sicily. They are personal, not territorial.
import PEOPLE from './v652/people.json' with {type:'json'};
import {RELEASE_652_REVIEWS} from '../evidence/release652Reviews.js';
const sources=new Map();
const add=(ref,id)=>{const old=sources.get(ref.url)||{titulo:ref.titulo||ref.title,url:ref.url,grupo:'Casa de Hauteville',personas:[],territorios:[]};if(id&&!old.personas.includes(id))old.personas.push(id);sources.set(ref.url,old);};
for(const [id,r] of Object.entries(PEOPLE))for(const ref of r.refs)add(ref,id);
for(const [claim,review] of Object.entries(RELEASE_652_REVIEWS))for(const ref of review.sources)add(ref,claim.split(':')[1]);
export const SOURCES_652=[...sources.values()];
