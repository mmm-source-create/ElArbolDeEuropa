import {PAPAL_TERMS, papalBranch} from './papalTerms642.js';
import {historicalDay} from '../time/historicalDates.js';
// Institutional order, independent of birth dates, families and territorial control.
// Vatican: https://www.vatican.va/content/vatican/en/holy-father.html (176–251).
export const PAPAL_SUCCESSION = Object.freeze(`
PAPA_INOCENCIO3 PAPA_HONORIO3 PAPA_GREGORIO9 PAPA_CELESTINO4
PAPA_INOCENCIO4 PAPA_ALEJANDRO4 PAPA_URBANO4 PAPA_CLEMENTE4 GREG10
PAPA_INOCENCIO5 PAPA_ADRIANO5 PAPA_JUAN21 PAPA_NICOLAS3 PAPA_MARTIN4
PAPA_HONORIO4 PAPA_NICOLAS4 PAPA_CELESTINO5 PAPA_BONIFACIO8 PAPA_BENEDICTO11
PAPA_CLEMENTE5 PAPA_JUAN22 PAPA_BENEDICTO12 PAPA_CLEMENTE6 PAPA_INOCENCIO6
PAPA_URBANO5 PAPA_GREGORIO11 PAPA_URBANO6 PAPA_BONIFACIO9 PAPA_INOCENCIO7
PAPA_GREGORIO12 PAPA_MARTIN5 PAPA_EUGENIO4 PAPA_NICOLAS5 ALFONSOBORJA
PAPA_PIO2 PAPA_PAULO2 PAPA_SIXTO4 PAPA_INOCENCIO8 RODRIGOBORJA PAPA_PIO3
PAPA_JULIO2 PAPA_LEON10 PAPA_ADRIANO6 PAPA_CLEMENTE7 PAPA_PAULO3 PAPA_JULIO3
PAPA_MARCELO2 PAPA_PAULO4 PAPA_PIO4 PAPA_PIO5 PAPA_GREGORIO13 PAPA_SIXTO5
PAPA_URBANO7 PAPA_GREGORIO14 PAPA_INOCENCIO9 PAPA_CLEMENTE8 PAPA_LEON11
PAPA_PAULO5 PAPA_GREGORIO15 PAPA_URBANO8 PAPA_INOCENCIO10 PAPA_ALEJANDRO7
PAPA_CLEMENTE9 PAPA_CLEMENTE10 PAPA_INOCENCIO11 PAPA_ALEJANDRO8 PAPA_INOCENCIO12
PAPA_CLEMENTE11 PAPA_INOCENCIO13 PAPA_BENEDICTO13 PAPA_CLEMENTE12 PAPA_BENEDICTO14
PAPA_CLEMENTE13 PAPA_CLEMENTE14 PAPA_PIO6 PAPA_PIO7`.trim().split(/\s+/));
export const PAPAL_CLAIMANTS = Object.freeze(['ANTIPAPA_CLEMENTE7','ANTIPAPA_BENEDICTO13','ANTIPAPA_ALEJANDRO5','ANTIPAPA_JUAN23','AMEDEO8SAB']);
export const PAPAL_RANK = new Map([...PAPAL_SUCCESSION,...PAPAL_CLAIMANTS].sort((a,b)=>PAPAL_TERMS[a].inicio.valor.localeCompare(PAPAL_TERMS[b].inicio.valor)).map((id,index)=>[id,index]));
export const PAPAL_COMPACT_HEIGHT = 48;
export const PAPAL_COLUMN = '\u0000papal-succession';

