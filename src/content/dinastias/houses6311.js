import HOUSES from '../v6311/houses.json' with {type:'json'};
import {slugPublico} from '../../domain/people/personLabels.js';
export const HOUSES_6311=Object.fromEntries(Object.entries(HOUSES).map(([key,r])=>[key,{resumen:r.es[0],origen:r.es[1],trayectoria:r.es[2],legado:r.es[3],territorios:r.territories,protagonistas:r.people,fuentes:r.refs}]));
export const HOUSES_6311_EN=Object.entries(HOUSES).map(([key,r])=>({key,es:slugPublico(key),en:slugPublico(r.name),name:r.name,summary:r.en[0],origin:r.en[1],history:r.en[2],legacy:r.en[3],houses:{}}));
