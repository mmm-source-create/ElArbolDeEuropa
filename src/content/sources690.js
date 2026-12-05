// 6.9.0 · References of the rulers of 1801–1815 new to the tree.
import REFS from './v690/sources.json' with {type:'json'};
import PEOPLE from './v690/people.json' with {type:'json'};
import {RELEASE_690_REVIEWS} from '../evidence/release690Reviews.js';
const byUrl=Object.fromEntries(Object.values(REFS).map(r=>[r.url,r]));
const sources=new Map();
const add=(ref,id)=>{const known=byUrl[ref.url];const old=sources.get(ref.url)||{titulo:known?.titulo||ref.titulo||ref.title,url:ref.url,grupo:'Casas y filiaciones',personas:[],territorios:[...(known?.territorios||[])]};if(id&&!old.personas.includes(id))old.personas.push(id);sources.set(ref.url,old);};
for(const [id,r] of Object.entries(PEOPLE))for(const ref of r.refs)add(ref,id);
for(const [claim,review] of Object.entries(RELEASE_690_REVIEWS))for(const ref of review.sources)add(ref,claim.split(':')[1]);
export const SOURCES_690=[...sources.values()];
