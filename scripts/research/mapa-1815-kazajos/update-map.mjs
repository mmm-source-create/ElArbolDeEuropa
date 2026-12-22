// Applies to data/cartography/middle-east-review.json the changes that build-middle-east-review.mjs also carries:
// the Kazakh phases belong to the government of the khanate, Hisar and the upper Surkhan and Kafirnigan stay with
// Bukhara, and Batumi is Ottoman from 1564. It writes the route data of the browser and is idempotent.
// Then run scripts/cartography/apply-middle-east-review.mjs to merge the layers into the map.
import fs from 'node:fs';
import path from 'node:path';
import {mapDataFile, projectRoot} from '../../lib/project-paths.mjs';
import {compactBalkanRoutes} from '../../cartography/build-balkans-routes.mjs';

const KHANATE = 'Kanato kazajo';
const HISAR = ['Aiwanj', 'Denov', 'Hissar', 'Hissar_Mountains3', 'Qubodijon'];
const file = mapDataFile('middle-east-review.json');
const review = JSON.parse(fs.readFileSync(file, 'utf8'));
const find = (identity, zone, from) => review.assignments.find(phase => phase.identity === identity
  && phase.scopeLabel.startsWith(`${zone} ·`) && phase.from === from);
const without = (phase, ids) => { phase.ids = phase.ids.filter(id => !ids.includes(id)); };
const append = phase => {
  if (review.assignments.some(other => other.scopeLabel === phase.scopeLabel && other.identity === phase.identity)) return;
  const number = review.assignments.length + 1;
  review.assignments.push({name: `${phase.identity} · ${phase.from}–${phase.through} · revisión Oriente Medio ${number}`, ...phase});
};
const base = {governmentTerritories: [], precision: 'regional_approximation', limitedCore: false};

for (const phase of review.assignments) if (phase.identity === KHANATE) phase.governmentTerritories = [KHANATE];

without(find(KHANATE, 'chach', 1598), HISAR);
append({identity: 'Kanato de Bujará', from: 1598, through: 1800, ids: HISAR, ...base, sourceKeys: ['uzbekistan'],
  note: 'Hisar y los valles del Surján y el Kafirnigán, bajo los janíes de Bujará y Balj y los señores uzbekos.', scopeLabel: 'hisar · 1598–1800'});

review.sources.batumi = {title: 'Treccani · Batumi', url: 'https://www.treccani.it/enciclopedia/batumi/',
  locator: 'Ocupada por los turcos en 1564 y rusa desde el congreso de Berlín de 1878.'};
without(find('Reino de Imericia', 'georgia-oeste', 1490), ['Batumi']);
append({identity: 'Reino de Imericia', from: 1490, through: 1563, ids: ['Batumi'], ...base, sourceKeys: ['georgia', 'batumi'],
  note: 'Batumi, en la costa de Guria, antes de la ocupación otomana.', scopeLabel: 'batumi · 1490–1563'});
append({identity: 'Imperio otomano', from: 1564, through: 1800, ids: ['Batumi'], ...base, sourceKeys: ['batumi'],
  note: 'Batumi otomana desde 1564.', scopeLabel: 'batumi · 1564–1800'});

fs.writeFileSync(file, `${JSON.stringify(review, null, 2)}\n`);
fs.writeFileSync(path.join(projectRoot, 'src/cartography/regions/middleEastRouteData.json'), `${JSON.stringify(compactBalkanRoutes(review))}\n`);
console.log(`Oriente Medio: ${review.assignments.length} fases`);
