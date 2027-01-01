import {useMemo, useRef} from 'react';
import {BY_ID} from '../../../domain/genealogy/relations.js';
import {ancestorsOf, descendantsOf} from '../../../domain/genealogy/relationshipGraph.js';
import {familyIds, writeAtlasIds} from '../progressiveAtlas.js';

const NO_BRANCHES = {family: [], ancestors: [], descendants: []};

// Growing the reader's tree: families, people found by name and the path of a connection. Each change can be undone.
export function useAtlasGrowth({scope, filters, connection, surface, selection, story, viewport, positions, feedback, setFeedback, choosePerson, clickPerson, leaveStory}) {
  const {familyData, atlasIds, atlasSet, atlasUndo, setAtlasUndo, mode} = scope, {seleccion} = selection, {historiaActiva} = story;
  const {connectionIds, connectionCriterion, connectionSet, connectionResult} = connection;

  const changeAtlasScope = (next, {remember = true, center = null, replaceUrl = false} = {}) => {
    setFeedback(null);
    if (remember) setAtlasUndo(previous => [...previous.slice(-19), atlasIds]);
    scope.setAtlasIds(next);
    const url = writeAtlasIds(new URL(window.location.href), next);
    window.history[replaceUrl ? 'replaceState' : 'pushState']({eade: 'atlas-selection'}, '', url.pathname + url.search + url.hash);
    if (center) viewport.centerOn(center);
  };
  const startAgain = () => { filters.limpiar(); scope.plainTree(); scope.setCollapsedIds([]); };

  const branches = useMemo(() => seleccion ? {
    family: familyIds(familyData, seleccion.id), ancestors: [...ancestorsOf(seleccion.id)], descendants: [...descendantsOf(seleccion.id)],
  } : NO_BRANCHES, [familyData, seleccion]);
  const additions = useMemo(() => Object.fromEntries(Object.entries(branches).map(([kind, ids]) => [kind, atlasSet ? ids.filter(id => !atlasSet.has(id)) : []])), [branches, atlasSet]);

  const startFamily = id => {
    const ids = familyIds(familyData, id);
    if (!ids.length) return;
    startAgain();
    selection.setSeleccion(BY_ID[id]);
    changeAtlasScope(ids, {center: id});
  };
  const expandFamily = kind => {
    if (historiaActiva || !seleccion || atlasIds === null || !additions[kind]?.length) return;
    changeAtlasScope([...new Set([...atlasIds, ...branches[kind]])], {center: seleccion.id});
    scope.plainTree();
    setFeedback({count: additions[kind].length, kind, person: seleccion.nombre});
  };
  // Choosing someone in the search puts them in the tree; their family is one more press.
  const addPerson = id => {
    if (historiaActiva || atlasIds === null || atlasSet.has(id) || !BY_ID[id]) return;
    scope.plainTree();
    changeAtlasScope([...atlasIds, id], {center: id, replaceUrl: seleccion?.id !== id});
    setFeedback({count: 1, kind: 'person', person: BY_ID[id].nombre});
  };
  const removePerson = id => {
    if (!historiaActiva && atlasSet?.has(id)) changeAtlasScope(atlasIds.filter(other => other !== id));
  };
  const chooseFound = id => {
    if (mode === 'conexion') { clickPerson(BY_ID[id]); return; }
    const inTree = Boolean(positions[id]);
    choosePerson(id, {centrar: inTree});
    if (!inTree) addPerson(id);
  };

  const viewsBeforeConnection = useRef(null);
  const startConnection = (ids = seleccion ? [seleccion.id] : [], criterion = connectionCriterion) => {
    if (mode !== 'conexion') viewsBeforeConnection.current = surface.vistasActivas;
    if (historiaActiva) leaveStory();
    scope.setFocoId(null); scope.setMode('conexion'); connection.setConnectionAlone(false);
    connection.setConnectionIds(ids); connection.setConnectionCriterion(criterion);
    surface.setVistasActivas({arbol: true, mapa: false});
  };
  // The path stays in the tree after closing, and can be undone like any other addition.
  const endConnection = () => {
    const added = connectionSet && connectionResult.connected && atlasSet ? connectionResult.ids.filter(id => !atlasSet.has(id)) : [];
    scope.setMode('view'); connection.setConnectionIds([]);
    if (viewsBeforeConnection.current) surface.setVistasActivas(viewsBeforeConnection.current);
    viewsBeforeConnection.current = null;
    const center = seleccion && (!connectionSet || connectionSet.has(seleccion.id)) ? seleccion.id : connectionIds[0];
    if (center) viewport.centerOn(center);
    if (!added.length) return;
    changeAtlasScope([...atlasIds, ...added], {center, replaceUrl: true});
    setFeedback({count: added.length, kind: 'path', person: null});
  };

  const growth = {
    ids: atlasIds, additions, feedback, selected: seleccion, query: filters.query, results: filters.searchMatchIds.map(id => BY_ID[id]),
    inTree: Boolean(seleccion && atlasSet?.has(seleccion.id)),
    hidden: Boolean(seleccion && !positions[seleccion.id] && (atlasSet === null || atlasSet.has(seleccion.id))),
    onAdd: addPerson, onRemove: removePerson, onStart: startFamily, onSelect: chooseFound, onExpand: expandFamily, onConnect: () => startConnection(),
    onReveal: () => { filters.limpiarSoloFiltros(); scope.setCollapsedIds([]); viewport.centerOn(seleccion.id); },
    canUndo: atlasUndo.length > 0,
    onUndo: () => {
      const previous = atlasUndo.at(-1);
      scope.plainTree();
      setAtlasUndo(atlasUndo.slice(0, -1));
      changeAtlasScope(previous, {remember: false, center: previous?.[0]});
    },
    onFull: () => { startAgain(); changeAtlasScope(null); },
    onNew: () => { filters.limpiar(); scope.setMode('view'); selection.setSeleccion(null); changeAtlasScope([]); },
    onFilters: () => { if (!historiaActiva) surface.alternarPanelAuxiliar('filtros'); }, filtersOpen: surface.mostrarFiltros && !historiaActiva,
  };
  return {growth, startConnection, endConnection};
}
