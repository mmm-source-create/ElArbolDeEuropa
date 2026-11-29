import PEOPLE from './v6311/people.json' with {type:'json'};
import HOUSES from './v6311/houses.json' with {type:'json'};
const sources=new Map();
for(const [id,r] of Object.entries(PEOPLE))for(const ref of r.refs){
 const old=sources.get(ref.url)||{...ref,grupo:'Lorena e Italia',personas:[],territorios:[]};old.personas.push(id);sources.set(ref.url,old);
}
for(const r of Object.values(HOUSES))for(const url of r.refs){const old=sources.get(url)||{titulo:'Historia de '+r.name,url,grupo:'Lorena e Italia',personas:[],territorios:[]};old.territorios=[...new Set([...old.territorios,...r.territories])];sources.set(url,old);}
sources.set('https://www.encyclopediaofukraine.com/display.asp?linkpath=pagesGAGalicia6VolhyniaPrincipalityof.htm',{titulo:'Canadian Institute of Ukrainian Studies · Galicia-Volhynia, Principality of',url:'https://www.encyclopediaofukraine.com/display.asp?linkpath=pagesGAGalicia6VolhyniaPrincipalityof.htm',grupo:'Europa oriental',personas:[],territorios:['Galicia-Volinia']});
export const SOURCES_6311=[...sources.values()];
