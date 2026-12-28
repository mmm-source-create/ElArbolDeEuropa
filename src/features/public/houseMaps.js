// V13 · Animated maps by Moving Polygons that take the place of the Atlas map on the page of a house.
import {MP_ORIGIN} from '../labs/charlesVMapLab.js';
import {HOUSE_MAPS} from '../../domain/genealogy/animatedHouses.js';
export {HOUSE_MAPS};

// The page has its own years, play button and language: the embed hides its bar and its language switch.
export function houseEmbedUrl(map, {en = false, theme = 'light', year = map.start} = {}) {
  const params = new URLSearchParams({lang: en ? 'en' : 'es', skin: 'treeofeurope', theme: theme === 'dark' ? 'dark' : 'light',
    year: String(Math.min(map.to, Math.max(year, map.from))), autoplay: '0', controls: '0', languages: '0', autoload: 'true'});
  return `${MP_ORIGIN}/embed/${map.author}/${map.slug}?${params}`;
}
export const houseMapUrl = (map, en = false) => `${MP_ORIGIN}/map/${map.author}/${encodeURIComponent(!en && map.slugEs || map.slug)}`;

// The year of the list that matches a date of the map: the last one reached.
export const cutAt = (years, date) => {
  const year = Number(String(date).slice(0, 4));
  return years.filter(cut => cut <= year).at(-1) ?? years[0];
};

// A dynastic snapshot describes only its own year. When the house has no such
// snapshot the general atlas can still show Europe in that year.
export function houseYearLink(house, snapshots, year, en) {
  const map = HOUSE_MAPS[house];
  if (map ? year >= map.from && year <= map.to : snapshots.includes(year)) return en ? '#lands' : '#tierras';
  if (year >= 1200 && year <= 1815) return `/${en ? 'en' : 'es'}?atlas=1&escena=europa&anio=${year}`;
  return null;
}

export function branchTreeLink(branch, year, en, focus) {
  const params = new URLSearchParams({atlas:'1', vista:'arbol'});
  // The global selector ends in 1815. Clamping a later dynasty year would
  // dim the very person the reader came to see.
  if (year <= 1815) params.set('anio', String(year));
  if (branch.miembros.includes(focus)) params.set('persona',focus);
  for (const id of branch.miembros) params.append('seleccion', id);
  return `/${en ? 'en' : 'es'}?${params}`;
}

// Show all rulers recorded during this year, including both sides of a
// succession. Gaps between two reigns are not periods of government.
export function rulersInYear(branches, year) {
  return branches.flatMap(({id, gobernantes}) => {
    const active = gobernantes.flatMap(({persona, mandatos}) => {
      const byName = new Map();
      for (const {desde, hasta, territorio} of mandatos) {
        if (desde <= year && year <= hasta) byName.set(territorio.key || territorio, territorio);
      }
      return byName.size ? [{persona, territorios: [...byName.values()]}] : [];
    });
    return active.length ? [{rama:id, gobernantes:active}] : [];
  });
}
