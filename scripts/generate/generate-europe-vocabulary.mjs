import '../../src/features/public/tables/all.js';
import fs from 'node:fs';
import {HISTORIAS} from '../../src/data/historias.js';
import {TRANSLATED_STORIES} from '../../src/features/english/translatedRoutes.js';
import {englishRoute} from '../../src/features/english/routes.js';

// Reuse the published story translations instead of translating their titles
// again for the year's protagonists and links.
const stories = {};
for (const story of HISTORIAS.filter(s => s.disponible !== false)) {
  const route = TRANSLATED_STORIES.find(r => r.id === story.id);
  if (!route) throw Error(`Missing English story route: ${story.id}`);
  const meta = englishRoute(`/en/story/${route.en}`);
  const translated = JSON.parse(fs.readFileSync(`public/english-meta/${meta.slug}.json`, 'utf8'));
  if (story.pasos.length !== translated.pasos.length) throw Error(`Chapter mismatch: ${story.id}`);
  stories[story.id] = {title: translated.nombre, labels: Object.fromEntries([[story.titulo, translated.nombre], ...story.pasos.map((step, index) => [step.titulo, translated.pasos[index].titulo])])};
}
fs.writeFileSync('src/generated/europeStoryLabels.json', JSON.stringify(stories) + '\n');
console.log(`Europe: ${Object.keys(stories).length} bilingual story label sets`);
