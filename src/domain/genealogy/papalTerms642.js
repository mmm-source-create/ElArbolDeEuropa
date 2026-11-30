import ROMAN_TERMS from '../../data/pontificates642.json' with {type:'json'};
import {historicalDate} from '../time/historicalDates.js';
const term=(start,end,branch)=>({inicio:historicalDate(start,'juliano'),fin:historicalDate(end,'juliano'),branch});
export const PAPAL_TERMS={...ROMAN_TERMS,
 ANTIPAPA_CLEMENTE7:term('1378-09-20','1394-09-16','avignon'),
 ANTIPAPA_BENEDICTO13:{...term('1394-09-28','1423-05-23','avignon'),deposed:'1417-07-26'},
 ANTIPAPA_ALEJANDRO5:term('1409-06-26','1410-05-03','pisa'),
 ANTIPAPA_JUAN23:term('1410-05-17','1415-05-29','pisa'),
 AMEDEO8SAB:term('1439-11-05','1449-04-07','basel'),
};
PAPAL_TERMS.ANTIPAPA_BENEDICTO13.fin.certeza='discutida';
PAPAL_TERMS.ANTIPAPA_BENEDICTO13.fin.alternativas=[historicalDate('1422-11-29','juliano')];
export const PAPAL_BRANCHES={avignon:{es:'Obediencia de Aviñón',en:'Avignon obedience'},pisa:{es:'Obediencia de Pisa',en:'Pisan obedience'},basel:{es:'Concilio de Basilea',en:'Council of Basel'}};
export const papalBranch=id=>PAPAL_TERMS[id]?.branch||'rome';
export function pontificateYears(id){const t=PAPAL_TERMS[id];return t?`${t.inicio.valor.slice(0,4)}–${t.fin.valor.slice(0,4)}`:'';}
