// V17 · Draws the preview picture of every question page (public/preguntas-img/<id>-<locale>.jpg, 1200 × 630) with the
// same code as «Compartir». Needs the generated catalogues and Playwright with Chromium.
// Run: npx vite --port 4180, and in another terminal: node scripts/assets/question-cards.mjs
import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
import {QUESTION_ROUTES, questionCatalogSlug, questionCard} from '../../src/content/preguntas/rutas.js';

const {chromium} = createRequire(import.meta.url)('playwright');
await fs.mkdir('public/preguntas-img', {recursive: true});
const browser = await chromium.launch(), page = await browser.newPage();
await page.goto(`${process.env.SITE || 'http://localhost:4180'}/es`);
for (const route of QUESTION_ROUTES) for (const locale of ['es', 'en']) {
  const {tarjeta} = JSON.parse(await fs.readFile(`public/catalogos/${questionCatalogSlug(route, locale)}.json`, 'utf8'));
  const data = await page.evaluate(async card => {
    const {drawConnectionCard} = await import('/src/features/kinship/connectionCard.js');
    return (await drawConnectionCard(document.createElement('canvas'), card, 'wide')).toDataURL('image/jpeg', .88);
  }, {...tarjeta, locale});
  await fs.writeFile(`public${questionCard(route, locale)}`, Buffer.from(data.split(',')[1], 'base64'));
}
await browser.close();
console.log(`${QUESTION_ROUTES.length * 2} tarjetas en public/preguntas-img.`);
