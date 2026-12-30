// V17 · Where each person of a family connection goes: rows are generations and columns keep each line apart. The same
// scene draws the chart of a question page (KinChart.jsx) and the card to share (connectionCard.js).
const other = (byId, child, parent) => byId[child].padre === parent ? byId[child].madre : byId[child].padre;
const isChild = (byId, child, parent) => byId[child]?.padre === parent || byId[child]?.madre === parent;

// The people from a to b in the order of the tie: up one line, down the other, and the marriage at one end.
export function kinPath(kin) {
  if (!kin) return null;
  const across = tie => [...tie.lineA, ...tie.lineB.slice(0, -1).reverse()];
  if (kin.kind === 'pareja') return [kin.a, kin.b];
  if (kin.kind === 'sangre') return across(kin.tie);
  if (kin.kind === 'concuñados') return [kin.a, ...across(kin.tie), kin.b];
  const path = [kin.married, ...across(kin.tie)];
  return kin.married === kin.a ? path : path.reverse();
}

// nodes: {id, x, y}, x in columns (a half when an ancestor stands between two lines). links: {from: [ids], to: id} for
// parents and a child, {couple: [id, id]} for a marriage.
export function sceneFromPath(byId, path) {
  const nodes = [], links = [], taken = new Set();
  let x = 0, y = 0, going = null;
  const put = (id, col, row) => { const node = {id, x: col, y: row}; nodes.push(node); taken.add(`${col},${row}`); return node; };
  put(path[0], 0, 0);
  for (let i = 1; i < path.length; i++) {
    const from = path[i - 1], to = path[i];
    if (isChild(byId, from, to)) {
      // Up to a parent. At the top of the line the two parents stand over the two lines when they are the same.
      if (going === 'down') x += 1;
      y -= 1;
      const next = path[i + 1];
      if (next && isChild(byId, next, to)) {
        const spouse = other(byId, from, to), both = spouse && byId[spouse] && spouse === other(byId, next, to) && !path.includes(spouse) && !taken.has(`${x},${y}`) && !taken.has(`${x + 1},${y}`);
        if (both) {
          const [left, right] = byId[from].padre === to ? [to, spouse] : [spouse, to];
          put(left, x, y); put(right, x + 1, y);
          links.push({couple: [left, right]}, {from: [left, right], to: from}, {from: [left, right], to: next});
        } else { put(to, x + .5, y); links.push({from: [to], to: from}, {from: [to], to: next}); }
        x += 1; y += 1; i += 1;
        put(next, x, y); going = 'down';
        continue;
      }
      put(to, x, y); links.push({from: [to], to: from}); going = 'up';
    } else if (isChild(byId, to, from)) {
      y += 1; put(to, x, y); links.push({from: [from], to}); going = 'down';
    } else {
      x += 1; put(to, x, y); links.push({couple: [from, to]}); going = 'across';
    }
  }
  const top = Math.min(...nodes.map(node => node.y));
  for (const node of nodes) node.y -= top;
  return {nodes, links, ends: [path[0], path.at(-1)], cols: Math.max(...nodes.map(node => node.x)) + 1, rows: Math.max(...nodes.map(node => node.y)) + 1};
}

// Lines between people as strokes: [[x, y], …] in cells, from centre to centre, bending halfway between two rows.
export function sceneStrokes({nodes, links}) {
  const at = new Map(nodes.map(node => [node.id, [node.x + .5, node.y + .5]]));
  return links.map(link => {
    if (link.couple) return {marriage: true, points: link.couple.map(id => at.get(id))};
    const parents = link.from.map(id => at.get(id)), child = at.get(link.to);
    const x = parents.reduce((sum, [px]) => sum + px, 0) / parents.length, y = parents[0][1], bend = child[1] - .5;
    return {marriage: false, points: x === child[0] ? [[x, y], child] : [[x, y], [x, bend], [child[0], bend], child]};
  });
}
