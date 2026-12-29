import {frenchCrownEntries} from './frenchCrownRelations.js';
import {aragonCrownEntries} from './aragonCrownRelations.js';
import {dependencyLayersAt,tributaryEntriesFor} from './tributaryRelations.js';
import {gobiernosDe} from '../domain/genealogy/personAccessors.js';
import {authorityKind} from '../domain/government/authorityKind.js';
import {idsDeGobiernoEnAño, colorTerritorioEnMapa} from './kingdomMaps.js';
import {authorityColor} from './mapColors.js';
import {gobiernoEfectivo} from '../domain/government/effectiveGovernment.js';
import {evidenceReady, personClaims} from '../evidence/evidenceRuntime.js';
import {mapLocationsForGovernment, pilotBurgundianGovernmentsFor,
  pilotDisputedHungarianClaimsFor, pilotLocationsFor, reviewedMapLayers, reviewedLayerNamed,
  pilotJurisdictionsFor, reviewedLayerEvidence, reviewedLayerActive, reviewedLayerLocations, reviewedAuthorityConditions} from './locationMapPilot.js';
import {satelliteEntriesFor} from './napoleonic/satelliteEntries.js';
import {applyOccupations, sphereEntriesFor, sphereOf} from './spheres.js';
import {authorityExtensionFor, REVOLT_SOURCE} from './atlasAuthorityExtensions.js';
import {authorityMapScope} from './authorityMapScopes.js';
import {cerdanyaBorderCorrection, southernPyreneesCorrection} from './mapBorderCorrections.js';
import {chronologyReferenceJurisdictionsFor} from './regions/atlasChronologyRoutes.js';

export const AUTHORITY_LABELS = Object.freeze({
  sovereign: 'Autoridad territorial', delegated: 'Gobierno delegado',
  titular: 'Título o pretensión sin control acreditado', disputed: 'Control disputado u ocupación',
  apanage:'Apanage de la Corona francesa',feudal:'Feudo de la Corona francesa',vassal:'Dependencia de la Corona de Aragón',
  dependency:'Dependencia dinástica y militar · gobierno propio', collective: 'Autoridad colectiva', tributary: 'Estado tributario · gobierno propio', fief: 'Feudo vasallo · gobierno propio',
  allied: 'Estado aliado · independiente', mixed: 'Celda con varias jurisdicciones',
  regional: 'Jurisdicción territorial documentada', physical: 'Sin autoridad política documentada',
});

const governmentClaims = new WeakMap();
function claimsFor(person) {
  // 9.3: before the evidence arrives (browser) there are no claims to keep.
  if (!evidenceReady()) return new Map();
  if (!governmentClaims.has(person)) governmentClaims.set(person,
    new Map(personClaims(person).filter(c => c.field === 'Gobierno').map(c => [c.value, c])));
  return governmentClaims.get(person);
}

