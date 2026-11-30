import {V642_RECORDS} from './v642/people.js';
import TERMS from '../data/pontificates642.json' with {type:'json'};
const refs=new Map();
const add=(id,ref)=>{const r=refs.get(ref.url)||{titulo:ref.titulo||ref.title,url:ref.url,grupo:'Pontificado y Cisma de Occidente',personas:[],territorios:['Estados Pontificios']};if(!r.personas.includes(id))r.personas.push(id);refs.set(ref.url,r);};
for(const [id,r]of Object.entries(V642_RECORDS))for(const ref of r.refs)add(id,ref);
for(const [id,t]of Object.entries(TERMS))for(const ref of t.fuentes)add(id,ref);
export const SOURCES_642=[...refs.values()];
