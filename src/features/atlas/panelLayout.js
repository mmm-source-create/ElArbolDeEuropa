export const MOBILE_ATLAS_QUERY = '(max-width: 700px)';
// Up to this width there is no room for a column (app.css, 1080 px of grid plus margins and scroll bar),
// so the profile is a sheet over the canvas. The style is in view/atlas-phone.css.
export const SHEET_ATLAS_QUERY = '(max-width: 1144px)';

// A desktop preference must not open a column above the tree on a phone.
export function readPanelLayout(storage, key, defaults) {
  try {
    const saved = JSON.parse(storage?.getItem(key) || 'null');
    return Object.fromEntries(Object.entries(defaults).map(([panel, value]) => [
      panel, typeof saved?.[panel] === 'boolean' ? saved[panel] : value,
    ]));
  } catch { return {...defaults}; }
}
