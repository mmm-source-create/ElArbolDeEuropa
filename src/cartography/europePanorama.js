import {evidenceReady} from '../evidence/evidenceRuntime.js';
import {relationsOf} from './relations/registry.js';
import {institutionalPolityAt} from './institutionalPolities638.js';
import {swissConfederationAt,SWISS_COLLECTIVE,SWISS_CONFEDERATION_COLOR} from './swissConfederation622.js';
import {COLOR_612} from './paletteReview612.js';
import * as MAP_COLORS from './mapColors.js';
const {harmonizeMapColor}=MAP_COLORS;
import {frenchCrownRelation,englishCrownLayer} from './frenchCrownRelations.js';
import {aragonCrownRelation} from './aragonCrownRelations.js';
import {tributaryLayerRelation,tributaryLayerRelations,relationCoversLocation} from './tributaryRelations.js';
import {ORANGE_NASSAU,ENGLISH_CROWN_COLOR,GREAT_BRITAIN_COLOR,frenchFiefColor,aragonVassalColor,tributaryColor, overlordMarkColor} from './mapColors.js';
import {franceLowCountriesPoliticalKeys} from './regions/franceLowCountriesRoutes.js';
import {governmentGroupsAt} from '../domain/government/governmentPresentation.js';
import {personaEnDia} from '../domain/time/dayModel.js';
import {isRevolutionaryYear,revolutionaryMosaicOnDay} from './revolutionary/revolutionaryMap.js';
import {vidaEnAnio} from '../domain/time/europeYear.js';
import {vidaEnDia} from '../domain/time/monthChronology.js';
import {atlasPoliticalMosaicAt,atlasMosaicPalette} from './atlasMosaic.js';
import {pilotJurisdictionsFor,mapLocationsForGovernment} from './locationMapPilot.js';
import {REINO_COLOR, datedTerritoryColor, idsDeGobiernoEnAño} from './kingdomMaps.js';
const CURATED_COLORS=new Set([...Object.values(REINO_COLOR),...Object.values(MAP_COLORS)].filter(c=>typeof c==='string'&&c.startsWith('#')).map(c=>c.toLowerCase()));
import {territorialIdentity} from './territorialIdentity.js';
import {freeImperialCityColor,awayFromCityPink} from './freeImperialCities.js';
import {pilotImperialFrameFor} from './locationMapPilot.js';
import {isNapoleonicYear,napoleonicMosaicAt,napoleonicMosaicOnDay} from './napoleonic/napoleonicMap.js';
import {civilDate} from '../domain/time/dayModel.js';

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

// 6.4.0: phases named after their owner are rows of the relations registry.
export const OWNED_TERRITORIES=Object.freeze(Object.fromEntries(relationsOf('owner').map(r=>[r.subject,r.from>1106?{owner:r.overlord,from:r.from}:r.overlord])));

const POLITY_GROUPS=new Set(['herencia-borgonona','paises-bajos','monarquia-hispanica-exterior','monarquia-austriaca-exterior','dinamarca-noruega-exterior','austria-interior-exterior']);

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

// The marriage act of 1554 gave Philip II the royal style and left Mary I sole
// sovereign: England and Ireland keep her colour while he shares the title.
const SOLE_QUEENS=new Set(['MARIA1ING']);
const withoutConsortKings=groups=>groups.filter(g=>!g.wives?.some(wife=>SOLE_QUEENS.has(wife)
 &&groups.some(other=>other.personId===wife&&other.territory===g.territory&&other.kind==='sovereign')));

