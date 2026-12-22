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

// V12 · The bilingual cards of the data batches (src/lotes/<name>/fichas.json) and of the older deliveries
// (src/content/v<number>/*.json) carry the long biographies and the English summary. Only the generators, which run
// in Node, use them: the browser reads a biography already written in its page or in public/personas-meta/ and
// public/english-meta/, and the Atlas shows the short `resumen`. The client bundle keeps every other field.
const CARD_FILES = /\/src\/(lotes\/[^/]+\/fichas|content\/v\d+\/[^/]+|content\/v\d+People)\.json$/;
export const stripLongTexts = text => {
  const cards = JSON.parse(text), records = Object.values(cards);
  if (Array.isArray(cards) || !records.length || !records.every(card => Array.isArray(card?.parts) && card.resumen)) return null;
  return JSON.stringify(Object.fromEntries(Object.entries(cards).map(([id, {summary, ...card}]) => [id, {...card, parts: []}])));
};
const lightCards = () => ({
  name: 'light-cards',
  apply: 'build',
  enforce: 'pre',
  transform(code, id, options) {
    if (options?.ssr || !CARD_FILES.test(id.split('?')[0].replaceAll('\\', '/'))) return null;
    const light = stripLongTexts(code);
    return light && {code: light, map: null};
  },
});

// The cartographic laboratory is a real published entry, with its source
// imports and map assets bundled by the same build as the Atlas.
export default defineConfig({
  publicDir: process.env.VITE_HOSTING_PROVIDER === 'cloudflare' ? false : 'public',
  plugins: [minifyJsonAssets(), lightCards()],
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