// Painting, inspection and continuity audits consume these same dated entries.
// A title can be inspected without acquiring a territorial fill.
export function mapAuthoritiesForPerson(person, year, mapData = null, {includeClaims = false, includeDependencies = false, day = null} = {}) {
  if (!person || !Number.isInteger(year)) return [];
  const claims = claimsFor(person);
  const entries = [];
  for (const government of gobiernosDe(person)) {
    if (government.desde > year || government.hasta < year) continue;
    const effective = gobiernoEfectivo(government,year);
    if (!effective && !includeClaims) continue;
    const legacyIds = idsDeGobiernoEnAño(government, year, person.id);
    let ids = mapData
      ? mapLocationsForGovernment(mapData, government, year, person.id, legacyIds, day) : legacyIds;
    if (mapData && !effective && !ids.length) {
      // A title's geographic reference is visible only in the claims section.
      const names=chronologyReferenceJurisdictionsFor(government.territorio);
      ids=[...new Set(reviewedMapLayers(mapData).filter(layer=>names.includes(layer.name))
        .flatMap(layer=>[...(layer.versions || [])].reverse().find(v=>v.from<=year&&v.ids.length)?.ids || []))];
    }
    const scope = mapData && authorityMapScope(person.id, government.territorio, year);
    const governedIds = new Set(ids);
    const datedLayers = mapData ? pilotJurisdictionsFor(government.territorio, year, person.id)
      .map(name => reviewedLayerNamed(mapData, name))
      .filter(layer => layer && reviewedLayerActive(mapData, layer, year))
      .map(layer => ({layer, ids: reviewedLayerLocations(mapData, layer, year, person.id).filter(id => governedIds.has(id))}))
      .filter(dated => dated.ids.length)
      : [];
    const layerEvidence = datedLayers.map(({layer}) => reviewedLayerEvidence(layer, year));
    const mapScopes = datedLayers.map(({layer, ids: layerIds}) => ({ids: layerIds, ...reviewedLayerEvidence(layer, year)}));
    if (scope) mapScopes.push({ids: scope.ids || ids, note: scope.note, sources: [scope.source, ...(scope.additionalSources || [])].filter(Boolean)});
    const extension = mapData && authorityExtensionFor(government.territorio, year, person.id);
    const border = mapData && cerdanyaBorderCorrection(government.territorio, year);
    const southernBorder = mapData && southernPyreneesCorrection(government.territorio, year);
    if (border?.occupation && effective && ids.includes(border.id)) {
      ids = ids.filter(id => id !== border.id);
      entries.push({person, government, claim: claims.get(government) || null,
        territory: 'Ocupación francesa de Puigcerdà', kind: 'disputed', paint: true,
        ids: [border.id], mapSources: [border.source], mapNote: border.note});
    }
    const revolt = person.id === 'FEL2ESP' && effective
      && (['Holanda','Zelanda'].includes(government.territorio) && year >= 1572
        || ['Flandes','Brabante'].includes(government.territorio) && year >= 1576);
    const regional = mapData ? reviewedAuthorityConditions(mapData,government.territorio,year,person.id) : new Map();
    const contested = ids.filter(id=>['control disputado','ocupación'].includes(regional.get(id)?.condition));
    const mixed = ids.filter(id => regional.get(id)?.condition === 'composición geográfica');
    const innerColor=year<1619&&government.territorio==='Austria'&&government.ambito?.includes('Austria Interior');
    const baseEntry = {...(innerColor?{color:colorTerritorioEnMapa(person,'Austria Interior',year)}:{}),person, government, claim: claims.get(government) || null,
      territory: government.territorio, kind: revolt ? 'disputed' : authorityKind(government, year),
      paint: effective, ids, mapScopes, mapSources: [...layerEvidence.flatMap(evidence => evidence.sources), ...(scope ? [scope.source, ...(scope.additionalSources || []), ...(scope.evidenceGroups || []).map(group => group.source)].filter(Boolean) : []), ...(extension ? [extension.source] : []), ...(revolt ? [REVOLT_SOURCE] : []), ...(border?.action === 'add' && !border.occupation ? [border.source] : []), ...(southernBorder?.action === 'add' ? [southernBorder.source] : [])],
      mapNote: revolt ? 'Soberanía y control disputados durante la revuelta. La trama no afirma posesión uniforme de toda la provincia.' : [...new Set([scope?.note, extension?.note, ...layerEvidence.map(evidence => evidence.note), border?.action === 'add' ? border.note : null, southernBorder?.action === 'add' ? southernBorder.note : null].filter(Boolean))].join(' ') || null};
    if (contested.length || mixed.length) {
      entries.push({...baseEntry,ids:ids.filter(id=>!contested.includes(id) && !mixed.includes(id))});
      for (const [cells, kind] of [[contested, 'disputed'], [mixed, 'mixed']]) if (cells.length)
        entries.push({...baseEntry,ids:cells,kind: kind === 'mixed' && baseEntry.kind === 'delegated' ? 'delegated' : kind,
          mapNote:[...new Set(cells.map(id=>regional.get(id).note).filter(Boolean))].join(' '),
          mapSources:[...baseEntry.mapSources,...cells.flatMap(id=>regional.get(id).sources)]});
    } else entries.push(baseEntry);
  }
  if (!mapData) return entries;

  for (const supplement of pilotBurgundianGovernmentsFor(mapData, person.id, year)) {
    // Tournai/Tournaisis are one jurisdiction in this cell. A canonical,
    // sourced seigneurial mandate supersedes the old laboratory supplement.
    if (supplement.territory === 'Tournaisis' && entries.some(e => e.territory === 'Tournai' && e.paint)) continue;
    const existing = entries.find(e => e.territory === supplement.territory && e.paint);
    if (existing) {
      existing.ids = [...new Set([...existing.ids, ...supplement.ids])];
      continue;
    }
    const sources = [...new Map((mapData.burgundy.overrides || [])
      .filter(o => o.territory === supplement.territory && o.from <= year && year <= o.through && o.source)
      .map(o => [o.source, {title: 'Fuente de la atribución cartográfica', url: o.source, locator: o.reason}])).values()];
    entries.push({person, government: {territorio: supplement.territory, desde: supplement.from,
      hasta: supplement.through, titulo: 'Señorío territorial', condicion: supplement.condition},
      territory: supplement.territory, kind: 'sovereign', paint: true, ids: supplement.ids,
      cartographicSupplement: true, claim: {certainty: 'inferred', sources,
        note: 'Atribución regional del ensayo documentado; no equivale a una frontera exacta.'}});
  }
  for (const disputed of pilotDisputedHungarianClaimsFor(mapData, person.id, year)) {
    const government = gobiernosDe(person).find(g => g.territorio === 'Hungría'
      && g.desde <= year && year <= g.hasta);
    if (!government) continue;
    // Only the reviewed eastern core is painted, never the whole claimed kingdom.
    for (let index=entries.length-1;index>=0;index--) if (entries[index].government===government) entries.splice(index,1);
    entries.push({person, government, claim: claims.get(government) || null,
      territory: disputed.territory, kind: 'disputed', paint: true,
      color: disputed.color, ids: disputed.ids});
  }
  // The Swedish military occupation precedes its legally distinct 1648 fief.
  if (gobiernosDe(person).some(g => g.territorio === 'Suecia' && gobiernoEfectivo(g,year)
      && g.desde <= year && year <= g.hasta) && year >= 1630 && year <= 1647) {
    const occupation = pilotLocationsFor(mapData, 'Pomerania', year).filter(id =>
      pilotLocationsFor(mapData, 'Suecia', year).includes(id));
    if (occupation.length) {
      for (const entry of entries) entry.ids = entry.ids.filter(id => !occupation.includes(id));
      const government = {territorio: 'Pomerania bajo ocupación sueca', desde: 1630,
        hasta: 1647, titulo: 'Ocupación militar', condicion: 'ocupación'};
      entries.push({person, government, territory: government.territorio, kind: 'disputed', paint: true,
        ids: occupation, claim: null});
    }
  }
  if(year>=1598&&year<=1621&&['ALB7AUST','ISABCLARAEUG'].includes(person.id)) {
    const layers=dependencyLayersAt(mapData,year).filter(d=>d.relations.some(r=>r.id==='archducal-spanish-dependency'));
    const ids=new Set(layers.flatMap(d=>reviewedLayerLocations(mapData,d.layer,year)));
    const relationship=layers[0]?.relations.find(r=>r.id==='archducal-spanish-dependency');
    for(let i=entries.length-1;i>=0;i--){const entry=entries[i];if(!entry.paint||entry.kind!=='sovereign')continue;
      const dependent=entry.ids.filter(id=>ids.has(id)),other=entry.ids.filter(id=>!ids.has(id));
      if(!dependent.length)continue;
      const marked={...entry,ids:dependent,dependencyPattern:true,color:'#C5A62B',mapSources:[...(entry.mapSources||[]),...(relationship?.sources||[])],mapNote:relationship?.note};
      if(other.length){entries[i]={...entry,ids:other};entries.push(marked);}else entries[i]=marked;
    }
  }
  if (sphereOf(person)) {
    applyOccupations(person, year, mapData, entries);
    entries.push(...sphereEntriesFor(person, year, mapData, new Set(entries.filter(entry => entry.paint).flatMap(entry => entry.ids)), day,
      {dependencies: includeDependencies}));
  }
  return [...entries,...frenchCrownEntries(person,year,mapData,entries),...aragonCrownEntries(person,year,mapData,entries), ...(includeDependencies ? [...tributaryEntriesFor(person, year, mapData, entries),
    ...satelliteEntriesFor(person, year, mapData, new Set(entries.filter(entry => entry.paint).flatMap(entry => entry.ids)), day)] : [])].filter(entry => entry.ids.length);
}

