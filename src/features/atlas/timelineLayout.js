import {EUROPE_REGIONS} from '../../domain/time/europeTimeline.js';
import {gobiernoEfectivo} from '../../domain/government/effectiveGovernment.js';
import {gobiernosDe,territoriosDe} from '../../domain/genealogy/personAccessors.js';
import {territorioCoincideConFiltro} from '../../domain/filters/territoryFilters.js';
import {REINO_COLOR} from '../../cartography/kingdomMaps.js';
import {groupedGovernmentIntervals} from '../../domain/government/governmentPresentation.js';
import {anioInicioPersona,anioFinPersona,TL_MIN,inicioEvento,finEvento,nivelTimelineEvento} from './timelineUtils.js';

export const EVENT_CATEGORIES={guerra:['Guerras','#c15e4a'],religion:['Religión','#9073ad'],politica:['Política y tratados','#438f95'],dinastia:['Dinastías','#b28a46'],cultura:['Cultura','#6c936b'],crisis:['Crisis','#b67d53'],sociedad:['Sociedad','#b67d53']};
export const timelineX=(year,scale)=>(year-TL_MIN)*scale;
export function timelineYearAt(x,scale,min,max){return Math.max(min,Math.min(max,Math.round(min+x/scale)));}
const intervals=new WeakMap();
// How many territories a person ruled: enough to guess the height of a lane, which is measured once it is drawn.
const rules=new WeakMap();
function ruledTerritories(person){if(!rules.has(person))rules.set(person,new Set(gobiernosDe(person).filter(g=>gobiernoEfectivo(g)).map(g=>g.territorio)).size);return rules.get(person);}
export function timelineGovernments(person){if(!intervals.has(person))intervals.set(person,groupedGovernmentIntervals(person));return intervals.get(person);}

const regions=new WeakMap();
function regionOf(person){if(!regions.has(person))regions.set(person,EUROPE_REGIONS.find(([,roots])=>territoriosDe(person).some(t=>roots.some(root=>territorioCoincideConFiltro(t,root)))));return regions.get(person);}

// Pack entire labels as well as dated lifespans. Names never collide even
// when a brief lifespan is narrower than its label at the current scale.
export function buildTimelineRows(people,scale) {
 const groups=new Map();
 for(const person of people){
  const region=regionOf(person);
  const label=region?.[0]||'Otras trayectorias';
  if(!groups.has(label))groups.set(label,{color:REINO_COLOR[region?.[1][0]]||'#9073ad',people:[]});
  const from=anioInicioPersona(person),through=anioFinPersona(person);
  const start=Number.isFinite(from)?timelineX(from,scale):12;
  const width=Number.isFinite(through)&&Number.isFinite(from)?Math.max(2,(through-from)*scale):0;
  groups.get(label).people.push({person,from,through,start,width,end:start+Math.max(width,Math.min(340,person.nombre.length*7+95))});
 }
 const rows=[];
 const order=[...EUROPE_REGIONS.map(([label])=>label),'Otras trayectorias'];
 for(const label of order){const group=groups.get(label);if(!group)continue;
  rows.push({key:'group:'+label,kind:'group',label,color:group.color,count:group.people.length,estimatedSize:30});
  const lanes=[];
  for(const entry of group.people.toSorted((a,b)=>a.start-b.start||a.person.id.localeCompare(b.person.id))){let lane=lanes.find(l=>l.end+14<=entry.start);if(!lane){lane={people:[],end:0};lanes.push(lane);}lane.people.push(entry);lane.end=entry.end;}
  lanes.forEach((lane,i)=>rows.push({key:`lane:${label}:${i}`,kind:'people',color:group.color,people:lane.people,
   estimatedSize:Math.max(64,...lane.people.map(({person})=>38+ruledTerritories(person)*7))}));
 }
 return rows;
}
// The events share one band of fixed height. Those lasting long enough to be seen are bars; the rest,
// dots, and dots that would touch become one with their number. A title is written only where it fits,
// the main events first; the others are read by pointing at their dot or opening it.
export const EVENT_GAP=20,EVENT_GAP_TOUCH=36,EVENT_PERIOD_WIDTH=64;
const EVENT_RANK=['principal','secundario','historia'];
export function layoutTimelineEvents(events,scale,{rows=2,title=event=>event.titulo,gap=EVENT_GAP}={}) {
 const periods=[],ends=[],dots=[];
 for(const event of events.toSorted((a,b)=>inicioEvento(a)-inicioEvento(b)||a.id.localeCompare(b.id))){
  const x=timelineX(inicioEvento(event),scale),width=(finEvento(event)-inicioEvento(event))*scale;
  if(width>=EVENT_PERIOD_WIDTH){
   let row=ends.findIndex(end=>end+3<=x);if(row<0)row=ends.length;
   ends[row]=x+width;periods.push({event,x,width,row});
  }else if(dots.length&&x-dots.at(-1).x<gap)dots.at(-1).events.push(event);
  else dots.push({x,events:[event]});
 }
 const rank=event=>EVENT_RANK.indexOf(nivelTimelineEvento(event));
 for(const dot of dots){
  dot.lead=dot.events.reduce((best,event)=>rank(event)<rank(best)?event:best);
  dot.row=null;dot.labelWidth=Math.min(220,title(dot.lead).length*5.8+(dot.events.length>1?26:8));
 }
 const taken=Array.from({length:rows},()=>[]),free=(row,from,to)=>taken[row].every(([a,b])=>to<=a||from>=b);
 for(const dot of dots.toSorted((a,b)=>rank(a.lead)-rank(b.lead)||b.events.length-a.events.length||a.x-b.x)){
  // The stem of a title on the second row goes through the first one.
  for(let row=0;row<rows;row++){
   if(free(row,dot.x-6,dot.x+dot.labelWidth+8)){
    dot.row=row;taken[row].push([dot.x-6,dot.x+dot.labelWidth+8]);
    for(let above=0;above<row;above++)taken[above].push([dot.x-3,dot.x+3]);
    break;
   }
   if(!free(row,dot.x-3,dot.x+3))break;
  }
 }
 return {periods,dots,periodRows:ends.length,titleRows:1+Math.max(-1,...dots.map(dot=>dot.row??-1))};
}
