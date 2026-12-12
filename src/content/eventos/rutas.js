// 8.1.0 · The addresses of the event pages: /es/evento/<slug> and /en/event/<slug>, with their index pages
// /es/eventos and /en/events. Only the slugs live here, so that the routing code does not carry the texts
// (src/content/eventos/); tests/release-810.test.mjs checks that both lists agree.
export const EVENT_ROUTES = Object.freeze([
  {id: 'navas-de-tolosa-1212', es: 'batalla-de-las-navas-de-tolosa', en: 'battle-of-las-navas-de-tolosa'},
  {id: 'bouvines-1214', es: 'batalla-de-bouvines', en: 'battle-of-bouvines'},
  {id: 'crecy-1346', es: 'batalla-de-crecy', en: 'battle-of-crecy'},
  {id: 'grunwald-1410', es: 'batalla-de-grunwald', en: 'battle-of-grunwald'},
  {id: 'azincourt-1415', es: 'batalla-de-azincourt', en: 'battle-of-agincourt'},
  {id: 'constantinopla-1453', es: 'caida-de-constantinopla', en: 'fall-of-constantinople'},
  {id: 'pavia-1525', es: 'batalla-de-pavia', en: 'battle-of-pavia'},
  {id: 'mohacs-1526', es: 'batalla-de-mohacs', en: 'battle-of-mohacs'},
  {id: 'lepanto-1571', es: 'batalla-de-lepanto', en: 'battle-of-lepanto'},
  {id: 'montana-blanca-1620', es: 'batalla-de-la-montana-blanca', en: 'battle-of-white-mountain'},
  {id: 'viena-1683', es: 'socorro-de-viena', en: 'relief-of-vienna'},
  {id: 'bastilla-1789', es: 'toma-de-la-bastilla', en: 'storming-of-the-bastille'},
  {id: 'austerlitz-1805', es: 'batalla-de-austerlitz', en: 'battle-of-austerlitz'},
  {id: 'waterloo-1815', es: 'batalla-de-waterloo', en: 'battle-of-waterloo'},
]);

export const EVENT_BASE = Object.freeze({es: '/es/evento', en: '/en/event'});
export const EVENT_INDEX = Object.freeze({es: '/es/eventos', en: '/en/events'});
// Data file of each page in /catalogos: evento-<slug>.json, event-<slug>.json; the indexes eventos.json, events-en.json.
export const EVENT_INDEX_SLUG = Object.freeze({es: 'eventos', en: 'events-en'});
export const eventPath = (route, locale) => `${EVENT_BASE[locale]}/${route[locale]}`;
export const eventCatalogSlug = (route, locale) => `${locale === 'en' ? 'event' : 'evento'}-${route[locale]}`;
export const eventRouteById = id => EVENT_ROUTES.find(route => route.id === id) || null;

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
