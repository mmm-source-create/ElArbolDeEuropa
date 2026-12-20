import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, writeFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createIndexNowManifest, validateIndexNowManifest, INDEXNOW_SITE as SITE} from '../scripts/lib/indexnow-manifest.mjs';
import {verifyRelease} from '../scripts/deploy/verify-release.mjs';
import {findKey, planNotifications, publishedManifest, submitBatch, notifyPublishedChanges} from '../scripts/deploy/indexnow.mjs';

const key = 'a'.repeat(32), revision = 'b'.repeat(40), now = new Date('2026-12-15T12:00:00Z');
const old = ['111111111111', '2026-11-01'], recent = ['222222222222', '2026-12-14'], edited = ['333333333333', '2026-12-14'];
const manifest = pages => ({schema: 1, site: SITE, revision, pages});
const checkpoint = pages => ({schema: 1, site: SITE, pages});
const acceptKey = (url, options) => options?.method !== 'POST' ? new Response(key) : new Response('', {status: 200});
const options = {now, key, fetchImpl: acceptKey, sleepImpl: async () => {}};

test('IndexNow: la clave pública existe y coincide con su archivo', () => {
  assert.match(findKey(), /^[0-9a-f]{32}$/);
});

test('El manifiesto conserva solo el inventario indexable recibido, con su huella y revisión', () => {
  const result = createIndexNowManifest({site: SITE, revision, urls: [`${SITE}/es`, `${SITE}/en`],
    lastmod: {'/es': recent, '/en': recent, '/es/territorio/vacio': old}});
  assert.deepEqual(result, manifest({'/es': recent, '/en': recent}));
  assert.throws(() => createIndexNowManifest({site: SITE, urls: ['https://otro.example/es'], lastmod: {}}), /canónica/);
  assert.throws(() => createIndexNowManifest({site: SITE, urls: [`${SITE}/es`], lastmod: {}}), /huella/);
});

test('Rechaza manifiestos vacíos, ajenos y con rutas que escapan del sitio', () => {
  for (const bad of [manifest({}), {...manifest({'/es': recent}), site: 'https://otro.example'},
    manifest({'//otro.example/es': recent}), manifest({'/es?atlas=1': recent}), manifest({'/es#mapa': recent})]) {
    assert.throws(() => validateIndexNowManifest(bad));
  }
});

test('Detecta páginas nuevas, cambios del mismo día y retiradas; conserva las intactas', () => {
  const current = manifest({'/es/persona/intacta': old, '/en/person/edited': edited, '/es/persona/nueva': recent});
  const previous = checkpoint({'/es/persona/intacta': old, '/en/person/edited': recent, '/es/persona/retirada': old});
  const plan = planNotifications(current, previous, {now});
  assert.deepEqual(new Map(plan.notifications.map(n => [n.pathname, n.kind])), new Map([
    ['/en/person/edited', 'updated'], ['/es/persona/nueva', 'added'], ['/es/persona/retirada', 'removed'],
  ]));
  assert.deepEqual(previous.pages['/en/person/edited'], recent, 'planificar no modifica el estado guardado');
});

test('Una fecha distinta sin cambio de contenido no provoca otro aviso', () => {
  const current = manifest({'/es': [old[0], '2026-12-15']});
  assert.equal(planNotifications(current, checkpoint({'/es': old}), {now}).notifications.length, 0);
});

test('La primera ejecución recupera siete días sin reenviar todo el sitio', () => {
  const current = manifest({'/es/antigua': old, '/es/reciente': recent, '/en/recent': recent});
  const plan = planNotifications(current, null, {now});
  assert.equal(plan.bootstrap, true);
  assert.equal(plan.notifications.length, 2);
  assert.deepEqual(plan.state.pages, {'/es/antigua': old});
  assert.equal(planNotifications(current, null, {now, all: true}).notifications.length, 3);
});

test('Acepta 202, conserva el estado y no reenvía contenido intacto en la siguiente ejecución', async () => {
  let state, posted;
  const current = manifest({'/es': recent, '/en': edited});
  const report = await notifyPublishedChanges({...options, manifest: current,
    fetchImpl: async (url, opts) => {
      if (opts?.method !== 'POST') return new Response(key);
      posted = JSON.parse(opts.body);
      return new Response('', {status: 202});
    }, saveState: async s => { state = structuredClone(s); }});
  assert.equal(report.accepted, 2);
  assert.equal(posted.host, new URL(SITE).host);
  assert.equal(posted.keyLocation, `${SITE}/${key}.txt`);
  assert.deepEqual(new Set(posted.urlList), new Set([`${SITE}/es`, `${SITE}/en`]));
  assert.equal(planNotifications(current, state, {now}).notifications.length, 0);
});

test('Un lote rechazado sigue pendiente; los lotes anteriores aceptados no se repiten', async () => {
  let state, posts = 0;
  const current = manifest({'/es/a': recent, '/es/b': recent});
  await assert.rejects(notifyPublishedChanges({...options, manifest: current, batchSize: 1,
    fetchImpl: async (url, opts) => opts?.method !== 'POST' ? new Response(key) : new Response('', {status: ++posts === 1 ? 200 : 403}),
    saveState: async s => { state = structuredClone(s); }}), /403/);
  const retry = planNotifications(current, state, {now});
  assert.equal(retry.notifications.length, 1);
  assert.equal(retry.notifications[0].pathname, '/es/b');
});

