import {useEffect, useRef} from 'react';
import {sheetHeights, sheetSnap} from './sheetSnap.js';

// Drag the head of the profile up or down. While it moves, the height follows the finger without React.
export function useProfileSheet(sheetRef, handleRef, step, setStep, active) {
  const current = useRef(step);
  useEffect(() => { current.current = step; }, [step]);
  const dragged = useRef(false);
  useEffect(() => {
    const sheet = sheetRef.current, handle = handleRef.current;
    if (!active || !sheet || !handle) return undefined;
    let drag = null;
    const down = event => {
      if (event.button || event.target.closest('[data-sheet-action]')) return;
      drag = {id: event.pointerId, y: event.clientY, height: sheet.getBoundingClientRect().height, lastY: event.clientY, lastT: event.timeStamp, velocity: 0, moved: false};
      dragged.current = false;
    };
    const move = event => {
      if (!drag || event.pointerId !== drag.id) return;
      if (!drag.moved && Math.abs(event.clientY - drag.y) < 6) return;
      if (!drag.moved) { drag.moved = true; dragged.current = true; handle.setPointerCapture?.(drag.id); sheet.classList.add('is-dragging'); }
      const elapsed = Math.max(1, event.timeStamp - drag.lastT);
      drag.velocity = drag.velocity * .4 + (drag.lastY - event.clientY) / elapsed * .6;
      drag.lastY = event.clientY; drag.lastT = event.timeStamp;
      const {peek, full} = sheetHeights(window.innerHeight);
      drag.now = Math.max(peek, Math.min(full, drag.height + drag.y - event.clientY));
      sheet.style.height = `${drag.now}px`;
    };
    const up = event => {
      if (!drag || event.pointerId !== drag.id) return;
      const {moved, now, velocity, lastT} = drag;
      drag = null;
      if (!moved) return;
      sheet.classList.remove('is-dragging');
      // The height of the chosen step comes from the style sheet; it eases there from where the finger left it.
      requestAnimationFrame(() => { sheet.style.height = ''; });
      setStep(event.type === 'pointercancel' ? current.current : sheetSnap(now, event.timeStamp - lastT > 90 ? 0 : velocity, sheetHeights(window.innerHeight)));
      setTimeout(() => { dragged.current = false; }, 60);
    };
    handle.addEventListener('pointerdown', down);
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', up);
    handle.addEventListener('pointercancel', up);
    return () => {
      handle.removeEventListener('pointerdown', down);
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', up);
      handle.removeEventListener('pointercancel', up);
    };
  }, [sheetRef, handleRef, setStep, active]);
  return dragged;
}
