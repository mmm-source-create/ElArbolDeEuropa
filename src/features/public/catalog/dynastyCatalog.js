import {normalizarBusquedaPublica} from '../../../domain/people/personLabels.js';

export const DYNASTY_ORDERS = ['destacadas', 'personas', 'antiguas', 'alfabetico'];
export const dynastyValues = {
  century: item => item.siglos || [],
  region: item => item.regiones || [],
  history: item => item.editorial ? ['1'] : [],
  letter: item => [normalizarBusquedaPublica(item.nombre).charAt(0).toUpperCase()],
};
const names = item => [item.nombre, ...(item.aliases || [])].map(normalizarBusquedaPublica);

export function dynastyTests({query = '', century = '', region = '', history = '', letter = ''}) {
  const q = normalizarBusquedaPublica(query.trim());
  return {
    query: item => !q || [...names(item), ...(item.miembros || []).map(p => normalizarBusquedaPublica(p.nombre))].some(text => text.includes(q)),
    century: item => !century || (item.siglos || []).some(n => String(n) === century),
    region: item => !region || (item.regiones || []).includes(region),
    history: item => !history || Boolean(item.editorial),
    letter: item => !letter || dynastyValues.letter(item)[0] === letter,
  };
}

// The list arrives in the order of the Atlas: most connected houses first.
export function orderDynasties(items, order, query = '', locale = 'es') {
  const byName = (a, b) => a.nombre.localeCompare(b.nombre, locale);
  const list = items.slice();
  if (order === 'alfabetico') list.sort(byName);
  if (order === 'personas') list.sort((a, b) => b.total - a.total || byName(a, b));
  if (order === 'antiguas') list.sort((a, b) => (a.desde ?? 9999) - (b.desde ?? 9999) || byName(a, b));
  const q = normalizarBusquedaPublica(query.trim());
  if (!q || order !== 'destacadas') return list;
  // The house itself before the houses that only share a person with that name.
  const rank = item => names(item).some(name => name.startsWith(q)) ? 0 : names(item).some(name => name.includes(q)) ? 1 : 2;
  return list.map(item => [rank(item), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item);
}

export function dynastyFacets(items) {
  const count = key => { const found = new Map(); for (const item of items) for (const value of dynastyValues[key](item)) found.set(value, (found.get(value) || 0) + 1); return [...found]; };
  return {siglos: count('century').sort((a, b) => a[0] - b[0]), regiones: count('region').sort((a, b) => b[1] - a[1]), historia: count('history'), letras: count('letter').sort((a, b) => a[0].localeCompare(b[0]))};
}
