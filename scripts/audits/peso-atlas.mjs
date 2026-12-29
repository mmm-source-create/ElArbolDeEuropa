// 9.3 · Presupuesto de peso del Atlas.
// Suma lo que el navegador tiene que descargar antes de pintar el Atlas: el
// módulo AtlasLoader, Explorer y todo lo que importan de forma estática (no lo
// que se pide después con import()). Falla si pasa del presupuesto o si vuelve
// a entrar en ese arranque algo que debe llegar aparte:
//   - src/evidence/atlasEvidence.js (revisiones y fuentes, tras la primera pintura)
//   - src/features/english/v6/atlasPresentation.js y atlasNotes.js (textos ingleses: resúmenes y notas)
//   - src/content/sources.js (bibliografía completa, solo en su ventana)
// Lee dist/.vite/manifest.json: ejecutar después de `npm run build`.
// Uso: node scripts/audits/peso-atlas.mjs [--json]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

// Megabytes en gzip. Subirlo es una decisión: explicar por qué en la nota de
// cambios (docs/cambios/) de la rama que lo suba.
// 15.6.0: bajó de 2,75 a 2,05 (docs/audits/v15-rendimiento.md).
// 16.5.0: bajó a 1,9 con la bibliografía, las coronas y los textos ingleses aparte.
export const PRESUPUESTO_GZIP_MB = 1.9;
const APARTE = ['src/evidence/atlasEvidence.js', 'src/evidence/claims.js', 'src/features/english/v6/atlasPresentation.js', 'src/features/english/v6/atlasNotes.js', 'src/features/english/v6/atlasNames.js', 'src/content/sources.js'];

const root = path.resolve(import.meta.dirname, '../..');
const dist = path.join(root, 'dist');

export function pesoAtlas(dir = dist) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, '.vite/manifest.json'), 'utf8'));
  const entry = 'src/features/atlas/AtlasLoader.jsx';
  if (!manifest[entry]) throw new Error(`El manifiesto no tiene ${entry}`);
  // Explorer is AtlasLoader's own import(): the Atlas cannot paint without it.
  const explorer = manifest[entry].dynamicImports?.find(key => /Explorer/.test(key));
  if (!explorer) throw new Error('AtlasLoader ya no pide Explorer con import()');
  const chunks = new Set(), queue = [entry, explorer];
  while (queue.length) {
    const key = queue.shift();
    if (chunks.has(key) || !manifest[key]) continue;
    chunks.add(key);
    queue.push(...(manifest[key].imports || []));
  }
  const files = new Set();
  for (const key of chunks) {
    files.add(manifest[key].file);
    for (const css of manifest[key].css || []) files.add(css);
  }
  let raw = 0, gzip = 0;
  const detalle = [];
  for (const file of files) {
    const bytes = fs.readFileSync(path.join(dir, file));
    const gz = zlib.gzipSync(bytes, {level: 9}).length;
    raw += bytes.length; gzip += gz;
    detalle.push({file, raw: bytes.length, gzip: gz});
  }
  detalle.sort((a, b) => b.gzip - a.gzip);
  const filtrados = APARTE.filter(key => manifest[key] && files.has(manifest[key].file))
    .concat(APARTE.flatMap(key => [...chunks].filter(chunk => manifest[chunk].src === key)));
  return {raw, gzip, archivos: detalle, filtrados: [...new Set(filtrados)]};
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const peso = pesoAtlas();
  const mb = bytes => (bytes / 1e6).toFixed(2);
  if (process.argv.includes('--json')) console.log(JSON.stringify(peso, null, 1));
  else {
    console.log(`Arranque del Atlas: ${mb(peso.gzip)} MB en gzip (${mb(peso.raw)} MB sin comprimir), ${peso.archivos.length} archivos; presupuesto ${PRESUPUESTO_GZIP_MB} MB.`);
    for (const a of peso.archivos.slice(0, 8)) console.log(`  ${mb(a.gzip)} MB  ${a.file}`);
  }
  const errores = [];
  if (peso.gzip / 1e6 > PRESUPUESTO_GZIP_MB) errores.push(`El arranque del Atlas pesa ${mb(peso.gzip)} MB en gzip, más que el presupuesto de ${PRESUPUESTO_GZIP_MB} MB.`);
  for (const key of peso.filtrados) errores.push(`${key} ha vuelto al arranque del Atlas: debe cargarse aparte (import()).`);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,
    `\n### Peso del Atlas\n\nArranque: ${mb(peso.gzip)} MB en gzip (presupuesto ${PRESUPUESTO_GZIP_MB} MB).\n${errores.map(e => `\n- ${e}`).join('')}\n`);
  if (errores.length) { for (const e of errores) console.error(e); process.exit(1); }
}
