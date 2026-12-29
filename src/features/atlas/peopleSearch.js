import {PERSONAS} from '../../data/personas.js';
import {textoBusquedaPersona} from '../../domain/people/personPresentation.js';
import {nombrePrincipal} from './timelineUtils.js';
import {normalizaTexto} from './atlasModel.js';

// The names by which each person can be found, prepared at the first search in each language.
let names = null, language = null;
export function searchPeople(query, locale) {
  if (!query) return [];
  if (language !== locale) {
    names = PERSONAS.map(person => normalizaTexto([textoBusquedaPersona(person), nombrePrincipal(person)].join(' ')));
    language = locale;
  }
  return PERSONAS.filter((_, index) => names[index].includes(query)).map(person => person.id);
}
