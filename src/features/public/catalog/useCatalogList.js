import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {loadJsonAsset} from '../../../utils/loadAsset.js';

// 14.6.0 · What the three indexes (people, dynasties, territories) share besides their controls:
// the complete list after the first items, how many cards are open, and the way back from a record.

// A static page carries the first items; the complete list follows.
export function useCompleteItems(data) {
  const [complete, setComplete] = useState(null), [failed, setFailed] = useState(false), [attempt, setAttempt] = useState(0);
  const url = data?.partial?.full;
  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    setFailed(false);
    loadJsonAsset(url).then(full => {
      if (!Array.isArray(full?.items)) throw Error('Invalid catalogue');
      if (!cancelled) setComplete(full.items);
    }).catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, [url, attempt]);
  return {
    items: complete || (Array.isArray(data?.items) ? data.items : []),
    partial: url && !complete ? data.partial : null,
    failed, retry: () => setAttempt(n => n + 1),
  };
}

// Items per option of each filter, counted with the other filters on: an option never leads to an empty list.
export function facetCounts(items, tests, valuesOf) {
  const keys = Object.keys(tests), counts = Object.fromEntries(keys.map(key => [key, new Map()]));
  for (const item of items) {
    const failed = keys.filter(key => !tests[key](item));
    if (failed.length > 1) continue;
    for (const key of failed.length ? failed : keys) for (const value of valuesOf[key]?.(item) || []) counts[key].set(String(value), (counts[key].get(String(value)) || 0) + 1);
  }
  return counts;
}

const VIEW_KEY = 'eade.catalog.view';
const read = (storage, key) => { try { return window[storage].getItem(key); } catch { return null; } };
const write = (storage, key, value) => { try { window[storage].setItem(key, value); } catch { /* Private mode: the index works without it. */ } };

// List or gallery is one choice for every index. An address that names a view wins.
// preferences-bootstrap.js reads the same two places before the page is painted.
export const VIEW_PARAM = {param: 'vista', initial: 'gallery', valid: value => ['gallery', 'list'].includes(value), stored: () => read('localStorage', VIEW_KEY)};
export const useCatalogView = (filters, update) => [filters.view, view => { write('localStorage', VIEW_KEY, view); update({view}); }];

const returnKey = path => `eade.catalog.return:${path}`;
const cameBack = () => window.performance?.getEntriesByType?.('navigation')?.[0]?.type === 'back_forward';

// The reader who opens a record and comes back, with the browser or through the breadcrumbs, finds the same
// filters, the same open cards and the same position. Call it before useCatalogParams, which reads the address.
export function useCatalogReturn(path) {
  const saved = useRef(null);
  useEffect(() => {
    let state = null;
    try { state = JSON.parse(read('sessionStorage', returnKey(path))); } catch { /* Nothing to return to. */ }
    if (!state || window.location.hash) return;
    let from = '';
    try { const referrer = new URL(document.referrer); if (referrer.origin === window.location.origin) from = decodeURI(referrer.pathname); } catch { /* Opened directly. */ }
    const {search, pathname} = window.location;
    if (cameBack() ? search === state.search : !search && from && from === state.opened) {
      saved.current = state;
      if (search !== state.search) window.history.replaceState(window.history.state, '', pathname + state.search);
    }
  }, [path]);
  return saved;
}

export function useOpenCards({path, step, signature, ready, saved}) {
  const [open, setOpen] = useState({signature: null, limit: step});
  const limit = open.signature === signature ? open.limit : step;
  const now = useRef({});
  now.current.limit = limit;
  const [target, setTarget] = useState(null);
  useEffect(() => {
    if (!ready || !saved.current) return;
    const state = saved.current;
    saved.current = null;
    setOpen({signature, limit: Math.max(step, state.limit || step)});
    setTarget(state.y);
  }, [ready, signature, step, saved]);
  // The cards are in the page when this effect runs: the position exists.
  useEffect(() => {
    if (target === null) return;
    const id = window.requestAnimationFrame(() => window.scrollTo({top: target, behavior: 'instant'}));
    return () => window.cancelAnimationFrame(id);
  }, [target]);
  useEffect(() => {
    const save = () => write('sessionStorage', returnKey(path), JSON.stringify({search: window.location.search, limit: now.current.limit, y: Math.round(window.scrollY), opened: now.current.opened || ''}));
    const click = event => {
      const link = event.target.closest?.('main a[href]');
      if (!link || link.origin !== window.location.origin) return;
      now.current.opened = decodeURI(link.pathname);
      save();
    };
    document.addEventListener('click', click, true);
    window.addEventListener('pagehide', save);
    return () => { document.removeEventListener('click', click, true); window.removeEventListener('pagehide', save); };
  }, [path]);
  const more = useCallback(() => setOpen({signature, limit: limit + step}), [signature, limit, step]);
  return [limit, more];
}

export const useSignature = filters => useMemo(() => { const {view, ...rest} = filters; return JSON.stringify(rest); }, [filters]);
