// The map entries of the lands a ruler occupied, held under tutelage or counted as allies: the relations are in sphereRelations.js.
import {gobiernosDe} from '../domain/genealogy/personAccessors.js';
import {civilDay, civilRange} from '../domain/time/dayModel.js';
import {idsDeReinoEnAño} from './kingdomMaps.js';
import {mapLocationsForGovernment, reviewedMapLayers, reviewedLayerActive, reviewedLayerLocations} from './locationMapPilot.js';
import {SPHERES, SPHERE_CLASSES} from './sphereRelations.js';
import {territorialIdentity} from './territorialIdentity.js';

const yearOf = date => Number(date.slice(0, 4));
// A whole year shows every relation it had; a chosen day, only those that certainly held that day.
function holds(relation, year, day) {
  if (year < yearOf(relation.from) || year > yearOf(relation.through)) return false;
  if (!Number.isInteger(day)) return true;
  const first = civilDay(relation.from) ?? civilRange(relation.from).last, last = civilDay(relation.through) ?? civilRange(relation.through).first;
  return first <= day && day <= last;
}
function cellsOf(relation, year, data) {
  if (relation.ids) return relation.ids;
  const labels = new Set(relation.labels), only = relation.only && new Set(relation.only), cells = new Set();
  const collect = when => {
    for (const layer of reviewedMapLayers(data)) if (labels.has(territorialIdentity(layer.name)) && reviewedLayerActive(data, layer, when))
      for (const id of reviewedLayerLocations(data, layer, when)) if (!only || only.has(id)) cells.add(id);
  };
  collect(year);
  // States whose cells come from the rulers’ governments, as Bavaria.
  if (!relation.own) for (const label of labels) for (const id of mapLocationsForGovernment(data, {territorio: label}, year, null, idsDeReinoEnAño(label, year)))
    if (!only || only.has(id)) cells.add(id);
  // Occupied cells his own map already holds have no layer of their own that year: take them from the year after.
  if (relation.own) collect(yearOf(relation.through) + 1);
  for (const id of relation.except || []) cells.delete(id);
  return [...cells];
}

export const sphereOf = person => SPHERES[person?.id] || null;
// Occupied cells leave `entries`, so that no occupation reads as sovereignty.
export function applyOccupations(person, year, data, entries) {
  const sphere = sphereOf(person);
  if (!sphere || !data) return;
  for (const relation of sphere.relations) if (relation.own && holds(relation, year, null)) {
    const cells = new Set(cellsOf(relation, year, data));
    for (const entry of entries) if (entry.paint) entry.ids = entry.ids.filter(id => !cells.has(id));
  }
}
export function sphereEntriesFor(person, year, data, ownIds = new Set(), day = null, {occupations = true, dependencies = true} = {}) {
  const sphere = sphereOf(person);
  if (!sphere || !data) return [];
  const office = gobiernosDe(person).find(g => g.territorio === sphere.territory && g.desde <= year && year <= g.hasta);
  if (!office) return [];
  const taken = new Set(ownIds);
  // Two relations in one year: the later one is shown.
  return sphere.relations.filter(relation => holds(relation, year, relation.own ? null : day) && (relation.own ? occupations : dependencies))
    .sort((a, b) => a.from < b.from ? 1 : a.from > b.from ? -1 : 0).flatMap(relation => {
      const ids = cellsOf(relation, year, data).filter(id => !taken.has(id));
      if (!ids.length) return [];
      for (const id of ids) taken.add(id);
      const cls = SPHERE_CLASSES[relation.cls];
      return [{person, government: null, claim: null, territory: relation.label, colorTerritory: sphere.territory, color: sphere[relation.cls],
        kind: cls.kind, paint: true, ids, satellite: relation.cls,
        relationship: {id: `esfera-${person.id}-${relation.from}-${relation.label}`, type: 'esfera', subject: relation.labels?.length === 1 ? relation.labels[0] : relation.label,
          subjectLabel: relation.label, overlord: sphere.territory, overlordOffice: office, from: yearOf(relation.from), through: yearOf(relation.through),
          link: cls.link, linkEn: cls.linkEn, prefix: cls.prefix, prefixEn: cls.prefixEn, sources: relation.sources, note: relation.note},
        mapSources: relation.sources, mapNote: relation.note}];
    });
}
