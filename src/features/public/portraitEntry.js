// The portrait of a person as a page needs it: its file, its sizes, its framing and its description. The credit of the
// work is in the record of the person. Short form: [file, width, height, [widths], position, alt].
import {readTable} from '../../utils/pageTables.js';

const FOLDER = '/personas-img/', CENTRE = '50% 20%';
const variant = (file, width) => `${FOLDER}responsive/${file.replace(/\.[^.]+$/, '')}-${width}.webp`;

export function packPortrait(image, variants) {
  if (!image?.archivo) return null;
  const position = image.encuadre || image.posicion || CENTRE, sizes = variants[image.archivo];
  const file = image.archivo.startsWith(FOLDER) ? image.archivo.slice(FOLDER.length) : image.archivo;
  if (sizes && sizes.variants.some(size => size.src !== variant(file, size.width))) throw new Error(`Variantes con otro nombre: ${image.archivo}`);
  return [file, sizes?.width || 0, sizes?.height || 0, sizes?.variants.map(size => size.width) || [], position === CENTRE ? 0 : position, image.alt || 0];
}

export function portraitOf(id, sizes = '320px') {
  const entry = readTable('portraits', id);
  if (!entry) return null;
  const [file, width, height, widths, position, alt] = entry;
  const picture = widths.length
    ? {src: variant(file, widths.find(size => size >= 384) || widths.at(-1)), srcSet: widths.map(size => `${variant(file, size)} ${size}w`).join(', '), sizes, width, height}
    : {src: file.startsWith('/') ? file : FOLDER + file};
  return {picture, position: position || CENTRE, alt: alt || ''};
}

// A single copy of a portrait, for a list or a small card: the first one at least as wide as asked.
export function smallPortrait(id, width) {
  const entry = readTable('portraits', id);
  if (!entry) return null;
  const [file, , , widths, position] = entry, size = widths.find(item => item >= width) || widths.at(-1);
  return {src: size ? variant(file, size) : file.startsWith('/') ? file : FOLDER + file, position: position || ''};
}
