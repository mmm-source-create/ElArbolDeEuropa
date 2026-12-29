import test, {before, after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {createElement} from 'react';
import {profileLead} from '../src/domain/people/profileLead.js';
import {createServer} from 'vite';

let vite, PersonContent, familyBranches, axisYears, lifeYears;
before(async () => {
  vite = await createServer({configFile: false, publicDir: false, appType: 'custom', logLevel: 'error', server: {middlewareMode: true, hmr: false, ws: false}, optimizeDeps: {noDiscovery: true}});
  const load = file => vite.ssrLoadModule(`/src/features/public/${file}`);
  await load('tables/all.js');
  ({PersonContent} = await load('PersonPage.jsx'));
  ({familyBranches} = await load('person/FamilyTree.jsx'));
  ({axisYears} = await load('person/ReignChart.jsx'));
  ({lifeYears} = await load('person/lifeYears.js'));
});
after(() => vite?.close());

const record = slug => JSON.parse(fs.readFileSync(`public/personas-meta/${slug}.json`, 'utf8'));
const records = fs.readdirSync('public/personas-meta').filter(f => f !== 'index.json').map(f => record(f.slice(0, -5)));
const page = (persona, locale = 'es', path) => renderToStaticMarkup(createElement(PersonContent, {persona, locale, path}));
const text = html => html.replace(/<[^>]*>/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');

test('14.5.0: la entrada corta por frases enteras y no pierde texto', () => {
  assert.deepEqual(profileLead('Reina de Sicilia.'), {lead: 'Reina de Sicilia.', rest: ''});
  for (const {resumen, slug} of records) {
    const {lead, rest} = profileLead(resumen);
    assert.equal([lead, rest].filter(Boolean).join(' '), resumen.trim().replace(/([.!?][»”")]?)\s+/g, '$1 '), slug);
    if (rest) assert.match(lead, /[.!?][»”")]?$/, slug);
  }
});

test('14.5.0: la cronología recoge todos los gobiernos registrados, cada uno con sus años', () => {
  for (const {gobiernos, lineaGobiernos, slug} of records) {
    const drawn = new Set((lineaGobiernos || []).flatMap(row => row.mandates));
    assert.equal(drawn.size, gobiernos.length, slug);
  }
  const lands = record('carlos-v').lineaGobiernos[0];
  assert.deepEqual(lands.labels, ['Estados borgoñones', 'Países Bajos habsbúrgicos']);
  assert.deepEqual(lands.spans, [[1506, 1555]]);
  assert.deepEqual(axisYears(1500, 1558), [1500, 1510, 1520, 1530, 1540, 1550]);
});

test('14.5.0: el árbol agrupa a los hijos por matrimonio y no deja fuera a ninguno', () => {
  for (const persona of records) {
    const ids = familyBranches(persona).flatMap(branch => branch.children.map(child => child.id));
    assert.deepEqual([...ids].sort(), persona.hijos.map(child => child.id).sort(), persona.slug);
  }
  const charles = familyBranches(record('carlos-v'));
  assert.deepEqual(charles.map(branch => [branch.partner.nombre, branch.married, branch.children.length]),
    [['Isabel de Portugal', true, 3], ['Bárbara Blomberg', false, 1], ['Juana María van der Gheynst', false, 1]]);
  assert.deepEqual(record('carlos-v').abuelos.map(p => p.nombre), ['Maximiliano I', 'María de Borgoña', 'Fernando II de Aragón', 'Isabel I de Castilla']);
});

test('14.5.0: la ficha de Carlos V lleva en su HTML el texto, los créditos y los enlaces', () => {
  const persona = record('carlos-v'), html = page(persona), plain = text(html);
  const {lead, rest} = profileLead(persona.resumen);
  for (const part of [lead, rest, persona.retrato.obra, persona.retrato.autor, persona.retrato.institucion, persona.retrato.derechos, ...persona.biografiaExtensa.map(p => p.texto)]) assert.ok(plain.includes(part), part);
  for (const kin of [...persona.abuelos, ...persona.padres, ...persona.conyuges, ...persona.hijos]) assert.ok(html.includes(`href="/es/persona/${kin.slug}"`), kin.slug);
  for (const event of persona.eventos) { assert.ok(html.includes(`href="${event.p}"`)); assert.ok(html.includes(event.imagen.src)); }
  for (const source of persona.fuentes) assert.ok(html.includes(source.url.replaceAll('&', '&amp;')), source.url);
  assert.ok(html.includes(`href="${persona.retrato.fuenteUrl}"`));
});

test('14.5.0: una ficha breve no repite su texto y, sin retrato, muestra las armas de su casa', () => {
  const brief = records.find(p => !p.biografiaExtensa && !p.retrato && p.escudo && p.resumen === p.biografia && p.resumen.length < 200 && !p.resumen.includes('"'));
  const plain = text(page(brief));
  assert.equal(plain.split(brief.resumen).length, 2, brief.slug);
  assert.match(plain, /Sin retrato registrado\. .+ de la casa: /);
  const plainRecord = records.find(p => !p.retrato && !p.escudo);
  assert.match(page(plainRecord), /public-person-hero is-plain/);
});

test('14.5.0: los años de una vida conservan sus dudas', () => {
  assert.equal(lifeYears(record('francisco-ii-del-sacro-imperio')), '1768 – 1835');
  assert.equal(lifeYears(record('carlos-v')), '1500 – 1558');
  assert.equal(lifeYears(record('abd-al-wahid-al-rashid')), '');
});

test('14.5.0: la edición inglesa traduce abuelos y otras parejas', () => {
  const charles = JSON.parse(fs.readFileSync('public/english-meta/person-charles-v.json', 'utf8'));
  assert.deepEqual(charles.abuelos.map(p => p.path).every(path => path.startsWith('/en/person/')), true);
  const html = page(charles, 'en', charles.path);
  assert.match(html, /About the artwork/);
  assert.match(text(html), /Other relationship/);
  assert.doesNotMatch(text(html), /Matrimonio|hijos\/as|Otra relación/);
});