test('Las retiradas se notifican antes de borrarlas del estado', async () => {
  let state, posted;
  await notifyPublishedChanges({...options, manifest: manifest({'/es': old}), checkpoint: checkpoint({'/es': old, '/en/retirada': old}),
    fetchImpl: async (url, opts) => { if (!opts?.method) return new Response(key); posted = JSON.parse(opts.body); return new Response(''); },
    saveState: async s => { state = structuredClone(s); }});
  assert.deepEqual(posted.urlList, [`${SITE}/en/retirada`]);
  assert.deepEqual(state.pages, {'/es': old});
});

test('Reintenta 429 respetando Retry-After', async () => {
  let calls = 0; const pauses = [];
  const status = await submitBatch([`${SITE}/es`], {key,
    fetchImpl: async () => ++calls === 1 ? new Response('', {status: 429, headers: {'Retry-After': '2'}}) : new Response(''),
    sleepImpl: async ms => { pauses.push(ms); }});
  assert.equal(status, 200);
  assert.deepEqual(pauses, [2000]);
});

test('Un Retry-After largo se aplaza sin insistir ni marcar el lote como aceptado', async () => {
  let calls = 0;
  await assert.rejects(submitBatch([`${SITE}/es`], {key,
    fetchImpl: async () => { calls++; return new Response('', {status: 429, headers: {'Retry-After': '3600'}}); },
    sleepImpl: async () => assert.fail('No debe esperar ni reintentar ahora')}), /más tarde/);
  assert.equal(calls, 1);
});

test('Reintenta fallos de red y de servidor, pero no errores permanentes', async () => {
  let calls = 0;
  const status = await submitBatch([`${SITE}/es`], {key, sleepImpl: async () => {}, fetchImpl: async () => {
    calls++;
    if (calls === 1) throw new Error('red');
    return new Response('', {status: calls === 2 ? 503 : 200});
  }});
  assert.equal(status, 200);
  await assert.rejects(submitBatch([`${SITE}/es`], {key, sleepImpl: async () => assert.fail(),
    fetchImpl: async () => new Response('', {status: 422})}), /422/);
});

test('No envía avisos si la clave publicada no coincide', async () => {
  await assert.rejects(notifyPublishedChanges({...options, manifest: manifest({'/es': recent}),
    fetchImpl: async (url, opts) => { assert.notEqual(opts?.method, 'POST'); return new Response('otra clave'); }}), /clave/);
});

test('La simulación no envía peticiones ni cambia el estado', async () => {
  const report = await notifyPublishedChanges({...options, manifest: manifest({'/es': recent}), dryRun: true,
    fetchImpl: async () => assert.fail('Sin peticiones en la simulación'), saveState: async () => assert.fail('Sin escritura en la simulación')});
  assert.equal(report.detected, 1);
  assert.equal(report.accepted, 0);
});

test('Espera a que la revisión esperada esté publicada en Cloudflare', async () => {
  let calls = 0; const pauses = [];
  const current = manifest({'/es': recent});
  assert.deepEqual(await publishedManifest({expectedRevision: revision, attempts: 2,
    fetchImpl: async () => Response.json(++calls === 1 ? {...current, revision: 'c'.repeat(40)} : current),
    sleepImpl: async ms => { pauses.push(ms); }}), current);
  assert.deepEqual(pauses, [20000]);
  await assert.rejects(publishedManifest({expectedRevision: revision, attempts: 1,
    fetchImpl: async () => new Response('', {status: 404})}), /404/);
});

test('El comando devuelve error real para un manifiesto no válido', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'indexnow-test-'));
  try {
    const file = path.join(dir, 'manifest.json');
    await writeFile(file, JSON.stringify(manifest({})));
    const result = spawnSync(process.execPath, ['scripts/deploy/indexnow.mjs', '--manifest', file, '--state', path.join(dir, 'state.json')], {encoding: 'utf8'});
    assert.equal(result.status, 1);
    assert.match(result.stderr, /vacío/);
  } finally { await rm(dir, {recursive: true, force: true}); }
});

test('Una publicación requiere la revisión de GitHub y el mismo inventario en producción', async () => {
  const local = manifest({'/es': recent, '/en': recent});
  const noNetwork = () => assert.fail('La verificación local no consulta la red');
  assert.equal(await verifyRelease('local', revision, local, noNetwork), 2);
  await assert.rejects(verifyRelease('local', 'a'.repeat(40), local, noNetwork), /revisión/);
  await assert.rejects(verifyRelease('local', null, {...local, revision: null}, noNetwork), /revisión/);
  await assert.rejects(verifyRelease('live', revision, manifest({}), noNetwork), /vacío/);
  await assert.rejects(verifyRelease('live', revision, local, async () => manifest({'/es': recent, '/en': edited})), /difiere/);
  assert.equal(await verifyRelease('live', revision, local, async ({expectedRevision}) => {
    assert.equal(expectedRevision, revision);
    return structuredClone(local);
  }), 2);
});
