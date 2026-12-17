// The same content hashes used for sitemap lastmod, restricted to indexable URLs.
// Hashes also detect two edits published on the same calendar day.
export const INDEXNOW_SITE = 'https://www.treeofeurope.eu';

export function createIndexNowManifest({site, urls, lastmod, revision = null}) {
  const origin = new URL(site).origin;
  const pages = {};
  for (const raw of urls) {
    const url = new URL(raw.replaceAll('&amp;', '&'));
    if (url.origin !== origin || url.search || url.hash) throw new Error(`URL no canónica: ${raw}`);
    const record = lastmod[url.pathname];
    if (!Array.isArray(record) || !/^[a-f0-9]{12}$/.test(record[0]) || !/^\d{4}-\d{2}-\d{2}$/.test(record[1])) {
      throw new Error(`Falta la huella o la fecha de ${url.pathname}`);
    }
    pages[url.pathname] = record;
  }
  return {schema: 1, site: origin, revision, pages};
}

export function validateIndexNowManifest(manifest, site = INDEXNOW_SITE) {
  if (manifest?.schema !== 1 || manifest.site !== site || !manifest.pages || Array.isArray(manifest.pages)) {
    throw new Error('Manifiesto IndexNow no válido o de otro sitio');
  }
  if (manifest.revision !== null && !/^[a-f0-9]{40}$/.test(manifest.revision)) throw new Error('Revisión de publicación no válida');
  const entries = Object.entries(manifest.pages);
  if (!entries.length) throw new Error('El manifiesto IndexNow está vacío');
  for (const [pathname, record] of entries) {
    const url = new URL(pathname, site);
    if (!pathname.startsWith('/') || url.origin !== site || url.pathname !== pathname || url.search || url.hash) {
      throw new Error(`Ruta IndexNow no válida: ${pathname}`);
    }
    if (!Array.isArray(record) || !/^[a-f0-9]{12}$/.test(record[0]) || !/^\d{4}-\d{2}-\d{2}$/.test(record[1])) {
      throw new Error(`Registro IndexNow no válido: ${pathname}`);
    }
  }
  return manifest;
}
