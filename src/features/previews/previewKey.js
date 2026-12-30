// V17 · The short records that a name opens (NamePreviews.jsx) are shared out among a fixed number of small files, so
// that a page downloads only those of the names that the reader stops at. The address of a page decides its file.
export const PREVIEW_FILES = 128;

export function previewFile(path) {
  let hash = 5381;
  for (let i = 0; i < path.length; i++) hash = (hash * 33 ^ path.charCodeAt(i)) >>> 0;
  return `${path.startsWith('/en/') ? 'en' : 'es'}-${hash % PREVIEW_FILES}`;
}
export const PREVIEW_DIR = '/catalogos/nombres';
