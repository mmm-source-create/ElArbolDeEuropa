// Notify Bing and the other IndexNow participants of published content changes.
// Node only: the scheduled job does not install dependencies or rebuild the site.
import fs from 'node:fs/promises';
import {readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {INDEXNOW_SITE as SITE, validateIndexNowManifest} from '../lib/indexnow-manifest.mjs';

const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MANIFEST = `${SITE}/indexnow-manifest.json`;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

export function findKey(dir = 'public') {
  const keys = readdirSync(dir).filter(name => /^[0-9a-f]{32}\.txt$/.test(name));
  if (keys.length !== 1) throw new Error(`Se esperaba una clave IndexNow; hay ${keys.length}`);
  const key = keys[0].slice(0, -4);
  if (readFileSync(path.join(dir, keys[0]), 'utf8').trim() !== key) throw new Error('El archivo público no coincide con la clave IndexNow');
  return key;
}

export function planNotifications(manifest, checkpoint, {all = false, now = new Date()} = {}) {
  validateIndexNowManifest(manifest);
  if (checkpoint && (checkpoint.schema !== 1 || checkpoint.site !== SITE || !checkpoint.pages || Array.isArray(checkpoint.pages))) {
    throw new Error('Estado IndexNow no válido');
  }
  if (checkpoint && Object.keys(checkpoint.pages).length) validateIndexNowManifest({...checkpoint, revision: null});
  const state = checkpoint ? structuredClone(checkpoint) : {schema: 1, site: SITE, pages: {}};
  const bootstrap = !checkpoint;
  // When the cache is first created or has expired, seed the old inventory and
  // notify only the last seven days. Do not resubmit the whole site every day.
  if (bootstrap && !all) {
    const cutoff = new Date(now.getTime() - 7 * 86400000).toISOString().slice(0, 10);
    for (const [pathname, record] of Object.entries(manifest.pages)) if (record[1] < cutoff) state.pages[pathname] = record;
  }
  const notifications = Object.entries(manifest.pages)
    .filter(([pathname, record]) => all || state.pages[pathname]?.[0] !== record[0])
    .map(([pathname, record]) => ({pathname, record, kind: state.pages[pathname] ? 'updated' : 'added'}));
  for (const pathname of Object.keys(state.pages)) {
    if (!Object.hasOwn(manifest.pages, pathname)) notifications.push({pathname, record: null, kind: 'removed'});
  }
  notifications.sort((a, b) => (b.record?.[1] || '').localeCompare(a.record?.[1] || '') || a.pathname.localeCompare(b.pathname));
  return {state, notifications, bootstrap};
}

export async function publishedManifest({expectedRevision = '', fetchImpl = fetch, sleepImpl = sleep, attempts = expectedRevision ? 61 : 3} = {}) {
  let reason = 'La publicación no está disponible';
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const response = await fetchImpl(MANIFEST, {cache: 'no-store', signal: AbortSignal.timeout(20000)});
      if (!response.ok) throw new Error(`Manifiesto publicado: HTTP ${response.status}`);
      const manifest = validateIndexNowManifest(await response.json());
      if (!expectedRevision || manifest.revision === expectedRevision) return manifest;
      reason = 'Cloudflare todavía no ha publicado esta revisión';
    } catch (error) { reason = error.message; }
    if (attempt + 1 < attempts) await sleepImpl(expectedRevision ? 20000 : 1000);
  }
  throw new Error(reason);
}

export async function submitBatch(urls, {key, fetchImpl = fetch, sleepImpl = sleep, attempts = 3} = {}) {
  if (!urls.length || urls.length > 10000 || urls.some(url => new URL(url).origin !== SITE)) throw new Error('Lote IndexNow no válido');
  for (let attempt = 0; attempt < attempts; attempt++) {
    let response;
    try {
      response = await fetchImpl(ENDPOINT, {
        method: 'POST', headers: {'Content-Type': 'application/json; charset=utf-8'}, signal: AbortSignal.timeout(20000),
        body: JSON.stringify({host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList: urls}),
      });
    } catch (error) {
      if (attempt + 1 === attempts) throw error;
      await sleepImpl(1000 * 3 ** attempt);
      continue;
    }
    const status = response.status;
    await response.text();
    if (status === 200 || status === 202) return status;
    if ((status !== 429 && status < 500) || attempt + 1 === attempts) throw new Error(`IndexNow rechazó el lote: HTTP ${status}`);
    const header = response.headers.get('retry-after');
    const requested = header === null ? 0 : /^\d+$/.test(header) ? Number(header) * 1000 : Date.parse(header) - Date.now();
    // Keep the batch pending for the next run when the server asks for a long pause.
    if (requested > 60000) throw new Error(`IndexNow solicita reintentar más tarde: HTTP ${status}`);
    await sleepImpl(Math.max(1000 * 3 ** attempt, Number.isFinite(requested) ? requested : 0));
  }
}

