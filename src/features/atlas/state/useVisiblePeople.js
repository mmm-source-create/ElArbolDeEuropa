import {useMemo} from 'react';
import {PERSONAS} from '../../../data/personas.js';
import {personPassesFilters} from './personFilters.js';

// Who is in the tree: the connection being drawn, the family in focus or the reader's selection, through the filters.
export function useVisiblePeople({scope, filters, connectionVisible, favoritosSet, year}) {
  const {atlasSet, focoSet, hiddenByCollapse} = scope;
  const {territorios, territorialFilterMode, dinastias, titulos, siglos, relaciones, soloFavoritos, documentedSet, opciones} = filters;
  const favourites = soloFavoritos ? favoritosSet : null, otherHouses = opciones.otrasDinastias;
  // The year only decides who appears when a territory is chosen (who ruled there then).
  const filterYear = territorios.length ? year : null;
  const visiblePeople = useMemo(() => {
    if (connectionVisible) return PERSONAS.filter(({id}) => connectionVisible.has(id));
    const inScope = focoSet ? id => focoSet.has(id) : id => (!atlasSet || atlasSet.has(id)) && !hiddenByCollapse.has(id);
    const chosen = {territorios, territorialFilterMode, dinastias, titulos, siglos, relaciones, favourites, documented: documentedSet, otherHouses, year: filterYear};
    return PERSONAS.filter(persona => inScope(persona.id) && personPassesFilters(persona, chosen));
  }, [connectionVisible, focoSet, atlasSet, hiddenByCollapse, territorios, territorialFilterMode, dinastias, titulos, siglos, relaciones, favourites, documentedSet, otherHouses, filterYear]);
  const visibleIds = useMemo(() => visiblePeople.map(persona => persona.id), [visiblePeople]);
  return {visiblePeople, visibleIds};
}
