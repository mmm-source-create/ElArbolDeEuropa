// 6.4.0 · One check for every dated relation between polities.
// Reads the single relations table and requires of each row: a unique id,
// valid periods, a subject the map knows, a known overlord, and sources with a
// https address and a locator (phases named after their owner cite the sources
// of their reviewed phases). It also writes the table in readable form.
import fs from 'node:fs';
import {RELATION_TABLE, RELATION_SCHEMES} from '../../src/cartography/relations/registry.js';
import {TERRITORIOS} from '../../src/data/territorios.js';
import {REINO_COLOR} from '../../src/cartography/kingdomMaps.js';
import {territorialIdentity} from '../../src/cartography/territorialIdentity.js';
import {mapDataFile, auditReportPath} from '../lib/project-paths.mjs';

const data = JSON.parse(fs.readFileSync(mapDataFile('corridor-locations.json'), 'utf8'));
const mapIdentities = new Set([...data.territories, ...data.additionalTerritories].map(layer => territorialIdentity(layer.name)));
const knownSubject = name => Boolean(TERRITORIOS[name] || TERRITORIOS[territorialIdentity(name)] || mapIdentities.has(territorialIdentity(name)));
const knownOverlord = name => Boolean(REINO_COLOR[name] || TERRITORIOS[name] || TERRITORIOS[territorialIdentity(name)]);

export function auditRelations(table = RELATION_TABLE) {
  const failures = [], seen = new Set();
  const fail = (row, problem) => failures.push(`${row.id}: ${problem}`);
  for (const row of table) {
    if (seen.has(row.id)) fail(row, 'id repetido');
    seen.add(row.id);
    if (!row.periods.length || !row.periods.every(([a, b]) => Number.isInteger(a) && Number.isInteger(b) && a <= b && a >= 1100 && b <= 1800))
      fail(row, 'periodo no válido');
    if (row.periods.some(([, b], i) => i && row.periods[i - 1][1] >= row.periods[i][0])) fail(row, 'periodos solapados o desordenados');
    if (!knownSubject(row.subject)) fail(row, `sujeto desconocido «${row.subject}»`);
    if (row.overlord && !knownOverlord(row.overlord)) fail(row, `señor desconocido «${row.overlord}»`);
    if (!row.overlord && !['rama', 'sucesion'].includes(row.type)) fail(row, 'falta el señor');
    if (row.scheme !== 'owner' && !(row.sources.length && row.sources.every(s => s?.title && s.url?.startsWith('https://') && s.locator)))
      fail(row, 'fuente sin título, dirección https o localizador');
    if (row.ids && (!row.ids.length || new Set(row.ids).size !== row.ids.length)) fail(row, 'celdas vacías o repetidas');
  }
  // Two dependencies of one subject cannot cover the same cells in the same years.
  const dependencies = table.filter(row => row.scheme === 'dependency');
  dependencies.forEach((a, i) => dependencies.slice(i + 1).forEach(b => {
    if (territorialIdentity(a.subject) !== territorialIdentity(b.subject)) return;
    if (a.ids && b.ids && !a.ids.some(id => b.ids.includes(id))) return;
    for (const [x, y] of a.periods) for (const [u, v] of b.periods)
      if (x <= v && u <= y) fail(a, `se solapa con ${b.id} en ${Math.max(x, u)}–${Math.min(y, v)}`);
  }));
  return failures;
}

if (import.meta.filename === process.argv[1]) {
  const failures = auditRelations();
  const span = periods => periods.map(([a, b]) => a === b ? a : `${a}–${b}`).join(', ');
  const lines = ['# Relaciones entre entidades políticas', '', `${RELATION_TABLE.length} relaciones.`, ''];
  for (const [scheme, label] of Object.entries(RELATION_SCHEMES)) {
    const rows = RELATION_TABLE.filter(row => row.scheme === scheme);
    lines.push(`## ${label} (${rows.length})`, '', '| Sujeto | Celdas | Señor | Tipo | Periodo | Fuentes |', '|---|---|---|---|---|---|',
      ...rows.map(row => `| ${row.subject} | ${row.ids ? row.ids.join(', ') : 'todas'} | ${row.overlord || '—'} | ${row.type || '—'} | ${span(row.periods)} | ${row.sources.map(s => `[${s.title}](${s.url})`).join('; ') || 'fases revisadas'} |`), '');
  }
  fs.writeFileSync(auditReportPath('relations.md'), lines.join('\n'));
  for (const failure of failures.slice(0, 40)) console.error(`Relación: ${failure}`);
  console.log(`Relaciones: ${RELATION_TABLE.length} filas en ${Object.keys(RELATION_SCHEMES).length} familias; ${failures.length} problemas.`);
  if (failures.length) process.exitCode = 1;
}
