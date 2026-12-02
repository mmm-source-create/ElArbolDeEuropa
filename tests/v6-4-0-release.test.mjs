import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
import {REINO_COLOR} from '../src/cartography/kingdomMaps.js';
import {cellPaint, paintAt, describeTimelineChanges, buildCommonMapTimeline} from '../src/cartography/commonMapTimeline.js';
import {RELATION_TABLE, relationsOf} from '../src/cartography/relations/registry.js';
import {TRIBUTARY_RELATIONS} from '../src/cartography/tributaryRelations.js';
import {ARAGON_CROWN_RELATIONS} from '../src/cartography/aragonCrownRelations.js';
import {auditRelations} from '../scripts/audits/audit-relations.mjs';
import {currentCommonMapTimeline} from '../scripts/lib/common-map.mjs';

const read = name => JSON.parse(fs.readFileSync(`data/cartography/${name}.json`, 'utf8'));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const {timeline} = await currentCommonMapTimeline();

test('el mapa precalculado pinta exactamente lo mismo que el cálculo del panorama', () => {
  for (const year of [1200, 1342, 1500, 1618, 1760, 1800]) {
    const computed = europeMosaicAt(data, year, PERSONAS);
    const precomputed = paintAt(timeline, year);
    let cells = 0;
    for (const [id, layers] of computed.byLocation) {
      if (!layers.length) continue;
      const paint = precomputed.get(id);
      // 6.4.6: the overlord's line colour travels with the paint.
      assert.deepEqual(paint && {colors: paint.colors, kind: paint.kind, ...(paint.mark ? {mark: paint.mark} : {})}, cellPaint(id, layers), `${id} ${year}`);
      cells++;
    }
    assert.equal(precomputed.size, cells, `${year}: mismas celdas`);
    assert.deepEqual(timeline.counts[year], [computed.reviewedLayerCount || 0, computed.approximateLayerCount || 0]);
  }
  const map = fs.readFileSync('src/features/atlas/MapaEuropa.jsx', 'utf8');
  assert.match(map, /commonMapTimeline\.json\?url/);
  assert.match(map, /paintAt\(commonMap\.timeline, anioGlobal\)/);
});

test('la regresión del mapa común describe cada cambio en una línea legible', () => {
  const layer = (color, label) => [{mosaicColor: color, politicalLabel: label, scopes: []}];
  const mosaicFor = paint => year => ({byLocation: new Map([['Brest', paint(year)], ['Rennes', layer('#5598B5', 'Bretaña')]])});
  const before = buildCommonMapTimeline(mosaicFor(() => layer('#5598B5', 'Bretaña')), {from: 1340, through: 1400});
  const after = buildCommonMapTimeline(mosaicFor(year => year >= 1342 && year <= 1397 ? layer('#7A4F3B', 'Inglaterra') : layer('#5598B5', 'Bretaña')), {from: 1340, through: 1400});
  const changes = describeTimelineChanges(before, after);
  assert.equal(changes.length, 1);
  assert.equal(changes[0].text, '1342–1397 · Brest: «Bretaña» #5598B5 soberano → «Inglaterra» #7A4F3B soberano');
  assert.deepEqual(describeTimelineChanges(before, before), []);
});

test('una sola tabla de relaciones: misma forma, una sola fuente y sin problemas', () => {
  assert.equal(TRIBUTARY_RELATIONS, relationsOf('dependency'));
  assert.equal(ARAGON_CROWN_RELATIONS, relationsOf('aragon-crown'));
  assert.ok(RELATION_TABLE.length >= 195);
  for (const row of RELATION_TABLE) {
    assert.deepEqual(Object.keys(row), ['id', 'scheme', 'subject', 'ids', 'overlord', 'holder', 'type', 'periods', 'sources', 'note', 'record']);
  }
  assert.deepEqual(auditRelations(), []);
  // The audit catches a broken row.
  const broken = {...RELATION_TABLE[0], id: 'prueba', periods: [[1500, 1400]], sources: [{title: 'x', url: 'http://inseguro', locator: ''}]};
  assert.deepEqual(auditRelations([broken]).map(f => f.split(': ')[1]), ['periodo no válido', 'fuente sin título, dirección https o localizador']);
  // Code outside the registry no longer defines relation data.
  for (const file of ['tributaryRelations', 'aragonCrownRelations', 'frenchCrownRelations'])
    assert.doesNotMatch(fs.readFileSync(`src/cartography/${file}.js`, 'utf8'), /https:\/\//, file);
});

test('Brandeburgo-Prusia toma el azul prusiano desde 1618', () => {
  const color = year => paintAt(timeline, year).get('Berlin').colors[0];
  for (const year of [1250, 1415, 1617, 1618, 1700, 1701, 1760, 1800]) assert.equal(color(year), year<1618?REINO_COLOR.Brandeburgo:REINO_COLOR.Prusia, `${year}`);
  assert.equal(paintAt(timeline, 1760).get('Konigsberg').colors[0], REINO_COLOR.Prusia);
  assert.equal(paintAt(timeline, 1760).get('Wroclaw').colors[0], REINO_COLOR.Prusia);
  // Essen no longer shares the Prussian colour next to Mark.
  assert.notEqual(paintAt(timeline, 1760).get('Essen')?.colors[0], REINO_COLOR.Prusia);
});
