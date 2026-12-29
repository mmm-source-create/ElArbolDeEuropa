import {evidenceReady} from '../evidence/evidenceRuntime.js';
import {SWISS_COLLECTIVE, SWISS_CONFEDERATION_COLOR} from './swissConfederation622.js';
import {ORANGE_NASSAU} from './mapColors.js';
import {governmentGroupsAt} from '../domain/government/governmentPresentation.js';
import {civilDate, personaEnDia} from '../domain/time/dayModel.js';
import {isRevolutionaryYear, revolutionaryMosaicOnDay} from './revolutionary/revolutionaryMap.js';
import {vidaEnAnio} from '../domain/time/europeYear.js';
import {vidaEnDia} from '../domain/time/monthChronology.js';
import {REINO_COLOR} from './kingdomMaps.js';
import {isNapoleonicYear, napoleonicMosaicAt, napoleonicMosaicOnDay} from './napoleonic/napoleonicMap.js';
import {reviewedEuropeMosaicAt} from './reviewedEuropeMosaic.js';
export {OWNED_TERRITORIES, reviewedEuropeMosaicAt} from './reviewedEuropeMosaic.js';

export function governmentTableAt(people,year,collectives=[]) {
 const rows=new Map();
 for(const person of people) for(const group of governmentGroupsAt(person,year,{view:'panorama'})) {
  const key=group.id;
  if(!rows.has(key)) rows.set(key,{id:key,label:group.label,unionParts:group.unionParts||null,color:group.color,governments:[]});
  const existing=rows.get(key).governments.find(g=>g.person.id===person.id);
  if(existing){existing.mandates.push(...group.mandates);existing.kinds=[...new Set([...existing.kinds,group.kind])];}
  else rows.get(key).governments.push({...group,mandates:[...group.mandates],kinds:[group.kind]});
 }
 for(const collective of collectives.filter(c=>c.desde<=year&&year<=c.hasta)) {
  const row=[...rows.values()].find(r=>r.governments.some(g=>g.mandates.some(m=>m.territorio===collective.territorio)));
  const key=row?.id||(collective.territorio==='Provincias Unidas'?'provincias-unidas':collective.territorio);
  if(!rows.has(key))rows.set(key,{id:key,label:collective.territorio,color:collective.territorio==='Provincias Unidas'?ORANGE_NASSAU:REINO_COLOR[collective.territorio]||'#907085',governments:[]});
  (rows.get(key).collectives||= []).push(collective);
 }
 if(year>=1291&&year<=1797)rows.set('confederacion-suiza',{id:'confederacion-suiza',label:'Confederación Suiza',color:SWISS_CONFEDERATION_COLOR,governments:[],collectives:[SWISS_COLLECTIVE]});
 return [...rows.values()].sort((a,b)=>a.label.localeCompare(b.label,'es'));
}

