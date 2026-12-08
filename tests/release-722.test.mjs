import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');

test('7.2.2: the Gnonai link is a blue button beside “Back to people”, not a block lower down', () => {
  const page = read('../src/features/public/PersonPage.jsx');
  assert(!page.includes('public-gnonai-card'));
  const actions = page.slice(page.indexOf('public-person-actions'), page.indexOf('<Portrait persona'));
  assert(actions.indexOf('Volver a personas') < actions.indexOf('className="public-gnonai"'));
  assert.match(actions, /gnonaiProfileUrl\(persona\.id\)&&<a className="public-gnonai"/);
  assert.match(actions, /rel="noopener"/);
  const css = read('../src/features/public/public.css');
  assert.match(css, /\.public-site \.public-gnonai \{[^}]*background: #2340c8/);
});
