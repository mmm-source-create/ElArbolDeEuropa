// 6.4.1 · Each reference of the new doges and margraves is registered once with every person it supports.
import PEOPLE from './v641/people.json' with {type:'json'};
import {RELEASE_641_REVIEWS} from '../evidence/release641Reviews.js';
const sources=new Map();
for(const [id,r] of Object.entries(PEOPLE))for(const ref of r.refs){
 const group=r.role==='Doge of Venice'?'Dogos de Venecia':'Margraves de Brandeburgo';
 const old=sources.get(ref.url)||{...ref,grupo:group,personas:[],territorios:[]};old.personas.push(id);sources.set(ref.url,old);
}
for(const [claim,review] of Object.entries(RELEASE_641_REVIEWS))for(const ref of review.sources){
 const id=claim.split(':')[1];
 const old=sources.get(ref.url)||{titulo:ref.title,url:ref.url,grupo:'Margraves de Brandeburgo',personas:[],territorios:[]};
 if(!old.personas.includes(id))old.personas.push(id);
 if(claim.includes(':government:Brandeburgo:')&&!old.territorios.includes('Brandeburgo'))old.territorios.push('Brandeburgo');
 sources.set(ref.url,old);
}
export const SOURCES_641=[...sources.values()];
