import {personMatchesTerritory} from '../../../domain/filters/atlasFilters.js';
import {OTRAS_DINASTIAS, GRUPOS_DINASTICOS} from '../../../domain/genealogy/dynasties.js';
import {siglosDePersona, fechasIncompletas} from '../../../domain/genealogy/relations.js';
import {SIN_FECHA, categoriasDeTitulo, cumpleFiltroRelacion} from '../atlasModel.js';

// Los filtros distintos se combinan con AND. Dentro de un mismo grupo
// (varios territorios, dinastías, categorías, siglos o relaciones) se usa
// OR, que suele ser el comportamiento más útil al explorar una genealogía.
export function personPassesFilters(persona, {territorios, territorialFilterMode, dinastias, titulos, siglos, relaciones, favourites, documented, otherHouses, year}) {
  if (documented && !documented.has(persona.id)) return false;
  if (favourites && !favourites.has(persona.id)) return false;
  if (territorios.length && !territorios.some(filtro => personMatchesTerritory(persona, filtro, year, territorialFilterMode === 'government'))) return false;
  if (dinastias.length && !dinastias.some(filtro => filtro === persona.dinastia
    || (filtro === OTRAS_DINASTIAS ? otherHouses.has(persona.dinastia) : (GRUPOS_DINASTICOS[filtro] || []).includes(persona.dinastia)))) return false;
  if (titulos.length) {
    const categorias = categoriasDeTitulo(persona);
    if (!titulos.some(categoria => categorias.includes(categoria))) return false;
  }
  if (siglos.length) {
    const siglosPersona = siglosDePersona(persona);
    if (!siglos.some(filtro => filtro === SIN_FECHA ? fechasIncompletas(persona) : siglosPersona.includes(filtro))) return false;
  }
  return !relaciones.length || relaciones.some(filtro => cumpleFiltroRelacion(persona, filtro));
}
