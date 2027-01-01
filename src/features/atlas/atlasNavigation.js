import {sanitizeSession, readAtlasSession, shouldResumeAtlas} from './atlasSession.js';
import {writeAtlasIds} from './progressiveAtlas.js';
import {translatedEquivalent} from '../english/routes.js';
import {rutaPublicaDesdePath} from './atlasRoutes.js';

const HANDOFF_KEY = 'eade.atlasLanguageNavigation.v1';
// Cloudflare redirects locale home paths to /es and /en. Both spellings refer
// to the same entry; the query and anchor must still match exactly.
const locationKey = url => url.pathname.replace(/^\/(es|en)\/$/, '/$1') + url.search + url.hash;
const localizedReturn = (path, locale) => path ? translatedEquivalent(path, locale) || path : path;

export const canonicalAtlasEntity = path => rutaPublicaDesdePath(translatedEquivalent(path, 'es') || path);

// The URL carries shareable state; the one-use handoff also retains the local
// viewport and open panels across the reload needed to change language.
export function atlasLanguageUrl(href, locale, state) {
  const url = new URL(href);
  url.pathname = locale === 'en' ? '/en/' : '/es/';
  url.searchParams.set('atlas', '1');
  url.searchParams.delete('continuar');
  url.searchParams.delete('panel');
  url.searchParams.set('escena', state.atlasScene || 'atlas');
  if (state.storyReturn) url.searchParams.set('regreso', localizedReturn(state.storyReturn, locale));
  for (const [key, values] of Object.entries({q: state.query ? [state.query] : [], territorio: state.territorios, dinastia: state.dinastias, funcion: state.titulos, siglo: state.siglos, relacion: state.relaciones, persona: state.selectedId ? [state.selectedId] : [], anio: Number.isInteger(state.anioGlobal) ? [state.anioGlobal] : [], evidencia: state.soloDocumentados ? ['1'] : [], criterio: state.territorialFilterMode === 'government' ? ['gobierno'] : []})) {
    url.searchParams.delete(key);
    for (const value of values || []) url.searchParams.append(key, value);
  }
  url.searchParams.set('vista', state.vistasActivas?.arbol === false ? 'mapa' : state.vistasActivas?.mapa === false ? 'arbol' : 'ambos');
  writeAtlasIds(url, state.atlasIds ?? null);
  return url;
}

export function storeLanguageHandoff(storage, url, session, now = Date.now()) {
  const locale = url.pathname.startsWith('/en/') ? 'en' : 'es';
  const localized = {...session, storyReturn: localizedReturn(session.storyReturn, locale)};
  if (session.historiaSnapshot) localized.historiaSnapshot = {...session.historiaSnapshot, storyReturn: localizedReturn(session.historiaSnapshot.storyReturn, locale)};
  try { storage.setItem(HANDOFF_KEY, JSON.stringify({target: locationKey(url), at: now, session: sanitizeSession({...localized, version: 1})})); }
  catch { /* The explicit URL still preserves the shareable selection. */ }
}

export function atlasEntryContext(browser, storage, now = Date.now()) {
  try {
    const handoff = JSON.parse(storage.getItem(HANDOFF_KEY));
    if (handoff && handoff.target === locationKey(new URL(browser.location.href)) && now >= handoff.at && now - handoff.at < 120_000) {
      const session = sanitizeSession(handoff.session);
      if (session) return {session, restorePanels: true};
    }
  } catch { /* Invalid or blocked storage cannot prevent navigation. */ }
  const entry = sanitizeSession(browser.history.state?.atlasSession);
  if (entry) return {session: entry, restorePanels: true};
  // A normal resume restores Atlas content, not a stale per-device panel layout.
  const session = shouldResumeAtlas(browser.location.href) ? readAtlasSession(storage) : null;
  return {session, restorePanels: false};
}

export function atlasEntrySession(browser, storage, now = Date.now()) {
  return atlasEntryContext(browser, storage, now).session;
}

// Clear after React commits the entry, so repeated initialisation in StrictMode
// reads the same handoff instead of consuming it during render.
export function consumeLanguageHandoff(storage) {
  try { storage.removeItem(HANDOFF_KEY); } catch { /* Optional local storage. */ }
}

// Opens an Atlas address from the beginning. When only the part after the «#» changes, the browser stays on the same
// page, so the entry is added and loaded again; what is on screen must not be written over it on the way out.
let leaving = false;
export function openAtlasAddress(browser, href) {
  const url = new URL(href, browser.location.origin), {pathname, search} = browser.location;
  if (!url.hash || url.pathname !== pathname || url.search !== search) { browser.location.assign(url.href); return; }
  leaving = true;
  browser.history.pushState(null, '', url.href);
  browser.location.reload();
}

export function rememberAtlasEntry(browser, state) {
  const session = sanitizeSession({...state, version: 1});
  if (leaving) return session;
  try { browser.history.replaceState({...browser.history.state, atlasSession: session}, '', browser.location.href); }
  catch { /* History storage can be restricted independently of navigation. */ }
  return session;
}
