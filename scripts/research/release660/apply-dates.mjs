// 6.6.0 · Writes the exact bounds of GOVERNMENT_DATES_660 into personas.js (one person per line).
import fs from 'node:fs';
import {GOVERNMENT_DATES_660} from '../../../src/evidence/governmentDates660.js';
const file = new URL('../../../src/data/personas.js', import.meta.url);
const lines = fs.readFileSync(file, 'utf8').split('\n');
let applied = 0;
for (const r of GOVERNMENT_DATES_660) {
  const idx = lines.findIndex(l => l.startsWith(`  {"id":"${r.person}",`));
  if (idx < 0) throw new Error('missing ' + r.person);
  const trail = lines[idx].endsWith(',') ? ',' : '', p = JSON.parse(lines[idx].trim().replace(/,$/, ''));
  const g = p.gobiernos.find(g => g.territorio === r.territorio && g.desde === r.desde && g.hasta === r.hasta && g.titulo === r.titulo);
  if (!g) throw new Error(`no government ${r.person} ${r.territorio}`);
  const calendar = g.calendarioFechas;
  if (calendar && calendar !== r.calendar) throw new Error(`calendar clash ${r.person} ${r.territorio}`);
  Object.assign(g, r.dates, {calendarioFechas: r.calendar});
  lines[idx] = '  ' + JSON.stringify(p) + trail; applied++;
}
fs.writeFileSync(file, lines.join('\n'));
console.log('applied', applied);
