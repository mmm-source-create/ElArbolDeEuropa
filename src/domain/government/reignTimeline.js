// 14.5.0 · The rows of a profile's timeline of governments, computed when the site is generated.
// Each row is one political entity (the same grouping as the map), with its years in force and the
// positions of its mandates in `gobiernos`. A mandate without effective rule keeps its own row.
import {gobiernosDe} from '../genealogy/personAccessors.js';
import {groupedGovernmentIntervals} from './governmentPresentation.js';

const isDated = g => Number.isInteger(g.desde) && Number.isInteger(g.hasta);

export function reignTimeline(persona) {
  const gobiernos = gobiernosDe(persona);
  if (!gobiernos.length) return null;
  const rows = new Map(), placed = new Set();
  for (const group of groupedGovernmentIntervals(persona)) {
    const row = rows.get(group.key) || {labels: [], kind: group.kind, spans: [], mandates: []};
    rows.set(group.key, row);
    if (!row.labels.includes(group.label)) row.labels.push(group.label);
    const last = row.spans.at(-1);
    if (last && group.from <= last[1] + 1) last[1] = Math.max(last[1], group.through);
    else row.spans.push([group.from, group.through]);
    for (const mandate of group.mandates) {
      const index = gobiernos.indexOf(mandate);
      placed.add(index);
      if (!row.mandates.includes(index)) row.mandates.push(index);
    }
  }
  // The same lands under a new name (the Burgundian lands, then the Habsburg Netherlands) stay on one row.
  const list = [...rows.entries()].sort((a, b) => a[1].spans[0][0] - b[1].spans[0][0]);
  for (const [key, row] of list) {
    const before = list.find(([other, prior]) => other !== key && rows.has(other) && prior.kind === row.kind
      && prior.spans.at(-1)[1] + 1 === row.spans[0][0] && row.mandates.some(index => prior.mandates.includes(index)))?.[1];
    if (!before) continue;
    before.labels.push(...row.labels.filter(label => !before.labels.includes(label)));
    before.spans.at(-1)[1] = row.spans[0][1];
    before.spans.push(...row.spans.slice(1));
    before.mandates.push(...row.mandates.filter(index => !before.mandates.includes(index)));
    rows.delete(key);
  }
  gobiernos.forEach((g, index) => {
    if (placed.has(index)) return;
    const key = `titular|${g.territorio}`;
    const row = rows.get(key) || {labels: [g.territorio], kind: 'titular', spans: [], mandates: []};
    rows.set(key, row);
    if (isDated(g)) row.spans.push([g.desde, g.hasta]);
    row.mandates.push(index);
  });
  const start = row => row.spans[0]?.[0] ?? Infinity;
  const years = row => row.spans.reduce((sum, [from, to]) => sum + to - from + 1, 0);
  return [...rows.values()]
    .map(row => ({...row, mandates: row.mandates.sort((a, b) => a - b)}))
    .sort((a, b) => (a.kind === 'titular') - (b.kind === 'titular') || start(a) - start(b) || years(b) - years(a));
}
