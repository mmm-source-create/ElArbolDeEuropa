import {useCallback, useEffect, useState} from 'react';
import {SAVED_VIEWS_KEY, addSavedView, readSavedViews, removeSavedView, renameSavedView, writeSavedViews} from './savedViews.js';

// Merely reading the storage property throws when the browser blocks site data.
function storage() {
  try { return typeof window === 'undefined' ? null : window.localStorage; }
  catch { return null; }
}

// Vistas guardadas del Atlas, en localStorage como los favoritos.
export function useSavedViews() {
  const [views, setViews] = useState(() => { const store = storage(); return store ? readSavedViews(store) : []; });
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setLoaded(true); }, []);
  useEffect(() => {
    const store = storage();
    if (!loaded || !store) return;
    writeSavedViews(store, views);
  }, [views, loaded]);
  // Another tab may save or delete a view; keep this one in step.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onStorage = event => { const store = storage(); if (event.key === SAVED_VIEWS_KEY && store) setViews(readSavedViews(store)); };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);
  // True only when the view is in the list and written in the browser, so the menu never announces a view that is lost.
  const save = useCallback(entry => {
    const store = storage();
    if (!store) return false;
    // From the browser's own list, which already has what another tab or an earlier press has just saved.
    const current = readSavedViews(store), next = addSavedView(current, entry);
    if (next === current || !writeSavedViews(store, next)) return false;
    setViews(next);
    return true;
  }, []);
  const rename = useCallback((id, name) => setViews(current => renameSavedView(current, id, name)), []);
  const remove = useCallback(id => setViews(current => removeSavedView(current, id)), []);
  const clear = useCallback(() => setViews([]), []);
  return {views, save, rename, remove, clear};
}
