// V17 · The addresses of the question pages: /es/pregunta/<slug> and /en/question/<slug>, with their indexes
// /es/preguntas and /en/questions. Only the slugs live here, so the routing code does not carry the texts
// (src/content/preguntas/preguntas.js). The order is that of the index.
export const QUESTION_ROUTES = Object.freeze([
  {id: 'habsburgo-espana', es: 'como-llegaron-los-habsburgo-al-trono-de-espana', en: 'how-did-the-habsburgs-come-to-rule-spain'},
  {id: 'carlos-v-enrique-viii', es: 'que-parentesco-tenian-carlos-v-y-enrique-viii', en: 'how-were-charles-v-and-henry-viii-related'},
  {id: 'maria-estuardo-isabel-i', es: 'que-parentesco-tenian-maria-estuardo-e-isabel-i', en: 'how-were-mary-queen-of-scots-and-elizabeth-i-related'},
  {id: 'descendientes-reyes-catolicos', es: 'que-reyes-descendian-de-los-reyes-catolicos', en: 'which-kings-descended-from-ferdinand-and-isabella'},
  {id: 'matrimonios-habsburgo', es: 'por-que-los-habsburgo-se-casaban-entre-parientes', en: 'why-did-the-habsburgs-marry-their-relatives'},
  {id: 'borbones-espana', es: 'como-llegaron-los-borbones-al-trono-de-espana', en: 'how-did-the-bourbons-come-to-rule-spain'},
  {id: 'utrecht-territorios', es: 'que-territorios-perdio-espana-en-utrecht', en: 'what-territories-did-spain-lose-at-utrecht'},
  {id: 'eduardo-iii-francia', es: 'por-que-eduardo-iii-reclamo-el-trono-de-francia', en: 'why-did-edward-iii-claim-the-french-throne'},
  {id: 'jorge-i-gran-bretana', es: 'por-que-jorge-i-heredo-el-trono-britanico', en: 'why-did-george-i-inherit-the-british-throne'},
  {id: 'napoleon-maria-antonieta', es: 'que-parentesco-tenian-napoleon-y-maria-antonieta', en: 'how-were-napoleon-and-marie-antoinette-related'},
]);
export const QUESTION_BASE = Object.freeze({es: '/es/pregunta', en: '/en/question'});
export const QUESTION_INDEX = Object.freeze({es: '/es/preguntas', en: '/en/questions'});
// Data file of each page in /catalogos: pregunta-<slug>.json, question-<slug>.json; the indexes preguntas.json, questions.json.
export const QUESTION_INDEX_SLUG = Object.freeze({es: 'preguntas', en: 'questions'});
export const questionPath = (route, locale) => `${QUESTION_BASE[locale]}/${route[locale]}`;
export const questionCatalogSlug = (route, locale) => `${locale === 'en' ? 'question' : 'pregunta'}-${route[locale]}`;
// The picture shown when the page is shared, drawn by scripts/assets/question-cards.mjs.
export const questionCard = (route, locale) => `/preguntas-img/${route.id}-${locale}.jpg`;
export const questionRouteById = id => QUESTION_ROUTES.find(route => route.id === id) || null;

// The question a path names, with its locale, or null.
export function questionFromPath(pathname) {
  const match = String(pathname).replace(/(.)\/$/, '$1').match(/^\/(es\/pregunta|en\/question)\/([a-z0-9]+(?:-[a-z0-9]+)*)$/);
  if (!match) return null;
  const locale = match[1].startsWith('en') ? 'en' : 'es', route = QUESTION_ROUTES.find(item => item[locale] === match[2]);
  return route ? {route, locale} : null;
}
// The question a catalogue slug names (pregunta-…, question-…), with its locale, or null.
export function questionFromCatalogSlug(slug) {
  const match = String(slug).match(/^(pregunta|question)-([a-z0-9-]+)$/);
  if (!match) return null;
  const locale = match[1] === 'question' ? 'en' : 'es', route = QUESTION_ROUTES.find(item => item[locale] === match[2]);
  return route ? {route, locale} : null;
}
export const questionIndexLocale = path => {
  const clean = String(path).replace(/(.)\/$/, '$1');
  return clean === QUESTION_INDEX.es ? 'es' : clean === QUESTION_INDEX.en ? 'en' : null;
};
