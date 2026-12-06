// 7.0.4 · Writes the bounds of GOVERNMENT_DATES_704 into personas.js (one person per line): dates, corrected
// years, changed fields and the governments new to the tree.
import fs from 'node:fs';
import {GOVERNMENT_DATES_704} from '../../../src/evidence/governmentDates704.js';
const file = new URL('../../../src/data/personas.js', import.meta.url);
const lines = fs.readFileSync(file, 'utf8').split('\n');
let applied = 0;
for (const r of GOVERNMENT_DATES_704) {
  const idx = lines.findIndex(l => l.startsWith(`  {"id":"${r.person}",`));
  if (idx < 0) throw new Error('missing ' + r.person);
  const trail = lines[idx].endsWith(',') ? ',' : '', p = JSON.parse(lines[idx].trim().replace(/,$/, ''));
  const same = (g, {desde, hasta}) => g.territorio === r.territorio && g.desde === desde && g.hasta === hasta && g.titulo === r.titulo;
  let g = p.gobiernos.find(g => same(g, r.previous || r)) || p.gobiernos.find(g => same(g, r));
  if (!g && r.add) {
    const at = p.gobiernos.findIndex(x => x.territorio === r.territorio && x.hasta === r.desde) + 1;
    g = {territorio: r.territorio, desde: r.desde, hasta: r.hasta, titulo: r.titulo, ...r.add, nota: r.note};
    p.gobiernos.splice(at || p.gobiernos.length, 0, g);
  }
  if (!g) throw new Error(`no government ${r.person} ${r.territorio} ${r.desde}`);
  if (g.calendarioFechas && g.calendarioFechas !== r.calendar) throw new Error(`calendar clash ${r.person} ${r.territorio}`);
  Object.assign(g, {desde: r.desde, hasta: r.hasta}, r.set, r.dates, {calendarioFechas: r.calendar});
  lines[idx] = '  ' + JSON.stringify(p) + trail; applied++;
}
fs.writeFileSync(file, lines.join('\n'));
console.log('applied', applied);
