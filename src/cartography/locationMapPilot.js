import {SILESIAN_DUCAL_CORES,SILESIAN_DUCAL_ROUTES} from './silesianDucalCores.js';
import {archducalLingenIncludes} from './archducalLingen638.js';
import {isNapoleonicYear,napoleonicCellsForTerritory,napoleonicScopesFor,napoleonicImperialFrame} from './napoleonic/napoleonicMap.js';
import {germanyCompletionJurisdictions, isCompletionSupplement} from './regions/germanyCompletionRoutes.js';
import {germanSwissJurisdictions} from './regions/germanSwissRoutes.js';
import {easternEuropeJurisdictions} from './regions/easternEuropeRoutes.js';
import {northAfricaLevantJurisdictions} from './regions/northAfricaLevantRoutes.js';
import {northAtlanticJurisdictions} from './regions/northAtlanticRoutes.js';
import {middleEastJurisdictions} from './regions/middleEastRoutes.js';
import {earlyMedievalJurisdictions} from './regions/earlyMedievalRoutes.js';
import {polandLithuaniaJurisdictions} from './regions/polandLithuaniaRoutes.js';
import {franceLowCountriesJurisdictions} from './regions/franceLowCountriesRoutes.js';
import {iberiaItalyJurisdictions} from './regions/iberiaItalyRoutes.js';
import {medievalBalkanJurisdictions} from './regions/medievalBalkanRoutes.js';
import {bosniaHumJurisdictions} from './regions/bosniaHumRoutes.js';
import {posavinaRagusaJurisdictions} from './regions/posavinaRagusaRoutes.js';
import {balkansFullJurisdictions} from './regions/balkansFullRoutes.js';
// These aliases connect the Atlas government records to reviewed new-map
// jurisdictions, without treating every title held by one ruler as one state.
import {imperialFrameCellChanges, imperialFrameIds, imperialFramePolities, imperialFrameReference} from './imperialFrame.js';
import {authorityExtensionFor} from './atlasAuthorityExtensions.js';
import {applyMapBorderCorrections} from './mapBorderCorrections.js';
import {authorityMapScope} from './authorityMapScopes.js';
import {chronologyJurisdictionsFor, appendChronologyJurisdictions} from './regions/atlasChronologyRoutes.js';
import {regionalExtentJurisdictions, supersededRegionalLayers} from './regions/regionalExtentRoutes.js';
import {continuityJurisdictions, territorialLabel} from './territorialIdentity.js';
import {frontierJurisdictions} from './regions/frontierRoutes.js';
import {successionJurisdictions} from './regions/successionRoutes.js';
import {referenceGapJurisdictions} from './regions/referenceGapRoutes.js';

const layerIndexes = new WeakMap();
export function reviewedMapLayers(data) {
  if (!data) return [];
  if (!layerIndexes.has(data)) {
    const entries = [...(data.territories || []), ...(data.additionalTerritories || [])];
    const corrections = new Map();
    for (const correction of data.overrides || []) {
      if (!corrections.has(correction.territory)) corrections.set(correction.territory, []);
      corrections.get(correction.territory).push(correction);
    }
    const regional = [data.bosniaHumReview, data.posavinaRagusaReview, data.balkansFullReview, data.iberiaItalyReview, data.franceLowCountriesReview, data.polandLithuaniaMedievalReview, data.polandLithuaniaReview, data.polandLithuaniaFrontierReview, data.earlyMedievalReview, data.easternEuropeReview, data.northAfricaLevantReview, data.northAtlanticReview, data.middleEastReview, data.germanSwissReview, data.germanyCompletionReview].filter(Boolean);
    // Index precedence by cell once. Dated supplements do not make annual
    // redraws scan every new phase for each location on the entire map.
    const regionalById = new Map();
    for (const review of regional) {
      const names = new Set(review.layerNames);
      const scopes = review.datedScopes || [{...review.scope,ids:review.precedenceIds || review.scope.ids}];
      for (const scope of scopes) for (const id of scope.ids) {
        if (!regionalById.has(id)) regionalById.set(id,[]);
        regionalById.get(id).push({from:scope.from,through:scope.through,names});
      }
    }
    layerIndexes.set(data, {entries, byName:new Map([...entries,...SILESIAN_DUCAL_CORES].map(entry => [entry.name,entry])),corrections,regionalById});
  }
  return layerIndexes.get(data).entries;
}

