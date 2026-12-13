// 8.6.0 · References of the house of Cilli.
import PEOPLE from './v860/people.json' with {type:'json'};
const sources=new Map();
for(const [id,p] of Object.entries(PEOPLE))for(const ref of p.refs){const s=sources.get(ref.url)||{...ref,grupo:'Casas y filiaciones',personas:[],territorios:[]};if(!s.personas.includes(id))s.personas.push(id);sources.set(ref.url,s);}
if(!sources.has('https://www.deutsche-biographie.de/gnd119334224.html'))sources.set('https://www.deutsche-biographie.de/gnd119334224.html',{titulo:'Heinz Quirin · Barbara von Cilly · Neue Deutsche Biographie 1 (1953)',url:'https://www.deutsche-biographie.de/gnd119334224.html',grupo:'Casas y filiaciones',personas:['BARBCEL'],territorios:[]});
export const SOURCES_860=[...sources.values()];
