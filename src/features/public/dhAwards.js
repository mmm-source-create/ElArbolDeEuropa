// The page for the voters of the DH Awards: what the Atlas is, and a button that opens it on the tree of the Spanish Habsburgs.
import {SITE_NAME, SITE_NAME_EN} from '../../app/siteConfig.js';

export const DH_PATH = Object.freeze({es: '/es/dh-awards', en: '/en/dh-awards'});
export const DH_SLUG = Object.freeze({es: 'dh-awards-es', en: 'dh-awards'});
export const dhLocale = slug => slug === DH_SLUG.es ? 'es' : slug === DH_SLUG.en ? 'en' : null;
export const DH_META = Object.freeze({
  es: {title: `Los Austrias y el Atlas: DH Awards 2026 — ${SITE_NAME}`, heading: SITE_NAME, description: 'Presentación del Atlas para quienes votan en los DH Awards 2026: árboles, mapa político por años y fuentes de cada dato, con el árbol de los Austrias.', path: DH_PATH.es},
  en: {title: `The Habsburg tree and the Atlas: DH Awards 2026 — ${SITE_NAME_EN}`, heading: SITE_NAME_EN, description: 'The Atlas for DH Awards 2026 voters: family trees, a political map year by year and the source of each fact, starting with the Spanish Habsburgs.', path: DH_PATH.en},
});

// From father to son, each king with the mother of the next one and how she was related to him.
// tests/dh-awards.test.mjs checks every tie against the parents recorded in the Atlas.
export const DH_LINE = Object.freeze([
  {id: 'CARLOS5', wife: 'ISABPORTEMP', tie: 'cousin'},
  {id: 'FEL2ESP', wife: 'ANAAUSTESP', tie: 'niece'},
  {id: 'FEL3ESP', wife: 'MARGAUSTESTIRIA', tie: 'removed'},
  {id: 'FEL4ESP', wife: 'MARIANAAUSTESP', tie: 'niece'},
  {id: 'CARLOS2ESP'},
]);
// Five generations above Charles II.
export const DH_GENERATIONS = 5;
export const DH_TREE = Object.freeze(['MAXIM1', 'MARIABORG', 'FERN2ARAG', 'ISAB1CAST', 'FEL1CAST', 'JUANA1CAST', 'CARLOS5', 'ISABPORTEMP', 'FERN1EMP', 'ANABOHUN', 'FEL2ESP', 'MARIAAUSTESP', 'MAXIM2', 'ANAAUSTESP', 'CARLOS2ESTIRIA', 'MARIAANABAVIERA', 'MARGAUSTESTIRIA', 'FEL3ESP', 'FERN2EMP', 'MARIAANABAVFERN2', 'FERN3HRE', 'MARIAANAESPFERN3', 'FEL4ESP', 'MARIANAAUSTESP', 'CARLOS2ESP']);

export function dhTreeUrl(locale) {
  const params = new URLSearchParams({atlas: '1', vista: 'arbol', zoom: '55', persona: 'FEL3ESP'});
  DH_TREE.forEach(id => params.append('seleccion', id));
  return `/${locale === 'en' ? 'en' : 'es'}?${params}`;
}
