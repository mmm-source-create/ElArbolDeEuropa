import {useCallback, useMemo, useState} from 'react';
import {PERSONAS} from '../../../data/personas.js';
import {BY_ID, listaParejas} from '../../../domain/genealogy/relations.js';
import {ancestorsOf, descendantsOf, conjuntoFoco} from '../../../domain/genealogy/relationshipGraph.js';
import {familyIndex, atlasIdsFromLocation} from '../progressiveAtlas.js';
import {restoreWith} from './restoreState.js';

// The people hidden under a closed branch.
export function hiddenUnder(collapsedIds) {
  const ocultos = new Set();
  collapsedIds.forEach(rootId => {
    const descendientes = descendantsOf(rootId);
    descendientes.delete(rootId);
    descendientes.forEach(id => ocultos.add(id));
    // Los cónyuges y amantes de una persona ocultada forman parte visual de
    // esa rama, pero no propagamos el cierre hacia sus familias de origen.
    const antepasadosRaiz = ancestorsOf(rootId);
    descendientes.forEach(id => listaParejas(BY_ID[id]).forEach(partnerId => {
      if (partnerId !== rootId && !antepasadosRaiz.has(partnerId)) ocultos.add(partnerId);
    }));
  });
  return ocultos;
}

// Which part of the tree is being explored: the reader's selection, one family in focus or a connection between people.
export function useAtlasScope({savedSession}) {
  const familyData = useMemo(() => familyIndex(PERSONAS), []);
  const [atlasIds, setAtlasIds] = useState(() => savedSession ? (savedSession.atlasIds ?? null) : atlasIdsFromLocation(window.location.pathname, window.location.search, familyData, null, window.location.hash));
  const [atlasUndo, setAtlasUndo] = useState([]);
  const [mode, setMode] = useState(savedSession?.mode ?? 'view');
  const [focoId, setFocoId] = useState(savedSession?.focoId ?? null);
  const [focoAlcance, setFocoAlcance] = useState(savedSession?.focoAlcance ?? 'cercana');
  const [collapsedIds, setCollapsedIds] = useState(savedSession?.collapsedIds ?? []);
  const [papalCompact, setPapalCompact] = useState(savedSession?.papalCompact !== false);

  const atlasSet = useMemo(() => atlasIds === null ? null : new Set(atlasIds), [atlasIds]);
  const focoSet = useMemo(() => mode !== 'foco' || !focoId ? null : conjuntoFoco(focoId, focoAlcance), [mode, focoId, focoAlcance]);
  const collapsedSet = useMemo(() => new Set(collapsedIds), [collapsedIds]);
  const hiddenByCollapse = useMemo(() => hiddenUnder(collapsedIds), [collapsedIds]);
  const toggleDescendants = useCallback(id => setCollapsedIds(ids => ids.includes(id) ? ids.filter(other => other !== id) : [...ids, id]), []);
  const plainTree = () => { setMode('view'); setFocoId(null); };

  return {
    familyData, atlasIds, setAtlasIds, atlasSet, atlasUndo, setAtlasUndo, mode, setMode, focoId, setFocoId, focoAlcance, setFocoAlcance, focoSet,
    collapsedIds, setCollapsedIds, collapsedSet, hiddenByCollapse, toggleDescendants, papalCompact, setPapalCompact, plainTree,
    session: {atlasIds, mode, focoId, focoAlcance, collapsedIds, papalCompact},
    restore: restoreWith({atlasIds: setAtlasIds, mode: setMode, focoId: setFocoId, focoAlcance: setFocoAlcance, collapsedIds: setCollapsedIds, papalCompact: setPapalCompact}),
  };
}
