// 16.0.0 · Every public page and its module, in one list. The browser (main.jsx, App.jsx) loads the module of the page
// that it opens and nothing else; the generator (scripts/lib/ssg-utils.mjs) finds here the styles of each page; and
// scripts/audits/peso-paginas.mjs measures each one against its budget.
//
// `props` gives the component what it needs from `page` ({kind, slug, chapter, path, data}); without it, it receives the page.
import {INFO_SLUGS} from '../features/public/infoPages.js';
import {statisticsLocale} from '../features/public/statisticsRoutes.js';
import {dhLocale} from '../features/public/dhAwards.js';
import {eventFromCatalogSlug, EVENT_INDEX_SLUG} from '../content/eventos/rutas.js';
import {yearFromCatalogSlug, YEAR_INDEX_SLUG} from '../content/anios/rutas.js';
import {disputesSlugLocale} from '../content/disputas/rutas.js';
import {questionFromCatalogSlug, QUESTION_INDEX_SLUG} from '../content/preguntas/rutas.js';

const record = ({slug, chapter, data}) => ({slug, chapter, initialData: data});
const localized = ({data, path}) => ({data, locale: /^\/en(\/|$)/.test(path) ? 'en' : 'es'});

export const PAGES = {
  person: {source: 'src/features/public/PersonPage.jsx', load: () => import('../features/public/PersonPage.jsx'), props: page => ({...record(page), onExplore: () => window.location.assign(`${page.path}?atlas=1`)})},
  story: {source: 'src/features/stories/StoryPage.jsx', load: () => import('../features/stories/StoryPage.jsx'), props: record},
  dynasty: {source: 'src/features/public/DynastyPage.jsx', load: () => import('../features/public/DynastyPage.jsx'), props: record},
  territory: {source: 'src/features/public/TerritoryPage.jsx', load: () => import('../features/public/TerritoryPage.jsx'), props: record},
  home: {source: 'src/features/public/HomePage.jsx', load: () => import('../features/public/HomePage.jsx'), props: () => ({prerendered: true})},
  info: {source: 'src/features/public/InfoPage.jsx', load: () => import('../features/public/InfoPage.jsx'), props: ({slug, data}) => ({tipo: slug, initialData: data})},
  englishPerson: {source: 'src/features/english/EnglishPersonPage.jsx', load: () => import('../features/english/EnglishPersonPage.jsx')},
  englishStory: {source: 'src/features/english/EnglishStoryPage.jsx', load: () => import('../features/english/EnglishStoryPage.jsx')},
  englishDynasty: {source: 'src/features/english/EnglishDynastyPage.jsx', load: () => import('../features/english/EnglishDynastyPage.jsx')},
  englishTerritory: {source: 'src/features/english/EnglishTerritoryPage.jsx', load: () => import('../features/english/EnglishTerritoryPage.jsx')},
  englishHome: {source: 'src/features/english/EnglishHomePage.jsx', load: () => import('../features/english/EnglishHomePage.jsx')},
  englishInfo: {source: 'src/features/english/EnglishInfoPage.jsx', load: () => import('../features/english/EnglishInfoPage.jsx')},
  englishChallenge: {source: 'src/features/english/EnglishChallengePage.jsx', load: () => import('../features/english/EnglishChallengePage.jsx')},
  // Both languages.
  people: {source: 'src/features/public/catalog/PeoplePage.jsx', load: () => import('../features/public/catalog/PeoplePage.jsx')},
  dynasties: {source: 'src/features/public/catalog/DynastiesPage.jsx', load: () => import('../features/public/catalog/DynastiesPage.jsx')},
  territories: {source: 'src/features/public/catalog/TerritoriesPage.jsx', load: () => import('../features/public/catalog/TerritoriesPage.jsx')},
  stories: {source: 'src/features/public/catalog/StoriesPage.jsx', load: () => import('../features/public/catalog/StoriesPage.jsx')},
  peopleIndex: {source: 'src/features/public/PeopleIndexPage.jsx', load: () => import('../features/public/PeopleIndexPage.jsx'), props: localized},
  statistics: {source: 'src/features/public/StatisticsPage.jsx', load: () => import('../features/public/StatisticsPage.jsx'), props: localized},
  dhAwards: {source: 'src/features/public/DhAwardsPage.jsx', load: () => import('../features/public/DhAwardsPage.jsx'), props: localized},
  day: {source: 'src/features/public/DayPage.jsx', load: () => import('../features/public/DayPage.jsx'), props: localized},
  event: {source: 'src/features/public/EventPage.jsx', load: () => import('../features/public/EventPage.jsx'), props: localized},
  events: {source: 'src/features/public/EventPage.jsx', load: () => import('../features/public/EventPage.jsx').then(module => ({default: module.EventsIndexPage})), props: localized},
  year: {source: 'src/features/public/YearPage.jsx', load: () => import('../features/public/YearPage.jsx'), props: localized},
  years: {source: 'src/features/public/YearPage.jsx', load: () => import('../features/public/YearPage.jsx').then(module => ({default: module.YearsIndexPage})), props: localized},
  question: {source: 'src/features/public/QuestionPage.jsx', load: () => import('../features/public/QuestionPage.jsx'), props: localized},
  disputes: {source: 'src/features/public/DisputesPage.jsx', load: () => import('../features/public/DisputesPage.jsx'), props: localized},
  questions: {source: 'src/features/public/QuestionPage.jsx', load: () => import('../features/public/QuestionPage.jsx').then(module => ({default: module.QuestionsIndexPage})), props: localized},
};

