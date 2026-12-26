// 8.5.1 · The external identifiers of a person (src/data/authorityIds851.json, verified against the person's own
// sources and dates by scripts/research/authority-ids-851.mjs), as links: shown on the page and given in `sameAs`.
const AUTHORITIES = [
  ['wikidata', 'Wikidata', id => `https://www.wikidata.org/wiki/${id}`],
  ['gnd', 'GND', id => `https://d-nb.info/gnd/${id}`],
  ['viaf', 'VIAF', id => `https://viaf.org/viaf/${id}`],
  ['bnf', 'BnF', id => `https://catalogue.bnf.fr/ark:/12148/cb${id}`],
  ['dbe', 'DB~e (RAH)', id => `https://dbe.rah.es/biografias/${id}`],
];
export function authorityLinks(ids) {
  if (!ids) return [];
  return AUTHORITIES.filter(([key]) => typeof ids[key] === 'string' && ids[key]).map(([key, label, url]) => ({key, label, id: key === 'dbe' ? ids[key].split('/')[0] : ids[key], url: url(ids[key])}));
}
