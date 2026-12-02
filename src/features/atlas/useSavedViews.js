import {useCallback, useEffect, useState} from 'react';
import {SAVED_VIEWS_KEY, addSavedView, readSavedViews, removeSavedView, renameSavedView, writeSavedViews} from './savedViews.js';

// Vistas guardadas del Atlas, en localStorage como los favoritos.
export function useSavedViews() {
  const [views, setViews] = useState(() => typeof window === 'undefined' ? [] : readSavedViews(window.localStorage));
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setLoaded(true); }, []);
  useEffect(() => {
    if (!loaded || typeof window === 'undefined') return;
    writeSavedViews(window.localStorage, views);
  }, [views, loaded]);
  // Another tab may save or delete a view; keep this one in step.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onStorage = event => { if (event.key === SAVED_VIEWS_KEY) setViews(readSavedViews(window.localStorage)); };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);
  const save = useCallback(entry => setViews(current => addSavedView(current, entry)), []);
  const rename = useCallback((id, name) => setViews(current => renameSavedView(current, id, name)), []);
  const remove = useCallback(id => setViews(current => removeSavedView(current, id)), []);
  const clear = useCallback(() => setViews([]), []);
  return {views, save, rename, remove, clear};
}
