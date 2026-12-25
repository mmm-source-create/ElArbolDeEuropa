import {IMAGENES_PERSONAS} from '../../data/imagenesPersonas.js';
import {responsiveImage} from '../../utils/responsiveImage.js';

export function personThumbnail(id) {
  const image = IMAGENES_PERSONAS[id];
  if (!image?.archivo) return null;
  const {sizes, ...responsive} = responsiveImage(image.archivo);
  return {...responsive, position: image.encuadre || image.posicion || '50% 20%'};
}
