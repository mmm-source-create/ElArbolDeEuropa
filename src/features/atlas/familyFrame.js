const MIN_ZOOM = 0.62, MAX_ZOOM = 1, MARGIN = 28;

// Zoom and centre that show a family in a stage. When it does not fit, the frame keeps the
// person (`focus`) in view and leans towards the rest of the family.
export function familyFrame(boxes, focus, stage) {
  const left = Math.min(...boxes.map(b => b.x)), right = Math.max(...boxes.map(b => b.x + b.w));
  const top = Math.min(...boxes.map(b => b.y)), bottom = Math.max(...boxes.map(b => b.y + b.h));
  const fit = Math.min((stage.width - 2 * MARGIN) / (right - left), (stage.height - 2 * MARGIN) / (bottom - top));
  const zoom = Math.floor(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, fit)) * 100) / 100;
  const axis = (start, end, focusStart, focusSize, length) => {
    const view = (length - 2 * MARGIN) / zoom, middle = (start + end) / 2;
    if (end - start <= view) return middle;
    const reach = Math.max(0, view / 2 - focusSize / 2), focusMiddle = focusStart + focusSize / 2;
    return Math.max(focusMiddle - reach, Math.min(focusMiddle + reach, middle));
  };
  return { zoom, center: {
    x: axis(left, right, focus.x, focus.w, stage.width),
    y: axis(top, bottom, focus.y, focus.h, stage.height),
  } };
}
