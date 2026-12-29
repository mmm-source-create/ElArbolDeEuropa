import {gobiernosDe} from '../domain/genealogy/personAccessors.js';
import {gobiernoEfectivo} from '../domain/government/effectiveGovernment.js';
import {territorialIdentity, territorialLabel} from './territorialIdentity.js';
import {reviewedMapLayers, reviewedLayerLocations, reviewedLayerEvidence,reviewedLayerActive} from './locationMapPilot.js';
import {tributaryColor} from './mapColors.js';
import {archducalPhaseMatches} from './archducalDependency638.js';
import {relationsOf} from './relations/registry.js';

// 6.4.0: the data lives in relations/dependencyData.js and reaches this module
// through the single relations registry.
export const TRIBUTARY_RELATIONS = relationsOf('dependency');


// The relation in force for a reviewed regional phase, decided by its
// territorial identity. The panorama paints the subject in a tint of its
// overlord with the dependency pattern.
// A relation may name the subject's other regional identities as aliases.
const coversSubject = (relation, identity) => territorialIdentity(relation.subject) === identity || Boolean(relation.aliases?.some(alias=>territorialIdentity(alias)===identity));
const coversLayer=(r,name,year=null)=>r.scope==='archducal-1598'?archducalPhaseMatches(name,year):coversSubject(r,territorialIdentity(name));
export const dependencyKind=r=>r.type==='dependencia'?'dependency':r.type==='feudo'?'fief':'tributary';
export const relationCoversLocation=(relation,id)=>!relation.ids||relation.ids.includes(id);
export function tributaryLayerRelations(name,year,relations=TRIBUTARY_RELATIONS){
 const subject=territorialIdentity(name);
 return relations.flatMap(relation=>{if(!coversLayer(relation,name,year))return [];const period=relation.periods.find(([from,through])=>from<=year&&year<=through);return period?[{...relation,from:period[0],through:period[1]}]:[];});
}
export function tributaryLayerRelation(name,year,relations=TRIBUTARY_RELATIONS,locationId){
 return tributaryLayerRelations(name,year,relations).find(r=>!locationId||relationCoversLocation(r,locationId))||null;
}

// 6.0.14: a tributary or vassal state keeps its own ruler; the map names him
// beside the overlord (Transylvania under John Sigismund, Wallachia under
// Michael the Brave…). Effective, non-delegated governments of the subject.
export function subjectRulers(relation, year, people) {
  if (!relation || !Number.isInteger(year) || !people) return [];
  const subject = territorialIdentity(relation.subject);
  return people.filter(person => (!relation.subjectPeople||relation.subjectPeople.includes(person.id)) && gobiernosDe(person).some(g => (relation.subjectPeople?g.territorio===(relation.subjectTerritory||'Países Bajos'):territorialIdentity(g.territorio) === subject) && g.desde <= year && year <= g.hasta
    // A relation that names its subjects (the Montfort party) admits their rival title.
    && (gobiernoEfectivo(g,year) || relation.subjectPeople && g.condicion === 'rival') && !['regencia', 'gobierno delegado', 'titular', 'pretensión'].includes(g.condicion) && !g.ambito));
}

export function tributaryEntriesFor(person, year, data, ownEntries = [], relations = TRIBUTARY_RELATIONS) {
  if (!person || !data || !Number.isInteger(year)) return [];
  const ownIds = new Set(ownEntries.filter(entry => entry.paint).flatMap(entry => entry.ids));
  return relations.flatMap(relation => {
    const period = relation.periods.find(([from, through]) => from <= year && year <= through);
    if (!period) return [];
    const offices = relation.overlordOffices || [{territory:relation.overlord}];
    const office = gobiernosDe(person).find(g => offices.some(o => o.territory === g.territorio && (!o.people || o.people.includes(person.id)))
      && gobiernoEfectivo(g,year) && g.desde <= year && year <= g.hasta
      && !['regencia', 'gobierno delegado', 'rival', 'disputado', 'ocupación'].includes(g.condicion)
      && !g.ambito && (relation.overlord !== 'Imperio otomano' || g.titulo === 'Sultán'));
    if (!office) return [];
    const layers = reviewedMapLayers(data).filter(layer => coversLayer(relation,layer.name,year));
    const ids = [...new Set(layers.flatMap(layer => reviewedLayerLocations(data, layer, year)))].filter(id => !ownIds.has(id)&&relationCoversLocation(relation,id));
    if (!ids.length) return [];
    return [{person, government: null, claim: null, territory: relation.subject,
      colorTerritory: relation.overlord, kind: dependencyKind(relation), paint: true, ids,
      // A fief takes the same tint of its overlord as in the panorama.
      ...(['feudo','dependencia'].includes(relation.type) ? {color: tributaryColor({...relation}, year)} : {}),
      relationship: {...relation, from: period[0], through: period[1],
        subjectLabel: relation.subjectLabel||territorialLabel(relation.subject, year), overlordOffice: office},
      mapSources: relation.sources, mapNote: relation.note,
      mapScopes: layers.map(layer => ({ids: reviewedLayerLocations(data, layer, year).filter(id=>relationCoversLocation(relation,id)), ...reviewedLayerEvidence(layer, year)}))}];
  });
}

// Only candidate dependency layers need an annual institutional-overlord row.
const dependencyLayers=new WeakMap();
export function dependencyLayersAt(data,year){
 if(!data)return [];
 if(!dependencyLayers.has(data))dependencyLayers.set(data,reviewedMapLayers(data).flatMap(layer=>{
  const identity=territorialIdentity(layer.name),relations=TRIBUTARY_RELATIONS.filter(r=>coversLayer(r,layer.name));
  return relations.length?[{layer,relations}]:[];
 }));
 return dependencyLayers.get(data).flatMap(({layer,relations})=>{
  const active=relations.flatMap(r=>{if(!coversLayer(r,layer.name,year))return [];const period=r.periods.find(([a,b])=>a<=year&&year<=b);return period?[{...r,from:period[0],through:period[1]}]:[];});
  return active.length&&reviewedLayerActive(data,layer,year)?[{layer,relations:active}]:[];
 });
}
