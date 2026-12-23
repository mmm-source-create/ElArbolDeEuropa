// 8.3.5: a territory page with nothing of its own (no rulers, people, houses,
// events, stories, related entities, unions, successions, map stages or text)
// is kept for visitors but marked noindex,follow and left out of the sitemaps.
// Both editions share the same fields (generate-territorios, english-entities).
const filled = value => Array.isArray(value) ? value.length > 0 : Boolean(value && typeof value === 'object' && Object.keys(value).length);
const written = value => String(value || '').trim().length > 0;

export function isThinTerritory(data) {
  if (!data) return false;
  const lists = [data.gobiernos, data.personas, data.dinastias, data.eventos, data.historias, data.relacionados,
    data.componentes, data.uniones, data.evolucion, data.pertenencias, data.parteDe, data.incluye, data.etapas, data.sucesiones?.relevos, data.sucesiones?.crisis];
  return !lists.some(filled) && !written(data.resumen) && !written(data.description) && !data.editorial;
}
