import test from 'node:test';
import assert from 'node:assert/strict';
import {familyFrame} from '../src/features/atlas/familyFrame.js';
import {fittedMapViewBox, landsViewBox} from '../src/features/atlas/mapViewport.js';

const box = (x, y) => ({x, y, w: 190, h: 70});

test('a family that fits is shown whole and centred', () => {
  const boxes = [box(0, 0), box(400, 300)];
  const frame = familyFrame(boxes, boxes[0], {width: 900, height: 600});
  assert.equal(frame.zoom, 1);
  assert.deepEqual(frame.center, {x: 295, y: 185});
});

test('a family too wide keeps readable names and the person in view', () => {
  const boxes = Array.from({length: 12}, (_, i) => box(i * 230, 0));
  const stage = {width: 360, height: 500};
  const frame = familyFrame(boxes, boxes[0], stage);
  assert.equal(frame.zoom, .62);
  assert.ok(boxes[0].x >= frame.center.x - stage.width / 2 / frame.zoom);
  assert.ok(boxes[0].x + 190 <= frame.center.x + stage.width / 2 / frame.zoom);
});

test('the map frames the lands of the person and ignores what lies outside Europe', () => {
  const original = {x: 475, y: 15, width: 315, height: 240}, viewport = {width: 400, height: 580};
  const frame = landsViewBox([{x: 480, y: 150, right: 500, bottom: 170}, {x: 100, y: 100, right: 120, bottom: 120}], original, viewport);
  assert.equal(frame.x + frame.width / 2, 490);
  assert.equal(frame.width, fittedMapViewBox(original, viewport).width * .45);
  assert.equal(landsViewBox([], original, viewport), null);
});
