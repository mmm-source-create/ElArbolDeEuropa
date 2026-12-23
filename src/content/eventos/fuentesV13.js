// V13 · Builders of the sources that the thirty events of phase 13.7 share.
import {ref} from './tratados.js';

export const treccani = (titulo, path, localizador, localizadorEn) =>
  ref(`Treccani · ${titulo}`, `https://www.treccani.it/enciclopedia/${path}/`, localizador, localizadorEn);
export const habsburger = (titulo, path, localizador, localizadorEn) =>
  ref(`Die Welt der Habsburger · ${titulo}`, `https://www.habsburger.net/en/chapter/${path}`, localizador, localizadorEn);
export const rah = (titulo, path, localizador, localizadorEn) =>
  ref(`Real Academia de la Historia · Historia Hispánica · ${titulo}`, `https://historia-hispanica.rah.es/biografias/${path}`, localizador, localizadorEn);
