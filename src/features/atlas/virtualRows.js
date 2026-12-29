export function layoutRows(rows, measured = new Map()) {
  let total = 0;
  const items = rows.map(row => {
    const size = measured.get(row.key) || row.estimatedSize;
    const entry = { ...row, start: total, size };
    total += size;
    return entry;
  });
  const byKey = new Map(items.map(row => [row.key, row]));
  // A packed lane of the timeline holds several people; each one leads to its lane.
  for (const row of items) for (const {person} of row.people || []) byKey.set(`person:${person.id}`, row);
  return { items, total, byKey };
}

export function visibleRowRange(items, top, height, overscan = 240) {
  const lower = Math.max(0, top - overscan), upper = top + height + overscan;
  let left = 0, right = items.length;
  while (left < right) {
    const middle = (left + right) >>> 1;
    if (items[middle].start + items[middle].size < lower) left = middle + 1;
    else right = middle;
  }
  const start = left;
  while (left < items.length && items[left].start <= upper) left++;
  return [start, left];
}

export function centeredScroll(position, zoom, viewport) {
  return {
    left: Math.max(0, (position.x + position.w / 2) * zoom - viewport.clientWidth / 2),
    top: Math.max(0, (position.y + position.h / 2) * zoom - viewport.clientHeight / 2),
  };
}

// After filtering, the window can be left over an empty part of the tree. Returns whom to
// centre (the preferred person if present, or the nearest one), or null if someone is in view.
// `view` is {left, top, width, height} in tree units.
export function personToReveal(positions, ids, view, preferredId = null) {
  const cx = view.left + view.width / 2, cy = view.top + view.height / 2;
  let nearest = null, best = Infinity;
  for (const id of ids) {
    const box = positions[id];
    if (!box) continue;
    const dx = Math.abs(box.x + box.w / 2 - cx), dy = Math.abs(box.y + box.h / 2 - cy);
    if (dx <= view.width / 2 && dy <= view.height / 2) return null;
    const distance = Math.hypot(dx, dy);
    if (distance < best) { best = distance; nearest = id; }
  }
  return nearest && preferredId && ids.includes(preferredId) && positions[preferredId] ? preferredId : nearest;
}
