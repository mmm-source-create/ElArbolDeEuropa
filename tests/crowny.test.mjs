import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {USED, poseMarkup} from '../scripts/assets/crowny-poses.mjs';

test('Crowny: las poses de la web salen de los dibujos originales', async () => {
  for (const [name, file] of Object.entries(USED)) {
    const {default: pose} = await import(`../src/components/crowny/poses/${name}.js`);
    assert.equal(pose, poseMarkup(name), `${name}: ejecuta node scripts/assets/crowny-poses.mjs`);
    const strokes = text => [...text.matchAll(/ d="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(strokes(pose), strokes(readFileSync(new URL(`../src/components/crowny/original/${file}.svg`, import.meta.url), 'utf8')));
    assert.doesNotMatch(pose, / id=|#[0-9A-F]{6}|<script/i);
  }
});
