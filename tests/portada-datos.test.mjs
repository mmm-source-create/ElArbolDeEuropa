import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CHART_FROM, CHART_TO, KINGDOMS, LINE, kingdomRows, sovereignsOf} from '../scripts/generate/home-history.mjs';
import {datesToShow} from '../src/features/public/onThisDayDates.js';
import {HOME_YEARS} from '../src/features/public/homeYears.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {PERSONAS} from '../src/data/personas.js';

const rows = kingdomRows(), row = name => rows.find(({kingdom}) => kingdom === name);
const rulerIn = (kingdom, year) => row(kingdom).rulers.find(([from, to]) => from <= year && year <= to)?.[2];

test('cada año de la portada tiene diez soberanos distintos, con retrato, que reinaban entonces', () => {
  for (const year of HOME_YEARS) {
    const people = sovereignsOf(year);
    assert.equal(people.length, 10, `${year}`);
    assert.equal(new Set(people.map(p => p.id)).size, 10, `${year}`);
    for (const p of people) assert.ok(IMAGENES_PERSONAS[p.id] && p.from <= year && year <= p.to, `${year} ${p.id}`);
    // The panel and the chart below it name the same person.
    for (const p of people) if (KINGDOMS.includes(p.territory)) assert.equal(rulerIn(p.territory, year), p.id, `${year} ${p.territory}`);
  }
});

test('el gráfico cubre los años de cada reino sin solapes y nombra a quien reinaba', () => {
  assert.equal(rows.length, KINGDOMS.length);
  for (const {kingdom, rulers, houses} of rows) for (const list of [rulers, houses]) {
    assert.ok(list.length, kingdom);
    list.forEach(([from, to], i) => assert.ok(from >= CHART_FROM && to <= CHART_TO && from <= to && (!i || from > list[i - 1][1]), `${kingdom} ${from}`));
  }
  assert.equal(rulerIn('Castilla', 1480), 'ISAB1CAST');
  assert.equal(rulerIn('Castilla', 1530), 'CARLOS5');
  assert.equal(rulerIn('Inglaterra', 1556), 'MARIA1ING');
  assert.equal(rulerIn('Inglaterra', 1750), PERSONAS.find(p => p.nombre === 'Jorge II de Gran Bretaña').id);
});

test('la línea de Isabel la Católica a María Antonieta va de padres a hijos, con retrato', () => {
  const byId = new Map(PERSONAS.map(p => [p.id, p]));
  assert.equal(LINE.length, 10);
  for (const [i, id] of LINE.entries()) {
    assert.ok(IMAGENES_PERSONAS[id], id);
    if (i) assert.ok([byId.get(id).padre, byId.get(id).madre].includes(LINE[i - 1]), id);
  }
});

test('las dos ediciones de la portada muestran las mismas personas y dinastías', () => {
  const read = file => JSON.parse(fs.readFileSync(new URL(file, import.meta.url), 'utf8'));
  const es = read('../src/generated/home.json'), en = read('../public/english-meta/home.json');
  const ids = ({history}) => [Object.values(history.sovereigns).map(list => list.map(p => p.id)), history.line.map(p => p.id), history.kingdoms.rows.map(r => r.rulers)];
  assert.deepEqual(ids(en), ids(es));
  assert.deepEqual(en.dynasties.map(d => d.key), es.dinastiasCarrusel.map(d => d.key));
  assert.equal(es.history.kingdoms.people.length, en.history.kingdoms.people.length);
});

test('las cinco fechas del día se reparten por los siglos y prefieren las que tienen retrato', () => {
  const entries = Array.from({length: 11}, (_, i) => ({id: i % 2 ? `R${i}` : `N${i}`, y: 1200 + i * 50}));
  assert.deepEqual(datesToShow(entries).map(e => e.y), [1200, 1350, 1450, 1600, 1700]);
  assert.ok(datesToShow(entries, id => id.startsWith('R')).every(e => e.id.startsWith('R')));
  assert.deepEqual(datesToShow(entries.slice(0, 3)), entries.slice(0, 3));
  // The first and the last date of the day are always there.
  assert.equal(datesToShow(entries).at(0), entries[0]); assert.equal(datesToShow(entries).at(-1), entries[10]);
});

test('los nombres de los soberanos caben en su sitio en cualquier año', () => {
  for (const file of ['../src/generated/home.json', '../public/english-meta/home.json']) {
    const {history} = JSON.parse(fs.readFileSync(new URL(file, import.meta.url), 'utf8'));
    // One line in the chart, two in the panel: a longer name would be cut or would move the page.
    for (const [name] of history.kingdoms.people) assert.ok(name && name.length <= 23, name);
    for (const {name} of Object.values(history.sovereigns).flat()) assert.ok(name && name.length <= 22, name);
  }
});