function layerIndex(data) {
  reviewedMapLayers(data);
  return layerIndexes.get(data)?.byName || new Map();
}

// Layer names are unique; annual redraws look them up thousands of times.
export function reviewedLayerNamed(data, name) {
  return layerIndex(data).get(name);
}

let jurisdictionYear=null;
const jurisdictionCache=new Map();
// Routes are immutable research data. Cache one year only: annual audits
// and redraws reuse the same mandates without retaining the whole timeline.
// Give callers a copy so a view cannot contaminate later selections.
export function pilotJurisdictionsFor(territory,year,personId=null){
  if(year!==jurisdictionYear){jurisdictionCache.clear();jurisdictionYear=year;}
  const key=territory+'\u0000'+(personId||'');
  if(!jurisdictionCache.has(key))jurisdictionCache.set(key,resolveJurisdictions(territory,year,personId));
  return [...jurisdictionCache.get(key)];
}
function resolveJurisdictions(territory, year, personId = null) {
  const ducal=SILESIAN_DUCAL_ROUTES.get(territory);
  // The ducal core is the personal map's seat; the common map's synthetic Piast layer of the same lands is added
  // only in the years its holder is linked to it (germanyCompletionRoutes, HOLDER_TERRITORIES).
  if(ducal)return germanyCompletionJurisdictions(year>=ducal.coverage.from?[ducal.name]:[],territory,year,personId);
  if(year<1200)return earlyMedievalJurisdictions(territory,year,personId);
  if(territory==='Sicilia'&&year>=1282)return pilotJurisdictionsFor('Trinacria',year,personId);
  if(territory==='Principado de Trakai')return pilotJurisdictionsFor('Lituania',year,personId);
  const scope = authorityMapScope(personId, territory, year);
  if (scope?.jurisdictions) return scope.jurisdictions;
  const chronological=chronologyJurisdictionsFor(territory,year,personId);
  const frontier=frontierJurisdictions(continuityJurisdictions(regionalExtentJurisdictions(appendChronologyJurisdictions(chronological ?? basePilotJurisdictionsFor(territory,year,personId),territory,personId),territory,year,personId),territory,year,personId),territory,year,personId);
  const names=polandLithuaniaJurisdictions(franceLowCountriesJurisdictions(iberiaItalyJurisdictions(balkansFullJurisdictions(posavinaRagusaJurisdictions(bosniaHumJurisdictions(medievalBalkanJurisdictions(referenceGapJurisdictions(successionJurisdictions(frontier,territory,year,personId),territory),territory),territory,year,personId),territory,year,personId),territory,year,personId),territory,year,personId),territory,year,personId),territory,year,personId);
  if(territory==='Austria Interior') for(const province of ['Carintia','Carniola','Ducado de Estiria'])
    names.push(...pilotJurisdictionsFor(province,year,personId));
  return germanyCompletionJurisdictions(germanSwissJurisdictions(middleEastJurisdictions(northAtlanticJurisdictions(northAfricaLevantJurisdictions(easternEuropeJurisdictions([...new Set(names)],territory,year,personId),territory,year,personId),territory,year,personId),territory,year,personId),territory,year,personId),territory,year,personId);
}