// Retain each existing couple component and every parent/child constraint.
// A succession may stay in one logical generation: its cards stack inside it.
export function alignPapalGenerations(people, gen, partners) {
  const unitOf = new Map(), units = [];
  const byId = new Map(people.map(p => [p.id, p]));
  for (const person of people) {
    if (unitOf.has(person.id)) continue;
    const members = [person.id], index = units.length;
    unitOf.set(person.id, index);
    for (let i = 0; i < members.length; i++) for (const id of partners(byId.get(members[i]))) {
      if (byId.has(id) && !unitOf.has(id) && gen[id] === gen[members[i]]) {
        unitOf.set(id, index); members.push(id);
      }
    }
    units.push(members);
  }
  const levels = units.map(ids => Math.max(...ids.map(id => gen[id])));
  const edges = people.flatMap(p => [p.padre, p.madre].filter(id => unitOf.has(id))
    .map(id => [unitOf.get(id), unitOf.get(p.id), 1]));
  const visible = PAPAL_SUCCESSION.filter(id => unitOf.has(id));
  visible.slice(1).forEach((id, i) => edges.push([unitOf.get(visible[i]), unitOf.get(id), 0]));
  for (const [id,anchor] of [['ANTIPAPA_CLEMENTE7','PAPA_URBANO6'],['ANTIPAPA_BENEDICTO13','PAPA_BONIFACIO9'],['ANTIPAPA_ALEJANDRO5','PAPA_GREGORIO12'],['ANTIPAPA_JUAN23','PAPA_GREGORIO12'],['AMEDEO8SAB','PAPA_EUGENIO4']]) {
    if(unitOf.has(id)&&unitOf.has(anchor))edges.push([unitOf.get(anchor),unitOf.get(id),0]);
  }
  // Bounded relaxation also protects custom selections from cyclic data.
  for (let pass = 0; pass <= units.length; pass++) {
    let changed = false;
    for (const [a, b, gap] of edges) if (levels[b] < levels[a] + gap) {
      levels[b] = levels[a] + gap; changed = true;
    }
    if (!changed) {
      units.forEach((ids, i) => ids.forEach(id => { gen[id] = levels[i]; }));
      return;
    }
  }
  // Keep the valid genealogical layout if incompatible institutional constraints occur.
}

