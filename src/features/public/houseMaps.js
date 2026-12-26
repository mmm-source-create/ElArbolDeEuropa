// V13 · Animated maps by Moving Polygons that take the place of the Atlas map on the page of a house.
import {MP_ORIGIN, HABSBURG_MAP} from '../labs/charlesVMapLab.js';

// `to` is the last year of our rulers: playback stops there, though the map of Nassau goes on to 2026.
export const HOUSE_MAPS = {
  Habsburgo: {...HABSBURG_MAP, from: 1273, to: 1918, start: 1550},
  Nassau: {author: 'chrisjager', slug: 'the-house-of-nassau-1160-2026-orange-and-luxembourg', from: 1160, to: 1905, start: 1590},
};

// The page has its own years, play button and language: the embed hides its bar and its language switch.
export function houseEmbedUrl(map, {en = false, theme = 'light', year = map.start} = {}) {
  const params = new URLSearchParams({lang: en ? 'en' : 'es', skin: 'treeofeurope', theme: theme === 'dark' ? 'dark' : 'light',
    year: String(Math.max(year, map.from)), autoplay: '0', controls: '0', languages: '0', autoload: 'true'});
  return `${MP_ORIGIN}/embed/${map.author}/${map.slug}?${params}`;
}
export const houseMapUrl = map => `${MP_ORIGIN}/map/${map.author}/${map.slug}`;

// The year of the list that matches a date of the map: the last one reached.
export const cutAt = (years, date) => {
  const year = Number(String(date).slice(0, 4));
  return years.filter(cut => cut <= year).at(-1) ?? years[0];
};
