import review from './regions/franceLowCountriesRouteData.json' with {type:'json'};
import earlyReview from './regions/earlyMedievalRouteData.json' with {type:'json'};
import {gobiernosDe} from '../domain/genealogy/personAccessors.js';
import {gobiernoEfectivo} from '../domain/government/effectiveGovernment.js';
import {territorialIdentity} from './territorialIdentity.js';
import {reviewedMapLayers,reviewedLayerLocations,reviewedLayerEvidence} from './locationMapPilot.js';
import {frenchFiefColor} from './mapColors.js';

import {relationsOf, ENGLISH_HOMAGE, APPANAGE_SOURCE} from './relations/registry.js';

// 6.4.0: grants, fiefs and the English homage live in relations/frenchCrownData.js.
const FRENCH_CROWN_RELATIONS=relationsOf('french-crown-grant');
const FRENCH_CROWN_FIEFS=relationsOf('french-crown-fief');
const {through:ENGLISH_HOMAGE_THROUGH, source:ENGLISH_HOMAGE_SOURCE, subjects:ENGLISH_FIEFS}=ENGLISH_HOMAGE;

const phases=new Map([...earlyReview.assignments,...review.assignments].map(p=>[p.name,p]));
// A reviewed phase attributed to the English crown: Angevin, Gascon, Calais
// and Lancastrian lands share England's colour.
export const englishCrownLayer=(name,year)=>{
 const phase=phases.get(name);
 return Boolean(phase&&phase.from<=year&&year<=phase.through&&phase.governmentTerritories.includes('Inglaterra'));
};
export function frenchCrownRelation(name,year) {
 const phase=phases.get(name);
 if(!phase||year<phase.from||year>phase.through)return null;
 // The 1481 reunion did not prevent Henry III granting a new appanage to
 // François in 1576. The coarse royal-domain phase must not erase that grant.
 const renewedAnjou=phase.identity==='Anjou'&&year>=1576&&year<=1584;
 if(phase.governmentTerritories.includes('Francia')&&!renewedAnjou)return null;
 const span=r=>({...r,from:Math.max(r.from,phase.from),through:Math.min(r.through,phase.through)});
 if(phase.governmentTerritories.includes('Inglaterra'))
  return ENGLISH_FIEFS.has(phase.identity)&&year<=ENGLISH_HOMAGE_THROUGH
   ?span({subject:phase.identity,from:phase.from,through:ENGLISH_HOMAGE_THROUGH,type:'feudo',holder:'Inglaterra',source:ENGLISH_HOMAGE_SOURCE}):null;
 const relation=FRENCH_CROWN_RELATIONS.find(r=>r.subject===phase.identity&&r.from<=year&&year<=r.through)
  ||FRENCH_CROWN_FIEFS.find(r=>r.subject===phase.identity&&r.from<=year&&year<=r.through);
 return relation?span(relation):null;
}

export function frenchCrownEntries(person,year,data,ownEntries=[]) {
 const office=gobiernosDe(person).find(g=>g.territorio==='Francia'&&gobiernoEfectivo(g,year)&&g.desde<=year&&year<=g.hasta&&!g.ambito&&!['rival','ocupación','disputado','regencia','gobierno delegado'].includes(g.condicion));
 if(!office||!data||year>=1790)return [];
 const owned=new Set(ownEntries.filter(e=>e.paint).flatMap(e=>e.ids));
 return reviewedMapLayers(data).flatMap(layer=>{
  const relation=frenchCrownRelation(layer.name,year);if(!relation||relation.holder)return [];
  const ids=reviewedLayerLocations(data,layer,year).filter(id=>!owned.has(id));if(!ids.length)return [];
  const evidence=reviewedLayerEvidence(layer,year);
  return [{person,government:null,claim:null,territory:territorialIdentity(layer.name),kind:relation.type==='feudo'?'feudal':'apanage',paint:true,ids,color:frenchFiefColor(territorialIdentity(layer.name)),
   crownRelation:{...relation,overlord:'Francia',note:(relation.type==='feudo'?'Feudo':'Apanage')+' dentro del reino de Francia. El rey conserva autoridad superior; la trama distingue el gobierno del príncipe y no acredita administración real directa.'},mapSources:[...(relation.sources||[relation.source||APPANAGE_SOURCE]),...evidence.sources],
   mapNote:(relation.type==='feudo'?'Feudo':'Apanage')+' dentro del reino de Francia. El rey conserva autoridad superior; la trama distingue el gobierno del príncipe y no acredita administración real directa. '+(evidence.note||''),
   mapScopes:[{ids,...evidence}]}];
 });
}
