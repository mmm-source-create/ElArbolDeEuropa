import {normalizarBusquedaPublica, textoBusquedaPersona} from '../../../domain/people/personLabels.js';
import {featuredOrder} from '../catalogPreview.js';

export const PEOPLE_ORDERS = ['destacadas', 'alfabetico', 'nacimiento', 'recientes'];
const initial = item => normalizarBusquedaPublica(item.nombre).charAt(0).toUpperCase();
const search = item => normalizarBusquedaPublica(textoBusquedaPersona(item));

export const peopleValues = {
  century: item => item.siglo == null ? [] : [item.siglo],
  role: item => item.papel ? [item.papel] : [],
  region: item => item.region ? [item.region] : [],
  letter: item => [initial(item)],
};
export function peopleTests({query = '', century = '', role = '', region = '', letter = ''}) {
  const q = normalizarBusquedaPublica(query.trim());
  return {
    query: item => !q || search(item).includes(q),
    century: item => !century || String(item.siglo) === century,
    role: item => !role || item.papel === role,
    region: item => !region || item.region === region,
    letter: item => !letter || initial(item) === letter,
  };
}

// Without a recorded birth, thirty years before the death: only to place the person in the order.
const birth = item => Number.isFinite(item.nac) ? item.nac : Number.isFinite(item.muer) ? item.muer - 30 : null;
export function orderPeople(items, order, query = '', locale = 'es') {
  const byName = (a, b) => a.nombre.localeCompare(b.nombre, locale);
  const byBirth = sign => (a, b) => (birth(a) === null) - (birth(b) === null) || sign * (birth(a) - birth(b)) || byName(a, b);
  const list = order === 'alfabetico' ? items.slice().sort(byName) : order === 'nacimiento' ? items.slice().sort(byBirth(1)) : order === 'recientes' ? items.slice().sort(byBirth(-1)) : featuredOrder(items, locale);
  const q = normalizarBusquedaPublica(query.trim());
  if (!q || order !== 'destacadas') return list;
  // A search by relevance puts the names that begin with the words first, then those that contain them.
  const rank = item => { const name = normalizarBusquedaPublica(item.nombre); return name === q ? 0 : name.startsWith(q) ? 1 : name.includes(q) ? 2 : 3; };
  return list.map(item => [rank(item), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item);
}
