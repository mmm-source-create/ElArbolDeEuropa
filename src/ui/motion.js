import {flushSync} from 'react-dom';

// Movement of the site (docs/sistema-diseno.md). Everything here stays still when the reader
// asks for it, in the system or in the settings of the site, and in browsers that cannot animate.
export function motionReduced() {
  if (typeof document === 'undefined') return true;
  return document.documentElement.dataset.eadeMotion === 'reduce' || !window.matchMedia
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const scrollBehavior = () => motionReduced() ? 'instant' : 'smooth';

export const EASE = 'cubic-bezier(.22,1,.36,1)';

let running = null;

// Draws `update` as a transition between two states of the same page. `name` chooses its styles
// in motion.css: 'theme', 'atlas' or 'enlarge'.
export function viewTransition(name, update, after) {
  if (motionReduced() || !document.startViewTransition || document.hidden) { flushSync(update); after?.(); return; }
  const root = document.documentElement, turn = {};
  running = turn;
  root.dataset.eadeTransition = name;
  const transition = document.startViewTransition(async () => { flushSync(update); await after?.(); });
  transition.ready.catch(() => {});
  transition.finished.catch(() => {}).then(() => {
    if (running !== turn) return;
    running = null;
    delete root.dataset.eadeTransition;
  });
}

const PICTURE = 'eade-picture';
const visiblePicture = node => {
  const rect = node?.getBoundingClientRect?.();
  return rect && rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
};

// A picture grows from its place on the page to its place in the window that opens, and back.
export function enlarge({from, to, update}) {
  const start = from?.();
  if (visiblePicture(start)) start.style.viewTransitionName = PICTURE;
  let end = null;
  viewTransition('enlarge', update, () => {
    if (start) start.style.viewTransitionName = '';
    end = to?.();
    if (!visiblePicture(end)) { end = null; return undefined; }
    if (!document.documentElement.dataset.eadeTransition) return undefined;
    end.style.viewTransitionName = PICTURE;
    setTimeout(() => { if (end) end.style.viewTransitionName = ''; }, 700);
    // A picture that is still on its way does not hold the window for long.
    const picture = end.matches('img') ? end : end.querySelector('img');
    return Promise.race([picture?.decode?.().catch(() => {}), new Promise(done => setTimeout(done, 200))]);
  });
}

// New content in the same place: it settles, without moving what surrounds it.
export function settle(node) {
  if (!node?.animate || motionReduced()) return;
  node.animate([{opacity: 0, translate: '0 6px'}, {opacity: 1, translate: '0 0'}], {duration: 280, easing: EASE});
}
