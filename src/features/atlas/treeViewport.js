export function intersectsViewport(rect, viewport) {
  return !viewport || (rect.x + rect.width >= viewport.x && rect.x <= viewport.x + viewport.width
    && rect.y + rect.height >= viewport.y && rect.y <= viewport.y + viewport.height);
}

export function treeViewport(element, zoom, margin = 350) {
  return {
    x: element.scrollLeft / zoom - margin,
    y: element.scrollTop / zoom - margin,
    width: element.clientWidth / zoom + margin * 2,
    height: element.clientHeight / zoom + margin * 2,
  };
}

// The part of the tree that the filters or the story card leave in view. Beside them, a column;
// on a phone the story covers the bottom, so the strip above it. `margin` is the room before the first column.
export function uncoveredArea(tree) {
  const {clientWidth: width, clientHeight: height} = tree, box = tree.getBoundingClientRect();
  const frame = tree.querySelector?.('.tree-canvas-frame');
  const margin = frame ? parseFloat(window.getComputedStyle?.(frame)?.marginLeft) || 0 : 0;
  const card = document.querySelector('#atlas-filters-panel,.story-workspace.is-over>.story-atlas-guide')?.getBoundingClientRect();
  if (!card) return {left: 0, width, height, margin};
  const right = Math.max(0, card.right - box.left);
  if (right < width * .6) return {left: right, width: width - right, height, margin};
  return {left: 0, width, height: Math.max(120, Math.min(height, card.top - box.top)), margin};
}
