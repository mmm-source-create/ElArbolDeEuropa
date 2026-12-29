// Every portrait, in the short form of portraitEntry.js. The Atlas already has both lists.
import {IMAGENES_PERSONAS} from '../../../data/imagenesPersonas.js';
import {IMAGE_VARIANTS} from '../../../data/imageVariants.js';
import {packPortrait} from '../portraitEntry.js';

export default id => packPortrait(IMAGENES_PERSONAS[id], IMAGE_VARIANTS);
