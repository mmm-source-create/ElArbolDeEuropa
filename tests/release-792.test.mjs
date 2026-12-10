import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V792_RECORDS} from '../src/content/v792/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_792_REVIEWS} from '../src/evidence/release792Reviews.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('7.9.2: the dukes of Bourbon run without a gap from Louis II to the constable', () => {
  const dukes = [['LUIS2BORBON', 1356, 1410], ['JUAN1BORBON', 1410, 1434], ['CARLOS1BORBON', 1434, 1456], ['JUAN2BORBON', 1456, 1488], ['PEDRO2BORBON', 1488, 1503], ['SUSANABORBON', 1503, 1521], ['CARLOS3BORBON', 1505, 1523]];
  for (const [id, from, to] of dukes) assert.ok(byId.get(id)?.gobiernos?.some(g => g.territorio === 'Borbón' && g.desde === from && g.hasta === to), id);
  // Parent chain: Louis II → John I → Charles I → John II / Peter II → Suzanne; John I → Louis of Montpensier → Gilbert → Charles III.
  for (const [child, father] of [['JUAN1BORBON', 'LUIS2BORBON'], ['CARLOS1BORBON', 'JUAN1BORBON'], ['JUAN2BORBON', 'CARLOS1BORBON'], ['PEDRO2BORBON', 'CARLOS1BORBON'], ['MARGARITABORBONSAB', 'CARLOS1BORBON'], ['SUSANABORBON', 'PEDRO2BORBON'], ['LUIS1MONTPENSIER', 'JUAN1BORBON'], ['GILBERTOMONTPENSIER', 'LUIS1MONTPENSIER'], ['CARLOS3BORBON', 'GILBERTOMONTPENSIER'], ['MARIABERRY', 'JUAN1BERRY']])
    assert.equal(byId.get(child).padre, father, child);
  for (const [a, b] of [['ADOLFEGMOND', 'CATALINABORBGELD'], ['JUAN2LORENA', 'MARIABORBCALABRIA'], ['ANTONIOLORENA', 'RENATABORBON'], ['SUSANABORBON', 'CARLOS3BORBON']])
    assert.ok(byId.get(a).conyuges.includes(b) && byId.get(b).conyuges.includes(a), a);
});

test('7.9.2: new people have bilingual biographies and every reviewed claim is documented', () => {
  assert.equal(Object.keys(V792_RECORDS).length, 28);
  for (const [id, r] of Object.entries(V792_RECORDS)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.length, id);
  for (const key of Object.keys(RELEASE_792_REVIEWS)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});

test('7.9.2: John of Berry and thirteen Bourbons have a public-domain portrait with Spanish and English credits', async () => {
  const fs = await import('node:fs');
  const {PORTRAITS_792} = await import('../src/data/imagenesPersonas792.js');
  const {PORTRAITS_792_EN} = await import('../src/features/english/portraits792.js');
  const {IMAGENES_PERSONAS} = await import('../src/data/imagenesPersonas.js');
  const credits = JSON.parse(fs.readFileSync(new URL('../scripts/assets/sources/portraits-792.json', import.meta.url), 'utf8'));
  assert.equal(Object.keys(PORTRAITS_792).length, 14);
  assert.ok(PORTRAITS_792.JUAN1BERRY);
  for (const [id, p] of Object.entries(PORTRAITS_792)) {
    assert.equal(IMAGENES_PERSONAS[id], p, id);
    assert(fs.existsSync(new URL(`../public${p.archivo}`, import.meta.url)), id);
    assert.equal(credits[id].licence, 'Public domain', id);
    assert.equal(p.fuenteUrl, credits[id].descriptionUrl, id);
    const en = PORTRAITS_792_EN[id];
    assert(en.tipo && en.obra && en.autor && en.fecha && en.alt, id);
  }
});
