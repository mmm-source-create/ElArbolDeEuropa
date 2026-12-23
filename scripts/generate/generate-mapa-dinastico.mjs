// V13 · Map of each house with a profile: the lands of its branches in every year of `cortes`.
// The cells come from the common map, with the same rules as the Atlas (mapAuthoritiesForPerson). One light path
// per branch and year, over the shared silhouette of Europe, each year with its own frame. What the house did
// not govern in full (regencies and delegated governments, dependencies, claims) goes apart in `otras`. One file
// per house, public/dinastias-mapa/<slug>.json, which its page reads when the reader reaches the map.
import fs from 'node:fs/promises';
import {PERSONAS} from '../../src/data/personas.js';
import {FICHAS_DINASTIAS} from '../../src/content/dinastias/fichas.js';
import {slugPublico} from '../../src/domain/people/personLabels.js';
import {branchByPerson, lineageMembers, mapYears} from '../../src/domain/genealogy/dynastyBranches.js';
import {gobiernosDe} from '../../src/domain/genealogy/personAccessors.js';
import {mapAuthoritiesForPerson} from '../../src/cartography/mapAuthorities.js';
import {maskPath} from '../lib/contours.mjs';
import {cutOut, frame} from '../lib/cell-raster.mjs';

const read = async file => JSON.parse(await fs.readFile(`data/cartography/${file}`, 'utf8'));
const data = {...await read('corridor-locations.json'), burgundy: await read('burgundian-locations.json')};
const FULL = new Set(['sovereign', 'mixed']);
// A fief of the crown shows its overlord only where no other branch of the house holds it.
const OVERLORD = new Set(['feudal', 'apanage', 'vassal']);
const OTHER = {delegado: new Set(['delegated']), dependencia: new Set(['dependency', 'tributary', 'fief']), pretension: new Set(['titular'])};
const OUT = 'public/dinastias-mapa';
await fs.rm(OUT, {recursive: true, force: true});
await fs.mkdir(OUT, {recursive: true});

const trace = ids => {
  const cut = ids.size && cutOut(ids);
  return cut ? maskPath(cut.mask, cut.width, cut.height, {tolerance: 1, minArea: 12, x: cut.x0, y: cut.y0}) : '';
};

// The cells of each branch in one year. The branches keep the order of the profile, so a shared cell belongs to
// the first one.
function landsOf(house, year, options) {
  const taken = new Set(), byBranch = new Map(house.branches.map(({id}) => [id, new Set()]));
  const entries = house.branches.flatMap(({id, rulers}) => rulers.flatMap(person => mapAuthoritiesForPerson(person, year, data, options).filter(entry => !entry.satellite).map(entry => ({branch: id, ...entry}))));
  for (const kinds of [FULL, OVERLORD]) for (const {branch, kind, paint, ids} of entries) if (paint && kinds.has(kind))
    for (const id of ids) if (!taken.has(id)) { taken.add(id); byBranch.get(branch).add(id); }
  return {taken, byBranch, entries};
}

const sizes = [];
for (const profile of Object.values(FICHAS_DINASTIAS)) {
  const branchOf = branchByPerson(profile, PERSONAS), members = lineageMembers(profile, PERSONAS).filter(person => gobiernosDe(person).length);
  const house = {branches: profile.ramas.map(({id}) => ({id, rulers: members.filter(person => branchOf.get(person.id) === id)}))};
  // The year of the largest extent is one of the years of the page.
  const extent = Array.from({length: 616}, (_, i) => [1200 + i, landsOf(house, 1200 + i).taken.size]);
  const largest = extent.reduce((best, next) => next[1] > best[1] ? next : best);
  if (extent.find(([year]) => year === profile.maximo)?.[1] !== largest[1]) throw new Error(`${profile.casa}: la mayor extensión es de ${largest[0]}, no de ${profile.maximo}`);
  const cajas = {}, cortes = {}, otras = {};
  for (const year of mapYears(profile)) {
    const {taken, byBranch, entries} = landsOf(house, year, {includeClaims: true, includeDependencies: true});
    const cut = cutOut(taken);
    if (!cut) throw new Error(`Mapa dinástico vacío: ${profile.casa} ${year}`);
    cajas[year] = frame(cut);
    cortes[year] = Object.fromEntries([...byBranch].map(([branch, ids]) => [branch, trace(ids)]).filter(([, d]) => d));
    otras[year] = Object.fromEntries(Object.entries(OTHER).map(([name, kinds]) => [name, trace(new Set(entries.filter(e => kinds.has(e.kind)).flatMap(e => e.ids).filter(id => !taken.has(id))))]).filter(([, d]) => d));
  }
  const text = JSON.stringify({casa: profile.casa, cajas, cortes, otras});
  await fs.writeFile(`${OUT}/${slugPublico(profile.casa)}.json`, text);
  sizes.push(`${profile.casa} ${Object.keys(cortes).length} años, ${(text.length / 1024).toFixed(0)} KB`);
}
console.log(`Mapas dinásticos: ${sizes.join(' · ')}.`);