function basePilotJurisdictionsFor(territory, year, personId) {
  if (territory === 'Sacro Imperio') return [];
  if (territory === 'Austria Interior') return ['Austria Interior','Estiria','Carintia','Carniola'];
  if (territory === 'Herzegovina') return ['Núcleo de Herzegovina'];
  if (territory === 'Morea') return personId === 'THEODORE2MOREA' ? ['Núcleo de Mistra'] : [];
  if (territory === 'Lorena') return ['Núcleo de Lorena'];
  if (territory === 'Chipre') return ['Núcleo del reino de Chipre'];
  // 9.4: the same cores follow these dukes onto their Lüneburg and Calenberg governments.
  if (territory === 'Principado de Luneburgo' && personId === 'WILLIAMYOUNGERBRUN') return ['Núcleo de Lüneburg-Celle'];
  if (territory === 'Principado de Calenberg' && personId === 'GEORGEBRUNSCAL') return ['Núcleo de Calenberg-Hannover'];
  if (territory === 'Brunswick') return personId === 'WILLIAMYOUNGERBRUN' ? ['Núcleo de Lüneburg-Celle']
    : personId === 'GEORGEBRUNSCAL' ? ['Núcleo de Calenberg-Hannover'] : [];
  if (territory === 'Baden') return personId === 'CHRISTOPH1BADEN' ? ['Núcleo de Baden']
    : personId === 'BERNHARD3BADEN' ? ['Núcleo de Baden-Baden'] : ['Núcleo de Baden-Durlach'];
  // The elector's lands outside the Mark are part of his government in the
  // map: Pomerania, Magdeburg, Halberstadt, Minden, Mark and Ravensberg.
  if (territory === 'Brandeburgo') return personId === 'JOHNALCHEMIST' ? [] : ['Núcleo de Brandeburgo',
    'Pomerania de Brandeburgo', 'Magdeburgo brandeburgués', 'Halberstadt brandeburgués', 'Minden brandeburgués', 'Mark', 'Ravensberg'];
  if (territory === 'Sajonia') return ['ALBERTSAX','GEORGESAX','HENRYPIOUSSAX'].includes(personId)
    || personId === 'MORITZSAX' && year < 1547 ? ['Sajonia albertina'] : ['Sajonia electoral'];
  if (territory === 'Württemberg') {
    if (year >= 1442 && year < 1482) return personId === 'ULRICH5WURTT'
      ? ['Württemberg-Stuttgart'] : ['Württemberg-Urach'];
    return ['Núcleo de Württemberg'];
  }
  if (territory === 'Hesse') return ['Núcleo de Hesse'];
  if (territory === 'Hesse-Kassel') return ['Núcleo de Hesse-Kassel'];
  if (territory === 'Hesse-Darmstadt') return ['Núcleo de Hesse-Darmstadt'];
  if (territory === 'Países Bajos') return ['Flandes', 'Brabante', 'Limburgo', 'Holanda',
    'Henao', 'Zelanda', 'Artois', 'Namur', 'Luxemburgo', 'Frisia', 'Utrecht',
    'Overijssel', 'Drente', 'Groninga', 'Güeldres', 'Señorío de Malinas'];
  if (territory === 'Hungría') {
    if (personId === 'JUAN1ZAPOLYA') return ['Núcleo oriental de Zápolya'];
    if (personId === 'JUAN2SIGZAPOLYA') return year >= 1551 && year <= 1555 ? [] : ['Transilvania'];
    if (year <= 1525) return ['Hungría', 'Banato húngaro de Jajce'];
    return ['Hungría real', 'Banato húngaro de Jajce', ...(personId === 'FERN1EMP' && year >= 1551 && year <= 1555 ? ['Ocupación habsbúrgica de Transilvania'] : [])];
  }
  if (territory === 'Croacia') return year >= 1527 ? ['Croacia habsbúrgica'] : [];
  if (territory === 'Transilvania' && personId === 'FERN1EMP' && year >= 1551 && year <= 1555) {
    return ['Ocupación habsbúrgica de Transilvania'];
  }
  if (territory === 'Transilvania') return ['Transilvania'];
  if (territory === 'Serbia' && year >= 1402 && year <= 1458) return ['Despotado de Serbia'];
  if (territory === 'Bosnia') return ['Reino de Bosnia'];
  if (territory === 'Valaquia') return ['Principado de Valaquia',
    ...(personId === 'MIRCEA1WAL' && year >= 1402 && year <= 1418 ? ['Núcleos de Dobruja bajo Mircea'] : [])];
  if (territory === 'Moldavia') return ['Principado de Moldavia'];
  if (territory === 'Imperio otomano') return [
    'Hungría otomana', 'Bosnia y Herzegovina otomanas', 'Balcanes meridionales otomanos',
  ];
  if (territory === 'Inglaterra') return ['Inglaterra', 'Plaza inglesa de Calais', 'Plazas inglesas de Guyena'];
  if (territory === 'Irlanda') return ['Núcleo inglés en Irlanda'];
  if (territory === 'Polonia') return ['Corona de Polonia', 'Prusia Real'];
  if (territory === 'Lituania') return ['Gran Ducado de Lituania'];
  if (territory === 'Polonia-Lituania') return year >= 1569
    ? ['Corona de Polonia', 'Gran Ducado de Lituania', 'Prusia Real',
      ...(year <= 1628 ? ['Livonia del Commonwealth'] : [])]
    : [];
  if (territory === 'Mazovia') return ['Ducado de Mazovia'];
  if (territory === 'Prusia') return [year < 1525 ? 'Prusia de la Orden' : 'Prusia ducal'];
  if (territory === 'Dinamarca') return ['Reino de Dinamarca', 'Ösel bajo Dinamarca'];
  if (territory === 'Noruega') return ['Reino de Noruega', 'Islas Feroe bajo la Corona noruega'];
  if (territory === 'Feroe' || territory === 'Islas Feroe') return ['Islas Feroe bajo la Corona noruega'];
  if (territory === 'Suecia') return ['Reino de Suecia', 'Estonia sueca', 'Livonia sueca',
    'Riga bajo Suecia', 'Ösel bajo Suecia', 'Pomerania bajo ocupación sueca',
    'Pomerania sueca', 'Señorío sueco de Wismar'];
  if (territory === 'Escandinavia') return ['Reino de Dinamarca', 'Reino de Noruega', 'Reino de Suecia'];
  if (territory === 'Rusia') return ['Moscovia y Zarato de Rusia'];
  if (territory === 'Curlandia') return ['Ducado de Curlandia'];
  if (territory === 'Holstein') return ['Ducado de Holstein'];
  if (territory === 'Schleswig') return ['Ducado de Schleswig'];
  if (territory === 'Mecklemburgo') return ['Mecklemburgo'];
  if (territory === 'Pomerania') {
    if (year <= 1636) return ['Ducado de Pomerania'];
    if (year <= 1647) return ['Pomerania bajo ocupación sueca'];
    return ['Pomerania sueca', 'Pomerania de Brandeburgo'];
  }
  return [territory];
}

