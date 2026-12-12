import PEOPLE from './v830/people.json' with {type:'json'};
const sources=new Map();
for(const [id,p] of Object.entries(PEOPLE))for(const ref of p.refs){const s=sources.get(ref.url)||{...ref,grupo:'Casas y filiaciones',personas:[],territorios:[]};s.personas.push(id);sources.set(ref.url,s);}
export const SOURCES_830=[...sources.values(),{titulo:'Steen Clemmensen · William Jenyns’ Ordinary, Armagnac and Bohun arms',url:'https://www.armorial.dk/english/WJO_PreEd.pdf',grupo:'Heráldica',personas:[],territorios:[]}];
