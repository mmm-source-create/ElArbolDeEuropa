// 6.7.0 · Writes the bounds of GOVERNMENT_DATES_670 into personas.js (one person per line), correcting the
// year where the record says the cited passage contradicts it.
import fs from 'node:fs';
import {GOVERNMENT_DATES_670} from '../../../src/evidence/governmentDates670.js';
const file = new URL('../../../src/data/personas.js', import.meta.url);
const lines = fs.readFileSync(file, 'utf8').split('\n');
let applied = 0;
for (const r of GOVERNMENT_DATES_670) {
  const idx = lines.findIndex(l => l.startsWith(`  {"id":"${r.person}",`));
  if (idx < 0) throw new Error('missing ' + r.person);
  const trail = lines[idx].endsWith(',') ? ',' : '', p = JSON.parse(lines[idx].trim().replace(/,$/, ''));
  const {desde, hasta} = r.previous || r;
  const g = p.gobiernos.find(g => g.territorio === r.territorio && g.desde === desde && g.hasta === hasta && g.titulo === r.titulo)
    || p.gobiernos.find(g => g.territorio === r.territorio && g.desde === r.desde && g.hasta === r.hasta && g.titulo === r.titulo);
  if (!g) throw new Error(`no government ${r.person} ${r.territorio}`);
  if (g.calendarioFechas && g.calendarioFechas !== r.calendar) throw new Error(`calendar clash ${r.person} ${r.territorio}`);
  Object.assign(g, {desde: r.desde, hasta: r.hasta}, r.dates, {calendarioFechas: r.calendar});
  lines[idx] = '  ' + JSON.stringify(p) + trail; applied++;
}
fs.writeFileSync(file, lines.join('\n'));
console.log('applied', applied);