const IMPERIAL_FRAME_LAYER = 'Marco jurídico del Sacro Imperio';
// Reviewed layers by state name, without the « · years · review» suffix.
const layersByState = new WeakMap();
function polityCells(data, name, year) {
  if (!layersByState.has(data)) {
    const index = new Map();
    for (const entry of reviewedMapLayers(data)) {
      const state = entry.name.split(' · ')[0];
      if (!index.has(state)) index.set(state, []);
      index.get(state).push(entry);
    }
    layersByState.set(data, index);
  }
  return (layersByState.get(data).get(name) || []).flatMap(entry => reviewedLayerLocations(data, entry, year));
}
let imperialFrameCache = {data:null, year:null, ids:[]};
// The legal frame is computed for every year from imperialFrame.js through the
// geometric crosswalk. It ignores regional political precedence: a reviewed
// owner of a cell does not take it out of the Empire's legal scope. The
// corridor layer of the same name is only the accepted 1512/1648 snapshot.
export function pilotImperialFrameFor(data, year, day = null) {
  if (data && isNapoleonicYear(year)) return napoleonicImperialFrame(data, pilotImperialFrameFor(data, data.through), year, day);
  if (!data || !Number.isInteger(year) || year < data.from || year > data.through) return [];
  if (imperialFrameCache.data !== data || imperialFrameCache.year !== year) {
    const crosswalk = data.locationCrosswalk?.newIdsByOldId || {};
    const {add, remove} = imperialFrameCellChanges(year);
    const removed = new Set(remove);
    const cells = new Set(imperialFrameIds(year).flatMap(id => crosswalk[id]?.ids || []));
    // 8.3.3: states outside the Empire leave the geometric crosswalk; dated
    // cells and whole member states come in; enclaves leave last.
    const {include, exclude} = imperialFramePolities(year);
    exclude.forEach(name => polityCells(data, name, year).forEach(id => cells.delete(id)));
    add.forEach(id => cells.add(id));
    include.forEach(name => polityCells(data, name, year).forEach(id => cells.add(id)));
    const ids = [...cells].filter(id => !removed.has(id));
    imperialFrameCache = {data, year, ids};
  }
  return [...imperialFrameCache.ids];
}

