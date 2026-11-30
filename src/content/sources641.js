// 6.4.1 · Each reference of the new doges and margraves is registered once with every person it supports.
import PEOPLE from './v641/people.json' with {type:'json'};
const sources=new Map();
for(const [id,r] of Object.entries(PEOPLE))for(const ref of r.refs){
 const group=r.role==='Doge of Venice'?'Dogos de Venecia':'Margraves de Brandeburgo';
 const old=sources.get(ref.url)||{...ref,grupo:group,personas:[],territorios:[]};old.personas.push(id);sources.set(ref.url,old);
}
export const SOURCES_641=[...sources.values()];
