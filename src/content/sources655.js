// 6.5.5 · References of the new rulers of Desmond, Hesse, Courland, Toulouse and Egypt.
import REFS from './v655/sources.json' with {type:'json'};
import PEOPLE from './v655/people.json' with {type:'json'};
import {RELEASE_655_REVIEWS} from '../evidence/release655Reviews.js';
const byUrl=Object.fromEntries(Object.values(REFS).map(r=>[r.url,r]));
const sources=new Map();
const add=(ref,id)=>{const known=byUrl[ref.url];const old=sources.get(ref.url)||{titulo:known?.titulo||ref.titulo||ref.title,url:ref.url,grupo:'Casas y filiaciones',personas:[],territorios:[...(known?.territorios||[])]};if(id&&!old.personas.includes(id))old.personas.push(id);sources.set(ref.url,old);};
for(const [id,r] of Object.entries(PEOPLE))for(const ref of r.refs)add(ref,id);
for(const [claim,review] of Object.entries(RELEASE_655_REVIEWS))for(const ref of review.sources)add(ref,claim.split(':')[1]);
export const SOURCES_655=[...sources.values()];
