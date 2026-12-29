// The English address of each person, computed at generate time (generate-english-v6-runtime.mjs).
// The browser gets the published ones with the route table (englishRoutes.json) and, from here,
// only the exceptions, in src/generated/englishPersonSlugs.json.
import {slugPublico} from '../../domain/people/personLabels.js';
import {ENGLISH_SLUGS_616} from '../../data/englishSlugs616.js';
import {ENGLISH_SLUGS_618} from '../../data/englishSlugs618.js';

// Only people with an English name of their own have a page in English: otherwise thousands of /en/
// addresses would lead to text in Spanish. `names`: id → the name behind the address.
export function englishPersonSlugs(people, names, published) {
  const english = people.filter(person => names[person.id]);
  const count = {};
  for (const person of english) { const base = slugPublico(names[person.id]); count[base] = (count[base] || 0) + 1; }
  const publishedSlug = new Map(published.map(({id, en}) => [id, en]));
  const extra = {}, earlier = {}, withName = new Set();
  for (const {id} of english) {
    withName.add(id);
    const base = slugPublico(names[id]);
    // 6.0.16: URLs built from machine-translated names use the corrected slug (see englishSlugs616.js).
    const own = ENGLISH_SLUGS_618.people[id]?.en || ENGLISH_SLUGS_616[id]?.en || (count[base] > 1 ? `${base}-${slugPublico(id)}` : base);
    // 7.16.1: the published address wins. The older one still opens the right person.
    if (!publishedSlug.has(id)) extra[id] = own;
    else if (publishedSlug.get(id) !== own) earlier[own] = id;
  }
  return {extra, earlier, without: published.map(route => route.id).filter(id => !withName.has(id))};
}
