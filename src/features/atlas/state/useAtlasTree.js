import {useMemo, useRef, useState} from 'react';
import {PERSONAS} from '../../../data/personas.js';
import {BY_ID, HIJOS_POR_ID} from '../../../domain/genealogy/relations.js';
import {splitPartnerComponents, computeTreeLayout} from '../../../domain/genealogy/treeLayout.js';
import {layoutSelection, SELECTION_TREE_LIMIT} from '../../../domain/genealogy/selectionTree.js';
import {computeParentGroups} from '../../../domain/genealogy/relationshipGraph.js';
import {intersectsViewport} from '../treeViewport.js';
import {useTreeViewport} from '../useTreeViewport.js';
import {useFamilyRouting} from '../useFamilyRouting.js';
import {TREE_ZOOM, zoomFromSearch} from '../useTreeZoom.js';
import {restoreWith} from './restoreState.js';

// One card at a time takes part in Tab: the chosen person or, if it is out of view, the one nearest the centre.
// The arrows go to the others, so leaving the tree takes a single key and not hundreds.
export function tabStopIn(units, viewport, selectedId) {
  const boxes = units.flatMap(unit => unit.boxes.map(box => ({id: box.id, x: unit.x + unit.width / 2, y: unit.y + unit.height / 2})));
  if (boxes.some(box => box.id === selectedId)) return selectedId;
  const x = viewport ? viewport.x + viewport.width / 2 : 0, y = viewport ? viewport.y + viewport.height / 2 : 0;
  const far = box => Math.hypot(box.x - x, box.y - y);
  return boxes.reduce((near, box) => !near || far(box) < far(near) ? box : near, null)?.id;
}

// Where each person of the tree goes and which cards are in view.
export function useAtlasTree({savedSession, treeBase: TREE_BASE, visiblePeople, visibleIds, papalCompact, active, selectedId}) {
  const scrollRef = useRef(null);
  // Where the tree was when it last left the screen (Map view, or a phone).
  const treePositionRef = useRef(null);
  const [zoom, setZoom] = useState(() => savedSession?.zoom ?? zoomFromSearch(window.location.search) ?? TREE_ZOOM.base);
  const {gen, rows} = TREE_BASE;
  const visibleSignature = useMemo(() => visibleIds.join('|'), [visibleIds]);
  // 6.3.2: una selección parcial calcula sus propias filas (hermanos juntos,
  // hijos una fila por debajo); el árbol completo usa la base precalculada.
  const selectionTree = useMemo(() => {
    if (visiblePeople.length === PERSONAS.length || visiblePeople.length > SELECTION_TREE_LIMIT) return null;
    return layoutSelection(visiblePeople, BY_ID, HIJOS_POR_ID, {papalCompact});
    // La firma contiene exactamente los IDs visibles: el árbol no se recalcula si la lista cambia y las personas no.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleSignature, papalCompact]);
  // 6.3.3: columnas por dinastía del árbol completo, para una selección muy grande.
  const baseColumns = useMemo(() => new Map(Object.entries(TREE_BASE.columns || {})), [TREE_BASE.columns]);
  const treeGen = useMemo(() => selectionTree ? {...gen, ...selectionTree.gen} : gen, [selectionTree, gen]);
  const inheritedRows = useMemo(() => {
    if (selectionTree) return null;
    const visible = new Set(visibleIds);
    return rows.map(row => row.flatMap(unit => splitPartnerComponents(unit.filter(id => visible.has(id)), BY_ID)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, visibleSignature, selectionTree]);
  const visibleRows = selectionTree ? selectionTree.rows : inheritedRows;
  const treeLayout = useMemo(() => selectionTree ? selectionTree.layout
    : visiblePeople.length === PERSONAS.length && papalCompact ? TREE_BASE.layout
      : computeTreeLayout(visibleRows, BY_ID, HIJOS_POR_ID, {columnOf: baseColumns, papalCompact}),
  [visibleRows, selectionTree, visiblePeople.length, TREE_BASE.layout, baseColumns, papalCompact]);

  const treeViewport = useTreeViewport(scrollRef, zoom, active);
  const renderedTreeUnits = useMemo(() => treeLayout.units.filter(unit => intersectsViewport(unit, treeViewport)), [treeLayout.units, treeViewport]);
  const tabStopId = useMemo(() => tabStopIn(renderedTreeUnits, treeViewport, selectedId), [renderedTreeUnits, treeViewport, selectedId]);
  // The canvas has a minimum width; `people` is where the last person ends.
  const canvasSize = useMemo(() => ({w: treeLayout.width, h: treeLayout.height, people: treeLayout.units.reduce((end, unit) => Math.max(end, unit.x + unit.width), 0)}), [treeLayout]);
  const groupsByRow = useMemo(() => computeParentGroups(PERSONAS, treeGen), [treeGen]);
  const routing = useFamilyRouting({groupsByRow, treeLayout, treeGen, visibleRows});
  return {
    // Mantener el SVG montado permite actualizar colores sin recrear todas las líneas.
    connectorLayerKey: visibleSignature,
    scrollRef, treePositionRef, zoom, setZoom, gen, positions: treeLayout.positions, crossPartners: treeLayout.crossPartners || [],
    treeViewport, renderedTreeUnits, tabStopId, canvasSize, routing,
    session: {zoom}, restore: restoreWith({zoom: setZoom}),
  };
}
