import PEOPLE from './v7100/people.json' with {type:'json'};
const sources=new Map();
for(const [id,p] of Object.entries(PEOPLE))for(const ref of p.refs){const s=sources.get(ref.url)||{...ref,grupo:'Oldenburg / Luxembourg',personas:[],territorios:[]};s.personas.push(id);sources.set(ref.url,s);}
export const SOURCES_7100=[...sources.values()];
