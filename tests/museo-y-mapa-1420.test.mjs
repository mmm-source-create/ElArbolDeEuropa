import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fittedMapViewBox, landsViewBox} from '../src/features/atlas/mapViewport.js';

test('the map frames the lands of the person and ignores what lies outside Europe', () => {
  const original = {x: 475, y: 15, width: 315, height: 240}, viewport = {width: 400, height: 580};
  const frame = landsViewBox([{x: 480, y: 150, right: 500, bottom: 170}, {x: 100, y: 100, right: 120, bottom: 120}], original, viewport);
  assert.equal(frame.x + frame.width / 2, 490);
  assert.equal(frame.width, fittedMapViewBox(original, viewport).width * .45);
  assert.equal(landsViewBox([], original, viewport), null);
});

test('every event in the index carries the artwork its card and the neighbouring pages show', () => {
  for (const slug of ['eventos', 'events-en']) {
    const {items} = JSON.parse(fs.readFileSync(`public/catalogos/${slug}.json`, 'utf8'));
    for (const item of items) {
      assert.ok(item.imagen?.title, item.id);
      assert.ok(fs.existsSync(`public${item.imagen.src}`), item.imagen.src);
    }
  }
});
