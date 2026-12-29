import { useEffect, useLayoutEffect, useRef } from 'react';
import { writeAtlasSession, sanitizeSession } from './atlasSession.js';
import {rememberAtlasEntry} from './atlasNavigation.js';

const sameValues = (a, b) => Object.keys(b).every(key => Object.is(a[key], b[key]));

export function useAtlasSession(state, scrollRef, timelineRef, captureExtra) {
  const latest = useRef({ state, captureExtra });
  const lastPositions = useRef({ treeCenter: state.treeCenter, timelineScroll: state.timelineScroll, timelineAnchor: state.timelineAnchor });
  useLayoutEffect(() => { latest.current = { state, captureExtra }; });
  const save = () => {
    const { state: current, captureExtra: extra } = latest.current;
    if (current.ready === false) return sanitizeSession({...current, version:1});
    const tree = scrollRef.current, timeline = timelineRef.current;
    try {
      lastPositions.current = {
        ...lastPositions.current,
        ...(tree ? { treeCenter: { x: (tree.scrollLeft + tree.clientWidth / 2) / current.zoom, y: (tree.scrollTop + tree.clientHeight / 2) / current.zoom } } : {}),
        ...(timeline ? { timelineScroll: { left: timeline.scrollLeft, top: timeline.scrollTop } } : {}),
        ...extra(),
      };
      const snapshot = rememberAtlasEntry(window, { ...current, ...lastPositions.current });
      try { writeAtlasSession(window.sessionStorage, snapshot); } catch { /* Storage is optional. */ }
      return snapshot;
    } catch { /* sessionStorage may be unavailable. */ }
  };
  // The state is put together in every render: it is saved only when something in it changes, not each time that the
  // pointer crosses a card.
  const saved = useRef(null), pending = useRef(null);
  useEffect(() => {
    if (saved.current && sameValues(saved.current, state)) return;
    saved.current = state;
    clearTimeout(pending.current);
    pending.current = setTimeout(save, 180);
  });
  useEffect(() => () => { clearTimeout(pending.current); saved.current = null; }, []);
  useEffect(() => {
    let timer;
    const schedule = () => { clearTimeout(timer); timer = setTimeout(save, 180); };
    const scrollers = [scrollRef.current, timelineRef.current].filter(Boolean);
    scrollers.forEach(node => node.addEventListener('scroll', schedule, { passive: true }));
    window.addEventListener('pagehide', save);
    // Save before normal links navigate, including a fast click after selection.
    document.addEventListener('click', save, true);
    return () => {
      clearTimeout(timer);
      scrollers.forEach(node => node.removeEventListener('scroll', schedule));
      window.removeEventListener('pagehide', save);
      document.removeEventListener('click', save, true);
    };
  }, [state.vistasActivas.arbol, state.panelesVisibles.cronologia]);
  return save;
}
