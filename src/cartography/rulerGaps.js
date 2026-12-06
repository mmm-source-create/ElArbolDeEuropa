// 7.0.2 · Cells of the map of 1789–1815 that have an authority but no ruler of the
// tree. Every such authority must have a documented reason in RULER_GAP_REASONS
// (rulerGapReasons.js), limited to the years in which the gap is expected. The
// audit (tests/release-702.test.mjs, npm run audit:ruler-gaps) fails on any gap
// without a reason, and on any reason that no longer matches a gap.
import {europeMosaicAt} from './europePanorama.js';
import {buildPoliticalMapIndex} from './politicalMapIndex.js';
import {RULER_GAP_REASONS, RULER_GAP_KINDS} from './rulerGapReasons.js';

export const RULER_GAP_RANGE = Object.freeze({from: 1789, through: 1815});

const labelOf = layers => layers.map(layer => layer.politicalLabel || layer.displayName || layer.name).join(' / ');

// Every authority without a ruler, year by year: label → {years, cells}.
export function rulerGaps(data, people, {from = RULER_GAP_RANGE.from, through = RULER_GAP_RANGE.through} = {}) {
  const gaps = new Map();
  for (let year = from; year <= through; year++) {
    const index = buildPoliticalMapIndex(people, year, data);
    const mosaic = europeMosaicAt(data, year, people);
    for (const [id, layers] of mosaic?.byLocation || []) {
      if ((index.get(id) || []).some(entry => entry.person && entry.paint !== false)) continue;
      const label = labelOf(layers);
      if (!gaps.has(label)) gaps.set(label, {label, years: new Set(), cells: new Set()});
      gaps.get(label).years.add(year);
      gaps.get(label).cells.add(id);
    }
  }
  return gaps;
}

// The gaps without a documented reason for their years, and the reasons that no
// longer match any gap (a ruler was added, or the map changed).
export function rulerGapAudit(data, people, range = RULER_GAP_RANGE) {
  const gaps = rulerGaps(data, people, range);
  const unexplained = [], used = new Set();
  for (const gap of gaps.values()) {
    const reasons = RULER_GAP_REASONS.filter(reason => reason.label === gap.label);
    const missing = [...gap.years].filter(year => {
      const reason = reasons.find(r => r.from <= year && year <= r.through);
      if (reason) used.add(reason);
      return !reason;
    });
    if (missing.length) unexplained.push({label: gap.label, years: missing, cells: [...gap.cells].slice(0, 5)});
  }
  const stale = RULER_GAP_REASONS.filter(reason => !used.has(reason)
    && reason.through >= range.from && reason.from <= range.through).map(reason => `${reason.label} ${reason.from}–${reason.through}`);
  const kinds = Object.fromEntries(Object.keys(RULER_GAP_KINDS).map(kind => [kind, 0]));
  for (const reason of used) kinds[reason.kind]++;
  return {gaps: gaps.size, unexplained, stale, kinds};
}
