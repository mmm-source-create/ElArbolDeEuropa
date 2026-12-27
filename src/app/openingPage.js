// What the reader already had in front of them: the static page of this address, read before the
// application takes its place. The placeholders keep its title (and, in a profile, the nickname,
// house and portrait) instead of covering them with grey bars.
export function readOpeningPage(doc) {
  const root = doc?.getElementById('root'), text = selector => root?.querySelector(selector)?.textContent.trim() || '';
  const title = text('main h1');
  if (!title) return {};
  const image = root.querySelector('.public-person-hero .public-portrait img');
  return {
    title,
    person: root.querySelector('.public-person-hero') ? {
      nickname: text('.public-person-hero .public-person-nickname'),
      house: text('.public-person-hero .person-house'),
      portrait: image && {src: image.currentSrc || image.src, position: image.style.objectPosition},
    } : null,
  };
}
export const OPENING_PAGE = typeof document === 'undefined' ? {} : readOpeningPage(document);