function imperialFrameContext(data, entry, id, year, day = null) {
  if (!pilotImperialFrameFor(data, year, day).includes(id)) return [];
  const reference = imperialFrameReference(year);
  return [{name: territorialLabel(entry.name, year), layerName: entry.name, corridor: entry.corridor,
    note: reference.note, source: reference.url, activeReason: reference.locator, correction: null}];
}

function pilotVersionFor(entry, year) {
  if (!entry || !Number.isInteger(year)) return null;
  return [...entry.versions].reverse().find(version => version.from <= year) || null;
}

export function pilotLocationsFor(data, territory, year, personId = null) {
  if (!data || !Number.isInteger(year) || year < data.from || year > data.through) return [];
  const byName = layerIndex(data);
  const ids = [...new Set(pilotJurisdictionsFor(territory, year, personId).flatMap(name =>
    reviewedLayerLocations(data, byName.get(name), year, personId)))];
  const scope = authorityMapScope(personId, territory, year);
  return ids.filter(id => (!scope?.ids || scope.ids.includes(id) || archducalLingenIncludes(id, territory, year, personId)) && !scope?.excludedIds?.includes(id));
}

function layerActiveInYear(entry, year, from = 1400, through = 1650) {
  if (entry?.periods) return entry.periods.some(period => period.from <= year
    && year <= (period.through ?? through));
  return !entry?.active || (entry.active.from ?? from) <= year
    && year <= (entry.active.through ?? through);
}

function temporalExtensionFor(entry, year) {
  return (entry?.temporalExtensions || []).find(extension => extension.periods.some(period =>
    period.from <= year && year <= period.through));
}

// Each layer has its own researched span. Expanding the timeline must never
// carry a 1650 border into 1800 merely because it is the last stored version.
export function reviewedLayerCovered(data, entry, year) {
  if (!entry || !Number.isInteger(year) || year < data.from || year > data.through) return false;
  if (temporalExtensionFor(entry, year)) return true;
  const coverage = entry.coverage || data.basePeriod || {from: data.from, through: data.through};
  return coverage.from <= year && year <= coverage.through;
}

export function reviewedLayerActive(data, entry, year) {
  if (!reviewedLayerCovered(data, entry, year)) return false;
  if (temporalExtensionFor(entry, year)) return true;
  const coverage = entry.coverage || data.basePeriod || {from: data.from, through: data.through};
  return layerActiveInYear(entry, year, coverage.from, coverage.through);
}

export function reviewedLayerVersion(data, entry, year) {
  if (!reviewedLayerActive(data, entry, year)) return null;
  const extension = temporalExtensionFor(entry, year);
  return pilotVersionFor(extension || entry, year);
}

export function reviewedLayerEvidence(entry, year) {
  const extension = temporalExtensionFor(entry, year);
  const selected = extension || entry;
  // Detailed citations win over legacy URL-only references to the same page.
  const raw = [...(selected?.active?.source ? [selected.active.source] : []),
    ...(selected?.source ? [selected.source] : []), ...(selected?.sources || [])];
  const sources = [...new Map(raw.map(source => typeof source === 'string'
    ? {url: source, label: 'Fuente de la capa territorial'} : source)
    .filter(source => source?.url).map(source => [source.url, source])).values()];
  return {note: selected?.note || null, sources,
    precision:selected?.precision || entry?.precision || null,
    limitedCore:(selected?.limitedCore ?? entry?.limitedCore ?? false)
      || (selected?.limitedCorePeriods || []).some(period => period.from <= year && year <= period.through),
    activeReason:selected?.active?.reason || (extension ? selected?.note : null)};
}

export function mapSourceReference(source) {
  return typeof source === 'string' ? {url:source,title:'Fuente complementaria'} : source;
}

function applyLayerCorrections(data, entry, ids, year) {
  const corrected = new Set(ids);
  reviewedMapLayers(data);
  const active = (layerIndexes.get(data)?.corrections.get(entry.name) || [])
    .filter(correction => correction.from <= year && year <= correction.through);
  // An explicit dated exclusion wins over a broad earlier inclusion, whatever
  // order the canonical corrections and source groups were merged in.
  active.filter(c => c.action === 'add').forEach(c => corrected.add(c.id));
  active.filter(c => c.action === 'remove').forEach(c => corrected.delete(c.id));
  // A legal framework is an independent reference, not an earlier owner.
  // Regional political precedence must not erase it from the inspector.
  if (entry.name === 'Marco jurídico del Sacro Imperio' || entry.ducalCore) return [...corrected];
  const regionalById = layerIndexes.get(data)?.regionalById;
  for (const id of corrected) {
    const owner = regionalById?.get(id)?.findLast(review => review.from <= year && year <= review.through);
    if (owner && !owner.names.has(entry.name)) corrected.delete(id);
  }
  return [...corrected];
}

