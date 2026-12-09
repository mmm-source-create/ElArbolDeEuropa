// 7.9.0 · Free and imperial cities share one theme on the map: an intense pink,
// each city a slightly different shade, so that they are easy to find and to
// tell apart from the princely states of the Empire around them.
import {fnv1a} from '../utils/hash.js';

// Hamburg's imperial status was confirmed by the Reichskammergericht in 1618;
// Bremen's by the Linz diploma of 1646 (data/cartography/german-swiss-expansion-review.json).
const DATED_CITIES = Object.freeze({'Ciudad de Hamburgo': 1618, 'Ciudad de Bremen': 1646});
// Free cities outside the Empire keep their own colour.
const OUTSIDE_EMPIRE = new Set(['Ciudad libre de Riga']);
const CITY_NAME = /^(Ciudad(es)? (imperial(es)?|libres?) de |[^·]+· ciudad imperial)/;

export function isFreeImperialCity(identity, year) {
  if (!identity || OUTSIDE_EMPIRE.has(identity)) return false;
  if (identity in DATED_CITIES) return year >= DATED_CITIES[identity];
  return CITY_NAME.test(identity);
}

// Shades of one intense pink: hue 323–336°, saturation 74–85 %, lightness 47–60 %; the
// other territories of the Empire are capped at 48 % saturation (harmonizeMapColor).
export const FREE_CITY_SHADES = Object.freeze([
  '#EA2A8A', '#E6379A', '#EA3E88', '#DE2183', '#E543A7', '#E42572', '#F04296', '#D81881',
]);

export function freeImperialCityColor(identity, year) {
  return isFreeImperialCity(identity, year) ? FREE_CITY_SHADES[fnv1a(identity) % FREE_CITY_SHADES.length] : null;
}

// The other territories of the Empire leave the cities' band of pink: a colour
// of hue 300–350° that is not dark or greyish turns violet (below 325°) or red.
// Dark wines (Austria, Burgundy) and dusty tones keep their colour.
const toHsl = color => {
  let match = String(color).match(/^hsl\(\s*([\d.]+)[ ,]+([\d.]+)%[ ,]+([\d.]+)%\s*\)$/i);
  if (match) return match.slice(1).map(Number).map((v, i) => i ? v / 100 : v);
  match = String(color).match(/^#([0-9a-f]{6})$/i);
  if (!match) return null;
  const [r, g, b] = [0, 2, 4].map(i => parseInt(match[1].slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  const s = max === min ? 0 : (max - min) / (1 - Math.abs(2 * l - 1));
  let h = max === min ? 0 : max === r ? 60 * (((g - b) / (max - min)) % 6) : max === g ? 60 * ((b - r) / (max - min) + 2) : 60 * ((r - g) / (max - min) + 4);
  if (h < 0) h += 360;
  return [h, s, l];
};
export function isCityPinkBand(color) {
  const hsl = toHsl(color);
  return Boolean(hsl) && hsl[0] >= 300 && hsl[0] <= 350 && hsl[1] >= .3 && hsl[2] >= .38;
}
export function awayFromCityPink(color) {
  if (!isCityPinkBand(color)) return color;
  const [h, s, l] = toHsl(color);
  const hue = h < 325 ? h - 40 : (h + 30) % 360;
  return `hsl(${hue.toFixed(1)} ${(Math.min(s, .48) * 100).toFixed(1)}% ${(l * 100).toFixed(1)}%)`;
}
