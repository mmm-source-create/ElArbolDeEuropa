// 7.0.1 · Writes docs/v7/mapas-1801-1815.md: every authority and every transfer of the map of
// 1801–1815, with its day (or why it has none), its event, its cells and its sources.
// Run with `npm run docs:napoleonic`; tests/release-701.test.mjs checks that the file is current.
import fs from 'node:fs';
import {napoleonicDocument} from '../../src/cartography/napoleonic/napoleonicDocument.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const target = new URL('../../docs/v7/mapas-1801-1815.md', import.meta.url);
fs.writeFileSync(target, napoleonicDocument(data));
console.log('docs/v7/mapas-1801-1815.md');