export function reviewedLayerLocations(data, entry, year, personId = null) {
  if (!entry || !Number.isInteger(year) || year < data.from || year > data.through) return [];
  const extension = authorityExtensionFor(entry.name, year, personId);
  if (extension) return applyLayerCorrections(data, entry,
    pilotVersionFor(entry, extension.referenceYear)?.ids || [], extension.referenceYear);
  if (!reviewedLayerActive(data, entry, year)) return [];
  return applyLayerCorrections(data, entry, reviewedLayerVersion(data, entry, year)?.ids || [], year);
}

// Political status can differ within one kingdom. Keep the dated regional
// dispute on its own cells instead of hatching every possession of the ruler.
export function reviewedAuthorityConditions(data, territory, year, personId = null) {
  const conditions = new Map();
  const names = pilotJurisdictionsFor(territory, year, personId);
  for (const name of names) {
    const entry = layerIndex(data).get(name);
    const ids = new Set(reviewedLayerLocations(data, entry, year, personId));
    const scope = authorityMapScope(personId, territory, year);
    if (scope?.disputedJurisdictions?.includes(name)) for (const id of ids)
      conditions.set(id,{condition:'control disputado',note:scope.note,sources:[scope.source,...(scope.additionalSources || [])]});
    if (entry?.authorityCondition) for (const id of ids)
      conditions.set(id,{condition:entry.authorityCondition,note:entry.note,sources:reviewedLayerEvidence(entry,year).sources});
    for (const correction of layerIndexes.get(data)?.corrections.get(name) || []) {
      if (!correction.authorityCondition || correction.from > year || correction.through < year || !ids.has(correction.id)) continue;
      conditions.set(correction.id,{condition:correction.authorityCondition,note:correction.reason,
        sources:[{url:correction.source,title:'Fuente del control regional',locator:correction.reason}]});
    }
  }
  const scope = authorityMapScope(personId, territory, year);
  for (const id of scope?.disputedIds || [])
    conditions.set(id, {condition:'control disputado',note:scope.note,sources:[scope.source,...(scope.additionalSources || [])]});
  return conditions;
}

// Prefer a dated, named jurisdiction when the research layer has one. For
// territories not yet migrated, transform their legacy region IDs through
// the audited geometry crosswalk; unmappable/ambiguous regions stay unpainted.
// 7.0.0: `day` (a civil day of the year) gives the cells of 1801–1815 on that day.
export function mapLocationsForGovernment(data, government, year, personId = null, legacyIds = [], day = null) {
  if (!data || !government?.territorio || !Number.isInteger(year)) return [];
  if (isNapoleonicYear(year)) return napoleonicCellsForTerritory(data, government.territorio, year, day, personId);
  if(government.territorio==='Austria'&&government.ambito?.includes('Austria Interior'))
    return [...new Set([...pilotLocationsFor(data,'Austria Interior',year,personId),
      ...(year>=1619?pilotLocationsFor(data,'Austria',year,personId):[])])];
  const chronological=chronologyJurisdictionsFor(government.territorio,year,personId);
  if(chronological?.length === 0 && !pilotJurisdictionsFor(government.territorio,year,personId).length)return [];
  const byName = layerIndex(data);
  const withinDatedLayerRange = year >= data.from && year <= data.through;
  const layers = (withinDatedLayerRange ? pilotJurisdictionsFor(government.territorio, year, personId) : [])
    .map(name => byName.get(name)).filter(Boolean);
  const scope = authorityMapScope(personId, government.territorio, year);
  const inScope = ids => ids.filter(id => (!scope?.ids || scope.ids.includes(id) || archducalLingenIncludes(id, government.territorio, year, personId)) && !scope?.excludedIds?.includes(id));
  if (layers.some(entry => !isCompletionSupplement(entry.name) && reviewedLayerCovered(data, entry, year))) {
    const ids = [...new Set(layers.flatMap(entry => reviewedLayerLocations(data, entry, year, personId)))];
    return applyMapBorderCorrections(inScope(ids), government.territorio, year);
  }
  const crosswalk = data.locationCrosswalk?.newIdsByOldId || {};
  const regionalById = layerIndexes.get(data)?.regionalById;
  const ids = [...new Set(legacyIds.flatMap(id => crosswalk[id]?.ids || []))]
    .filter(id => !regionalById?.get(id)?.some(review => review.from <= year && year <= review.through));
  const supplements = inScope(layers.filter(entry => isCompletionSupplement(entry.name))
    .flatMap(entry => reviewedLayerLocations(data, entry, year, personId)));
  return applyMapBorderCorrections([...new Set([...ids, ...supplements])], government.territorio, year);
}

