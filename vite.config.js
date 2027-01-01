import {defineConfig} from 'vite';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {isDeepStrictEqual} from 'node:util';
import {MONTHLY_FROM, MONTHLY_THROUGH} from './src/domain/time/atlasDate.js';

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

// V17.5 · The source passages of birth and death dates in the data batches. The browser shows them only in «En este
// mes», which exists for the months of 1789–1815 (one year of margin for the Julian calendar). The generators, the
// evidence audits and the static pages read the whole files.
const PEOPLE_FILES = /\/src\/lotes\/[^/]+\/(personas|cambios)\.json$/;
export const stripDatePassages = text => JSON.stringify(JSON.parse(text), (key, value) => {
  if (key !== 'fechas' || !value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([field, date]) => {
    const year = Number.parseInt(date.valor, 10);
    if (year >= MONTHLY_FROM - 1 && year <= MONTHLY_THROUGH + 1) return [field, date];
    const {fuentes: _fuentes, ...rest} = date;
    return [field, rest];
  }));
});
const lightPeople = () => ({
  name: 'light-people',
  apply: 'build',
  enforce: 'pre',
  transform(code, id, options) {
    if (options?.ssr || !PEOPLE_FILES.test(id.split('?')[0].replaceAll('\\', '/'))) return null;
    return {code: stripDatePassages(code), map: null};
  },
});

// 15.6.0 · Data that the browser needs in part, or that can be written shorter. The repository, the generators and
// the tests keep reading the whole files; each piece checks that nothing the browser uses is lost.
// - Stories: their chapters without the text, which the Atlas asks for when a story opens (public/historias-meta).
// - Portraits: the sizes of each file, instead of the address of every size.
// - Pictures of people: the file, the framing and the description. The credit is in the record of each person, which the
//   profile asks for when «Sobre el retrato» opens.
// - German territories: the entities of a cartographic review, without its map assignments.
const browserModule = async file => import(new URL(file, import.meta.url));
export const slimStories = stories => stories.map(story => ({...story, pasos: story.pasos?.map(({texto: _texto, ...step}) => step)}));
// Most of the files are the portraits of people, which the same chunk already lists: their sizes go in that order, without
// the address. The usual widths (192, 384, 576 and the whole image) are not written either.
const usualWidths = width => [192, 384, 576].filter(size => size < width).concat(width);
export const shortVariants = (variants, portraits = {}) => {
  const files = [...new Set(Object.values(portraits).map(portrait => portrait.archivo))], known = new Set(files);
  const sizes = src => {
    const {width, height, variants: list} = variants[src], widths = list.map(size => size.width);
    return isDeepStrictEqual(widths, usualWidths(width)) ? [width, height] : [width, height, widths];
  };
  return [files.map(src => variants[src] ? sizes(src) : 0), Object.keys(variants).filter(src => !known.has(src)).map(src => [src, ...sizes(src)])];
};
export const fullVariants = ([listed, others], portraits = {}) => {
  const files = [...new Set(Object.values(portraits).map(portrait => portrait.archivo))];
  const rows = listed.map((row, index) => row && [files[index], ...row]).filter(Boolean).concat(others);
  return Object.fromEntries(rows.map(([src, width, height, widths = [192, 384, 576].filter(size => size < width).concat(width)]) => [src, {width, height,
    variants: widths.map(size => ({src: src.replace('/personas-img/', '/personas-img/responsive/').replace(/\.[^.]+$/, `-${size}.webp`), width: size}))}]));
};
export const slimPortraits = portraits => Object.fromEntries(Object.entries(portraits).map(([id, {archivo, encuadre, posicion, zoom, alt}]) => [id, {archivo, encuadre, posicion, zoom, alt}]));
const lightData = () => ({
  name: 'light-data',
  apply: 'build',
  enforce: 'pre',
  resolveId(id, importer, options) {
    if (options?.ssr || !/\/german(yCompletion|Swiss)Territories\.js$/.test(importer || '') || !id.endsWith('-review.json')) return null;
    return `\0entities:${id.split('/').at(-1)}.js`;
  },
  load(id) {
    if (!id.startsWith('\0entities:')) return null;
    const review = JSON.parse(readFileSync(new URL(`./data/cartography/${id.slice('\0entities:'.length, -'.js'.length)}`, import.meta.url), 'utf8'));
    return `export default ${JSON.stringify({entities: review.entities})};`;
  },
  async transform(code, id, options) {
    if (options?.ssr) return null;
    const file = id.replaceAll('\\', '/');
    const json = value => `JSON.parse(${JSON.stringify(JSON.stringify(value))})`;
    if (file.endsWith('/src/data/historias.js')) {
      const {HISTORIAS, EVENTOS_HISTORICOS} = await browserModule('./src/data/historias.js');
      const functions = value => typeof value === 'function' || Boolean(value) && typeof value === 'object' && Object.values(value).some(functions);
      if (functions(HISTORIAS) || functions(EVENTOS_HISTORICOS)) throw new Error('Las historias ya no son solo datos: revisar light-data en vite.config.js');
      return {code: `export const EVENTOS_HISTORICOS=${json(EVENTOS_HISTORICOS)};export const HISTORIAS=${json(slimStories(HISTORIAS))};`, map: null};
    }
    if (file.endsWith('/src/data/imagenesPersonas.js')) {
      const {IMAGENES_PERSONAS} = await browserModule('./src/data/imagenesPersonas.js');
      return {code: `export const IMAGENES_PERSONAS=${json(slimPortraits(IMAGENES_PERSONAS))};export default IMAGENES_PERSONAS;`, map: null};
    }
    if (file.endsWith('/src/data/imageVariants.js')) {
      const {IMAGE_VARIANTS} = await browserModule('./src/data/imageVariants.js'), {IMAGENES_PERSONAS} = await browserModule('./src/data/imagenesPersonas.js');
      const short = shortVariants(IMAGE_VARIANTS, IMAGENES_PERSONAS);
      if (!isDeepStrictEqual(fullVariants(short, IMAGENES_PERSONAS), IMAGE_VARIANTS)) return null;
      return {code: `import {IMAGENES_PERSONAS} from './imagenesPersonas.js';const fullVariants=${fullVariants};export const IMAGE_VARIANTS=fullVariants(${json(short)},IMAGENES_PERSONAS);`, map: null};
    }
    return null;
  },
});

// The cartographic laboratory is a real published entry, with its source
// imports and map assets bundled by the same build as the Atlas.
export default defineConfig({
  publicDir: process.env.VITE_HOSTING_PROVIDER === 'cloudflare' ? false : 'public',
  plugins: [minifyJsonAssets(), lightCards(), lightPeople(), lightData()],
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
