import {fnv1a} from '../utils/hash.js';
import {FRENCH_FIEF_TINTS} from './frenchFiefTints.js';
// One shared swatch for the dynasty, the Republic and its delegated offices.
export const ORANGE_NASSAU = '#C08A38';
export const FRENCH_CROWN_COLOR = '#295D8E';
export const BURGUNDIAN_COLOR = '#8E295C';
export const ENGLISH_CROWN_COLOR = '#7A4F3B';
export const GREAT_BRITAIN_COLOR = '#745B3D';
export const SCHLESWIG_HOLSTEIN_COLOR = '#997B50';
export const SAVOY_COLOR = '#8175A7';
// The Commonwealth stays apart from the violet Bohemian crown, Moravia and
// Transylvania that border it.
export const POLAND_LITHUANIA_COLOR = '#C4627A';
export const KAZAKH_KHANATE_COLOR = '#9E389F';
// Lighter tints of the royal blue: a fief or apanage reads as part of the
// kingdom, while each principality keeps a tone of its own. Neighbours never
// share a tint (see build-french-fief-tints.mjs).
const FALLBACK_TINTS = ['#5B84B1', '#7FA3C7', '#47739C', '#6E8FB8', '#4E91B0', '#3F7AA6'];
export const frenchFiefColor = identity => FRENCH_FIEF_TINTS[identity]
  || FALLBACK_TINTS[fnv1a(identity) % FALLBACK_TINTS.length];
export const ARAGON_CROWN_COLOR = '#BA3737';
// Tints of the Aragonese red for the Crown's vassals, chosen so that vassals
// bordering each other in the same years keep different tones. A city held by
// the king himself (Montpellier) takes the royal red or Majorca's tint.
const ARAGON_VASSAL_TINTS = Object.freeze({
  'Atenas': '#D9786C', 'Ducado de Neopatria': '#A6413A', 'Condado de Salona': '#E59A8E',
  'Mallorca': '#D9786C', 'Judicado de Arborea': '#D9786C', 'Vizcondado de Carcasona': '#D9786C', 'Vizcondados Trencavel': '#D9786C',
  'Bearne': '#C85C50', 'Condado de Bigorra': '#D9786C', 'Toulouse': '#E59A8E', 'Foix': '#A6413A', 'Pallars Sobirà': '#E59A8E', 'Provenza': '#C85C50',
});
export const aragonVassalColor = relation => relation.holder === 'Aragón' ? ARAGON_CROWN_COLOR
  : ARAGON_VASSAL_TINTS[relation.holder || relation.subject] || '#C85C50';
// Tints of each overlord's colour for its tributaries and fiefs, in the same
// spirit: the dependency reads as the overlord's while neighbouring
// dependencies keep different tones (Wallachia, Moldavia and Transylvania all
// border each other and the Ottoman provinces). Poland's own magenta gives way
// to the Commonwealth's rose in 1569.
const TRIBUTARY_TINTS = Object.freeze({
  'schleswig-denmark':'#BB827D','rugen-denmark':'#BF8B84','pomerania-denmark':'#AD6C66',
  'kyiv-horde':'#9F863E','galicia-volhynia-horde':'#B29750','vladimir-horde':'#8C7539','moscow-horde':'#A18B4B','novgorod-horde':'#AF9B61',
  'bosnia-louis-hungary':'#D79D65','ragusa-louis-hungary':'#E6B78C','wallachia-louis-hungary':'#CCA578','wallachia-reconciliation-louis-hungary':'#CCA578','moldavia-peter-louis-hungary':'#E8C69F','podolia-louis-hungary':'#D8A056','serbia-lazar-louis-hungary':'#E0B176','serbia-rastislalic-louis-hungary':'#C58D57','vidin-louis-hungary':'#EDCCA7',
  'wallachia-ottoman': '#6FA59B', 'moldavia-ottoman': '#A5CCC2', 'transylvania-ottoman': '#4F9A80',
  'crimea-ottoman': '#7DB3A6', 'serbia-ottoman': '#9CC9BC', 'byzantium-ottoman': '#A3CBC0', 'tarnovo-ottoman': '#5E9C8E',
  'morea-ottoman': '#8DBFB2', 'trebizond-ottoman': '#94C3B7', 'ragusa-ottoman': '#86BBAE', 'archipelago-ottoman': '#86BBAE',
  'courland-lithuania': '#7F6CB5', 'courland-commonwealth': '#DE9DAC',
  'prussia-order-poland': '#E9A3E0', 'perm-moscow': '#93A97F', 'novgorod-moscow': '#8FA67C',
  'granada-castile-jaen': '#F4EC94', 'murcia-castile-alcaraz': '#C9BE3E', 'menorca-mallorca-capdepera': '#C77A73',
  'brittany-angevin': ENGLISH_CROWN_COLOR, 'brittany-mauclerc': ENGLISH_CROWN_COLOR, 'brittany-montfort': ENGLISH_CROWN_COLOR, 'ferrara-papacy':'#B49757', 'urbino-papacy':'#C6A66C', 'naples-papacy':'#BAA373', 'parma-papacy':'#A98B58', 'tunis-hafsid-spain':'#DED174', 'tlemcen-zayyanid-spain':'#D4BE62',
  'hejaz-mamluk': '#D6B47E', 'hejaz-ottoman': '#7FB8A8',
  // 8.3.2: the counties and viscounties under the Angevin dukes of Aquitaine read
  // as part of the English king's lands (tints of the English brown), not as neutral grey.
  'aquitaine-angevin-angulema': '#B98B72', 'aquitaine-angevin-périgord': '#A0705A', 'aquitaine-angevin-vizcondado-de-limoges': '#8E6450',
  'aquitaine-angevin-la-marche': '#C9A28A', 'aquitaine-angevin-auvernia': '#B98B72', 'aquitaine-angevin-ventadour': '#A0705A',
  'aquitaine-angevin-vizcondado-de-turena': '#C9A28A', 'aquitaine-angevin-albret': '#B98B72', 'aquitaine-angevin-armagnac': '#8E6450',
});
// 6.4.6: a vassal that keeps its own polity colour (Naples, Prussia) shows its
// overlord in the colour of the pattern's lines, the overlord's map colour.
export const overlordMarkColor = (relation, year) => relation.overlord === 'Estados Pontificios' ? '#C9C6AE'
  : relation.overlord === 'Polonia' ? (year >= 1492 && year <= 1500 ? '#da63cc' : '#C4627A') : null;
