// 14.9.0 · What to read after a story: the ones that share people, territories or years with it, and what they share.
// It runs after generate-enlaces, whose links say which territories each chapter names, and rewrites the
// recommendations of the story pages in both languages.
import '../../src/features/public/tables/all.js';
import fs from 'node:fs/promises';
import {HISTORIAS} from '../../src/data/historias.js';
import {slugPublico} from '../../src/domain/people/personPresentation.js';
import {relatedStories} from '../../src/features/stories/storyRecommendations.js';
import {storyCollections} from '../../src/features/stories/storyThemes.js';
import {TRANSLATED_STORIES} from '../../src/features/english/translatedRoutes.js';
import {englishRoute} from '../../src/features/english/routes.js';

const read = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const TERRITORY = '/es/territorio/';
const territories = (await read('public/catalogos/territorios.json')).items;
const englishTerritory = new Map((await read('public/catalogos/territories-en.json')).items.map(item => [item.key, item.nombre]));
const territoryNames = new Map(territories.map(item => [item.slug, {es: item.nombre, en: englishTerritory.get(item.key) || item.nombre}]));

const pages = new Map(), stories = [];
for (const story of HISTORIAS.filter(item => item.disponible && item.pasos?.length)) {
  const base = `public/historias-meta/${slugPublico(story.titulo)}`, page = await read(`${base}.json`);
  const route = TRANSLATED_STORIES.find(item => item.id === story.id), english = route && englishRoute(`/en/story/${route.en}`);
  const englishBase = english && `public/english-meta/${english.slug}`;
  pages.set(story.id, {es: [base, page], ...(englishBase ? {en: [englishBase, await read(`${englishBase}.json`)]} : {})});
  const count = (map, key) => map.set(key, (map.get(key) || 0) + 1), people = new Map(), places = new Map();
  for (const step of page.pasos) {
    for (const id of step.personas || [step.persona]) if (id) count(people, id);
    for (const link of step.enlaces || []) if (link.p.startsWith(TERRITORY)) count(places, link.p.slice(TERRITORY.length));
  }
  const years = page.pasos.map(step => Number(step.anio)).filter(Number.isFinite);
  stories.push({id: story.id, people, places, from: Math.min(...years), to: Math.max(...years), collections: storyCollections(story.id), chosen: story.recomendadas || []});
}

for (const story of stories) {
  const related = relatedStories(story, stories);
  for (const [locale, [base, page]] of Object.entries(pages.get(story.id))) {
    const names = new Map(page.protagonists.map(person => [person.id, person.nombre]));
    const recommendations = related.map(({id, people, places, years}) => {
      const [, target] = pages.get(id)[locale] || pages.get(id).es;
      return {id, titulo: target.storyTitle, subtitulo: target.subtitulo || '', disponible: true, periodo: target.period, capitulos: target.pasos.length,
        path: target.path || `/es/historia/${target.slug}`, portada: target.portada,
        comparte: {personas: people.map(person => names.get(person)), territorios: places.map(place => territoryNames.get(place)?.[locale]).filter(Boolean), ...(years ? {anios: years} : {})}};
    });
    const files = [`${base}.json`, ...(await fs.readdir(`${base}/capitulo`).catch(() => [])).map(file => `${base}/capitulo/${file}`)];
    for (const file of files) await fs.writeFile(file, JSON.stringify({...await read(file), recommendations}));
  }
}
console.log(`Historias relacionadas: ${stories.length} historias.`);
