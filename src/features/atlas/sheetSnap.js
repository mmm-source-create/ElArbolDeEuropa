// Three heights for the profile on a phone: a line with the name, half the screen and the whole screen.
export const SHEET_STEPS = ['peek', 'half', 'full'];

export function sheetHeights(viewportHeight, {peek = 64, top = 60} = {}) {
  return {peek, half: Math.round(viewportHeight * 0.52), full: viewportHeight - top};
}

// A quick flick goes to the next height in its direction; a slow drag, to the nearest one.
export function sheetSnap(height, velocity, heights) {
  const steps = SHEET_STEPS.map(name => ({name, height: heights[name]}));
  if (Math.abs(velocity) > 0.45) {
    const next = velocity > 0 ? steps.find(step => step.height > height + 1) : steps.findLast(step => step.height < height - 1);
    return (next || (velocity > 0 ? steps.at(-1) : steps[0])).name;
  }
  return steps.reduce((best, step) => Math.abs(step.height - height) < Math.abs(best.height - height) ? step : best).name;
}
