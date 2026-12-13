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
const MONTHS = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
// «12 de diciembre de 2026», “12 December 2026”.
export function reviewDate(value, locale = 'es') {
  const match = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return '';
  const [, y, m, d] = match.map(Number);
  return locale === 'en' ? `${d} ${MONTHS.en[m - 1]} ${y}` : `${d} de ${MONTHS.es[m - 1]} de ${y}`;
}
