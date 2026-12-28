import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = file => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const component = read('src/components/SiteLogo.jsx');

// Bounds of the points of an outline: enough here, because the curves of the letters have points at their extremes.
function bounds(path) {
  const box = {left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity};
  let x = 0, y = 0;
  for (const [, command, rest] of path.matchAll(/([MLHVCQZ])([^MLHVCQZ]*)/g)) {
    const numbers = (rest.match(/-?\d*\.?\d+/g) || []).map(Number);
    const points = command === 'H' ? [[numbers[0], y]] : command === 'V' ? [[x, numbers[0]]] : numbers.flatMap((n, i) => i % 2 ? [[numbers[i - 1], n]] : []);
    for ([x, y] of points) {
      box.left = Math.min(box.left, x); box.right = Math.max(box.right, x);
      box.top = Math.min(box.top, y); box.bottom = Math.max(box.bottom, y);
    }
  }
  return box;
}

test('the name and the subtitle of the logo share their width and stand centred beside the square', () => {
  for (const locale of ['es', 'en']) for (const theme of ['claro', 'oscuro']) {
    const svg = read(`public/brand/lockup-${locale}-${theme}.svg`);
    const name = bounds(svg.match(/id="name" d="([^"]+)"/)[1]), subtitle = bounds(svg.match(/id="subtitle" d="([^"]+)"/)[1]);
    const near = (a, b, what) => assert.ok(Math.abs(a - b) < 0.6, `${locale} ${theme}, ${what}: ${a} and ${b}`);
    // Under the arm of the T, the H of «Historical» goes a little to the right.
    near(name.left + (locale === 'en' ? 7 : 0), subtitle.left, 'left'); near(name.right, subtitle.right, 'right');
    // As tall as the square, but lower: the descenders weigh little, so the last baseline counts as the bottom.
    const drop = subtitle.bottom - 100;
    assert.ok(drop > 3.5 && drop < 5.5, `${locale} ${theme}, the letters start ${drop} below the top`);
    // The accent of «Árbol» is the only thing above the square.
    if (locale === 'es') assert.ok(name.top < 0 && name.top > -16, `accent at ${name.top}`); else near(name.top, drop, 'top');
    const width = svg.match(/viewBox="0 -16 ([\d.]+) 132"/)[1];
    near(name.right, Number(width), 'width');
    assert.ok(component.includes(`${locale}: ${width}`), `SiteLogo.jsx has the width of ${locale}`);
  }
  const [es, en] = ['es', 'en'].map(locale => Number(component.match(new RegExp(`${locale}: ([\\d.]+)`))[1]));
  assert.ok(es / en > 0.93, `both languages have a similar size: ${es} and ${en}`);
});
