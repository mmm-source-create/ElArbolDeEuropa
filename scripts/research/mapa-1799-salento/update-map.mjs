// Gives three cells the ruler of their surroundings in the years when no other layer covered them: Lecce and
// Gallipoli in Salento share the disputed year 1799 of the kingdom of Naples, and Carrickbeg stays in the
// lordship of Ireland in 1539–1540. It writes the reviews and the route data of the browser and is idempotent.
// Then run scripts/cartography/apply-middle-east-review.mjs to merge the layers into the map.
import fs from 'node:fs';
import path from 'node:path';
import {mapDataFile, projectRoot} from '../../lib/project-paths.mjs';
import {compactBalkanRoutes} from '../../cartography/build-balkans-routes.mjs';

const SALENTO = ['Gallipoliita', 'Lecce'];
const STRAY = new Set([...SALENTO, 'Carrickbeg']);
const read = name => JSON.parse(fs.readFileSync(mapDataFile(name), 'utf8'));
const write = (name, routes, review) => {
  fs.writeFileSync(mapDataFile(name), `${JSON.stringify(review, null, 2)}\n`);
  fs.writeFileSync(path.join(projectRoot, 'src/cartography/regions', routes), `${JSON.stringify(compactBalkanRoutes(review))}\n`);
};

const east = read('middle-east-review.json');
for (const phase of east.assignments) phase.ids = phase.ids.filter(id => !STRAY.has(id));
east.assignments = east.assignments.filter(phase => phase.ids.length);
east.scope.ids = east.scope.ids.filter(id => !STRAY.has(id));
write('middle-east-review.json', 'middleEastRouteData.json', east);

const gaps = read('reference-gap-review.json');
const sources = [
  {title: 'Treccani · Lecce', url: 'https://www.treccani.it/enciclopedia/lecce_(Enciclopedia-Italiana)/',
    locator: 'Lecce, democratizada el 9 de febrero de 1799; la reacción empezó antes de que llegaran las tropas del cardenal Ruffo.'},
  {title: 'Treccani · Repubblica napoletana', url: 'https://www.treccani.it/enciclopedia/repubblica-napoletana-del-1799_(Dizionario-di-Storia)/',
    locator: 'República de enero a junio de 1799 y restauración borbónica.'},
];
for (const [identity, color] of [['Nápoles', '#56298E'], ['República Partenopea', '#86715d']]) {
  const name = `${identity} · Salento en 1799`;
  if (gaps.territories.some(layer => layer.name === name)) continue;
  gaps.territories.push({name, corridor: 'Revisión de huecos por contraste cartográfico', color, coverage: {from: 1799, through: 1799},
    versions: [{from: 1799, ids: SALENTO, oldIds: [], borderline: [], event: 'República y restauración borbónica dentro del mismo año.'}],
    precision: 'regional_approximation', limitedCore: false, authorityCondition: 'control disputado', scopeLabel: `${identity} · 1799–1799`,
    note: 'Lecce y Gallipoli en 1799: gobierno republicano, reacción realista y restauración borbónica dentro del año. La doble atribución representa la sucesión y el control disputado, no una frontera entre dos mitades fijas.',
    sources});
}
fs.writeFileSync(mapDataFile('reference-gap-review.json'), `${JSON.stringify(gaps, null, 2)}\n`);

const north = read('north-atlantic-review.json');
const scopeLabel = 'ormond · 1539–1540';
if (!north.assignments.some(phase => phase.scopeLabel === scopeLabel)) {
  const base = north.assignments.find(phase => phase.scopeLabel === 'ormond · 1200–1538');
  north.assignments.push({...base, name: `Irlanda · 1539–1540 · revisión Atlántico norte ${north.assignments.length + 1}`,
    from: 1539, through: 1540, ids: ['Carrickbeg'], note: 'Señorío de Irlanda de los reyes de Inglaterra.', scopeLabel});
}
write('north-atlantic-review.json', 'northAtlanticRouteData.json', north);