export function pilotDisputedHungarianClaimsFor(data, personId, year) {
  if (!Number.isInteger(year)) return [];
  if (personId === 'JUAN1ZAPOLYA' && year >= 1526 && year <= 1540) {
    return [{ territory: 'Hungría oriental de Zápolya', color: '#756598',
      ids: pilotLocationsFor(data, 'Hungría', year, personId) }];
  }
  if (personId === 'JUAN2SIGZAPOLYA'
      && ((year >= 1541 && year <= 1550) || (year >= 1556 && year <= 1569))) {
    return [{ territory: 'Transilvania bajo Zápolya', color: '#756598',
      ids: pilotLocationsFor(data, 'Transilvania', year) }];
  }
  return [];
}

export function pilotBurgundianGovernmentsFor(data, personId, year) {
  if (!data?.burgundy || !personId || !Number.isInteger(year)) return [];
  const person = data.burgundy.people.find(item => item.id === personId);
  if (!person) return [];
  return person.governments.flatMap(government => {
    if (year < government.from || year > government.through) return [];
    const version = pilotVersionFor(government, year);
    return version?.ids.length ? [{ territory: government.territory,
      condition: government.condition, from: government.from, through: government.through,
      ids: version.ids }] : [];
  });
}

export function pilotLocationContext(data, id, year, personId = null, day = null) {
  if (data && id && isNapoleonicYear(year)) return napoleonicScopesFor(data, [id], year, day).map(scope => ({
    name: 'Atlas 1801–1815', layerName: 'Atlas 1801–1815', corridor: 'Atlas 1801–1815', note: scope.note,
    source: scope.sources[0]?.url || null, sources: scope.sources, activeReason: scope.sources[0]?.locator || null, correction: null}));
  if (!data || !id || !Number.isInteger(year) || year < data.from || year > data.through) return [];
  const superseded = supersededRegionalLayers(data, year);
  const entries = reviewedMapLayers(data).filter(entry => !superseded.has(entry.name));
  const corridor = entries.flatMap(entry => {
    if (entry.name === IMPERIAL_FRAME_LAYER) return imperialFrameContext(data, entry, id, year, day);
    if (!reviewedLayerLocations(data, entry, year).includes(id)) return [];
    const extension = authorityExtensionFor(entry.name, year);
    const evidence = reviewedLayerEvidence(entry, year);
    return [{
      name: territorialLabel(entry.name, year),
      layerName: entry.name,
      corridor: entry.corridor,
      note: evidence.note,
      source: extension?.source.url || evidence.sources[0]?.url || null,
      activeReason: extension?.note || evidence.activeReason || null,
      correction: (data.overrides || []).find(item => item.territory === entry.name && item.id === id
        && item.from <= year && year <= item.through) || null,
    }];
  });
  const burgundian = pilotBurgundianGovernmentsFor(data, personId, year)
    .filter(government => government.ids.includes(id))
    .filter(government => !corridor.some(entry => entry.name === government.territory))
    .map(government => ({
      name: government.territory,
      corridor: 'Sucesión borgoñona',
      note: 'Atribución del ensayo fechado para la persona seleccionada; los señoríos suplementarios todavía no figuran en su biografía del Atlas.',
      correction: data.burgundy.overrides.find(item => item.territory === government.territory
        && item.id === id && item.action === 'add'
        && item.from <= year && year <= item.through) || null,
    }));
  return [...corridor, ...burgundian];
}
