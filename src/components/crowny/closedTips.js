export const CROWNY_TIPS_KEY = 'eade.crownyTips.v1';

// Tips closed during this visit: they stay closed even if the browser does not let us save.
const closedNow = new Set();

function saved(storage) {
  try {
    const ids = JSON.parse(storage.getItem(CROWNY_TIPS_KEY));
    return Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : [];
  } catch { return []; }
}

export function isTipClosed(storage, id) {
  return closedNow.has(id) || saved(storage).includes(id);
}

export function closeTip(storage, id) {
  closedNow.add(id);
  try { storage.setItem(CROWNY_TIPS_KEY, JSON.stringify([...new Set([...saved(storage), id])])); } catch { /* Closed for this visit. */ }
}

export function browserStorage() {
  try { return window.localStorage; } catch { return null; }
}
