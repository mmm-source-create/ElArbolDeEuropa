// 7.0.2 · Fails when a cell of 1789–1815 with an authority has no ruler of the tree
// and no documented reason (src/cartography/rulerGapReasons.js), or when a reason no
// longer matches a gap. Run with `npm run audit:ruler-gaps`; part of audit:build.
import fs from 'node:fs';
import {PERSONAS} from '../../src/data/personas.js';
import {rulerGapAudit} from '../../src/cartography/rulerGaps.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const report = rulerGapAudit(data, PERSONAS);
console.log(`Huecos de gobernante 1789–1815: ${report.gaps} autoridades, todas con motivo salvo ${report.unexplained.length}.`);
console.log(`Motivos: ${Object.entries(report.kinds).map(([kind, count]) => `${kind} ${count}`).join(' · ')}`);
for (const gap of report.unexplained) console.log(`  SIN MOTIVO · ${gap.label} · ${gap.years.join(', ')} · ${gap.cells.join(', ')}`);
for (const stale of report.stale) console.log(`  MOTIVO SIN HUECO · ${stale}`);
if (report.unexplained.length || report.stale.length) process.exit(1);
