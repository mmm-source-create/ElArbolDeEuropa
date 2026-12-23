// V13 · Map of each house with a profile: the lands of its branches in every year of `cortes`.
// The cells come from the common map, with the same rule as the Atlas (mapAuthoritiesForPerson): only what a
// person governed in fact. One light path per branch and year, over the shared silhouette of Europe, each
// year with its own frame. One file
// per house, public/dinastias-mapa/<slug>.json, which its page reads when the reader reaches the map.
import fs from 'node:fs/promises';
import {PERSONAS} from '../../src/data/personas.js';
import {FICHAS_DINASTIAS} from '../../src/content/dinastias/fichas.js';
import {slugPublico} from '../../src/domain/people/personLabels.js';
import {branchByPerson, lineageMembers, mapYears} from '../../src/domain/genealogy/dynastyBranches.js';
import {mapAuthoritiesForPerson} from '../../src/cartography/mapAuthorities.js';
import {maskPath} from '../lib/contours.mjs';
import {cutOut, frame} from '../lib/cell-raster.mjs';

const read = async file => JSON.parse(await fs.readFile(`data/cartography/${file}`, 'utf8'));
const data = {...await read('corridor-locations.json'), burgundy: await read('burgundian-locations.json')};
// A delegate governs for someone else and a disputed cell has no clear holder.
const SHOWN = new Set(['sovereign', 'mixed']);
// A fief of the crown shows its overlord only where no other branch of the house holds it.
const OVERLORD = new Set(['feudal', 'apanage']);
const OUT = 'public/dinastias-mapa';
await fs.rm(OUT, {recursive: true, force: true});
await fs.mkdir(OUT, {recursive: true});

const sizes = [];
for (const profile of Object.values(FICHAS_DINASTIAS)) {
  const branchOf = branchByPerson(profile, PERSONAS), members = lineageMembers(profile, PERSONAS);
  const cajas = {}, cortes = {};
  for (const year of mapYears(profile)) {
    const taken = new Set(), byBranch = new Map(profile.ramas.map(branch => [branch.id, new Set()]));
    const entries = profile.ramas.flatMap(branch => members.filter(person => branchOf.get(person.id) === branch.id)
      .flatMap(person => mapAuthoritiesForPerson(person, year, data).filter(entry => entry.paint).map(entry => ({branch: branch.id, ...entry}))));
    // The branches keep the order of the profile, so a shared cell belongs to the first one.
    for (const kinds of [SHOWN, OVERLORD]) for (const {branch, kind, ids} of entries) if (kinds.has(kind))
      for (const id of ids) if (!taken.has(id)) { taken.add(id); byBranch.get(branch).add(id); }
    cortes[year] = {};
    for (const [branch, ids] of byBranch) {
      const cut = ids.size && cutOut(ids);
      if (cut) cortes[year][branch] = maskPath(cut.mask, cut.width, cut.height, {tolerance: 1, minArea: 12, x: cut.x0, y: cut.y0});
    }
    const cut = cutOut(taken);
    if (!cut) throw new Error(`Mapa dinástico vacío: ${profile.casa} ${year}`);
    cajas[year] = frame(cut);
  }
  const text = JSON.stringify({casa: profile.casa, cajas, cortes});
  await fs.writeFile(`${OUT}/${slugPublico(profile.casa)}.json`, text);
  sizes.push(`${profile.casa} ${Object.keys(cortes).length} años, ${(text.length / 1024).toFixed(0)} KB`);
}
console.log(`Mapas dinásticos: ${sizes.join(' · ')}.`);
