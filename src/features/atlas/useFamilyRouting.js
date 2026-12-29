import {useEffect, useMemo, useState} from 'react';
import {routeFamilyConnectors} from '../../domain/genealogy/treeLayout.js';
import {pathBounds} from './treeViewport.js';

// Above this number of people the lines take long enough to be noticed: the cards are painted first, and the lines
// follow in a task of their own.
export const DEFERRED_LINES_FROM = 600;
const NO_LINES = {families: [], lines: []};

// The lines of each family with the space they take, so that moving the tree only has to compare boxes.
export function familyLines(families) {
  return families.map(family => {
    const parts = [
      {part: 'trunk', d: family.trunkD},
      ...(family.busDs || []).map((d, index) => ({part: `bus-${index}`, d})),
      ...family.branches.map(branch => ({part: `branch-${branch.childId}`, d: branch.d, childId: branch.childId})),
    ].filter(({d}) => d).map(line => ({...line, bounds: pathBounds(line.d)}));
    const left = Math.min(...parts.map(({bounds}) => bounds.x)), top = Math.min(...parts.map(({bounds}) => bounds.y));
    const right = Math.max(...parts.map(({bounds}) => bounds.x + bounds.width)), bottom = Math.max(...parts.map(({bounds}) => bounds.y + bounds.height));
    return {family, parts, bounds: {x: left, y: top, width: right - left, height: bottom - top}};
  }).filter(({parts}) => parts.length);
}

function route({groupsByRow, treeLayout, treeGen, visibleRows}) {
  const routing = routeFamilyConnectors({
    groupsByRow, positions: treeLayout.positions, pairContacts: treeLayout.pairContacts, gen: treeGen,
    rows: visibleRows, rowBands: treeLayout.rowBands, canvasWidth: treeLayout.width,
  });
  return {...routing, lines: familyLines(routing.families)};
}

export function useFamilyRouting({groupsByRow, treeLayout, treeGen, visibleRows}) {
  const tree = useMemo(() => ({groupsByRow, treeLayout, treeGen, visibleRows}), [groupsByRow, treeLayout, treeGen, visibleRows]);
  const large = treeLayout.units.length > DEFERRED_LINES_FROM;
  const direct = useMemo(() => large ? null : route(tree), [large, tree]);
  const [later, setLater] = useState(null);
  useEffect(() => {
    if (!large) return undefined;
    let timer;
    const frame = requestAnimationFrame(() => { timer = setTimeout(() => setLater({tree, routing: route(tree)}), 0); });
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  }, [large, tree]);
  return direct || (later?.tree === tree ? later.routing : NO_LINES);
}
