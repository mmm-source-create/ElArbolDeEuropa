// 8.2.0 · Where each event page is linked from outside its own page. Only the routes travel here (no texts),
// so the Atlas can carry it: «Hoy en la Historia» matches a page by its date id in the model, the Atlas
// chronology (src/data/historias.js) by its own id, kept in rutas.js.
import {EVENT_ROUTES, eventPath} from './rutas.js';

const pages = route => ({es: eventPath(route, 'es'), en: eventPath(route, 'en')});

// Map: date id of the model (key643-pavia-1525…) → {es, en} paths of its page.
export function eventPagesByDate() {
  return new Map(EVENT_ROUTES.map(route => [route.fecha, pages(route)]));
}

// Map: id of an Atlas chronology event (PAVIA_1525…) → {es, en} paths.
export function eventPagesByAtlasId() {
  return new Map(EVENT_ROUTES.filter(route => route.atlas).map(route => [route.atlas, pages(route)]));
}
