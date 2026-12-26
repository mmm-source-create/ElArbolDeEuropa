import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {conyugesDe} from '../src/domain/genealogy/personAccessors.js';
// Lote 990: Nassau-Weilburg (1305–1816) and the Nassau princes of Orange (1544–1650).
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('990: the Nassau-Weilburg line runs from Adolf of Nassau to Frederick William without gaps', () => {
  const line = ['ADOLFN', 'GERLACH1NASSAU', 'JOHANN1WEILBURG', 'PHILIPP1WEILBURG', 'PHILIPP2WEILBURG', 'LUDWIG1WEILBURG', 'PHILIPP3WEILBURG',
    'ALBRECHTWEILBURG', 'LUDWIG2WEILBURG', 'ERNSTKASIMIRWEILBURG', 'FRIEDRICHWEILBURG', 'JOHANNERNSTWEILBURG', 'KARLAUGUSTWEILBURG',
    'KARLCHRISTIANWEILBURG', 'FRIEDRICHWILHELMWEILBURG'];
  for (const id of line.slice(1)) {
    const p = byId.get(id);
    assert.ok(p, id);
    assert.ok(p.gobiernos.some(g => g.territorio === 'Nassau'), id);
  }
  // Louis I succeeded his grandfather: his father John III is not in the tree.
  for (let i = 1; i < line.length; i++) if (line[i] !== 'LUDWIG1WEILBURG') assert.equal(byId.get(line[i]).padre, line[i - 1], line[i]);
  assert.equal(byId.get('LUDWIG1WEILBURG').padre, undefined);
  const last = byId.get('FRIEDRICHWILHELMWEILBURG').gobiernos.at(-1);
  assert.equal(last.hastaFecha, '1816-01-09');
});

test('990: Carolina of Orange-Nassau ties Weilburg to the stadtholders', () => {
  const c = byId.get('CAROLINAORANGENASSAU');
  assert.equal(c.padre, 'WILLIAM4ORANGE');
  assert.equal(c.madre, 'ANNEGBORANGE');
  assert(conyugesDe(c).includes('KARLCHRISTIANWEILBURG'));
  assert(conyugesDe(byId.get('KARLCHRISTIANWEILBURG')).includes('CAROLINAORANGENASSAU'));
  assert.equal(byId.get('FRIEDRICHWILHELMWEILBURG').madre, 'CAROLINAORANGENASSAU');
});

test('990: Orange has its Nassau princes from 1544 to 1702', () => {
  const reigns = PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === 'Orange').map(g => [p.id, g.desde, g.hasta]))
    .sort((a, b) => a[1] - b[1]);
  assert.deepEqual(reigns, [['WILLIAMSILENT', 1544, 1584], ['PHILIPWILLIAMORANGE', 1584, 1618], ['MAURICEORANGE', 1618, 1625],
    ['FREDERICKHENRYORANGE', 1625, 1647], ['WILLIAM2ORANGE', 1647, 1650], ['WILLIAM3ORANGE', 1650, 1702]]);
});

test('990: the Nassau profiles that had no dates now have them', () => {
  assert.equal(byId.get('JOHN1DILL').muer, 1328);
  assert.deepEqual([byId.get('JOHN7SIEGEN').nac, byId.get('JOHN7SIEGEN').muer], [1561, 1623]);
  assert.deepEqual([byId.get('GEORGDILL').nac, byId.get('GEORGDILL').muer], [1562, 1623]);
});
