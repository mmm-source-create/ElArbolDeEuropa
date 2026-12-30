import {rankedMatches} from './rankedMatches.js';

// The results of the search window, by kind. Pure functions; the order of the matches is in rankedMatches.js, which the
// box of the home page uses on its own.
export const YEARS = {min: 1000, max: 1815};
// A year on its own opens Europe at that moment, on its page when it has one and otherwise on the map of the Atlas.
export function yearItems(items, query, locale) {
  const year = /^\s*\d{3,4}\s*$/.test(query) ? Number(query) : NaN;
  if (!Number.isInteger(year) || year < YEARS.min || year > YEARS.max) return [];
  const en = locale === 'en', page = items.find(item => item.type === 'year' && item.year === year);
  return [...(page ? [page] : []), {type: 'year', year, name: en ? `Europe in ${year} on the map` : `Europa en ${year} en el mapa`, context: en ? 'Atlas · who ruled each land' : 'Atlas · quién gobernaba cada tierra', path: `/${locale}?atlas=1&anio=${year}&panel=europa`}];
}

const LIMITS = {person: 6, dynasty: 3, territory: 4, event: 4, story: 3, question: 3, year: 2, tool: 3};
// The matches by kind, each kind in the place of its best match. `total` counts the ones not shown too.
export function groupedMatches(items, query, {locale = 'es', tools = []} = {}) {
  const years = yearItems(items, query, locale), groups = new Map();
  const add = (item, score) => {
    if (!groups.has(item.type)) groups.set(item.type, {type: item.type, total: 0, score, items: []});
    const group = groups.get(item.type);
    group.total += 1;
    if (group.items.length < LIMITS[item.type]) group.items.push(item);
  };
  years.forEach(item => add(item, -1));
  for (const {item, score} of rankedMatches(items, query)) if (!(years.length && item.type === 'year')) add(item, item.year && String(item.year) === query.trim() ? 0 : score);
  for (const {item, score} of rankedMatches(tools, query)) add(item, score);
  return [...groups.values()].sort((a, b) => a.score - b.score);
}
