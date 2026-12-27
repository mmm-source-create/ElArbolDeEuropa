// Statistics of the Atlas, a page of its own in each language.
import {SITE_NAME, SITE_NAME_EN} from '../../app/siteConfig.js';

export const STATISTICS_PATH = Object.freeze({es: '/es/estadisticas', en: '/en/statistics'});
export const STATISTICS_SLUG = Object.freeze({es: 'estadisticas', en: 'statistics'});
export const statisticsLocale = slug => slug === STATISTICS_SLUG.es ? 'es' : slug === STATISTICS_SLUG.en ? 'en' : null;
export const STATISTICS_META = Object.freeze({
  es: {title: `Estadísticas — ${SITE_NAME}`, heading: 'Estadísticas', description: 'Cuántas personas, casas y territorios reúne el Atlas, qué siglos cubre mejor, los gobiernos más largos y qué datos tienen fuente precisa.', path: STATISTICS_PATH.es},
  en: {title: `Statistics — ${SITE_NAME_EN}`, heading: 'Statistics', description: 'How many people, houses and territories the Atlas holds, which centuries it covers best, the longest reigns and which facts have a precise source.', path: STATISTICS_PATH.en},
});
