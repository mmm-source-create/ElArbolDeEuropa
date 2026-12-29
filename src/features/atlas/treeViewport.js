// Zoom and scroll that show a group of people whole in the clear part of the tree. When it does
// not fit at a readable size, it starts from the top left.
export function fitPeople(boxes, area, {min = 0.45, max = 1, pad = 28} = {}) {
  const left = Math.min(...boxes.map(b => b.x)), right = Math.max(...boxes.map(b => b.x + b.w));
  const top = Math.min(...boxes.map(b => b.y)), bottom = Math.max(...boxes.map(b => b.y + b.h));
  const fit = Math.min((area.width - pad * 2) / (right - left), (area.height - pad * 2) / (bottom - top));
  const zoom = Math.floor(Math.max(min, Math.min(max, fit)) * 100) / 100;
  const width = (right - left) * zoom, height = (bottom - top) * zoom;
  return {
    zoom,
    left: Math.max(0, area.margin - area.left + (width > area.width - pad * 2 ? left * zoom - pad : (left + right) / 2 * zoom - area.width / 2)),
    top: Math.max(0, height > area.height - pad * 2 ? top * zoom - pad : (top + bottom) / 2 * zoom - area.height / 2),
  };
}

export function intersectsViewport(rect, viewport) {
  return !viewport || (rect.x + rect.width >= viewport.x && rect.x <= viewport.x + viewport.width
    && rect.y + rect.height >= viewport.y && rect.y <= viewport.y + viewport.height);
}

// The space that a line of the tree takes, from its path. The router only writes absolute M, L, H, V, C and Q.
export function pathBounds(d) {
  let x = 0, y = 0, left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  for (const [, command, values] of d.matchAll(/([MLHVCQ])([^MLHVCQ]*)/g)) {
    const numbers = values.match(/-?\d*\.?\d+(?:e-?\d+)?/g)?.map(Number) || [];
    const step = command === 'H' || command === 'V' ? 1 : 2;
    for (let i = 0; i + step <= numbers.length; i += step) {
      if (command === 'H') x = numbers[i];
      else if (command === 'V') y = numbers[i];
      else { x = numbers[i]; y = numbers[i + 1]; }
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
  }
  return {x: left, y: top, width: right - left, height: bottom - top};
}

export function treeViewport(element, zoom, margin = 350) {
  return {
    x: element.scrollLeft / zoom - margin,
    y: element.scrollTop / zoom - margin,
    width: element.clientWidth / zoom + margin * 2,
    height: element.clientHeight / zoom + margin * 2,
  };
}

// The part of the tree that the filters, the story or the connection card leave in view. Beside them, a column;
// on a phone the story covers the bottom, so the strip above it. `margin` is the room before the first column.
export function uncoveredArea(tree) {
  const {clientWidth: width, clientHeight: height} = tree, box = tree.getBoundingClientRect();
  const frame = tree.querySelector?.('.tree-canvas-frame');
  const margin = frame ? parseFloat(window.getComputedStyle?.(frame)?.marginLeft) || 0 : 0;
  const card = document.querySelector('#atlas-filters-panel,.connection-controls,.story-workspace.is-over>.story-atlas-guide')?.getBoundingClientRect();
  if (!card) {
    // The map in the corner and the bar at the foot also cover people: centre above them.
    const tops = [...document.querySelectorAll('.workspace-main-ambos>.workspace-map-stage,.atlas-growth-bar,.workspace-inspector.is-sheet')].map(node => node.getBoundingClientRect().top - box.top).filter(top => top > 160);
    return {left: 0, width, height: Math.min(height, ...tops), margin};
  }
  const right = Math.max(0, card.right - box.left);
  if (right < width * .6) return {left: right, width: width - right, height, margin};
  return {left: 0, width, height: Math.max(120, Math.min(height, card.top - box.top)), margin};
}
