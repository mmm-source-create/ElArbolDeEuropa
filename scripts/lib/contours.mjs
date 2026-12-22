// V12 · Outlines of map cells as one compact SVG path.
// A mask of pixels (1 inside, 0 outside) becomes closed rings that follow the
// pixel edges, simplified with Douglas-Peucker and written with relative
// integer coordinates.
export function traceRings(mask, width, height) {
  const inside = (x, y) => x >= 0 && y >= 0 && x < width && y < height && mask[y * width + x] === 1;
  const stride = width + 1;
  // Directed edges with the inside on the right hand: start vertex → end vertices.
  const edges = new Map();
  const add = (x1, y1, x2, y2) => {
    const from = y1 * stride + x1, to = y2 * stride + x2;
    if (edges.has(from)) edges.get(from).push(to); else edges.set(from, [to]);
  };
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    if (mask[y * width + x] !== 1) continue;
    if (!inside(x, y - 1)) add(x, y, x + 1, y);
    if (!inside(x + 1, y)) add(x + 1, y, x + 1, y + 1);
    if (!inside(x, y + 1)) add(x + 1, y + 1, x, y + 1);
    if (!inside(x - 1, y)) add(x, y + 1, x, y);
  }
  const rings = [];
  for (const start of [...edges.keys()]) while (edges.get(start)?.length) {
    const ring = [];
    let at = start;
    do {
      ring.push([at % stride, Math.floor(at / stride)]);
      const next = edges.get(at);
      const to = next.pop();
      if (!next.length) edges.delete(at);
      at = to;
    } while (at !== start);
    rings.push(ring);
  }
  return rings;
}

export const ringArea = ring => Math.abs(ring.reduce((sum, [x, y], i) => {
  const [nx, ny] = ring[(i + 1) % ring.length];
  return sum + x * ny - nx * y;
}, 0)) / 2;

function simplifyLine(points, tolerance) {
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = points[a], [bx, by] = points[b];
    const dx = bx - ax, dy = by - ay, length = Math.hypot(dx, dy);
    let far = -1, max = tolerance;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = points[i];
      const distance = length ? Math.abs(dy * (px - ax) - dx * (py - ay)) / length : Math.hypot(px - ax, py - ay);
      if (distance > max) { max = distance; far = i; }
    }
    if (far > 0) { keep[far] = 1; stack.push([a, far], [far, b]); }
  }
  return points.filter((_, i) => keep[i]);
}

export function simplifyRing(ring, tolerance) {
  // Two fixed points: the start and the point farthest from it.
  const [sx, sy] = ring[0];
  let far = 0, max = -1;
  ring.forEach(([x, y], i) => { const d = (x - sx) ** 2 + (y - sy) ** 2; if (d > max) { max = d; far = i; } });
  return [...simplifyLine(ring.slice(0, far + 1), tolerance).slice(0, -1), ...simplifyLine([...ring.slice(far), ring[0]], tolerance).slice(0, -1)];
}

export function maskPath(mask, width, height, {tolerance = 1, minArea = 0, x: left = 0, y: top = 0} = {}) {
  const rings = traceRings(mask, width, height).map(ring => [ring, ringArea(ring)]).sort((a, b) => b[1] - a[1]);
  // The largest ring always stays: a one-cell city is still on the map.
  return rings.filter(([, area], i) => i === 0 || area >= minArea).map(([ring]) => {
    const points = simplifyRing(ring, tolerance);
    if (points.length < 3) return '';
    let [x, y] = points[0], out = `M${x + left} ${y + top}l`;
    out += points.slice(1).map(([px, py]) => { const step = `${px - x} ${py - y}`; x = px; y = py; return step; }).join(' ').replaceAll(' -', '-');
    return `${out}z`;
  }).join('');
}