export async function notifyPublishedChanges({manifest, checkpoint = null, key, fetchImpl = fetch, sleepImpl = sleep, saveState = async () => {}, all = false, dryRun = false, now = new Date(), batchSize = 500}) {
  if (!Number.isInteger(batchSize) || batchSize < 1 || batchSize > 10000) throw new Error('Tamaño de lote no válido');
  const {state, notifications, bootstrap} = planNotifications(manifest, checkpoint, {all, now});
  const report = {revision: manifest.revision, bootstrap, dryRun, detected: notifications.length, accepted: 0,
    added: notifications.filter(n => n.kind === 'added').length, updated: notifications.filter(n => n.kind === 'updated').length,
    removed: notifications.filter(n => n.kind === 'removed').length};
  if (dryRun) return report;
  await saveState(state);
  if (!notifications.length) return report;
  try {
    const response = await fetchImpl(`${SITE}/${key}.txt`, {cache: 'no-store', signal: AbortSignal.timeout(20000)});
    if (!response.ok || (await response.text()).trim() !== key) throw new Error('La clave IndexNow no está publicada o no coincide');
    for (let i = 0; i < notifications.length; i += batchSize) {
      const batch = notifications.slice(i, i + batchSize);
      const status = await submitBatch(batch.map(n => `${SITE}${n.pathname}`), {key, fetchImpl, sleepImpl});
      for (const item of batch) {
        if (item.record) state.pages[item.pathname] = item.record;
        else delete state.pages[item.pathname];
      }
      report.accepted += batch.length;
      await saveState(state);
      console.log(`IndexNow: ${batch.length} avisos recibidos, HTTP ${status}`);
    }
  } catch (error) { error.report = report; throw error; }
  return report;
}

async function loadState(file) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
}

async function saveState(file, state) {
  await fs.mkdir(path.dirname(file), {recursive: true});
  const temporary = `${file}.tmp`;
  await fs.writeFile(temporary, JSON.stringify(state));
  await fs.rename(temporary, file);
}

async function writeReport(file, report, error) {
  if (file) {
    await fs.mkdir(path.dirname(file), {recursive: true});
    await fs.writeFile(file, JSON.stringify({...report, error: error?.message || null}, null, 2) + '\n');
  }
  if (process.env.GITHUB_STEP_SUMMARY) await fs.appendFile(process.env.GITHUB_STEP_SUMMARY,
    `## IndexNow · Bing\n\n${error ? `Error: ${error.message}` : 'Comprobación completada.'}\n\n` +
    `- Avisos detectados: ${report.detected ?? 0}\n- Recibidos por IndexNow: ${report.accepted ?? 0}\n` +
    `- Pendientes de próximo intento: ${(report.detected ?? 0) - (report.accepted ?? 0)}\n\n` +
    'La recepción del aviso no garantiza que el buscador indexe la página.\n');
}

async function main() {
  const args = process.argv.slice(2);
  const arg = name => { const i = args.indexOf(name); return i < 0 ? null : args[i + 1]; };
  const stateFile = arg('--state') || '.cache/indexnow/state.json';
  const reportFile = arg('--report');
  let report = {};
  try {
    const file = arg('--manifest');
    const manifest = file ? validateIndexNowManifest(JSON.parse(await fs.readFile(file, 'utf8')))
      : await publishedManifest({expectedRevision: process.env.INDEXNOW_EXPECTED_REVISION || ''});
    report = await notifyPublishedChanges({manifest, checkpoint: await loadState(stateFile), key: findKey(),
      all: args.includes('--all') || process.env.INDEXNOW_SUBMIT_ALL === '1', dryRun: args.includes('--dry-run'),
      saveState: state => saveState(stateFile, state)});
    console.log(JSON.stringify(report));
    await writeReport(reportFile, report);
  } catch (error) {
    await writeReport(reportFile, error.report || report, error);
    throw error;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch(error => { console.error(`IndexNow: ${error.message}`); process.exitCode = 1; });
}
