import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
import {mapDataFile} from '../scripts/lib/project-paths.mjs';

const felipe = PERSONAS.find(p => p.id === 'FEL2ESP');
const read = name => JSON.parse(fs.readFileSync(mapDataFile(name), 'utf8'));

test('Felipe II es rey iure uxoris de Inglaterra e Irlanda, con fechas de día y fuente', () => {
  for (const territorio of ['Inglaterra', 'Irlanda']) {
    const [g, ...rest] = felipe.gobiernos.filter(x => x.territorio === territorio);
    assert.equal(rest.length, 0);
    assert.deepEqual([g.titulo, g.condicion, g.desdeFecha, g.hastaFecha], ['Rey', 'jure uxoris', '1554-07-25', '1558-11-17']);
    const review = CLAIM_REVIEWS[`person:FEL2ESP:government:${territorio}:1554:1558:Rey`];
    assert.equal(review.certainty, 'documented');
    assert.ok(review.dateSources.desdeFecha.length && review.dateSources.hastaFecha.length);
  }
});

test('los títulos nuevos tienen revisión y los nominales no son gobierno efectivo', () => {
  const at = t => felipe.gobiernos.find(g => g.territorio === t);
  assert.equal(at('Jerusalén').condicion, 'titular');
  assert.equal(at('Siena').condicion, 'titular');
  assert.equal(at('Estado de los Presidios').desde, 1557);
  for (const t of ['Jerusalén', 'Siena', 'Estado de los Presidios']) {
    const g = at(t);
    assert.ok(CLAIM_REVIEWS[`person:FEL2ESP:government:${t}:${g.desde}:${g.hasta}:${g.titulo}`]?.sources.length, t);
    assert.ok(felipe.reinos.includes(t), t);
  }
});

test('Inglaterra e Irlanda siguen siendo de María I en el mapa común', () => {
  const data = read('corridor-locations.json');
  data.burgundy = read('burgundian-locations.json');
  const {byLocation} = europeMosaicAt(data, 1556, PERSONAS);
  const entries = [...byLocation.values()].flat();
  for (const territorio of ['Inglaterra', 'Irlanda']) {
    const cells = entries.filter(e => e.entityId === territorio);
    assert.ok(cells.length, territorio);
    for (const cell of cells) assert.equal(cell.politicalGroup, 'union-mismo-soberano-exterior:MARIA1ING', territorio);
  }
});
