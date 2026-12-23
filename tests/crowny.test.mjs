import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {USED, poseMarkup} from '../scripts/assets/crowny-poses.mjs';
import {closeTip, CROWNY_TIPS_KEY, isTipClosed} from '../src/components/crowny/closedTips.js';

test('Crowny: las poses de la web salen de los dibujos originales', async () => {
  for (const [name, file] of Object.entries(USED)) {
    const {default: pose} = await import(`../src/components/crowny/poses/${name}.js`);
    assert.equal(pose, poseMarkup(name), `${name}: ejecuta node scripts/assets/crowny-poses.mjs`);
    const strokes = text => [...text.matchAll(/ d="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(strokes(pose), strokes(readFileSync(new URL(`../src/components/crowny/original/${file}.svg`, import.meta.url), 'utf8')));
    assert.doesNotMatch(pose, / id=|#[0-9A-F]{6}|<script/i);
  }
});

test('Crowny: una ayuda cerrada no vuelve a salir', async () => {
  const data = new Map();
  const storage = {getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value)};
  assert.equal(isTipClosed(storage, 'a'), false);
  closeTip(storage, 'a');
  closeTip(storage, 'b');
  assert.deepEqual(JSON.parse(data.get(CROWNY_TIPS_KEY)), ['a', 'b']);
  // A new visit only knows what was saved.
  const nextVisit = await import('../src/components/crowny/closedTips.js?visita=2');
  assert.equal(nextVisit.isTipClosed(storage, 'a'), true);
  assert.equal(nextVisit.isTipClosed(storage, 'c'), false);
  data.set(CROWNY_TIPS_KEY, 'dañado');
  assert.equal(nextVisit.isTipClosed(storage, 'a'), false);
  // Without storage it stays closed for the visit.
  closeTip(null, 'c');
  assert.equal(isTipClosed(null, 'c'), true);
});
