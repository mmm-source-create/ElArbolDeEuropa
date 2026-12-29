import {useEffect, useMemo, useRef, useState} from 'react';
import {PERSONAS} from '../../../data/personas.js';
import {atlasFilterOptions} from '../../../domain/filters/atlasFilters.js';
import {siglosDePersona, fechasIncompletas} from '../../../domain/genealogy/relations.js';
import {SIN_FECHA, normalizaTexto, CATEGORIAS_TITULO, FILTROS_RELACION} from '../atlasModel.js';
import {nRomano} from '../timelineUtils.js';
import {searchPeople} from '../peopleSearch.js';
import {useDocumentedPeople} from '../useDocumentedPeople.js';
import {englishLabel} from '../../english/v6/englishRuntime.js';
import {restoreWith} from './restoreState.js';

const toggle = (setter, list, value) => setter(list.includes(value) ? list.filter(item => item !== value) : [...list, value]);

function filterOptions() {
  return {
    ...atlasFilterOptions(PERSONAS),
    titulos: CATEGORIAS_TITULO.filter(categoria => PERSONAS.some(persona => categoria.test(normalizaTexto(persona.titulo)))),
    siglos: [...new Set(PERSONAS.flatMap(siglosDePersona))].sort((a, b) => a - b),
    hayPersonasSinFecha: PERSONAS.some(fechasIncompletas),
    relaciones: FILTROS_RELACION,
  };
}

// The filters of the panel and the words of the search.
export function useAtlasFilters({savedSession, locale, english, favoritos}) {
  const opciones = useMemo(filterOptions, []);
  const [query, setQuery] = useState(savedSession?.query ?? '');
  const [currentSearchIndex, setCurrentSearchIndex] = useState(savedSession?.currentSearchIndex ?? -1);
  const [territorialFilterMode, setTerritorialFilterMode] = useState(savedSession?.territorialFilterMode || 'associated');
  const [territorios, setTerritorios] = useState(savedSession?.territorios ?? []);
  const [dinastias, setDinastias] = useState(savedSession?.dinastias ?? []);
  const [dinastiasExpandidas, setDinastiasExpandidas] = useState(savedSession?.dinastiasExpandidas ?? []);
  const [territoriosExpandidos, setTerritoriosExpandidos] = useState(savedSession?.territoriosExpandidos ?? []);
  const [titulos, setTitulos] = useState(savedSession?.titulos ?? []);
  const [siglos, setSiglos] = useState(savedSession?.siglos ?? []);
  const [relaciones, setRelaciones] = useState(savedSession?.relaciones ?? []);
  const [soloFavoritos, setSoloFavoritos] = useState(savedSession?.soloFavoritos ?? false);
  const [soloDocumentados, setSoloDocumentados] = useState(savedSession?.soloDocumentados ?? false);
  // The «documented» filter asks for its list of people, and shows nobody rather than everybody until it arrives.
  const documentedPeople = useDocumentedPeople(soloDocumentados);
  const documentedSet = soloDocumentados ? documentedPeople : null;

  useEffect(() => {
    if (!favoritos.length && soloFavoritos) setSoloFavoritos(false);
  }, [favoritos, soloFavoritos]);

  const limpiarSoloFiltros = () => { setTerritorios([]); setDinastias([]); setTitulos([]); setSiglos([]); setRelaciones([]); setSoloFavoritos(false); setSoloDocumentados(false); };
  const limpiar = () => { setQuery(''); limpiarSoloFiltros(); };

  const queryTrim = normalizaTexto(query);
  const searchMatchIds = useMemo(() => searchPeople(queryTrim, english ? 'en' : 'es'), [queryTrim, english]);
  const searchMatchSet = useMemo(() => new Set(searchMatchIds), [searchMatchIds]);
  const matchAt = index => searchMatchIds[((index % searchMatchIds.length) + searchMatchIds.length) % searchMatchIds.length];
  const searchCurrentId = searchMatchIds.length ? matchAt(currentSearchIndex) : null;
  // La búsqueda del Atlas incluye otros tipos de contenido. El árbol solo se
  // desplaza cuando la persona se elige expresamente en los resultados.
  const searchSignature = `${queryTrim}|${searchMatchIds.join('|')}`, savedSignature = useRef(savedSession ? searchSignature : null);
  useEffect(() => {
    // The search of a resumed session keeps the match where it was.
    if (savedSignature.current === searchSignature) return;
    savedSignature.current = null;
    setCurrentSearchIndex(0);
  }, [searchSignature]);

  const active = useMemo(() => [
    ...(queryTrim ? [`“${query.trim()}”`] : []), ...territorios, ...dinastias,
    ...titulos.map(id => {
      const label = opciones.titulos.find(item => item.id === id)?.label || id;
      return locale === 'en' ? englishLabel(label) : label;
    }),
    ...siglos.map(value => value === SIN_FECHA ? 'Fechas incompletas' : `s. ${nRomano[value] || value}`),
    ...relaciones.map(id => FILTROS_RELACION.find(item => item.id === id)?.label || id),
    ...(soloFavoritos ? [locale === 'en' ? 'Favourites' : 'Favoritos'] : []),
    ...(soloDocumentados ? [locale === 'en' ? 'With documented data' : 'Con datos documentados'] : []),
  ], [queryTrim, query, territorios, dinastias, titulos, siglos, relaciones, soloFavoritos, soloDocumentados, opciones.titulos, locale]);

  const chips = {territorios, dinastias, titulos, siglos, relaciones};
  return {
    ...chips, opciones, toggle, query, setQuery, queryTrim, setTerritorios, setDinastias, setTitulos, setSiglos, setRelaciones,
    territorialFilterMode, setTerritorialFilterMode, dinastiasExpandidas, setDinastiasExpandidas, territoriosExpandidos, setTerritoriosExpandidos,
    soloFavoritos, setSoloFavoritos, soloDocumentados, setSoloDocumentados, documentedSet,
    limpiar, limpiarSoloFiltros, filtrosActivosCompactos: active,
    filtering: soloFavoritos || soloDocumentados || Object.values(chips).some(list => list.length > 0),
    searchMatchIds, searchMatchSet, searchCurrentId, currentSearchIndex, setCurrentSearchIndex,
    session: {...chips, query, currentSearchIndex, territorialFilterMode, dinastiasExpandidas, territoriosExpandidos, soloFavoritos, soloDocumentados},
    restore: restoreWith({
      query: setQuery, currentSearchIndex: setCurrentSearchIndex, territorialFilterMode: setTerritorialFilterMode,
      territorios: setTerritorios, dinastias: setDinastias, titulos: setTitulos, siglos: setSiglos, relaciones: setRelaciones,
      dinastiasExpandidas: setDinastiasExpandidas, territoriosExpandidos: setTerritoriosExpandidos,
      soloFavoritos: setSoloFavoritos, soloDocumentados: setSoloDocumentados,
    }),
  };
}
