import earlyReview from './regions/earlyMedievalRouteData.json' with {type:'json'};
import franceReview from './regions/franceLowCountriesRouteData.json' with {type:'json'};
import iberiaReview from './regions/iberiaItalyRouteData.json' with {type:'json'};
import balkansReview from './regions/balkansFullRouteData.json' with {type:'json'};
import {gobiernosDe} from '../domain/genealogy/personAccessors.js';
import {gobiernoEfectivo} from '../domain/government/effectiveGovernment.js';
import {territorialIdentity} from './territorialIdentity.js';
import {reviewedMapLayers,reviewedLayerLocations,reviewedLayerEvidence} from './locationMapPilot.js';
import {aragonVassalColor} from './mapColors.js';
import {relationsOf} from './relations/registry.js';

// The overlord is the territory whose ruler holds the superior authority in the
// year: the Catalan duchies depended on the Aragonese kings of Sicily while
// their dukes were princes of that house (1312–1354). When the king himself
// was duke (Frederick III of Sicily from 1355, Peter IV from 1380, John I) the
// duchies are his own government, painted like his other realms, and only
// Salona remains a vassal. A dynastic branch or a disputed succession has no
// overlord and only tints the panorama.
const SUMMARIES={
 feudo:r=>r.overlord==='Trinacria'?'Vasallo de los reyes de Sicilia de la casa de Aragón':'Vasallo de la Corona de Aragón',
 fidelidad:()=> 'Juramento de fidelidad al rey de Aragón',
 ducado:r=>r.overlord==='Trinacria'?'Ducado catalán bajo los reyes de Sicilia de la casa de Aragón':'Ducado catalán unido a la Corona de Aragón',
 señorío:r=>r.holder==='Mallorca'?'Señorío de los reyes de Mallorca dentro del reino de Francia':'Señorío del rey de Aragón dentro del reino de Francia',
 tutela:()=> 'Gobernada por Pedro II de Aragón como tutor del conde',
 sucesion:()=> 'Sucesión disputada de los ducados catalanes tras la muerte de Federico III de Sicilia',
 rama:()=> 'Rama provenzal del casal de Barcelona',
};
const NOTES={
 feudo:'El príncipe gobierna con instituciones propias y debe homenaje al soberano aragonés; la trama no acredita administración directa del rey.',
 fidelidad:'Juramento de 1213, deshecho por la derrota de Muret; no convierte el condado en tierra de la Corona.',
 ducado:'Los ducados conservaron gobierno propio, con vicarios generales y capitanes catalanes.',
 señorío:'El rey gobierna la ciudad como señor, dentro del reino de Francia y bajo su autoridad superior.',
 tutela:'Provenza siguió siendo un condado del Imperio con su propio conde.',
 sucesion:'María de Sicilia heredaba los ducados por el testamento de su padre y Pedro IV asumió el título en 1377; la Compañía le ofreció la soberanía y la unión a la Corona se cumplió en 1380.',
 rama:'Feudo del Imperio gobernado por una rama del casal de Barcelona; no es tierra de la Corona de Aragón.',
};
// 6.4.0: the data lives in relations/aragonCrownData.js, read through the registry.
export const ARAGON_CROWN_RELATIONS=relationsOf('aragon-crown');

const phases=new Map([earlyReview,franceReview,iberiaReview,balkansReview].flatMap(review=>review.assignments).map(p=>[p.name,p]));
const DIRECT=['Aragón','Condado de Barcelona','Francia'];

// The relation in force for a reviewed phase, clipped to the phase's span.
// Lands the Crown or the French king govern directly are not vassals.
export function aragonCrownRelation(name,year) {
 const phase=phases.get(name);
 if(!phase||year<phase.from||year>phase.through||phase.governmentTerritories.some(t=>DIRECT.includes(t)))return null;
 const relation=ARAGON_CROWN_RELATIONS.find(r=>r.subject===phase.identity&&r.from<=year&&year<=r.through);
 if(!relation)return null;
 return {...relation,territory:phase.governmentTerritories[0]||phase.identity,from:Math.max(relation.from,phase.from),through:Math.min(relation.through,phase.through),
  overlordLabel:'Corona de Aragón',summary:SUMMARIES[relation.type](relation),note:NOTES[relation.type]};
}

const EXCLUDED_CONDITIONS=['rival','ocupación','disputado','regencia','gobierno delegado'];
export function aragonCrownEntries(person,year,data,ownEntries=[]) {
 if(!data)return [];
 const ruled=new Set(gobiernosDe(person).filter(g=>gobiernoEfectivo(g,year)&&g.desde<=year&&year<=g.hasta&&!g.ambito&&!EXCLUDED_CONDITIONS.includes(g.condicion)).map(g=>g.territorio));
 if(!['Aragón','Trinacria','Mallorca'].some(t=>ruled.has(t)))return [];
 const owned=new Set(ownEntries.filter(e=>e.paint).flatMap(e=>e.ids));
 const entries=new Map();
 for(const layer of reviewedMapLayers(data)) {
  const relation=aragonCrownRelation(layer.name,year);
  if(!relation?.overlord||!ruled.has(relation.overlord))continue;
  const ids=reviewedLayerLocations(data,layer,year).filter(id=>!owned.has(id));if(!ids.length)continue;
  const evidence=reviewedLayerEvidence(layer,year);
  const territory=relation.territory||territorialIdentity(layer.name), key=`${territory}-${relation.from}`;
  if(!entries.has(key))entries.set(key,{person,government:null,claim:null,territory,kind:'vassal',paint:true,ids:[],color:aragonVassalColor(relation),
   crownRelation:relation,mapSources:[relation.source],mapNote:`${relation.summary}. ${relation.note}`,mapScopes:[]});
  const entry=entries.get(key);
  entry.ids=[...new Set([...entry.ids,...ids])];
  entry.mapScopes.push({ids,...evidence});
  entry.mapSources=[...new Map([...entry.mapSources,...evidence.sources].map(s=>[s.url,s])).values()];
 }
 return [...entries.values()];
}
