// 7.16.1 · Changes of the annual map of 1789–1800 and the day from which the monthly map draws them.
// `--pending` lists the changes known only to their year, with their reason.
import fs from 'node:fs';
import {PERSONAS} from '../../src/data/personas.js';
import {annualMosaics} from '../../src/cartography/europePanorama.js';
import {revolutionaryChanges, REVOLUTIONARY_RANGE, REVOLUTIONARY_UNDATED_REASONS} from '../../src/cartography/revolutionary/revolutionaryMap.js';
import {REVOLUTIONARY_RULES} from '../../src/cartography/revolutionary/dates1800.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../../data/cartography/${name}`, import.meta.url), 'utf8'));
const data = read('corridor-locations.json');
data.burgundy = read('burgundian-locations.json');
const at = annualMosaics(data, PERSONAS);
const groups = new Map(), used = new Set();
for (let year = REVOLUTIONARY_RANGE.from; year <= REVOLUTIONARY_RANGE.through; year++)
  for (const change of revolutionaryChanges(at, year, PERSONAS)) {
    const key = `${year} ${change.from} → ${change.to}`;
    if (change.rule) used.add(change.rule);
    if (!groups.has(key)) groups.set(key, {...change, cells: 0});
    groups.get(key).cells++;
  }
const all = [...groups.values()], dated = all.filter(g => g.precision !== 'ano');
const cells = list => list.reduce((n, g) => n + g.cells, 0);
console.log(`Cambios del mapa anual 1789–1800: ${all.length} grupos (${cells(all)} celdas); con día, mes o anterior al año ${dated.length} grupos (${cells(dated)} celdas); solo año ${all.length - dated.length} (${cells(all) - cells(dated)} celdas).`);
const unused = REVOLUTIONARY_RULES.filter(rule => !used.has(rule));
if (process.argv.includes('--pending'))
  for (const g of all.filter(g => g.precision === 'ano').sort((a, b) => b.cells - a.cells))
    console.log(`${g.year} ${String(g.cells).padStart(4)}  ${g.from} → ${g.to} · ${REVOLUTIONARY_UNDATED_REASONS[g.reason][0]}`);
if (unused.length) {
  for (const rule of unused) console.error(`Regla sin cambio en el mapa: ${rule[0]} ${rule[1]} → ${rule[2]}`);
  process.exitCode = 1;
}
