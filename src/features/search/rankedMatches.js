import {normalizarBusquedaPublica} from '../../domain/people/personLabels.js';

// How the index of the site is searched (scripts/generate/generate-home-search.mjs). Pure functions.
const ROMAN = ['', 'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii', 'xiv', 'xv', 'xvi', 'xvii', 'xviii', 'xix', 'xx', 'xxi', 'xxii', 'xxiii'];
const prepared = new WeakMap();
const starts = (text, word) => text.startsWith(word) || text.includes(` ${word}`) || text.includes(`-${word}`);

function prepare(items) {
  if (!prepared.has(items)) prepared.set(items, items.map((item, order) => {
    const name = normalizarBusquedaPublica(item.name), aliases = [...(item.aliases || []), ...(item.searchAliases || [])].map(normalizarBusquedaPublica);
    return {item, order, name, aliases, terms: [name, ...aliases, normalizarBusquedaPublica(item.context || '')].join(' ')};
  }));
  return prepared.get(items);
}

// «Carlos 5» is «Carlos V».
export const romanNumeral = text => text.replace(/ (\d{1,2})$/, (all, n) => ROMAN[n] ? ` ${ROMAN[n]}` : all);

// Every match, the best first: the exact name, the names that start as written, the words of a name and the rest.
// «Carlos 5» also finds «Carlos V». An exact house stays ahead of its many members.
export function rankedMatches(items, query) {
  const written = normalizarBusquedaPublica(query).trim().replace(/\s+/g, ' ');
  if (written.length < 2) return [];
  const text = romanNumeral(written), words = text.split(' ');
  return prepare(items).flatMap(({item, order, name, aliases, terms}) => {
    if (!words.every(word => terms.includes(word))) return [];
    const exact = name === text || aliases.includes(text);
    const score = exact ? 0 : name.startsWith(text) ? 1 : words.every(word => starts(name, word)) ? 2 : words.every(word => starts(terms, word)) ? 3 : 4;
    return [{item, order, score, house: exact && item.type === 'dynasty'}];
  }).sort((a, b) => a.score - b.score || Number(b.house) - Number(a.house) || a.order - b.order).map(({item, score}) => ({item, score}));
}