export function reviewedEuropeMosaicAt(data,year,people) {
 const mosaic=atlasPoliticalMosaicAt(data,year,atlasMosaicPalette(data,people),people);
 // 7.9.0: cells of the Empire, where other territories keep out of the free cities' pink.
 const imperialCells=new Set(pilotImperialFrameFor(data,year));
 const routes=new Map();
 for(const person of people) for(const group of governmentGroupsAt(person,year,{view:'panorama'})) {
  if(group.kind!=='sovereign'&&group.kind!=='disputed')continue;
  for(const mandate of group.mandates) {
   const candidate={...group,personId:person.id,collegial:mandate.condicion==='corregente',wives:mandate.condicion==='jure uxoris'?person.conyuges||[]:null,territory:mandate.territorio==='Sicilia'&&year>=1282?'Trinacria':mandate.territorio,from:mandate.desde,through:mandate.hasta,ids:new Set(mapLocationsForGovernment(data,mandate,year,person.id,idsDeGobiernoEnAño(mandate,year,person.id)))};
   const names=pilotJurisdictionsFor(mandate.territorio,year,person.id);
   if(mandate.territorio==='Austria'&&mandate.ambito?.includes('Austria Interior'))
    names.push(...pilotJurisdictionsFor('Austria Interior',year,person.id));
   for(const name of names) {
   if(!routes.has(name))routes.set(name,[]);
   routes.get(name).push(candidate);
   }
  }
 }
 // A reviewed Netherlandish phase may lack an individual lordship title (Cuijk).
 // Its explicit political attribution follows the active Low Countries government,
 // anchored in recorded provincial mandates, rather than an unrelated palette tint.
 const netherlandsAnchors=new Set(['Brabante','Flandes','Henao','Condado de Borgoña']);
 const netherlandsGroups=[...new Map([...routes.values()].flat().filter(g=>g.kind==='sovereign'&&netherlandsAnchors.has(g.territory))
  .map(g=>[`${g.id}|${g.color}`,g])).values()];
 const netherlandsPolity=netherlandsGroups.length===1?netherlandsGroups[0]:null;
 // 6.3.9: a phase named after its owner (Dalmacia veneciana, Lusacia bajo
 // Brandeburgo) belongs to that state even in years when the base records no
 // holder of the phase itself: it takes the owner's colour, never a palette tint.
 const ownerColors=new Map();
 for(const group of [...routes.values()].flat())if(group.kind==='sovereign'){
  if(!ownerColors.has(group.territory))ownerColors.set(group.territory,new Set());
  ownerColors.get(group.territory).add(group.color);
 }
 const ownerColor=identity=>{
  const entry=OWNED_TERRITORIES[identity];
  const owner=typeof entry==='string'?entry:entry&&year>=entry.from?entry.owner:null;
  if(!owner)return null;
  const colors=ownerColors.get(owner);
  return colors?.size===1?[...colors][0]:REINO_COLOR[owner]||null;
 };
 const layers=mosaic.layers.map(layer=>{
  const candidates=(layer.memberNames||[layer.name]).flatMap(n=>routes.get(n)||[]);
  const unique=[...new Map(withoutConsortKings(candidates).map(g=>[`${g.id}|${g.personId}|${g.kind}`,g])).values()];
  const shared=unique.length===1?unique[0]:null;
  const names=layer.memberNames||[layer.name];
  const english=new Set(names.filter(n=>englishCrownLayer(n,year)));
  const crown=new Map(names.map(n=>[n,frenchCrownRelation(n,year)]).filter(([,relation])=>relation));
  const aragon=new Map(names.map(n=>[n,aragonCrownRelation(n,year)]).filter(([,relation])=>relation));
  const tributaryCandidates=new Map(names.map(n=>[n,tributaryLayerRelations(n,year)]));
  const tributary=new Map(names.map(n=>[n,tributaryLayerRelation(n,year)]).filter(([,relation])=>relation));
  // A coalesced identity can mix royal domain, fiefs and Lancastrian phases:
  // the relation is decided for each cell by the phases that contain it.
  let phasesById=null;
  if(english.size||crown.size||aragon.size||tributary.size){
   phasesById=new Map();
   for(const scope of layer.scopes||[{name:layer.name,ids:layer.ids}])for(const id of scope.ids){
    if(!phasesById.has(id))phasesById.set(id,[]);
    phasesById.get(id).push(scope.name);
   }
  }
  const identity=territorialIdentity(layer.name);
  const republic=names.some(n=>franceLowCountriesPoliticalKeys(n,year).includes('Provincias Unidas'));
  const owned=ownerColor(identity);
  const baseColor=owned || (layer.politicalColorGroup ? layer.mosaicColor : datedTerritoryColor(identity,year) || layer.mosaicColor);
  return {...layer,mosaicColor:shared?.color || owned || REINO_COLOR[identity] || layer.mosaicColor,
   crownRelation:aragon.values().next().value||crown.values().next().value||null,english,crown,aragon,tributary,tributaryCandidates,phasesById,republic,politicalLabel:shared?.label || layer.displayName || layer.name,candidates,baseColor,ownerColor:owned};
 });
 const byLocation=new Map();
 for(const layer of layers)for(const id of layer.ids){
  if(!byLocation.has(id))byLocation.set(id,[]);
  const matches=layer.candidates.filter(g=>g.ids.has(id));
  const senior=withoutConsortKings(matches.some(g=>!g.collegial)?matches.filter(g=>!g.collegial):matches);
  // Inclusive annual dates retain both office holders for inspection. In a
  // documented succession year the incoming sovereign supplies the swatch;
  // rival claims, co-rule and simultaneous different jurisdictions stay mixed.
  const governing=senior.filter(g=>!(g.kind==='sovereign'&&g.through===year&&g.from<year
   &&senior.some(next=>next.kind==='sovereign'&&!next.collegial&&next.personId!==g.personId
    &&next.territory===g.territory&&next.from===year)));
  const applicable=[...new Map(governing.map(g=>[`${g.id}|${g.personId}|${g.kind}`,g])).values()];
  // Equal swatches alone cannot establish a common political unit.
  const unanimous=applicable.length>0&&new Set(applicable.map(g=>g.id)).size===1
    &&new Set(applicable.map(g=>g.color)).size===1;
  const phases=layer.phasesById?.get(id)||[];
  const englishCrown=phases.some(n=>layer.english.has(n));
  const frenchRelation=phases.map(n=>layer.crown.get(n)).find(Boolean)||null;
  // An Aragonese vassalage or lordship takes the Aragonese tint, also inside
  // the kingdom of France (Montpellier, the Occitan oaths of 1213).
  const aragonRelation=phases.map(n=>layer.aragon.get(n)).find(Boolean)||null;
  // A tributary or a fief outside the French and Aragonese crowns (Ottoman
  // principalities, Polish Prussia and Courland, Angevin Brittany) takes a
  // tint of its overlord in the years its dependency is documented.
  const tributaryRelation=phases.flatMap(n=>layer.tributaryCandidates.get(n)||[]).find(relation=>relationCoversLocation(relation,id))||null;
  const crownRelation=aragonRelation||frenchRelation;
  // The Burgundian state and its Habsburg heirs keep their colour inside the
  // kingdom too; the fief pattern still marks the French suzerainty.
  const polity=unanimous&&POLITY_GROUPS.has(applicable[0].id)&&applicable.every(g=>g.id===applicable[0].id)?applicable[0]
   :!applicable.length&&layer.politicalColorGroup==='paises-bajos-habsburgicos'?netherlandsPolity:null;
  const institution=institutionalPolityAt(layer.entityId,year,id);
  const confederation=swissConfederationAt(layer.entityId,year);
  // Naples retains the foreign-policy colour of its governing monarchy;
  // the papal-feudal relation remains visible through the independent pattern.
  const color=institution?institution.color:confederation?confederation.color:layer.republic?ORANGE_NASSAU:englishCrown?(year>=1707?GREAT_BRITAIN_COLOR:ENGLISH_CROWN_COLOR):aragonRelation?aragonVassalColor(aragonRelation):tributaryRelation?.preservePolityColor?(unanimous?applicable[0].color:layer.baseColor):tributaryRelation?tributaryColor(tributaryRelation,year)
   :['charolais-archducal','schleswig-holstein','lorraine-bar'].includes(layer.politicalColorGroup)?layer.baseColor:polity&&['herencia-borgonona','paises-bajos','monarquia-hispanica-exterior'].includes(polity.id)?polity.color:frenchRelation?frenchFiefColor(layer.entityId||layer.name):polity?polity.color:unanimous?applicable[0].color:layer.baseColor;
  const politicalGroup=institution?institution.id:confederation?confederation.id:layer.republic?'republica-neerlandesa':layer.politicalColorGroup==='charolais-archducal'?'charolais-archducal':polity?.id || (unanimous?applicable[0].id:layer.politicalColorGroup || null);
  const politicalLabel=institution?institution.label:confederation?confederation.label:tributaryRelation?.subjectLabel|| (englishCrown&&!applicable.length?'Inglaterra':applicable.length===1?applicable[0].label:polity?.label||layer.displayName||layer.name);
  // 6.0.12: reviewed colours for territories that clashed with a neighbour;
  // relation tints keep their own families.
  // Curated colours (kingdom table, map constants, political groups) are kept;
  // only colours from the regional tables and the automatic series are muted.
  const curated=CURATED_COLORS.has(String(color).toLowerCase())||Boolean(institution)||Boolean(confederation)||Boolean(polity)||(unanimous&&color===applicable[0].color)||color===layer.ownerColor;
  const harmonized=curated?color:harmonizeMapColor(color);
  const reviewed=tributaryRelation||crownRelation||englishCrown||layer.republic||confederation||institution?color:COLOR_612[String(harmonized).toLowerCase()]||harmonized;
  // 7.9.0: a free or imperial city of its own (not under a crown, an overlord or the Swiss Confederation) takes the city pink.
  // 10.x: a city annexed by a monarchy (Metz 1552, Colmar and Haguenau 1673) keeps its layer
  // but takes its sovereign's colour: a governing ruler means the city is no longer free.
  const freeCity=!applicable.length&&!tributaryRelation&&!crownRelation&&!englishCrown&&!institution&&!confederation&&!polity&&!layer.republic?freeImperialCityColor(layer.entityId,year):null;
  // The colour of a crown worn by the same sovereign is kept as it is, even next to the city pink: Saxony under
  // Augustus II and Augustus III takes the exact colour of the Commonwealth.
  const inheritsCrown=unanimous&&Boolean(applicable[0].sharedSovereign||applicable[0].unionParts);
  byLocation.get(id).push({...layer,displayName:institution?.label||layer.displayName,institution,confederation,crownRelation,tributaryRelation,englishCrown,mosaicColor:freeCity||(imperialCells.has(id)&&!inheritsCrown?awayFromCityPink(reviewed):reviewed),freeImperialCity:Boolean(freeCity),markColor:tributaryRelation?.preservePolityColor?overlordMarkColor(tributaryRelation,year):null,politicalLabel,politicalGroup});
 }
 // 6.0.14: Poland and Lithuania share the union colour in a year when either
 // takes it (Jadwiga's and Vytautas's reigns left one side out). Years with
 // separate monarchs and no union colour (1492–1500) keep their own colours.
 // 9.7: only a union that holds both Poland and Lithuania lends them its colour; Wenceslas II's
 // Polish-Bohemian crowns (1300–1306) did not reach Vilnius.
 const unionGroups=new Map([...routes.values()].flat().map(g=>[g.id,g]));
 const joinsBoth=entry=>{const crowns=unionGroups.get(entry.politicalGroup)?.unionCrowns;return !crowns||(crowns.includes('Polonia')&&crowns.includes('Lituania'));};
 const unionEntries=[...byLocation.values()].flat().filter(entry=>UNION_ENTITIES.has(entry.entityId)&&String(entry.politicalGroup||'').startsWith('union-mismo-soberano')&&joinsBoth(entry));
 const jogailaUnion=year>=1392&&year<=1434?[...routes.values()].flat().find(g=>g.personId==='LADI2'&&g.unionParts?.includes('Polonia')&&g.unionParts.includes('Lituania')):null;
 if(jogailaUnion)unionEntries.unshift({mosaicColor:jogailaUnion.color,politicalGroup:jogailaUnion.id,politicalLabel:jogailaUnion.label});
 if(unionEntries.length){
  const {mosaicColor,politicalGroup,politicalLabel}=unionEntries[0];
  for(const [id,entries] of byLocation)byLocation.set(id,entries.map(entry=>UNION_ENTITIES.has(entry.entityId)&&!entry.tributaryRelation&&entry.politicalGroup!==politicalGroup
   ?{...entry,mosaicColor,politicalGroup,politicalLabel}:entry));
 }
 return {...mosaic,layers,byLocation};
}
const UNION_ENTITIES=new Set(['Polonia','Lituania']);
