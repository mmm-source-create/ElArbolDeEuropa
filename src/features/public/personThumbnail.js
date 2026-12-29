import {portraitOf} from './portraitEntry.js';

export function personThumbnail(id) {
  const portrait = portraitOf(id);
  if (!portrait) return null;
  const {sizes, ...picture} = portrait.picture;
  return {...picture, position: portrait.position};
}
