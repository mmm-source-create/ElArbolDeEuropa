// 8.7.0 · Lab 2: the Moving Polygons map of the Habsburgs inside the profile of Charles V.
// Pure data and helpers, shared by the page and its tests.
export const MP_ORIGIN = 'https://www.movingpolygons.com';
export const HABSBURG_MAP = {author: 'chrisjager', slug: 'the-habsburgs-1273-1918-tu-felix-austria-nube'};
export const CHARLES_V = 'CARLOS5';

export const LAB2_PATHS = {es: '/es/laboratorio/ficha-carlos-v', en: '/en/lab/charles-v-profile'};
export const LAB2_DATA = {es: '/personas-meta/carlos-v.json', en: '/english-meta/person-charles-v.json'};

// The moments of the reign that the map can show. The map stops on its own dates: a year opens on the
// latest of its dates up to that year.
export const LAB2_MOMENTS = [
  {year: 1506, es: 'Hereda los Países Bajos', en: 'Inherits the Low Countries'},
  {year: 1516, es: 'Rey de Castilla y Aragón', en: 'King of Castile and Aragon'},
  {year: 1519, es: 'Rey de romanos', en: 'King of the Romans'},
  {year: 1521, es: 'Austria pasa a Fernando', en: 'Austria goes to Ferdinand'},
  {year: 1541, es: 'Hungría dividida', en: 'Hungary divided'},
  {year: 1556, es: 'Abdicación', en: 'Abdication'},
];
export const LAB2_START_YEAR = 1519;

// The embed with Charles V's card, in the site's language, colours and theme.
export function habsburgEmbedUrl({lang = 'es', theme = 'light', year = LAB2_START_YEAR} = {}) {
  const params = new URLSearchParams({person: CHARLES_V, lang: lang === 'en' ? 'en' : 'es', skin: 'treeofeurope',
    theme: theme === 'dark' ? 'dark' : 'light', year: String(year), autoload: 'true'});
  return `${MP_ORIGIN}/embed/${HABSBURG_MAP.author}/${HABSBURG_MAP.slug}?${params}`;
}
export const habsburgMapUrl = () => `${MP_ORIGIN}/map/${HABSBURG_MAP.author}/${HABSBURG_MAP.slug}`;

export const LAB2_TEXT = {
  es: {
    site: 'El Árbol de Europa', crumb: 'Laboratorio',
    badge: 'Laboratorio 2 · Página experimental: la ficha de Carlos V con el mapa de los Habsburgo de Moving Polygons. No está enlazada desde el sitio ni la indexan los buscadores.',
    eyebrow: 'Mapa animado', title: 'El imperio de Carlos V en el mapa',
    lead: 'Qué tierras tenía cada rama de los Habsburgo en cada momento de su vida. Pulsa un territorio para ver quién lo gobernaba; los nombres llevan a sus fichas.',
    load: 'Cargar el mapa', moments: 'Momentos del reinado', unload: 'Quitar el mapa',
    mapBy: 'Mapa de', data: 'Datos de gobernantes:', full: 'Abrir el mapa completo',
    privacy: 'El mapa se carga desde movingpolygons.com solo al pulsar el botón.',
    missing: 'No se ha podido cargar la ficha.',
    description: 'Prueba: la ficha de Carlos V con el mapa animado de los Habsburgo.', other: 'English',
  },
  en: {
    site: 'The Tree of Europe', crumb: 'Lab',
    badge: 'Lab 2 · Experimental page: the profile of Charles V with Moving Polygons’ map of the Habsburgs. It is not linked from the site and not indexed by search engines.',
    eyebrow: 'Animated map', title: 'Charles V’s empire on the map',
    lead: 'Which lands each branch of the Habsburgs held at each moment of his life. Click a territory to see who ruled it; the names lead to their profiles.',
    load: 'Load the map', moments: 'Moments of the reign', unload: 'Remove the map',
    mapBy: 'Map by', data: 'Ruler data:', full: 'Open the full map',
    privacy: 'The map loads from movingpolygons.com only when you press the button.',
    missing: 'The profile could not be loaded.',
    description: 'Test: the profile of Charles V with the animated map of the Habsburgs.', other: 'Español',
  },
};