// A transparent editorial selection: current story steps and recorded events,
// filtered by documentary life or an effective government in the chosen year.
// 7.0.2: with a day (monthly view), the governments shown are those in force on that day.
// 7.0.6: in a month, `day` is its last day: a person must be alive then, and the people of the
// month's dated items (monthItems, from sucesosEnMes) come first, with that item as their reason.
export function protagonistsAt(people,year,stories=[],events=[],day=null,monthItems=[]) {
 const byId=new Map(people.map(p=>[p.id,p])), candidates=new Map();
 const alive=person=>Number.isInteger(day)?vidaEnDia(person,day,year):vidaEnAnio(person,year);
 const add=(id,reason,story=null)=>{
  const person=byId.get(id);if(!person||!alive(person))return;
  if(!candidates.has(id))candidates.set(id,{person,reasons:new Set(),stories:new Map(),score:0});
  const entry=candidates.get(id);entry.reasons.add(reason);entry.score++;
  if(story)entry.stories.set(story.id,story);
 };
 for(const item of monthItems) {
  const ids=item.persona?[item.persona.id]:(item.evento?.personas||[]);
  // A death in the month: the person was alive when it happened, not at the end of the month.
  for(const id of ids){const person=byId.get(id);if(!person)continue;
   if(!candidates.has(id))candidates.set(id,{person,reasons:new Set(),stories:new Map(),score:0});
   const entry=candidates.get(id);entry.reasons.add(item.reason);entry.score+=3;}
 }
 for(const story of stories) {
  if(story.disponible===false)continue;
  const steps=(story.pasos||[]).filter(s=>Number.isInteger(s.anio)).toSorted((a,b)=>a.anio-b.anio);
  if(!steps.length||year<steps[0].anio||year>steps.at(-1).anio)continue;
  const active=steps.findLast(s=>s.anio<=year);
  for(const id of new Set([active.persona,...(active.personas||[])].filter(Boolean)))add(id,active.titulo||story.titulo,story);
 }
 for(const event of events) for(const id of event.personas||[])add(id,event.titulo);
 // Fill a sparse editorial year with named sovereigns already recorded in the
 // Atlas. The card states its government-based reason instead of a story link.
 if(candidates.size<8) {
  const rulers=people.filter(p=>!candidates.has(p.id)&&alive(p)).map(person=>({person,groups:governmentGroupsAt(personaEnDia(person,day),year,{view:'panorama'}).filter(g=>g.kind==='sovereign')}))
   .filter(e=>e.groups.length&&/\b(rey|reina|emperador|emperatriz|sult[aá]n|zar|papa)\b/i.test(e.person.titulo||''))
   .sort((a,b)=>b.groups.length-a.groups.length||a.person.nombre.localeCompare(b.person.nombre,'es'));
  for(const {person,groups} of rulers.slice(0,8-candidates.size)){add(person.id,`Gobierno registrado: ${groups.map(g=>g.label).join(' · ')}`);candidates.get(person.id).score=0;}
 }
 return [...candidates.values()].sort((a,b)=>b.score-a.score||a.person.nombre.localeCompare(b.person.nombre,'es'))
  .map(e=>({...e,reasons:[...e.reasons],stories:[...e.stories.values()]}));
}

// Keep the laboratory's researched geometry and precedence exactly intact.
// Only a dated, matching mandate can give its political group a shared color.
// 6.10.0: 1801–1815 starts from the reviewed map of 1800 and changes only by
// dated transfers (cartography/napoleonic).
export function europeMosaicAt(data,year,people) {
 if(isNapoleonicYear(year))return napoleonicMosaicAt(data,year);
 return reviewedEuropeMosaicAt(data,year,people);
}

// 6.11.0: the panorama of a civil day number. Up to 1800 the map is known by
// years and shows each year on its 31 December; 1801–1815 change on the day
// of each dated transfer.
export function europeMosaicOnDay(data,day,people) {
 const date=civilDate(day),year=Number(date.slice(0,4));
 if(isNapoleonicYear(year))return napoleonicMosaicOnDay(data,day);
 if(date.endsWith('-12-31'))return europeMosaicAt(data,year,people);
 // 7.16.1: in 1789–1800 a day mixes the two annual maps by the dated changes of the year.
 if(isRevolutionaryYear(year))return revolutionaryMosaicOnDay(annualMosaics(data,people),day,people);
 return europeMosaicAt(data,year-1,people);
}

// 7.16.1: the annual panoramas of 1788–1800, computed once per map data and people.
const annualMemo=new WeakMap(),annualMemoWithoutEvidence=new WeakMap();
export function annualMosaics(data,people) {
 // 9.3: panoramas computed before the evidence arrived lack its sources; keep them apart.
 const memo=evidenceReady()?annualMemo:annualMemoWithoutEvidence;
 let byPeople=memo.get(data);
 if(!byPeople)memo.set(data,byPeople=new WeakMap());
 let at=byPeople.get(people);
 if(!at){const cache=new Map();at=year=>{if(!cache.has(year))cache.set(year,europeMosaicAt(data,year,people));return cache.get(year);};byPeople.set(people,at);}
 return at;
}
