// 6.4.0 · The common map as a timeline of what each cell shows.
// Every SVG cell is reduced to the runs of years in which its paint (colours
// and authority pattern) and its political label stay the same. The build
// precomputes it once, so the atlas paints a year without recomputing the
// mosaic, and the regression compares it cell by cell in readable terms.
import {mosaicCellAuthorityKind, mosaicCellColors, mosaicCellMarkColor} from './mosaicAuthorityKind.js';

export const COMMON_MAP_SCHEMA = 1;

// What the panorama paints for one cell: the same rule the map has always used.
export function cellPaint(id, layers) {
  const scopes = layers.flatMap(layer => (layer.scopes || []).filter(scope => scope.ids.includes(id)));
  const disputed = scopes.some(scope => /disput|ocupaci/i.test(scope.condition || ''));
  const mark = mosaicCellMarkColor(layers);
  return {colors: mosaicCellColors(id, layers), kind: mosaicCellAuthorityKind(id, layers, disputed), ...(mark ? {mark} : {})};
}

const SEP = '\t';
export function cellSignature(id, layers) {
  const {colors, kind, mark} = cellPaint(id, layers);
  const labels = [...new Set(layers.map(layer => layer.politicalLabel || layer.displayName || layer.name))];
  return [kind, colors.join(','), labels.join(' / '), ...(mark ? [mark] : [])].join(SEP);
}
export const readSignature = signature => {
  const [kind, colors, label, mark] = signature.split(SEP);
  return {kind, colors: colors ? colors.split(',') : [], label, ...(mark ? {mark} : {})};
};

// mosaicAt(year) must return the panorama mosaic of that year (europeMosaicAt).
export function buildCommonMapTimeline(mosaicAt, {from, through, onYear = () => {}}) {
  const runs = new Map(), counts = {};
  for (let year = from; year <= through; year++) {
    const mosaic = mosaicAt(year);
    counts[year] = [mosaic.reviewedLayerCount || 0, mosaic.approximateLayerCount || 0];
    for (const [id, layers] of mosaic.byLocation) {
      if (!layers.length) continue;
      const signature = cellSignature(id, layers);
      const cell = runs.get(id) || [];
      const last = cell[cell.length - 1];
      if (last && last[2] === signature && last[1] === year - 1) last[1] = year;
      else cell.push([year, year, signature]);
      runs.set(id, cell);
    }
    onYear(year);
  }
  // Signatures are sorted so their indices only move when one is added or removed.
  const signatures = [...new Set([...runs.values()].flatMap(cell => cell.map(run => run[2])))].sort();
  const index = new Map(signatures.map((signature, i) => [signature, i]));
  const cells = Object.fromEntries([...runs].sort(([a], [b]) => a.localeCompare(b))
    .map(([id, cell]) => [id, cell.map(([a, b, signature]) => [a, b, index.get(signature)])]));
  return {schema: COMMON_MAP_SCHEMA, from, through, signatures, cells, counts};
}

// The paint of every cell in a year, from the precomputed timeline.
export function paintAt(timeline, year) {
  const result = new Map();
  if (!timeline || year < timeline.from || year > timeline.through) return result;
  const decoded = timeline.decoded ||= timeline.signatures.map(readSignature);
  for (const id in timeline.cells) {
    const cell = timeline.cells[id];
    let lo = 0, hi = cell.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1, run = cell[mid];
      if (year < run[0]) hi = mid - 1;
      else if (year > run[1]) lo = mid + 1;
      else { result.set(id, decoded[run[2]]); break; }
    }
  }
  return result;
}

// Year → signature for one cell, expanded (only for comparisons).
function cellYears(timeline, id) {
  const years = new Map();
  for (const [a, b, i] of timeline.cells[id] || []) for (let y = a; y <= b; y++) years.set(y, timeline.signatures[i]);
  return years;
}
const ranges = years => {
  const out = [];
  for (const y of years) {
    const last = out[out.length - 1];
    if (last && last[1] === y - 1) last[1] = y; else out.push([y, y]);
  }
  return out;
};
const span = ([a, b]) => a === b ? `${a}` : `${a}–${b}`;
const KIND = {sovereign: 'soberano', apanage: 'feudo o apanage', tributary: 'tributario', dependency: 'dependencia',
  disputed: 'disputado u ocupado', physical: 'relieve', none: 'sin atribución'};
export function describeSignature(signature) {
  if (!signature) return 'sin atribución';
  const {kind, colors, label, mark} = readSignature(signature);
  return `«${label}» ${colors.join('+')} ${KIND[kind] || kind}${mark ? ` (trama ${mark})` : ''}`;
}

// Differences grouped so that one historical change reads as one line:
// the same before → after over the same years, with the cells it touches.
export function describeTimelineChanges(before, after) {
  const groups = new Map();
  const ids = new Set([...Object.keys(before?.cells || {}), ...Object.keys(after?.cells || {})]);
  const from = Math.min(before?.from ?? Infinity, after?.from ?? Infinity);
  const through = Math.max(before?.through ?? -Infinity, after?.through ?? -Infinity);
  for (const id of ids) {
    const a = cellYears(before, id), b = cellYears(after, id);
    const changed = new Map();
    for (let y = from; y <= through; y++) {
      const x = a.get(y) || '', z = b.get(y) || '';
      if (x === z) continue;
      const key = `${x}\u0000${z}`;
      if (!changed.has(key)) changed.set(key, []);
      changed.get(key).push(y);
    }
    for (const [key, years] of changed) {
      const [x, z] = key.split('\u0000');
      const groupKey = `${key}\u0000${ranges(years).map(span).join(',')}`;
      if (!groups.has(groupKey)) groups.set(groupKey, {before: x, after: z, years: ranges(years), cells: []});
      groups.get(groupKey).cells.push(id);
    }
  }
  return [...groups.values()]
    .sort((a, b) => a.years[0][0] - b.years[0][0] || b.cells.length - a.cells.length)
    .map(group => ({...group, cells: group.cells.sort(),
      text: `${group.years.map(span).join(', ')} · ${group.cells.length === 1 ? group.cells[0]
        : `${group.cells.length} celdas (${group.cells.slice(0, 6).join(', ')}${group.cells.length > 6 ? ', …' : ''})`}: `
        + `${describeSignature(group.before)} → ${describeSignature(group.after)}`}));
}
