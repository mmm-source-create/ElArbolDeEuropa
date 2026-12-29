import {ARMS_SIZES} from '../data/armsSizes.js';

// The file of a coat of arms for the width at which a page shows it: the smallest copy that stays sharp on a screen of
// double density, or the published drawing.
export function armsImage(file, width) {
  const copy = ARMS_SIZES[file]?.find(size => size >= width * 2);
  return copy ? file.replace(/^.*\/([^/]+)\.[^.]+$/, `/escudos-mini/$1-${copy}.webp`) : file;
}
