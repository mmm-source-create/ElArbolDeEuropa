// The map of every year, 1801–1815 included: the researched layers (reviewedLayers.js) and, for those years, the
// dated transfers (napoleonic/napoleonicMap.js).
import {isNapoleonicYear,napoleonicCellsForTerritory,napoleonicScopesFor,napoleonicImperialFrame} from './napoleonic/napoleonicMap.js';
import {imperialFrameReference} from './imperialFrame.js';
import {authorityExtensionFor} from './atlasAuthorityExtensions.js';
import {supersededRegionalLayers} from './regions/regionalExtentRoutes.js';
import {territorialLabel} from './territorialIdentity.js';
import {IMPERIAL_FRAME_LAYER,pilotBurgundianGovernmentsFor,reviewedImperialFrameFor,reviewedLayerEvidence,
  reviewedLayerLocations,reviewedLocationsForGovernment,reviewedMapLayers} from './reviewedLayers.js';
export {reviewedMapLayers, reviewedLayerNamed, pilotJurisdictionsFor, pilotLocationsFor, reviewedLayerCovered, reviewedLayerActive, reviewedLayerVersion, reviewedLayerEvidence, mapSourceReference, reviewedLayerLocations, reviewedAuthorityConditions, pilotDisputedHungarianClaimsFor, pilotBurgundianGovernmentsFor} from './reviewedLayers.js';

export function pilotImperialFrameFor(data, year, day = null) {
  if (data && isNapoleonicYear(year)) return napoleonicImperialFrame(data, reviewedImperialFrameFor(data, data.through), year, day);
  return reviewedImperialFrameFor(data, year);
}

// 7.0.0: `day` (a civil day of the year) gives the cells of 1801–1815 on that day.
export function mapLocationsForGovernment(data, government, year, personId = null, legacyIds = [], day = null) {
  if (data && government?.territorio && isNapoleonicYear(year))
    return napoleonicCellsForTerritory(data, government.territorio, year, day, personId);
  return reviewedLocationsForGovernment(data, government, year, personId, legacyIds);
}

function imperialFrameContext(data, entry, id, year, day = null) {
  if (!pilotImperialFrameFor(data, year, day).includes(id)) return [];
  const reference = imperialFrameReference(year);
  return [{name: territorialLabel(entry.name, year), layerName: entry.name, corridor: entry.corridor,
    note: reference.note, source: reference.url, activeReason: reference.locator, correction: null}];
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
