import HOUSES from '../v645/houses.json' with {type:'json'};
import {slugPublico} from '../../domain/people/personLabels.js';
// English summaries of the houses these pages link to.
const RELATED_EN={'Ivrea-Borgoña':'The branch of the comital House of Burgundy, of Anscarid origin (the House of Ivrea), that reigned in Castile and León from Alfonso VII in 1126 to Peter I in 1369. Another branch ruled the County of Burgundy.','Ivrea-Chalon':'The Anscarid house of Ivrea governed the palatine County of Burgundy through its Chalon branch until Otto IV’s daughters brought it to the French crown.','Molina':'The line of the infante Alfonso of Molina, son of Alfonso IX of León; his daughter María de Molina was Queen of Castile and twice regent.'};
export const HOUSES_645=Object.fromEntries(Object.entries(HOUSES).map(([key,r])=>[key,{resumen:r.es[0],origen:r.es[1],trayectoria:r.es[2],legado:r.es[3],territorios:r.territories,protagonistas:r.people,fuentes:r.refs}]));
export const HOUSES_645_EN=Object.entries(HOUSES).map(([key,r])=>({key,es:slugPublico(key),en:slugPublico(r.name),name:r.name,summary:r.en[0],origin:r.en[1],history:r.en[2],legacy:r.en[3],houses:RELATED_EN}));
