// Two cells of the reviewed map before 1801 that had the wrong ruler: Poti, an Ottoman fortress from 1578, and
// Langensalza, which the partition of Leipzig gave to the Albertine Wettins in 1485. It writes the reviews, the route
// data of the browser and the dated exceptions of the German baseline, and is idempotent.
// Then run scripts/cartography/apply-middle-east-review.mjs to merge the layers into the map.
import fs from 'node:fs';
import path from 'node:path';
import {mapDataFile, projectRoot} from '../../lib/project-paths.mjs';
import {compactBalkanRoutes} from '../../cartography/build-balkans-routes.mjs';

const read = name => JSON.parse(fs.readFileSync(mapDataFile(name), 'utf8'));
const write = (name, value) => fs.writeFileSync(mapDataFile(name), `${JSON.stringify(value, null, 2)}\n`);

// Poti.
const POTI = 'Poti_Caucasus';
const east = read('middle-east-review.json');
east.sources.poti = {title: 'Treccani · Poti', url: 'https://www.treccani.it/enciclopedia/poti_(Enciclopedia-Italiana)/',
  locator: 'Fortaleza levantada por el sultán Murad III en 1578.'};
const imereti = east.assignments.find(phase => phase.scopeLabel === 'georgia-oeste · 1490–1800');
imereti.ids = imereti.ids.filter(id => id !== POTI);
for (const [identity, from, through, sourceKeys, note] of [
  ['Reino de Imericia', 1490, 1577, ['georgia', 'poti'], 'Poti, en la desembocadura del Rioni, antes de la fortaleza otomana.'],
  ['Imperio otomano', 1578, 1800, ['poti'], 'Poti, fortaleza otomana desde 1578.'],
]) {
  const scopeLabel = `poti · ${from}–${through}`;
  if (east.assignments.some(phase => phase.scopeLabel === scopeLabel)) continue;
  east.assignments.push({name: `${identity} · ${from}–${through} · revisión Oriente Medio ${east.assignments.length + 1}`,
    identity, from, through, ids: [POTI], governmentTerritories: [], sourceKeys, precision: 'regional_approximation',
    limitedCore: false, note, scopeLabel});
}
write('middle-east-review.json', east);
fs.writeFileSync(path.join(projectRoot, 'src/cartography/regions/middleEastRouteData.json'), `${JSON.stringify(compactBalkanRoutes(east))}\n`);

// Langensalza.
const LANGENSALZA = 'Langensalza';
const succession = read('succession-review.json');
for (const layer of succession.territories.filter(({name}) => ['Turingia ernestina', 'Ducado de Sajonia-Weimar'].includes(name)))
  for (const version of layer.versions) version.ids = version.ids.filter(id => id !== LANGENSALZA);
write('succession-review.json', succession);

const archive = {title: 'Landesarchiv Sachsen-Anhalt · D 21, Amt Langensalza (instrumento de descripción)',
  url: 'https://sachsen-anhalt.de/fileadmin/Bibliothek/Politik_und_Verwaltung/MI/LHA/FB/D_21_00_Findbuch.pdf',
  locator: 'Historia del Amt: en 1485 al ducado albertino, desde 1547 al electorado de Sajonia, de 1657 a 1746 a Sajonia-Weissenfels y en 1815 a Prusia.'};
const phases = [
  ['Sajonia albertina', 'Sajonia albertina · Langensalza', 1485, 1546, 'Partición de Leipzig: el Amt de Langensalza quedó en la línea albertina.'],
  ['Sajonia', 'Sajonia · Langensalza hasta 1656', 1547, 1656, 'El electorado pasó a la línea albertina.'],
  ['Sajonia-Weissenfels', 'Sajonia-Weissenfels · Langensalza', 1657, 1745, 'Apanage de la rama de Weissenfels.'],
  ['Sajonia', 'Sajonia · Langensalza desde 1746', 1746, 1800, 'Reversión al electorado al extinguirse la rama de Weissenfels.'],
];
const gaps = read('reference-gap-review.json');
for (const [, name, from, through, note] of phases) {
  if (gaps.territories.some(layer => layer.name === name)) continue;
  gaps.territories.push({name, corridor: 'Revisión de huecos por contraste cartográfico', color: '#86715d', coverage: {from, through},
    versions: [{from, ids: [LANGENSALZA], oldIds: [], borderline: [], event: note}], precision: 'regional_approximation',
    limitedCore: false, scopeLabel: `Langensalza · ${from}–${through}`, note, sources: [archive]});
}
write('reference-gap-review.json', gaps);

// The independent German baseline keeps the earlier attribution of each year.
const baseline = read('germany-completion-baseline.json').cells.find(cell => cell.id === LANGENSALZA);
const corrections = read('germany-completion-preservation-corrections.json').filter(item => !item.id.startsWith('langensalza-'));
for (const [identity, , from, through] of phases) {
  const starts = [from, ...baseline.changes.map(change => change.from).filter(year => year > from && year <= through)];
  starts.forEach((start, index) => corrections.push({id: `langensalza-${start}`, locationId: LANGENSALZA, scope: 'retained',
    from: start, through: (starts[index + 1] ?? through + 1) - 1, previous: baseline.changes.findLast(change => change.from <= start).identities,
    expected: [identity], reviewedAt: '2026-12-22',
    reason: 'El Amt de Langensalza fue albertino desde la partición de Leipzig, no de los ducados ernestinos.', source: archive.url}));
}
write('germany-completion-preservation-corrections.json', corrections);
console.log(`Poti y Langensalza: ${east.assignments.length} fases orientales, ${gaps.territories.length} capas sueltas`);
