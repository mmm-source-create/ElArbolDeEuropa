import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';

// Research data is kept indented in the repository for review; `?url` emits
// it verbatim. The Atlas downloads and parses it on load, so ship it compact.
const minifyJsonAssets = () => ({
  name: 'minify-json-assets',
  apply: 'build',
  generateBundle(_, bundle) {
    for (const asset of Object.values(bundle)) {
      if (asset.type !== 'asset' || !asset.fileName.endsWith('.json') || asset.fileName.startsWith('.vite/')) continue;
      const text = typeof asset.source === 'string' ? asset.source : new TextDecoder().decode(asset.source);
      asset.source = JSON.stringify(JSON.parse(text));
    }
  },
});

// V12 · The English chapters of the data batches (src/lotes/<name>/fichas.json) only feed the generators,
// which run in Node: the browser reads them already written in the page or in public/english-meta/.
// Leaving them out of the client bundle keeps them from weighing on the start of the Atlas.
export const stripEnglishChapters = text => {
  const cards = JSON.parse(text);
  for (const card of Object.values(cards)) card.parts = card.parts.map(([titulo, , texto]) => [titulo, '', texto, '']);
  return JSON.stringify(cards);
};
const lightBatchCards = () => ({
  name: 'light-batch-cards',
  apply: 'build',
  enforce: 'pre',
  transform(code, id, options) {
    if (options?.ssr || !/\/src\/lotes\/[^/]+\/fichas\.json$/.test(id.split('?')[0].replaceAll('\\', '/'))) return null;
    return {code: stripEnglishChapters(code), map: null};
  },
});

// The cartographic laboratory is a real published entry, with its source
// imports and map assets bundled by the same build as the Atlas.
export default defineConfig({
  publicDir: process.env.VITE_HOSTING_PROVIDER === 'cloudflare' ? false : 'public',
  plugins: [minifyJsonAssets(), lightBatchCards()],
  build: {
    // Public profiles and the Atlas share chunks. Keep module initialization
    // in source order so a lazy profile cannot call an uninitialized icon factory.
    rolldownOptions: {output: {strictExecutionOrder: true}},
  },
  input: {
    main: fileURLToPath(new URL('./index.html', import.meta.url)),
    mosaic: fileURLToPath(new URL('./labs/cartography/territorial-corridors.html', import.meta.url)),
  },
});
