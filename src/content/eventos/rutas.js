// 8.1.0 · The addresses of the event pages: /es/evento/<slug> and /en/event/<slug>, with their index pages
// /es/eventos and /en/events. Only the slugs live here, so that the routing code does not carry the texts
// (src/content/eventos/); tests/release-810.test.mjs checks that both lists agree. Since 8.2.0 each route also
// names its date in the model (src/data/datedEvents*.json) and, when the Atlas chronology has it, the id of
// that event (src/data/historias.js), as the dated record gives it in eventoBaseId: generate-eventos checks both.
import {EVENT_ROUTES_831} from './rutas831.js';
import {EVENT_ROUTES_841} from './rutas841.js';
import {EVENT_ROUTES_V13} from './rutasV13.js';
import {EVENT_ROUTES_V14} from './rutasV14.js';
export const EVENT_ROUTES = Object.freeze([
  {id: 'navas-de-tolosa-1212', fecha: 'key643-las-navas-1212', es: 'batalla-de-las-navas-de-tolosa', en: 'battle-of-las-navas-de-tolosa'},
  {id: 'bouvines-1214', fecha: 'key643-bouvines-1214', es: 'batalla-de-bouvines', en: 'battle-of-bouvines'},
  {id: 'crecy-1346', fecha: 'key643-crecy-1346', atlas: 'CRECY_1346', es: 'batalla-de-crecy', en: 'battle-of-crecy'},
  {id: 'grunwald-1410', fecha: 'key645-grunwald-1410', es: 'batalla-de-grunwald', en: 'battle-of-grunwald'},
  {id: 'azincourt-1415', fecha: 'key643-agincourt', atlas: 'AGINCOURT', es: 'batalla-de-azincourt', en: 'battle-of-agincourt'},
  {id: 'constantinopla-1453', fecha: 'key643-constantinopla-1453', atlas: 'CONSTANTINOPLA_1453', es: 'caida-de-constantinopla', en: 'fall-of-constantinople'},
  {id: 'pavia-1525', fecha: 'key643-pavia-1525', atlas: 'PAVIA_1525', es: 'batalla-de-pavia', en: 'battle-of-pavia'},
  {id: 'mohacs-1526', fecha: 'key643-mohacs-1526', es: 'batalla-de-mohacs', en: 'battle-of-mohacs'},
  {id: 'lepanto-1571', fecha: 'key643-lepanto', atlas: 'LEPANTO', es: 'batalla-de-lepanto', en: 'battle-of-lepanto'},
  {id: 'montana-blanca-1620', fecha: 'key643-montana-blanca-1620', es: 'batalla-de-la-montana-blanca', en: 'battle-of-white-mountain'},
  {id: 'viena-1683', fecha: 'key643-viena-1683', atlas: 'VIENA_1683', es: 'socorro-de-viena', en: 'relief-of-vienna'},
  {id: 'bastilla-1789', fecha: 'key643-revolucion-francesa-1789', atlas: 'REVOLUCION_FRANCESA_1789', es: 'toma-de-la-bastilla', en: 'storming-of-the-bastille'},
  {id: 'austerlitz-1805', fecha: 'key706-austerlitz-1805', es: 'batalla-de-austerlitz', en: 'battle-of-austerlitz'},
  {id: 'waterloo-1815', fecha: 'key706-waterloo-1815', es: 'batalla-de-waterloo', en: 'battle-of-waterloo'},
  ...EVENT_ROUTES_831,
  ...EVENT_ROUTES_841,
  {id:'lier-1496', fecha:'lier-1496', es:'juana-de-castilla-y-felipe-el-hermoso', en:'joanna-of-castile-and-philip-the-handsome'},
  {id:'burgos-1497', fecha:'burgos-1497', es:'juan-de-aragon-y-margarita-de-austria', en:'john-of-aragon-and-margaret-of-austria'},
  {id:'san-juan-luz-1660', fecha:'key645-san-juan-luz-1660', es:'luis-xiv-y-maria-teresa-de-austria', en:'louis-xiv-and-maria-theresa-of-spain'},
  {id:'troyes-1420', fecha:'key643-troyes', es:'tratado-de-troyes', en:'treaty-of-troyes', atlas:'TROYES'},
  {id:'lublin-1569', fecha:'key643-lublin-1569', es:'union-de-lublin', en:'union-of-lublin', atlas:'LUBLIN_1569'},
  {id:'pirineos-1659', fecha:'key645-pirineos-1659', es:'paz-de-los-pirineos', en:'peace-of-the-pyrenees'},
  {id:'westfalia-1648', fecha:'key643-westfalia', es:'paz-de-westfalia', en:'peace-of-westphalia', atlas:'WESTFALIA'},
  {id:'pragmatica-1713', fecha:'key643-pragmatica-1713', es:'pragmatica-sancion-1713', en:'pragmatic-sanction-1713', atlas:'PRAGMATICA_1713'},
  {id:'nystad-1721', fecha:'key643-nystad-1721', es:'paz-de-nystad', en:'treaty-of-nystad'},
  {id:'repartos-1772-1795', fecha:'key643-fin-polonia-1795', es:'repartos-de-polonia', en:'partitions-of-poland', atlas:'FIN_POLONIA_1795'},
  ...EVENT_ROUTES_V13,
  ...EVENT_ROUTES_V14,
]);

export const EVENT_BASE = Object.freeze({es: '/es/evento', en: '/en/event'});
export const EVENT_INDEX = Object.freeze({es: '/es/eventos', en: '/en/events'});
// Data file of each page in /catalogos: evento-<slug>.json, event-<slug>.json; the indexes eventos.json, events-en.json.
export const EVENT_INDEX_SLUG = Object.freeze({es: 'eventos', en: 'events-en'});
export const eventPath = (route, locale) => `${EVENT_BASE[locale]}/${route[locale]}`;
export const eventCatalogSlug = (route, locale) => `${locale === 'en' ? 'event' : 'evento'}-${route[locale]}`;
export const eventRouteById = id => EVENT_ROUTES.find(route => route.id === id) || null;
export const eventRouteByDate = fecha => EVENT_ROUTES.find(route => route.fecha === fecha) || null;

// The event a path names, with its locale, or null.
export function eventFromPath(pathname) {
  const match = String(pathname).replace(/(.)\/$/, '$1').match(/^\/(es\/evento|en\/event)\/([a-z0-9]+(?:-[a-z0-9]+)*)$/);
  if (!match) return null;
  const locale = match[1].startsWith('en') ? 'en' : 'es';
  const route = EVENT_ROUTES.find(item => item[locale] === match[2]);
  return route ? {route, locale} : null;
}
// The event a catalogue slug names (evento-…, event-…), with its locale, or null.
export function eventFromCatalogSlug(slug) {
  const match = String(slug).match(/^(evento|event)-([a-z0-9-]+)$/);
  if (!match) return null;
  const locale = match[1] === 'event' ? 'en' : 'es';
  const route = EVENT_ROUTES.find(item => item[locale] === match[2]);
  return route ? {route, locale} : null;
}
