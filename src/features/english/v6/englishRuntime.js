// 9.3: the Atlas and its views ask for English labels through this small
// module. The vocabulary itself (atlasPresentation.js, ~4 MB) is downloaded
// only when the English Atlas is opened: loadEnglishPresentation() must have
// resolved before an English view renders. In Spanish these helpers return the
// Spanish value unchanged, exactly as atlasPresentation does with locale 'es'.
let presentation = null;
let request = null;

export const englishPresentationReady = () => presentation !== null;

export function loadEnglishPresentation() {
  if (presentation) return Promise.resolve(presentation);
  return request ||= import('./atlasPresentation.js').then(module => (presentation = module))
    .catch(error => { request = null; throw error; });
}

export const englishLabel = value => presentation ? presentation.englishLabel(value) : value;
export const englishNote = value => presentation ? presentation.englishNote(value) : value;
export const englishProfileFor = id => presentation ? presentation.englishProfileFor(id) : null;
export const englishProfilePortraits = () => presentation?.ENGLISH_PROFILE_PORTRAITS || {};
export const englishStoryContent = id => presentation?.ENGLISH_STORIES[id];
export const englishStoryRuntime = id => presentation?.ENGLISH_STORIES_RUNTIME.stories[id] || null;
export const applyEnglishPersonPresentation = people =>
  presentation ? presentation.applyEnglishPersonPresentation(people) : people;
