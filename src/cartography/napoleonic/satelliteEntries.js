// The map entries of Napoleon’s dependent states: who depended on him is in satellites1815.js, the cells in the map of 1801–1815.
import {gobiernosDe} from '../../domain/genealogy/personAccessors.js';
import {civilDay, civilRange} from '../../domain/time/dayModel.js';
import {isNapoleonicYear, napoleonicBase, napoleonicCellAt} from './napoleonicMap.js';
import {NAPOLEONIC_SATELLITES, SATELLITE_CLASSES, SATELLITE_OVERLORD} from './satellites1815.js';

const ownerOf = satellite => new Set([...(satellite.polities || []).map(id => `polity:${id}`), ...(satellite.labels || []).map(name => `label:${name}`)]);
const MATCHERS = NAPOLEONIC_SATELLITES.map(satellite => ({satellite, owners: ownerOf(satellite),
  first: civilDay(satellite.from), last: civilDay(satellite.through)}));

// The dependent states of one day (31 December when only the year is given), grouped by state. `ownIds` are the cells he ruled himself.
export function satelliteEntriesFor(person, year, data, ownIds = new Set(), day = null) {
  if (person?.id !== SATELLITE_OVERLORD || !data || !isNapoleonicYear(year)) return [];
  const on = Number.isInteger(day) ? day : civilRange(String(year)).last;
  const active = MATCHERS.filter(({first, last}) => first <= on && on <= last);
  const office = gobiernosDe(person).find(g => ['Francia', 'República francesa'].includes(g.territorio) && g.desde <= year && year <= g.hasta);
  if (!active.length || !office) return [];
  const base = napoleonicBase(data), states = new Map();
  for (const id of base.cells.keys()) {
    if (ownIds.has(id)) continue;
    const cell = napoleonicCellAt(data, id, year, on);
    // A state that existed in 1800 has the name of that map, also in the cells it gained later.
    const label = cell.polityId ? cell.polity.label || base.states.get(cell.polityId).label : cell.cell.label;
    const found = active.find(({owners}) => owners.has(cell.polityId ? `polity:${cell.polityId}` : `label:${cell.cell.label}`));
    if (!found) continue;
    const name = found.satellite.label || label;
    if (!states.has(name)) states.set(name, {satellite: found.satellite, ids: []});
    states.get(name).ids.push(id);
  }
  return [...states].map(([name, {satellite, ids}]) => {
    const cls = SATELLITE_CLASSES[satellite.cls];
    return {person, government: null, claim: null, territory: name, colorTerritory: 'Francia', color: cls.color,
      kind: satellite.disputed ? 'disputed' : 'dependency', paint: true, ids, satellite: satellite.cls,
      relationship: {id: `napoleon-${name}`, type: 'satelite', subject: satellite.subject || name, subjectLabel: name, overlord: 'Imperio francés',
        overlordOffice: office, from: Number(satellite.from.slice(0, 4)), through: Number(satellite.through.slice(0, 4)),
        link: cls.link, linkEn: cls.linkEn, sources: satellite.sources, note: satellite.note},
      mapSources: satellite.sources, mapNote: satellite.note};
  });
}
