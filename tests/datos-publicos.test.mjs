import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {staticHeadersFile} from '../cloudflare/routing.js';
// 9.5: the export for Moving Polygons has a fixed, unlisted address.
const read = path => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('9.5: /datos/ is unlisted and readable cross-origin only from Moving Polygons', () => {
  const block = staticHeadersFile().split('\n\n').find(part => part.startsWith('/datos/*'));
  assert.ok(block);
  assert.match(block, /X-Robots-Tag: noindex/);
  assert.match(block, /Access-Control-Allow-Origin: https:\/\/www\.movingpolygons\.com/);
  assert.doesNotMatch(block, /Access-Control-Allow-Origin: \*/);
  assert.match(staticHeadersFile(), /\/interno\/\*\n {2}X-Robots-Tag: noindex, nofollow/);
  assert.match(read('public/robots.txt'), /Disallow: \/datos\//);
});

test('9.5: npm run generate writes the public copy and its version file', () => {
  assert.match(JSON.parse(read('package.json')).scripts.generate, /export-open-data\.mjs --public/);
  const script = read('scripts/generate/export-open-data.mjs');
  assert.match(script, /public\/datos/);
  assert.match(script, /sha256/);
});
