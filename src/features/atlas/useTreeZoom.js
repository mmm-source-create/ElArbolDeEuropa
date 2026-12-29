import {useEffect, useRef} from 'react';

export const TREE_ZOOM = {min: 0.4, max: 1.4, base: 1};
export const clampZoom = value => Math.max(TREE_ZOOM.min, Math.min(TREE_ZOOM.max, value));
// A link can open the tree at a given size: ?zoom=55, in per cent.
export const zoomFromSearch = search => {
  const value = new URLSearchParams(search).get('zoom');
  return /^\d{2,3}$/.test(value || '') ? clampZoom(Number(value) / 100) : null;
};

// Scroll that keeps the point under the fingers (or the pointer) still while the scale changes.
export const anchoredScroll = ({left, top}, point, from, to) => ({
  left: Math.max(0, (left + point.x) / from * to - point.x),
  top: Math.max(0, (top + point.y) / from * to - point.y),
});

const COMMIT_EVERY = 140;

// Two fingers on a phone, and a trackpad pinch or Ctrl + wheel on a computer. The canvas follows the
// gesture directly; React draws the cards that come into view every few frames.
export function useTreeZoom(scrollRef, zoom, setZoom, active) {
  const latest = useRef(zoom);
  useEffect(() => { latest.current = zoom; }, [zoom]);
  useEffect(() => {
    const tree = scrollRef.current;
    if (!active || !tree) return undefined;
    let live = null, last = 0, timer = null, pinch = null;
    const commit = () => {
      clearTimeout(timer); timer = null;
      if (live === null) return;
      last = performance.now();
      setZoom(Math.round(live * 1000) / 1000);
    };
    const apply = (target, point, pan = {x: 0, y: 0}) => {
      const frame = tree.querySelector('.tree-canvas-frame'), canvas = tree.querySelector('.tree-canvas');
      if (!frame || !canvas) return;
      const from = live ?? latest.current, to = clampZoom(target);
      const next = anchoredScroll({left: tree.scrollLeft, top: tree.scrollTop}, point, from, to);
      live = to;
      frame.style.width = `${canvas.offsetWidth * to}px`;
      frame.style.height = `${canvas.offsetHeight * to}px`;
      canvas.style.transform = `scale(${to})`;
      tree.scrollLeft = next.left - pan.x;
      tree.scrollTop = next.top - pan.y;
      if (performance.now() - last > COMMIT_EVERY) commit();
      else { clearTimeout(timer); timer = setTimeout(commit, COMMIT_EVERY); }
    };
    const pointIn = (x, y) => { const box = tree.getBoundingClientRect(); return {x: x - box.left, y: y - box.top}; };
    const onWheel = event => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      // A mouse notch moves about 100 px; a trackpad, a few.
      const delta = Math.max(-40, Math.min(40, event.deltaY));
      apply((live ?? latest.current) * Math.exp(-delta / 180), pointIn(event.clientX, event.clientY));
    };
    const read = touches => {
      const [a, b] = touches;
      return {gap: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1, ...pointIn((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2)};
    };
    const onTouchStart = event => {
      if (event.touches.length !== 2) return;
      live = latest.current;
      pinch = {...read(event.touches), zoom: live};
    };
    const onTouchMove = event => {
      if (!pinch || event.touches.length !== 2) return;
      event.preventDefault();
      const now = read(event.touches);
      apply(pinch.zoom * now.gap / pinch.gap, now, {x: now.x - (pinch.lastX ?? pinch.x), y: now.y - (pinch.lastY ?? pinch.y)});
      pinch.lastX = now.x; pinch.lastY = now.y;
    };
    const onTouchEnd = event => { if (pinch && event.touches.length < 2) { pinch = null; commit(); } };
    tree.addEventListener('wheel', onWheel, {passive: false});
    tree.addEventListener('touchstart', onTouchStart, {passive: true});
    tree.addEventListener('touchmove', onTouchMove, {passive: false});
    tree.addEventListener('touchend', onTouchEnd);
    tree.addEventListener('touchcancel', onTouchEnd);
    return () => {
      clearTimeout(timer);
      tree.removeEventListener('wheel', onWheel);
      tree.removeEventListener('touchstart', onTouchStart);
      tree.removeEventListener('touchmove', onTouchMove);
      tree.removeEventListener('touchend', onTouchEnd);
      tree.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [scrollRef, setZoom, active]);
}
