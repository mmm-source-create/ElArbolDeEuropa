// 6.4.0 · Readable regression of the common map.
// Compares what every cell shows each year (colours, pattern and label) with
// tests/baselines/common-map.json and prints each change as one line:
//   1342–1397 · Brest: «Bretaña» #5598B5 feudo → «Inglaterra» #7A4F3B soberano
// Usage:
//   node --import ./tests/jsx-loader.mjs scripts/audits/audit-common-map.mjs
//   … --write --reason "why"      update the baseline after reviewing the changes
//   … --since origin/main         summary of the baseline changes since a commit (for the PR)
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {projectRoot, auditReportPath} from '../lib/project-paths.mjs';
import {currentCommonMapTimeline} from '../lib/common-map.mjs';
import {describeTimelineChanges} from '../../src/cartography/commonMapTimeline.js';

const BASELINE = path.join(projectRoot, 'tests/baselines/common-map.json');
const args = process.argv.slice(2);
const option = name => args.includes(name) ? args[args.indexOf(name) + 1] : null;
const write = args.includes('--write'), reason = option('--reason'), since = option('--since');

// One cell per line, so the file stays diffable.
function serialize(timeline, why) {
  const {schema, from, through, signatures, cells, counts} = timeline;
  return ['{', `"schema":${schema},"from":${from},"through":${through},"reason":${JSON.stringify(why)},`,
    `"counts":${JSON.stringify(counts)},`, '"signatures":[',
    signatures.map(s => JSON.stringify(s)).join(',\n'), '],', '"cells":{',
    Object.entries(cells).map(([id, runs]) => `${JSON.stringify(id)}:${JSON.stringify(runs)}`).join(',\n'), '}}', ''].join('\n');
}
const readBaseline = text => JSON.parse(text);

function report(changes, title) {
  const lines = [`# ${title}`, '', changes.length ? `${changes.length} cambios agrupados.` : 'Sin cambios.', '',
    ...changes.map(change => `- ${change.text}`)];
  const file = auditReportPath('common-map-changes.md');
  fs.writeFileSync(file, lines.join('\n') + '\n');
  for (const change of changes.slice(0, 60)) console.log(`  ${change.text}`);
  if (changes.length > 60) console.log(`  … y ${changes.length - 60} más en ${path.relative(projectRoot, file)}`);
  return file;
}

let previousText = null;
if (since) {
  try { previousText = execFileSync('git', ['show', `${since}:tests/baselines/common-map.json`], {cwd: projectRoot, maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore']}).toString(); }
  catch { console.log(`La base del mapa común no existe en ${since}: no hay cambios que resumir.`); }
}
if (since && previousText) {
  const before = readBaseline(previousText);
  const after = readBaseline(fs.readFileSync(BASELINE, 'utf8'));
  const changes = describeTimelineChanges(before, after);
  const file = report(changes, `Cambios del mapa común desde ${since}`);
  console.log(`Mapa común: ${changes.length} cambios agrupados desde ${since} (${path.relative(projectRoot, file)}).`);
} else if (!since) {
  const {timeline, reused} = await currentCommonMapTimeline({onYear: year => { if (year % 100 === 0) console.log(`Mapa común: ${year}`); }});
  if (write) {
    if (!reason?.trim() || reason.startsWith('--')) throw new Error('Actualizar la base del mapa común exige --reason');
    const previous = fs.existsSync(BASELINE) ? readBaseline(fs.readFileSync(BASELINE, 'utf8')) : null;
    const changes = previous ? describeTimelineChanges(previous, timeline) : [];
    fs.writeFileSync(BASELINE, serialize(timeline, reason.trim()));
    report(changes, 'Cambios del mapa común');
    console.log(`Base del mapa común actualizada: ${changes.length} cambios agrupados.`);
  } else {
    if (!fs.existsSync(BASELINE)) throw new Error('Falta tests/baselines/common-map.json: genérala con --write --reason');
    const changes = describeTimelineChanges(readBaseline(fs.readFileSync(BASELINE, 'utf8')), timeline);
    report(changes, 'Cambios del mapa común frente a la base');
    console.log(`Mapa común ${reused ? '(reutilizado)' : '(calculado)'}: ${Object.keys(timeline.cells).length} celdas, 601 años; ${changes.length} cambios frente a la base.`);
    if (changes.length) {
      console.error('El mapa común ha cambiado. Revisa cada línea y actualiza la base con --write --reason.');
      process.exitCode = 1;
    }
  }
}
