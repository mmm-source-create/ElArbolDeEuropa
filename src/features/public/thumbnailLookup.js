// 6.3.2: miniaturas de las tarjetas de persona desde la tabla de retratos.
// La importan las páginas que muestran personas sin miniatura en sus datos
// (catálogos, casas, páginas en inglés); una ficha trae las suyas.
import {setThumbnailLookup} from './publicShared.jsx';
import {personThumbnail} from './personThumbnail.js';

setThumbnailLookup(personThumbnail);