const KINDS = {persona: 'person', historia: 'story', dinastia: 'dynasty', territorio: 'territory'};
const CATALOGS = {inicio: 'home', personas: 'people', dinastias: 'dynasties', territorios: 'territories', historias: 'stories', indice: 'peopleIndex', 'index-en': 'peopleIndex'};
const ENGLISH = {home: 'englishHome', about: 'englishInfo', methodology: 'englishInfo', licences: 'englishInfo', acknowledgements: 'englishInfo', people: 'people', dynasties: 'dynasties', territories: 'territories', stories: 'stories', challenge: 'englishChallenge'};
const ENGLISH_RECORDS = {person: 'englishPerson', story: 'englishStory', dynasty: 'englishDynasty', territory: 'englishTerritory'};

// The key of a page in PAGES, from its kind and its slug.
export function pageKey({kind, slug}) {
  const key = KINDS[kind] || (kind === 'english' ? ENGLISH[slug] || ENGLISH_RECORDS[String(slug).split('-')[0]] : kind === 'catalogo' ? catalogKey(slug) : null);
  if (!key) throw new Error(`Página sin módulo: ${kind} ${slug}`);
  return key;
}

// The component of a page with its properties, once its module has arrived.
export const pageElement = (Component, page) => ({Component, props: (PAGES[pageKey(page)].props || (value => ({page: value})))(page)});

function catalogKey(slug) {
  if (Object.hasOwn(CATALOGS, slug)) return CATALOGS[slug];
  if (INFO_SLUGS.includes(slug)) return 'info';
  if (statisticsLocale(slug)) return 'statistics';
  if (dhLocale(slug)) return 'dhAwards';
  if (/^(dia|day)-\d\d-\d\d$/.test(slug)) return 'day';
  if (eventFromCatalogSlug(slug)) return 'event';
  if (Object.values(EVENT_INDEX_SLUG).includes(slug)) return 'events';
  if (yearFromCatalogSlug(slug)) return 'year';
  if (Object.values(YEAR_INDEX_SLUG).includes(slug)) return 'years';
  if (disputesSlugLocale(slug)) return 'disputes';
  if (questionFromCatalogSlug(slug)) return 'question';
  if (Object.values(QUESTION_INDEX_SLUG).includes(slug)) return 'questions';
  return null;
}
