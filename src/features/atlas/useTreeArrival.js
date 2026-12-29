import {useLayoutEffect, useRef} from 'react';
import {PERSONAS} from '../../data/personas.js';
import {conyugesDe} from '../../domain/genealogy/personAccessors.js';
import {EASE, motionReduced} from '../../ui/motion.js';

const MAX_PEOPLE = 400;   // a larger redraw is another tree, not a family that opens
const MAX_SLIDE = 1400;
const DURATION = 420;
const limit = (value, max) => Math.max(-max, Math.min(max, value));

// Which cards slide, and which ones arrive and from where: a family opens from the relative
// who was already in the tree.
export function treeArrival(before, after, people) {
  const ids = Object.keys(after), kept = ids.filter(id => before[id]);
  if (!kept.length || ids.length > MAX_PEOPLE || Object.keys(before).length > MAX_PEOPLE) return null;
  const moves = new Map();
  for (const id of kept) {
    const x = before[id].x - after[id].x, y = before[id].y - after[id].y;
    if ((x || y) && Math.hypot(x, y) <= MAX_SLIDE) moves.set(id, {x, y, arrives: false});
  }
  if (kept.length < ids.length) {
    const relatives = new Map();
    for (const person of people) {
      if (!after[person.id]) continue;
      const near = [person.padre, person.madre, ...conyugesDe(person)];
      for (const other of near) {
        if (!after[other]) continue;
        if (before[other] && !relatives.has(person.id)) relatives.set(person.id, other);
        if (before[person.id] && !relatives.has(other)) relatives.set(other, person.id);
      }
    }
    for (const id of ids) {
      if (before[id]) continue;
      const from = after[relatives.get(id)], to = after[id];
      moves.set(id, {x: from ? limit((from.x - to.x) * 0.4, 110) : 0, y: from ? limit((from.y - to.y) * 0.4, 56) : 0, arrives: true});
    }
  }
  return moves.size ? moves : null;
}

export default function useTreeArrival(scrollRef, positions) {
  const previous = useRef(positions);
  useLayoutEffect(() => {
    const before = previous.current, tree = scrollRef.current;
    previous.current = positions;
    if (!tree?.animate || before === positions || motionReduced()) return;
    const moves = treeArrival(before, positions, PERSONAS);
    if (!moves) return;
    for (const card of tree.querySelectorAll('.box-main[data-person-id]')) {
      const move = moves.get(card.dataset.personId);
      if (!move) continue;
      const start = {translate: `${move.x}px ${move.y}px`}, end = {translate: '0 0'};
      if (move.arrives) { start.opacity = 0; end.opacity = 1; }
      card.parentElement.animate([start, end], {duration: DURATION, easing: EASE, delay: move.arrives ? 80 : 0, fill: 'backwards'});
    }
    // The lines are drawn once the cards are nearly in place.
    tree.querySelector('.svg-overlay')?.animate([{opacity: 0}, {opacity: 1}], {duration: 260, delay: 220, easing: 'ease-out', fill: 'backwards'});
  }, [positions, scrollRef]);
}
