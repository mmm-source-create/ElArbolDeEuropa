import {isAtlasIdsHash} from './progressiveAtlas.js';

// 6.5.0 · «Guardar vista»: enlaces del Atlas con nombre, guardados en este navegador.
export const SAVED_VIEWS_KEY = 'eade.savedViews.v1';
export const SAVED_VIEWS_LIMIT = 40;
export const SAVED_VIEW_NAME_LIMIT = 80;
// Room for a tree with everyone in the Atlas, whose people travel after the «#».
const HREF_LIMIT = 200_000;

const LOCAL_ATLAS_PATH = /^\/(?:es|en)(?:\/|$)/;

// Only the path, the query and the people of a large tree are kept, so a stored entry always opens on this site.
export function cleanSavedViewHref(value) {
  if (typeof value !== 'string' || value.length > HREF_LIMIT) return null;
  try {
    const url = new URL(value, 'https://www.treeofeurope.eu');
    if (!/^https?:$/.test(url.protocol) || !LOCAL_ATLAS_PATH.test(url.pathname)) return null;
    return `${url.pathname}${url.search}${isAtlasIdsHash(url.hash) ? url.hash : ''}`;
  } catch { return null; }
}

export function cleanSavedViewName(value) {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, SAVED_VIEW_NAME_LIMIT) : '';
}

export function sanitizeSavedViews(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  const out = [];
  for (const item of value) {
    const href = cleanSavedViewHref(item?.href), name = cleanSavedViewName(item?.name);
    const id = typeof item?.id === 'string' && /^[a-z0-9-]{1,40}$/.test(item.id) ? item.id : null;
    if (!href || !name || !id || seen.has(id)) continue;
    seen.add(id);
    out.push({
      id, name, href,
      savedAt: typeof item.savedAt === 'string' && !Number.isNaN(Date.parse(item.savedAt)) ? item.savedAt : null,
      summary: typeof item.summary === 'string' ? item.summary.slice(0, 200) : '',
    });
    if (out.length >= SAVED_VIEWS_LIMIT) break;
  }
  return out;
}

export function readSavedViews(storage) {
  try { return sanitizeSavedViews(JSON.parse(storage.getItem(SAVED_VIEWS_KEY) || '[]')); }
  catch { return []; }
}

export function writeSavedViews(storage, views) {
  try { storage.setItem(SAVED_VIEWS_KEY, JSON.stringify(sanitizeSavedViews(views))); return true; }
  catch { return false; /* Storage is blocked or full: the caller tells the reader. */ }
}

// Newest first; a view with the same name replaces the older one.
export function addSavedView(views, {name, href, summary = '', now = new Date(), id}) {
  const clean = cleanSavedViewName(name), link = cleanSavedViewHref(href);
  if (!clean || !link) return views;
  const entry = {id: id || `v-${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 7)}`, name: clean, href: link, savedAt: now.toISOString(), summary: String(summary).slice(0, 200)};
  const key = clean.toLocaleLowerCase();
  return sanitizeSavedViews([entry, ...views.filter(view => view.name.toLocaleLowerCase() !== key)]);
}

export function renameSavedView(views, id, name) {
  const clean = cleanSavedViewName(name);
  if (!clean) return views;
  return views.map(view => view.id === id ? {...view, name: clean} : view);
}

export function removeSavedView(views, id) {
  return views.filter(view => view.id !== id);
}

// Short description shown under each name: year, people, filters.
export function describeView({locale = 'es', year, people, filters = 0, scene = 'atlas', person}) {
  const en = locale === 'en';
  const parts = [];
  if (scene === 'europa') parts.push(en ? 'Europe in this year' : 'Europa en este año');
  parts.push(Number.isFinite(year) ? (en ? `Year ${year}` : `Año ${year}`) : (en ? 'All years' : 'Todos los años'));
  if (person) parts.push(person);
  if (Number.isFinite(people)) parts.push(en ? `${people} ${people === 1 ? 'person' : 'people'}` : `${people} ${people === 1 ? 'persona' : 'personas'}`);
  if (filters) parts.push(en ? `${filters} ${filters === 1 ? 'filter' : 'filters'}` : `${filters} ${filters === 1 ? 'filtro' : 'filtros'}`);
  return parts.join(' · ');
}