// Calendar gaps are separate from genealogical generation distances.
export function vacancyBetween(from,to) {
  const i=PAPAL_SUCCESSION.indexOf(from);
  if(i<0||PAPAL_SUCCESSION[i+1]!==to)return null;
  const a=PAPAL_TERMS[from].fin,b=PAPAL_TERMS[to].inicio;
  const days=historicalDay(b)-historicalDay(a);
  return days>=180?{from,to,inicio:a,fin:b,days,romanOnly:from==='PAPA_GREGORIO12'}:null;
}
export function stackPapalBlueprints(blueprints, gap, {compact=true}={}) {
  const papal=blueprints.filter(u=>u.ids.some(id=>PAPAL_RANK.has(id)));
  if(!papal.length)return blueprints;
  const pope=u=>u.ids.find(id=>PAPAL_RANK.has(id));
  const anchor=u=>{const b=u.boxes.find(b=>PAPAL_RANK.has(b.id));return b.x+b.w/2;};
  const ordered=papal.slice().sort((a,b)=>PAPAL_RANK.get(pope(a))-PAPAL_RANK.get(pope(b)));
  const left=Math.max(...papal.map(anchor));
  const laneStep=560;
  const lane=id=>({rome:0,avignon:1,pisa:2,basel:1})[papalBranch(id)];
  const primary=ordered.filter(u=>papalBranch(pope(u))==='rome');
  const placed=new Map(),bottoms=new Map();let previous=null;
  const unitHeight=u=>compact&&u.boxes.length===1?PAPAL_COMPACT_HEIGHT:u.height;
  for(const u of primary){
    const id=pope(u),vacancy=previous&&vacancyBetween(previous,id);
    const y=(bottoms.get(0)||0)+(previous?(vacancy?54:compact?14:gap):0);
    placed.set(u,y);bottoms.set(0,y+unitHeight(u));previous=id;
  }
  const dateY=id=>{
    const date=PAPAL_TERMS[id].inicio.valor;
    const before=primary.filter(u=>PAPAL_TERMS[pope(u)].inicio.valor<=date).at(-1);
    return before?placed.get(before):0;
  };
  for(const u of ordered.filter(u=>papalBranch(pope(u))!=='rome')){
    const n=lane(pope(u)),y=Math.max(dateY(pope(u)),bottoms.get(n)||0);
    placed.set(u,y);bottoms.set(n,y+unitHeight(u)+(compact?14:gap));
  }
  const merged={ids:[],boxes:[],contacts:{},width:0,height:0,papalAnchor:left};
  for(const u of ordered){
    const id=pope(u),dx=left-anchor(u)+lane(id)*laneStep,dy=placed.get(u);
    merged.ids.push(...u.ids);
    merged.boxes.push(...u.boxes.map(b=>({...b,x:b.x+dx,y:b.y+dy,h:compact&&PAPAL_RANK.has(b.id)?PAPAL_COMPACT_HEIGHT:b.h,papalCompact:compact&&PAPAL_RANK.has(b.id)})));
    for(const [key,c]of Object.entries(u.contacts||{}))merged.contacts[key]={...c,points:c.points.map(([x,y])=>[x+dx,y+dy])};
    merged.height=Math.max(merged.height,dy+unitHeight(u));merged.width=Math.max(merged.width,dx+u.width);
  }
  return [...blueprints.filter(u=>!papal.includes(u)),merged];
}
export const PAPAL_BRANCH_EDGES=Object.freeze([
 ['PAPA_GREGORIO11','ANTIPAPA_CLEMENTE7','split'],
 ['ANTIPAPA_CLEMENTE7','ANTIPAPA_BENEDICTO13','succession'],
 ['PAPA_GREGORIO12','ANTIPAPA_ALEJANDRO5','split'],
 ['ANTIPAPA_BENEDICTO13','ANTIPAPA_ALEJANDRO5','council'],
 ['ANTIPAPA_ALEJANDRO5','ANTIPAPA_JUAN23','succession'],
 ['ANTIPAPA_JUAN23','PAPA_MARTIN5','council'],
 ['ANTIPAPA_BENEDICTO13','PAPA_MARTIN5','deposition'],
 ['PAPA_EUGENIO4','AMEDEO8SAB','split'],
 ['AMEDEO8SAB','PAPA_NICOLAS5','reconciliation'],
]);
export function papalSuccessionPaths(positions) {
  const edges=[...PAPAL_SUCCESSION.slice(1).map((to,i)=>[PAPAL_SUCCESSION[i],to,'roman']),...PAPAL_BRANCH_EDGES];
  return edges.flatMap(([from,to,kind],i)=>{
    const a=positions[from],b=positions[to];if(!a||!b)return [];
    const ax=a.x+a.w/2,bx=b.x+b.w/2;
    const d=Math.abs(ax-bx)<1 ? `M ${ax} ${a.y+a.h} L ${bx} ${b.y}`
      :ax<bx?`M ${a.x+a.w} ${a.y+a.h/2} L ${b.x-24-(i%3)*8} ${a.y+a.h/2} L ${b.x-24-(i%3)*8} ${b.y+b.h/2} L ${b.x} ${b.y+b.h/2}`
      :`M ${a.x} ${a.y+a.h/2} L ${a.x-24-(i%3)*8} ${a.y+a.h/2} L ${a.x-24-(i%3)*8} ${b.y+b.h/2} L ${b.x+b.w} ${b.y+b.h/2}`;
    return [{from,to,kind,d}];
  });
}
export function papalVacancyMarkers(positions){
  return PAPAL_SUCCESSION.slice(1).flatMap((to,i)=>{
    const from=PAPAL_SUCCESSION[i],vacancy=vacancyBetween(from,to),a=positions[from],b=positions[to];
    if(!vacancy||!a||!b||b.y-a.y-a.h<40)return [];
    return [{...vacancy,x:a.x,y:(a.y+a.h+b.y)/2-16,w:a.w,h:32}];
  });
}