export const HORDE_TRIBUTARY_COLORS = new Set(['kyiv-horde','galicia-volhynia-horde','vladimir-horde','moscow-horde','novgorod-horde'].map(id => TRIBUTARY_TINTS[id]));
// 6.0.14: Prussia's overlord is Poland in union with Lithuania, so its tint
// follows the union colour, except in 1492–1500, when the two had different kings.
const POLISH_FIEFS = new Set(['prussia-poland', 'prussia-order-poland']);
export const tributaryColor = (relation, year) => relation.id==='archducal-spanish-dependency'?'#C5A62B':relation.id==='schleswig-denmark'&&year>=1460&&year<=1656?SCHLESWIG_HOLSTEIN_COLOR:POLISH_FIEFS.has(relation.id)
  ? (year >= 1492 && year <= 1500 ? '#E9A3E0' : '#E3A6B5') : TRIBUTARY_TINTS[relation.id] || '#9AA59A';
export function authorityColor(entry, territorialColor) {
  if (entry.color) return entry.color;
  const government = entry.government;
  if (/estat[uú]der/i.test(government?.titulo || '') || government?.clase === 'estatuderato'
      || government?.territorio === 'Países Bajos' && /regencia del cargo hereditario/i.test(government?.nota || '')) return ORANGE_NASSAU;
  if (entry.kind === 'delegated' || ['regencia','gobierno delegado'].includes(government?.condicion)
      || /gobernador|regente|virrey/i.test(government?.titulo || '')) return '#907085';
  return territorialColor;
}

// 6.0.12: the common map's colours, harmonised. Regional tables use colours up
// to 90% saturated; capping saturation and keeping lightness in a middle band
// makes them read as one palette while keeping each hue.
const HARMONY_CACHE = new Map();
export function harmonizeMapColor(color) {
  if (typeof color !== 'string') return color;
  if (HARMONY_CACHE.has(color)) return HARMONY_CACHE.get(color);
  let h, s, l;
  const hsl = color.match(/^hsl\(\s*([\d.]+)[ ,]+([\d.]+)%[ ,]+([\d.]+)%\s*\)$/i);
  if (hsl) [h, s, l] = [Number(hsl[1]), Number(hsl[2]) / 100, Number(hsl[3]) / 100];
  else if (/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(color)) {
    const hex = color.length === 4 ? [...color.slice(1)].map(c => c + c).join('') : color.slice(1);
    const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    l = (max + min) / 2; s = max === min ? 0 : (max - min) / (1 - Math.abs(2 * l - 1));
    h = max === min ? 0 : max === r ? 60 * (((g - b) / (max - min)) % 6) : max === g ? 60 * ((b - r) / (max - min) + 2) : 60 * ((r - g) / (max - min) + 4);
    if (h < 0) h += 360;
  } else { HARMONY_CACHE.set(color, color); return color; }
  const S = Math.min(s, .48), L = Math.min(Math.max(l, .36), .58);
  const out = (S === s && L === l) ? color : `hsl(${h.toFixed(1)} ${(S * 100).toFixed(1)}% ${(L * 100).toFixed(1)}%)`;
  HARMONY_CACHE.set(color, out);
  return out;
}
