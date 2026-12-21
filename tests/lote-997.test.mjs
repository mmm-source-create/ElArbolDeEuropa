import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {TERRITORIOS} from '../src/data/territorios.js';
import {HISTORIA_DINASTIAS} from '../src/content/dinastias/index.js';
import {ENGLISH_DYNASTIES,ENGLISH_TERRITORIES} from '../src/features/english/entityTranslations.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
// Lote 997 (V11.5): the Kazakh khans (c. 1465–1847) and the Töre house.
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const kz = PERSONAS.filter(p => p.id.startsWith('KZ'));

test('997: the Kazakh Khanate and the Töre house exist in both languages', () => {
  assert.deepEqual(TERRITORIOS['Kanato kazajo'].titulosDeGobierno, ['Kan']);
  assert.ok(HISTORIA_DINASTIAS['Töre'].resumen);
  assert.ok(ENGLISH_DYNASTIES.some(d => d.key === 'Töre' && d.summary));
  assert.ok(ENGLISH_TERRITORIES.some(t => t.key === 'Kanato kazajo' && t.name === 'Kazakh Khanate'));
  assert.equal(kz.length, 27);
  for (const p of kz) assert.equal(p.dinastia, 'Töre', p.id);
});

test('997: the senior line runs from Janibek to Tauke and on to Abilmambet', () => {
  const line = ['KZBARAK', 'KZJANIBEK', 'KZZHADIK', 'KZSHYGAI', 'KZESIM', 'KZZHANGIR', 'KZTAUKE', 'KZBOLAT', 'KZABILMAMBET'];
  for (let i = 1; i < line.length; i++) assert.equal(byId.get(line[i]).padre, line[i - 1], line[i]);
  assert.equal(byId.get('KZKENESARY').padre, 'KZKASYMSULTAN');
  assert.equal(byId.get('KZKASYMSULTAN').padre, 'KZABYLAI');
  assert.equal(byId.get('KZBOKEI').padre, 'KZNURALY');
  assert.equal(byId.get('KZNURALY').padre, 'KZABULKHAIR');
});

test('997: every reign is in the khanate, sourced, and zhuz reigns carry their branch', () => {
  for (const p of kz) for (const g of p.gobiernos || []) {
    assert.equal(g.territorio, 'Kanato kazajo');
    assert.equal(g.titulo, 'Kan');
    if (g.condicion === 'rama') assert.ok(['Zhuz Menor', 'Zhuz Medio', 'Zhuz Mayor', 'Horda de Bukéi'].includes(g.ambito), p.id);
    const review = CLAIM_REVIEWS[`person:${p.id}:government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`];
    assert.ok(review?.sources?.every(s => s.url.startsWith('https://e-history.kz/') && s.locator && s.locatorEn), p.id);
  }
  assert.equal(kz.filter(p => p.gobiernos?.length).length, 22);
});
