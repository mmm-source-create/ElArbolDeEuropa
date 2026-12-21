// 10.x · Índice de laboratorios: qué páginas experimentales hay, qué prueba cada una y en qué estado está.
// Datos puros, compartidos por la página índice, la barra común de los labs y sus tests.
import {YEARS, yearPath} from '../../content/anios/rutas.js';

export const LAB_INDEX_PATHS = {es: '/es/laboratorio', en: '/en/lab'};

export const LAB_INDEX_TEXT = {
  es: {
    site: 'El Árbol de Europa', home: 'Inicio', crumb: 'Laboratorio', breadcrumb: 'Migas de pan',
    eyebrow: 'Páginas experimentales', title: 'Laboratorio',
    lead: 'Pruebas de funciones que aún no están en el sitio: cómo se verían, qué falta y qué ya funciona. Cada laboratorio se puede abrir y usar como una página normal.',
    badge: 'Ninguna de estas páginas está enlazada desde el sitio ni la indexan los buscadores.',
    open: 'Abrir el laboratorio', tested: 'Qué se prueba', partner: 'Con', since: 'Desde la versión',
    status: {ok: 'Funciona', pending: 'Pendiente'},
    description: 'Páginas experimentales de El Árbol de Europa: mapas animados de Moving Polygons y fichas con mapa.',
    other: 'English', lab: 'Laboratorio', all: 'Todos los laboratorios',
    yearLink: year => `Ver Europa en ${year}`,
  },
  en: {
    site: 'The Tree of Europe', home: 'Home', crumb: 'Lab', breadcrumb: 'Breadcrumb',
    eyebrow: 'Experimental pages', title: 'Lab',
    lead: 'Trials of features that are not on the site yet: how they would look, what is missing and what already works. Each lab opens and works like a normal page.',
    badge: 'None of these pages is linked from the site or indexed by search engines.',
    open: 'Open the lab', tested: 'What it tests', partner: 'With', since: 'Since version',
    status: {ok: 'Works', pending: 'Pending'},
    description: 'Experimental pages of The Tree of Europe: Moving Polygons animated maps and profiles with a map.',
    other: 'Español', lab: 'Lab', all: 'All labs',
    yearLink: year => `See Europe in ${year}`,
  },
};

// Cada prueba lleva su estado: ok = comprobado en producción; pending = depende de otra parte.
export const LABS = [
  {
    key: 'mapas-animados', number: 1, since: '7.15', partner: 'Moving Polygons',
    paths: {es: '/es/laboratorio/mapas-animados', en: '/en/lab/animated-maps'},
    title: {es: 'Mapas animados', en: 'Animated maps'},
    summary: {
      es: 'El mapa «Del Estado borgoñón a la República» (1363–1648) dentro del Árbol: 49 capítulos con su fecha, las personas de cada uno y un mando propio para reproducir el mapa o saltar a un capítulo.',
      en: 'The map “From Burgundy to the Dutch Republic” (1363–1648) inside the Tree: 49 dated chapters, the people of each one and the site’s own controls to play the map or jump to a chapter.',
    },
    tests: [
      {status: 'ok', es: 'Carga al hacer clic: la página no contacta con terceros hasta que se pulsa el botón.', en: 'Click to load: the page contacts no third party until the button is pressed.'},
      {status: 'ok', es: 'Crédito visible «Mapa de Moving Polygons» y enlace al mapa completo.', en: 'Visible “Map by Moving Polygons” credit and a link to the full map.'},
      {status: 'ok', es: 'Cada capítulo enlaza a las fichas por su ID estable, que no cambia aunque se corrija un nombre.', en: 'Each chapter links to profiles by their stable ID, which survives a corrected name.'},
      {status: 'ok', es: 'Mando del mapa desde la página (reproducir, pausar, ir a un capítulo) con los mensajes de control de Moving Polygons.', en: 'Controlling the map from the page (play, pause, go to a chapter) through Moving Polygons’ control messages.'},
      {status: 'ok', es: 'El mapa oculta su propia barra de reproducción (controls=0) y usa la del Árbol.', en: 'The map hides its own playback bar (controls=0) and uses the Tree’s.'},
      {status: 'ok', es: 'Cada capítulo enlaza con su acontecimiento, si tiene página, y con «Europa por años» en el año más cercano.', en: 'Each chapter links to its event, when it has a page, and to “Europe year by year” at the nearest year.'},
    ],
  },
  {
    key: 'ficha-carlos-v', number: 2, since: '8.7', partner: 'Moving Polygons',
    paths: {es: '/es/laboratorio/ficha-carlos-v', en: '/en/lab/charles-v-profile'},
    title: {es: 'Ficha de Carlos V con mapa', en: 'Charles V’s profile with a map'},
    summary: {
      es: 'La ficha real de Carlos V con el mapa de los Habsburgo (1273–1918) bajo la cabecera. Seis momentos del reinado abren el mapa en su año; al pulsar un territorio sale quién lo gobernaba, con datos del Árbol.',
      en: 'Charles V’s real profile with the Habsburg map (1273–1918) under its header. Six moments of the reign open the map in their year; clicking a territory shows who ruled it, with data from the Tree.',
    },
    tests: [
      {status: 'ok', es: 'El mapa sigue el idioma y el modo claro u oscuro del sitio, con los colores del Árbol.', en: 'The map follows the site’s language and light or dark mode, in the Tree’s colours.'},
      {status: 'ok', es: 'Las tarjetas de cada territorio salen de los reinados del Árbol, por año.', en: 'Each territory’s card comes from the Tree’s reigns, by year.'},
      {status: 'ok', es: 'Los momentos del reinado llevan a su año en el mapa y a «Europa por años» en el año más cercano.', en: 'The moments of the reign go to their year on the map and to “Europe year by year” at the nearest year.'},
      {status: 'pending', es: 'Llevar el mapa a más fichas: falta decidir cuáles y si se carga solo o con un clic.', en: 'Bringing the map to more profiles: which ones, and whether it loads by itself or on a click, is still open.'},
    ],
  },
];

export const labByKey = key => LABS.find(lab => lab.key === key) || null;

// La página «Europa en <año>» más cercana a un año (hay ocho, de 1250 a 1789; a lo sumo a 50 años), o null.
// El enlace lleva el año de la página, así que nunca hace pasar 1500 por 1519.
export function nearYearPage(year, lang) {
  const y = Number(year);
  const near = [...YEARS].filter(item => Math.abs(item - y) <= 50).sort((a, b) => Math.abs(a - y) - Math.abs(b - y) || a - b)[0];
  return near ? {year: near, path: yearPath(near, lang === 'en' ? 'en' : 'es')} : null;
}
