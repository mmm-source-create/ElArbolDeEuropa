// Atlas 2nd pass: the browser receives the reviewed map layers without their
// sources (generate-map-assets.mjs). This joins them back, by position, when a
// region is inspected. Painting never reads them.
const joined = new WeakMap();
const join = (entries = [], sources = []) => entries.map((entry, index) => sources[index] ? {...entry, sources: sources[index]} : entry);
export function withLayerSources(data, sources) {
  if (!data || !sources) return data;
  if (!joined.has(data)) joined.set(data, {...data,
    territories: join(data.territories, sources.territories),
    additionalTerritories: join(data.additionalTerritories, sources.additionalTerritories)});
  return joined.get(data);
}