// A lifetime view is a temporal union, not a projection of one reference year.
// Yield between years so selection and year controls can cancel the work.
const lifetimeMaps = new WeakMap(), lifetimeMapsWithoutEvidence = new WeakMap(), legacyLifetimeKey = {};
const nextMapTask = () => new Promise(resolve => {
  const channel = new MessageChannel();
  channel.port1.onmessage = () => { channel.port1.close(); channel.port2.close(); resolve(); };
  channel.port2.postMessage(null);
});
export async function mapAuthoritiesAcrossLife(person, mapData = null, {includeDependencies=false, signal} = {}) {
  const abort = () => { if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError'); };
  abort();
  if (!person) return [];
  const dataKey = mapData || legacyLifetimeKey;
  // 9.3: maps drawn before the evidence arrived lack its sources; keep them apart.
  const store = evidenceReady() ? lifetimeMaps : lifetimeMapsWithoutEvidence;
  if (!store.has(dataKey)) store.set(dataKey, new WeakMap());
  const people = store.get(dataKey);
  if (!people.has(person)) people.set(person, new Map());
  const cache = people.get(person);
  if (cache.has(includeDependencies)) return cache.get(includeDependencies);
  const governments = gobiernosDe(person).filter(g => gobiernoEfectivo(g)
    && Number.isInteger(g.desde) && Number.isInteger(g.hasta) && g.desde <= g.hasta);
  if (!governments.length) return [];
  const from = Math.min(...governments.map(g => g.desde)), through = Math.max(...governments.map(g => g.hasta));
  const territories = new Map();
  for (let year=from; year<=through; year++) {
    await nextMapTask();
    abort();
    for (const entry of mapAuthoritiesForPerson(person, year, mapData, {includeDependencies})) {
      if (!entry.paint || !entry.ids.length) continue;
      const key = entry.territory+'\u0000'+(entry.colorTerritory || '');
      if (!territories.has(key)) territories.set(key, {entry, cells:new Map(), colors:new Map()});
      const territory = territories.get(key);
      const color=authorityColor(entry,colorTerritorioEnMapa(person, entry.colorTerritory || entry.territory, year));
      // Count each dated colour once per territory/year, even when mixed cells
      // split the authority into several entries. A last isolated year must
      // not erase the integration that characterises most of this mandate.
      if (!territory.colors.has(color)) territory.colors.set(color,new Set());
      territory.colors.get(color).add(year);
      territory.entry = {...entry};
      for (const id of entry.ids) {
        if (!territory.cells.has(id)) territory.cells.set(id, new Set());
        territory.cells.get(id).add(entry.kind);
      }
    }
  }
  abort();
  // A dependent state he later ruled himself (Holland, annexed in 1810) keeps the colour of his own rule.
  const ruled = new Set([...territories.values()].filter(({entry}) => !entry.satellite).flatMap(({cells}) => [...cells.keys()]));
  for (const {entry, cells} of territories.values()) if (entry.satellite) for (const id of ruled) cells.delete(id);
  const result = [];
  for (const {entry, cells, colors} of territories.values()) {
    const color=[...colors].sort((a,b)=>b[1].size-a[1].size || Math.max(...b[1])-Math.max(...a[1]))[0][0];
    const kinds = new Map();
    for (const [id, conditions] of cells) {
      const kind = conditions.size > 1 ? 'mixed' : [...conditions][0];
      if (!kinds.has(kind)) kinds.set(kind, []);
      kinds.get(kind).push(id);
    }
    for (const [kind, ids] of kinds) result.push({...entry, color, kind, ids,
      lifetimeUnion:true, mapNote:'Superficies de distintas etapas de esta vida; no necesariamente simultáneas. El color representa la agrupación documentada durante más años de este gobierno; en empate sigue la más reciente. Elige un año para consultar sus ámbitos y fuentes por fecha.'});
  }
  cache.set(includeDependencies, result);
  return result;
}
