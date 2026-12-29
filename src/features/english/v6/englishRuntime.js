// 9.3: the Atlas and its views ask for English labels through this small
// module. In Spanish these helpers return the Spanish value unchanged.
//
// 16.5.0: the vocabulary travels in parts.
// - The names and labels (atlasNames.js), before an English view is shown: loadEnglishPresentation().
// - The notes (atlasNotes.js), when a view that shows them opens: useEnglishNotes(). Until they arrive a note is
//   empty, never in Spanish.
// - The summaries (atlasPresentation.js), for the printed documents: loadEnglishProfiles().
// - The text of a story and the record of a person come from their own published pages.
let names = null, notes = null, profiles = null;
const requests = {};
const listeners = new Set();

function once(key, load) {
  return requests[key] ||= load().catch(error => { requests[key] = null; throw error; });
}

export const englishPresentationReady = () => names !== null;
export const englishNotesReady = () => notes !== null;
export const subscribeEnglishNotes = listener => { listeners.add(listener); return () => listeners.delete(listener); };

export function loadEnglishPresentation() {
  return once('names', () => import('./atlasNames.js').then(module => (names = module)));
}
export function loadEnglishNotes() {
  return once('notes', () => import('./atlasNotes.js').then(module => { notes = module; for (const listener of listeners) listener(); return module; }));
}
export function loadEnglishProfiles() {
  return once('profiles', () => import('./atlasPresentation.js').then(module => (profiles = module)));
}

export const englishLabel = value => names ? names.englishLabel(value) : value;
export function englishNote(value) {
  if (notes) return notes.englishNote(value);
  if (!names || value == null) return value;
  const label = names.englishLabel(value);
  return label === value ? '' : label;
}
export const englishProfileFor = id => profiles ? profiles.englishProfileFor(id) : null;
export const englishStoryName = id => names?.englishStoryName(id) || null;
export const englishEventNote = event => names?.englishEventNote(event) || '';
export const applyEnglishPersonPresentation = people => names ? names.applyEnglishPersonPresentation(people) : people;
