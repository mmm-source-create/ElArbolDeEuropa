// V17 · A name inside a text shows who it is without leaving the page: a small card beside it with a pointer or the
// keyboard, and a panel at the foot of the screen with a finger. It listens to the whole page, so every linked name
// answers (LinkedText.jsx), and the card and its data are downloaded with the first name.
import {lazy, Suspense, useEffect, useState} from 'react';
import {createPortal} from 'react-dom';

const load = () => import('./PreviewCard.jsx');
const PreviewCard = lazy(load);
const NAME = 'a.public-bio-link', OPEN_AFTER = 260, CLOSE_AFTER = 220;

export default function NamePreviews({locale = 'es'}) {
  const [shown, setShown] = useState(null);
  useEffect(() => {
    let timer = null, touch = false, current = null, dismissed = null;
    const nameOf = event => event.target.closest?.(NAME);
    const inCard = node => Boolean(node?.closest?.('.name-preview'));
    const wait = (callback, time) => { clearTimeout(timer); timer = setTimeout(callback, time); };
    // Only the card follows the pointer and the focus: the panel is a window of its own.
    const show = (link, mode, point) => { current = mode === 'card' ? link : null; setShown({link, mode, point, path: link.getAttribute('href'), kin: link.dataset.kin || '', text: link.textContent}); };
    const hide = () => { clearTimeout(timer); current = null; setShown(null); };
    const prepare = link => load().then(module => module.fetchPreview(link.getAttribute('href'))).catch(() => {});

    const over = event => {
      if (event.pointerType === 'touch') return;
      const link = nameOf(event);
      if (link) {
        if (link === current) { clearTimeout(timer); return; }
        if (link === dismissed) return;
        prepare(link);
        const point = {x: event.clientX, y: event.clientY};
        // From one name to the next, the card follows at once.
        wait(() => show(link, 'card', point), current ? 90 : OPEN_AFTER);
      } else if (inCard(event.target)) clearTimeout(timer);
      else { dismissed = null; if (current) wait(hide, CLOSE_AFTER); else clearTimeout(timer); }
    };
    const leave = () => { if (current) wait(hide, CLOSE_AFTER); else clearTimeout(timer); };
    const focus = event => {
      const link = nameOf(event);
      if (link && link.matches(':focus-visible')) { prepare(link); wait(() => show(link, 'card', null), OPEN_AFTER); }
    };
    const blur = event => { if (!nameOf(event) || inCard(event.relatedTarget)) return; if (current) hide(); else clearTimeout(timer); };
    const down = event => { touch = event.pointerType === 'touch'; if (!nameOf(event) && !inCard(event.target)) { if (current) hide(); } };
    const key = event => { if (event.key === 'Escape' && current) { dismissed = current; hide(); } else if (event.key !== 'Tab') touch = false; };
    const click = event => {
      const link = nameOf(event);
      if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      clearTimeout(timer);
      if (!touch) return;
      event.preventDefault();
      show(link, 'sheet', null);
    };
    const events = [['pointerover', over], ['focusin', focus], ['focusout', blur], ['pointerdown', down], ['keydown', key], ['click', click]];
    for (const [name, listener] of events) document.addEventListener(name, listener);
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('pagehide', hide);
    return () => {
      clearTimeout(timer);
      for (const [name, listener] of events) document.removeEventListener(name, listener);
      document.documentElement.removeEventListener('pointerleave', leave);
      window.removeEventListener('pagehide', hide);
    };
  }, []);
  return shown && createPortal(<Suspense fallback={null}><PreviewCard key={shown.mode === 'sheet' ? 'sheet' : shown.path} {...shown} locale={locale} close={() => setShown(null)}/></Suspense>, document.body);
}
