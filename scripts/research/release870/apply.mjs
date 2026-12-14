// 8.7.0 · Writes GOVERNMENTS_870 and GOVERNMENT_DATES_870 into personas.js (one person per line).
import fs from 'node:fs';
import {GOVERNMENTS_870, GOVERNMENT_DATES_870} from '../../../src/evidence/governments870.js';
const file = new URL('../../../src/data/personas.js', import.meta.url);
const lines = fs.readFileSync(file, 'utf8').split('\n');
const edit = (id, fn) => {
  const idx = lines.findIndex(l => l.startsWith(`  {"id":"${id}",`));
  if (idx < 0) throw new Error('missing ' + id);
  const trail = lines[idx].endsWith(',') ? ',' : '', p = JSON.parse(lines[idx].trim().replace(/,$/, ''));
  fn(p); lines[idx] = '  ' + JSON.stringify(p) + trail;
};
let added = 0, dated = 0;
for (const r of GOVERNMENTS_870) edit(r.person, p => {
  p.gobiernos ||= [];
  const old = p.gobiernos.find(g => g.territorio === r.territorio && g.desde === r.desde && g.hasta === r.hasta && g.titulo === r.titulo);
  if (old) { Object.assign(old, {nota: r.note}, r.dates); return; }
  const g = {territorio: r.territorio, desde: r.desde, hasta: r.hasta, titulo: r.titulo, clase: r.clase, condicion: r.condicion,
    ...(r.soberano ? {soberano: r.soberano} : {}), nota: r.note, ...(r.controlDisputado ? {controlDisputado: r.controlDisputado} : {}), ...r.dates, calendarioFechas: r.calendar};
  p.gobiernos.push(g);
  if (!(p.reinos || []).includes(r.territorio)) p.reinos = [...(p.reinos || []), r.territorio];
  added++;
});
for (const r of GOVERNMENT_DATES_870) edit(r.person, p => {
  const {desde, hasta} = r.previous || r;
  const g = p.gobiernos.find(g => g.territorio === r.territorio && g.desde === desde && g.hasta === hasta && g.titulo === r.titulo)
    || p.gobiernos.find(g => g.territorio === r.territorio && g.desde === r.desde && g.hasta === r.hasta && g.titulo === r.titulo);
  if (!g) throw new Error(`no government ${r.person} ${r.territorio}`);
  if (g.calendarioFechas && g.calendarioFechas !== r.calendar) throw new Error(`calendar clash ${r.person} ${r.territorio}`);
  Object.assign(g, {desde: r.desde, hasta: r.hasta}, r.dates, {calendarioFechas: r.calendar}); dated++;
});
fs.writeFileSync(file, lines.join('\n'));
console.log('added', added, 'dated', dated);
