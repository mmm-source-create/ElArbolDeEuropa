import React, {useCallback, useLayoutEffect, useRef} from 'react';
import {BY_ID, HIJOS_POR_ID} from '../../../domain/genealogy/relations.js';
import {getCategoriaDinastía} from '../../../domain/genealogy/dynasties.js';
import {ACCENTS} from '../atlasModel.js';
import {PersonBox} from '../ExplorerPrimitives.jsx';

// The marks of one card: chosen, in the family, found, alive that year…
export function cardClass(id, box, {selectedId, hovered, lineage, lovers, mode, connectionIds, connectionSet, found, foundId, storyPeople, year, alive, ruling}) {
  return ['box', box?.mini && 'box-mini', box?.papalCompact && 'box-papal-compact', selectedId === id && 'selected',
    hovered === id ? 'hovered' : lineage.has(id) && 'lineage',
    mode === 'conexion' && connectionIds.includes(id) && 'pick',
    connectionSet && (connectionSet.has(id) ? 'on-path' : 'off-path'),
    found.has(id) && (id === foundId ? 'search-current' : 'search-match'),
    lovers.has(id) && 'lover-related', storyPeople.has(id) && 'story-related',
    Number.isFinite(year) && !alive.has(id) && 'year-inactive', Number.isFinite(year) && ruling.has(id) && 'year-ruling',
  ].filter(Boolean).join(' ');
}

// Draws the card of a person of the tree. The cards receive the same functions in every render, so that pointing at one
// does not redraw the rest.
export function usePersonCards({marks, locale, zoom, tabStopId, collapsedSet, toggleDescendants, setHovered, onChoose}) {
  const choose = useRef(null);
  useLayoutEffect(() => { choose.current = onChoose; });
  const leaveBox = useCallback(() => setHovered(null), [setHovered]);
  const clickBox = useCallback(id => choose.current(BY_ID[id]), []);
  return (id, box) => {
    const p = BY_ID[id];
    return <PersonBox key={id} p={p} box={box} papalCompact={box?.papalCompact} locale={locale} year={marks.year}
      cls={cardClass(id, box, marks)} accent={ACCENTS[p.dinastia] || ACCENTS[getCategoriaDinastía(p.dinastia)] || '#71717A'}
      onEnter={setHovered} onLeave={leaveBox} onClick={clickBox} tabStop={id === tabStopId} showDates={zoom >= 0.65}
      hasDescendants={marks.mode !== 'conexion' && (HIJOS_POR_ID[id] || []).length > 0}
      descendantsCollapsed={collapsedSet.has(id)} onToggleDescendants={toggleDescendants}/>;
  };
}
