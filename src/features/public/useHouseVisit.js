import {useEffect, useLayoutEffect, useState} from 'react';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Keep transient reading choices on this browser history entry only. Changing
// the year (including playback) must never add entries or start an embed.
export function useHouseChoice(key, initial, valid) {
  const [value, setValue] = useState(initial);
  // Restore choices before the next paint. Otherwise the position callback can
  // run against the default year's rulers, which the selected year replaces.
  useBrowserLayoutEffect(() => {
    const saved = window.history.state?.houseVisit?.[key];
    if (saved !== undefined && valid(saved)) setValue(saved);
  }, [key]);
  useEffect(() => {
    function save() {
      const current = window.history.state;
      try {
        window.history.replaceState({...current, houseVisit:{...current?.houseVisit, [key]:value}}, '');
      } catch { /* History may be restricted in private browsing. */ }
    }
    window.addEventListener('pagehide', save);
    return () => window.removeEventListener('pagehide', save);
  }, [key, value]);
  return [value, setValue];
}

export function useHousePosition(ready) {
  useEffect(() => {
    if (!ready) return;
    const saved = window.history.state?.houseVisit;
    const list = () => document.querySelector('.hr-rulers');
    const timeline = () => document.querySelector('.house-timeline')?.parentElement;
    function restore() {
      if (!Number.isFinite(saved?.top)) {
        // The HTML shell can arrive before the asynchronous dynasty record.
        if (['#lands','#tierras'].includes(window.location.hash)) {
          document.getElementById(window.location.hash.slice(1))?.scrollIntoView({block:'start'});
        }
        return;
      }
      if (timeline()) timeline().open = !!saved.expanded;
      if (list()) {
        for (const details of list().querySelectorAll('details[data-ruler]')) {
          if (saved.openRulers?.includes(details.dataset.ruler)) details.open = true;
        }
        list().scrollTop = saved.inner || 0;
      }
      window.scrollTo({top:saved.top, behavior:'instant'});
    }
    const frame = window.requestAnimationFrame?.(restore);
    if (frame === undefined) restore();
    function save() {
      const state = window.history.state;
      const openRulers = Array.from(document.querySelectorAll('.hr-rulers details[open]'), item=>item.dataset.ruler);
      const houseVisit = {...state?.houseVisit, top:window.scrollY, inner:list()?.scrollTop, expanded:timeline()?.open, openRulers};
      try { window.history.replaceState({...state, houseVisit}, ''); } catch { /* Browser restores scroll. */ }
    }
    window.addEventListener('pagehide', save);
    return () => { window.cancelAnimationFrame?.(frame); window.removeEventListener('pagehide', save); };
  }, [ready]);
}
