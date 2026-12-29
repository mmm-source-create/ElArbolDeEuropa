import {useEffect, useMemo, useState} from 'react';
import {PERSONAS} from '../../../data/personas.js';
import {BY_ID} from '../../../domain/genealogy/relations.js';
import {buildGraph, rutasEntre} from '../../../domain/genealogy/relationshipGraph.js';
import {connectionTree, routeConnection} from '../../connections/connectionTree.js';
import {restoreWith} from './restoreState.js';

// Largest tree that keeps its people on screen while a connection is drawn.
const CONNECTION_TREE_LIMIT = 150;

// The path between the people that the reader connects.
export function useAtlasConnection({savedSession, mode, atlasSet}) {
  const graph = useMemo(() => buildGraph(PERSONAS), []);
  const [connectionIds, setConnectionIds] = useState(() => (savedSession?.connectionIds || []).filter(id => BY_ID[id]));
  const [connectionCriterion, setConnectionCriterion] = useState(savedSession?.connectionCriterion || 'matrimonio');
  // Between two people there can be several shortest paths; the tree draws the one being read.
  const connectionRoutes = useMemo(() => connectionIds.length === 2 ? rutasEntre(graph, connectionIds[0], connectionIds[1], connectionCriterion) : [], [graph, connectionIds, connectionCriterion]);
  const [connectionRouteIndex, setConnectionRouteIndex] = useState(0);
  useEffect(() => { setConnectionRouteIndex(0); }, [connectionIds, connectionCriterion]);
  const connectionRoute = connectionRoutes[Math.min(connectionRouteIndex, connectionRoutes.length - 1)] || null;
  const connectionResult = useMemo(() => connectionRoute ? routeConnection(connectionRoute, connectionCriterion) : connectionTree(graph, connectionIds, connectionCriterion), [graph, connectionIds, connectionCriterion, connectionRoute]);
  const connectionSet = useMemo(() => mode === 'conexion' && connectionIds.length >= 2 ? new Set(connectionResult.ids) : null, [mode, connectionResult, connectionIds.length]);
  // The path is drawn inside the reader's own tree. In a very large one it would be
  // scattered, so there it is shown alone.
  const [connectionAlone, setConnectionAlone] = useState(false);
  const connectionFitsTree = Boolean(connectionSet && atlasSet && atlasSet.size <= CONNECTION_TREE_LIMIT && [...atlasSet].some(id => !connectionSet.has(id)));
  const connectionVisible = useMemo(() => connectionSet && (connectionFitsTree && !connectionAlone ? new Set([...atlasSet, ...connectionSet]) : connectionSet), [connectionSet, connectionFitsTree, connectionAlone, atlasSet]);
  return {
    graph, connectionIds, setConnectionIds, connectionCriterion, setConnectionCriterion, connectionRoutes, setConnectionRouteIndex, connectionRoute,
    connectionResult, connectionSet, connectionAlone, setConnectionAlone, connectionFitsTree, connectionVisible,
    session: {connectionIds, connectionCriterion},
    restore: restoreWith({connectionIds: setConnectionIds, connectionCriterion: setConnectionCriterion}),
  };
}
