// V17 · The page of disputed parentages, one address in each language. Only the addresses live here; the texts are in disputas.js.
export const DISPUTES_PATH = Object.freeze({es: '/es/genealogias-discutidas', en: '/en/disputed-genealogies'});
export const DISPUTES_SLUG = Object.freeze({es: 'genealogias-discutidas', en: 'disputed-genealogies'});
export const disputesLocale = path => {
  const clean = String(path).replace(/(.)\/$/, '$1');
  return clean === DISPUTES_PATH.es ? 'es' : clean === DISPUTES_PATH.en ? 'en' : null;
};
export const disputesSlugLocale = slug => slug === DISPUTES_SLUG.es ? 'es' : slug === DISPUTES_SLUG.en ? 'en' : null;
