import {rankedMatches} from '../search/rankedMatches.js';

// The index holds labels and links only; full records load after navigation.
export function homeSearchResults(items, query, limit = 8) {
  return rankedMatches(items, query).slice(0, limit).map(result => result.item);
}

export function featuredPeopleForLocale(featured, people) {
  const byId = new Map(people.map(person => [person.id,person]));
  return featured.map(person => {
    const translated = byId.get(person.id);
    if (!translated) throw Error(`Missing featured English person: ${person.id}`);
    return translated;
  });
}
