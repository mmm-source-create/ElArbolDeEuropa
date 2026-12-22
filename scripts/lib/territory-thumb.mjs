import {simplifyRing, ringArea} from './contours.mjs';

// Outline of a situation map redrawn on the 120 × 90 grid of a catalogue card:
// a couple of hundred bytes instead of the full path of the territory page.
export const THUMB_WIDTH = 120;
const PRECISION = 2; // half units

export function pathRings(d) {
  return d.split('z').filter(Boolean).map(part => {
    const [start, steps = ''] = part.slice(1).split('l');
    let [x, y] = start.split(' ').map(Number);
    const ring = [[x, y]], moves = (steps.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    for (let i = 0; i < moves.length; i += 2) ring.push([x += moves[i], y += moves[i + 1]]);
    return ring;
  });
}

export function territoryThumb({caja, d}) {
  const [left, top, width] = caja, scale = THUMB_WIDTH / width;
  const rings = pathRings(d).map(ring => ring.map(([x, y]) => [(x - left) * scale, (y - top) * scale]))
    .map(ring => [ring, ringArea(ring)]).sort((a, b) => b[1] - a[1]);
  const path = rings.filter(([, area], i) => i === 0 || area >= 2).map(([ring]) => {
    const points = simplifyRing(ring, .6).map(point => point.map(value => Math.round(value * PRECISION)));
    // The smallest places still show as a dot of about two units.
    const box = [0, 1].map(axis => points.map(point => point[axis])).map(values => [Math.min(...values), Math.max(...values)]);
    if (points.length < 3 || box.some(([min, max]) => max - min < 2)) {
      const [cx, cy] = box.map(([min, max]) => (min + max) / 2 / PRECISION);
      return `M${cx - 1} ${cy - 1}h2v2h-2z`;
    }
    let [x, y] = points[0];
    const text = points.slice(1).map(([px, py]) => { const step = `${(px - x) / PRECISION} ${(py - y) / PRECISION}`; x = px; y = py; return step; }).join(' ');
    return `M${points[0][0] / PRECISION} ${points[0][1] / PRECISION}l${text.replaceAll(' -', '-')}z`;
  }).join('');
  return [[left, top, width], path];
}
