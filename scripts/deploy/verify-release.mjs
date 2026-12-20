import {readFile} from 'node:fs/promises';
import {isDeepStrictEqual} from 'node:util';
import {pathToFileURL} from 'node:url';
import {validateIndexNowManifest} from '../lib/indexnow-manifest.mjs';
import {publishedManifest} from './indexnow.mjs';

export async function verifyRelease(mode, sha, manifest, fetchPublished = publishedManifest) {
  if (!['local', 'live'].includes(mode)) throw new Error('Indica local o live');
  if (!/^[a-f0-9]{40}$/.test(sha) || validateIndexNowManifest(manifest).revision !== sha) {
    throw new Error('La revisión del paquete no coincide con GitHub');
  }
  if (mode === 'live') {
    const live = await fetchPublished({expectedRevision: sha});
    if (!isDeepStrictEqual(live, manifest)) {
      throw new Error('El inventario publicado difiere del paquete validado');
    }
  }
  return Object.keys(manifest.pages).length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const local = JSON.parse(await readFile('.cloudflare/assets/indexnow-manifest.json', 'utf8'));
  const count = await verifyRelease(process.argv[2], process.env.GITHUB_SHA, local);
  console.log(`${process.argv[2]} · ${local.revision} · ${count} URL verificadas`);
}
