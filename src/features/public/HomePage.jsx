import {ArrowRight, BookOpen, GraduationCap, Map as MapIcon} from 'lucide-react';
import {usePublicMeta, PublicLayout, useJson} from './publicShared.jsx';
import {HOME_META} from './publicMeta.js';
import HOME_DATA from '../../generated/home.json';
import {DiscoveryCarousel, Portrait} from './HomeDiscovery.jsx';
import StoryCover from '../stories/StoryCover.jsx';
import HomeSearch from './HomeSearch.jsx';
import OnThisDay from './OnThisDay.jsx';
import DynastyArms from '../../components/DynastyArms.jsx';
import Odometer from '../../ui/Odometer.jsx';
import {documentaryLife} from '../../domain/time/documentaryDates.js';
import {storyPeriod, storySummary, storyTitle} from '../stories/storyCatalogModel.js';
import {pickOfTheDay, storiesOfTheDay} from './dailyPick.js';
import {KNOWN_PEOPLE} from '../../content/knownPeople.js';
import {useMemo, useState} from 'react';
import '../../styles/theme.css';
import './home-discovery.css';
import './home-atlas.css';

export function HomePage({ onEnterAtlas, onOpenPanel, prerendered = false }) {
  usePublicMeta(HOME_META);

  return (
    <PublicLayout pathname="/es" prerendered={prerendered}>
      <HomeContent data={HOME_DATA} onEnterAtlas={onEnterAtlas} onOpenPanel={onOpenPanel} />
    </PublicLayout>
  );
}

// The map of Europe opens the home page; below it, the person of the day, carousels of people,
// dynasties and stories, and «Hoy en la Historia».
export {HOME_YEARS} from './homeYears.js';
import {HOME_YEARS} from './homeYears.js';
import {yearPath} from '../../content/anios/rutas.js';
const HOME_YEAR = 1500;
// 6.1.0: an 800 px copy (≈40 KB instead of ≈180 KB) for the narrow layout, where the map is 240 px high.
export {homeMapImage as mapImage} from './homeMapAssets.js';
import {homeMapImage as mapImage} from './homeMapAssets.js';
export const HOME_TITLES = {es: 'Árbol genealógico de la realeza europea', en: 'The family tree of European royalty'};

const HOME_COPY = {
  es: {
    introduction: 'Reyes, reinas, papas y nobles de 1200 a 1800: quiénes fueron sus padres, con quién se casaron y qué territorios gobernaron. Con sus biografías, el mapa político de cada año y las fuentes consultadas.',
    explore: 'Abrir el Atlas', tutorial: 'Tutorial',
    rulers: year => `Gobernaban en ${year}`,
    travel: 'Mapa de Europa en', openMap: 'Abrir el mapa de', readAbout: 'Qué pasaba en', mapOf: year => `Mapa de Europa en ${year}`,
    statsLabel: 'Contenido del Atlas', stats: ['personas', 'dinastías', 'territorios', 'historias guiadas'],
    dailyEyebrow: 'Persona del día', readBio: 'Leer su biografía', seeAtlas: 'Ver en el Atlas',
    knownTitle: 'Los personajes más conocidos', knownFamily: 'Ver su familia', knownFamilyOf: name => `Ver la familia de ${name} en el Atlas`, allPeople: 'Todas las personas',
    dynastiesTitle: 'Las grandes dinastías de Europa', allDynasties: 'Todas las dinastías', members: 'personas',
    storiesTitle: 'Historias por capítulos', allStories: 'Todas las historias', chapters: 'capítulos',
    aboutTitle: 'Qué es El Árbol de Europa',
    about: s => `Es un atlas gratuito de genealogía histórica, con mapa y fuentes. Reúne a ${s.personas} personas de ${s.dinastias} dinastías y casas nobles, y ${s.territorios} territorios de la Europa medieval y moderna. Abarca sobre todo de 1200 a 1800.`,
    usesTitle: 'Aquí puedes:',
    uses: ['Ver qué parentesco había entre dos reyes, reinas o papas.', 'Seguir a los Habsburgo, los Borbones, los Trastámara u otra dinastía, de padres a hijos.', 'Saber quién gobernaba un territorio en un año concreto.', 'Leer biografías con sus fechas, matrimonios, hijos y fuentes.'],
    aboutLink: 'Más sobre el proyecto', aboutHref: '/es/proyecto',
  },
  en: {
    introduction: 'Kings, queens, popes and nobles from 1200 to 1800: who their parents were, whom they married and which lands they ruled. With their biographies, a political map for every year and the sources consulted.',
    explore: 'Open the Atlas', tutorial: 'Tutorial',
    rulers: year => `Ruling in ${year}`,
    travel: 'Map of Europe in', openMap: 'Open the map of', readAbout: 'What happened in', mapOf: year => `Map of Europe in ${year}`,
    statsLabel: 'What the Atlas holds', stats: ['people', 'dynasties', 'territories', 'guided stories'],
    dailyEyebrow: 'Person of the day', readBio: 'Read the biography', seeAtlas: 'See in the Atlas',
    knownTitle: 'The best-known figures', knownFamily: 'See the family', knownFamilyOf: name => `See the family of ${name} in the Atlas`, allPeople: 'All people',
    dynastiesTitle: 'The great dynasties of Europe', allDynasties: 'All dynasties', members: 'people',
    storiesTitle: 'Stories in chapters', allStories: 'All stories', chapters: 'chapters',
    aboutTitle: 'What is The Tree of Europe?',
    about: s => `A free atlas of historical genealogy, with maps and sources. It covers ${s.personas} people from ${s.dinastias} royal and noble houses, and ${s.territorios} territories of medieval and early modern Europe, mostly between 1200 and 1800.`,
    usesTitle: 'Here you can:',
    uses: ['See how two kings, queens or popes were related.', 'Follow the Habsburgs, the Bourbons, the Plantagenets or another dynasty from parents to children.', 'Find out who ruled a territory in a given year.', 'Read biographies with dates, marriages, children and sources.'],
    aboutLink: 'About the project', aboutHref: '/en/about',
  },
};

function SectionHead({title, href, link}) {
  return <div className="home-discovery-heading"><h2>{title}</h2><a className="home-text-link" href={href}>{link} <ArrowRight size={14}/></a></div>;
}

function DailyPerson({locale}) {
  const en = locale === 'en', copy = HOME_COPY[en ? 'en' : 'es'];
  // Chosen in the browser from the date, so the static page does not depend on
  // the day it was built; the space is reserved while the pool loads.
  const {data, error} = useJson('/catalogos/recomendaciones.json');
  const person = pickOfTheDay(data?.items);
  if (error) return null;
  // 7.9.0: a skeleton with the shape of the finished section (portrait, name,
  // dates, text and buttons), so nothing grows when the person arrives.
  if (!person) return <section className="home-daily home-daily-loading public-section" aria-busy="true" aria-label={copy.dailyEyebrow}>
    <span className="home-daily-art home-sk" aria-hidden="true"/>
    <div className="home-daily-copy" aria-hidden="true">
      <span className="home-eyebrow">{copy.dailyEyebrow}</span>
      <span className="home-sk home-sk-title"/>
      <span className="home-sk home-sk-meta"/>
      <span className="home-sk-lines"><i className="home-sk"/><i className="home-sk"/><i className="home-sk"/><i className="home-sk"/></span>
      <span className="home-daily-actions"><span className="public-primary">{copy.readBio} <ArrowRight size={16}/></span><span className="public-secondary"><MapIcon size={16}/> {copy.seeAtlas}</span></span>
    </div>
  </section>;
  const text = en ? person.en : person.es;
  const dates = documentaryLife(person,locale).replace(/^\?\s*–\s*\?$/, '');
  return <section className="home-daily public-section" aria-label={copy.dailyEyebrow}>
    <a className="home-daily-art" href={text.path} tabIndex={-1} aria-hidden="true"><Portrait id={person.id} name={text?.nombre || person.nombre} locale={locale} sizes="(max-width: 760px) 100vw, 360px"/></a>
    <div className="home-daily-copy">
      <span className="home-eyebrow">{copy.dailyEyebrow}</span>
      <h2><a href={text.path}>{text.nombre}</a></h2>
      <p className="home-daily-meta">{[dates, text.titulo, text.casa].filter(Boolean).join(' · ')}</p>
      <p className="home-daily-text">{text.texto}</p>
      <div className="home-daily-actions">
        <a className="public-primary" href={text.path}>{copy.readBio} <ArrowRight size={16}/></a>
        <a className="public-secondary" href={`${text.path}?atlas=1`}><MapIcon size={16}/> {copy.seeAtlas}</a>
      </div>
    </div>
  </section>;
}

const CARD_SIZES = '(max-width: 650px) 46vw, (max-width: 950px) 30vw, 220px';

// The best-known people, each with a line that leads into the family.
function KnownPeople({people, locale}) {
  const en = locale === 'en', copy = HOME_COPY[en ? 'en' : 'es'];
  const known = useMemo(() => {
    const byId = new Map(people.map(person => [person.id, person]));
    return KNOWN_PEOPLE.filter(({id}) => byId.has(id)).map(({id, es, en: english}) => ({...byId.get(id), line: en ? english : es}));
  }, [people, en]);
  if (!known.length) return null;
  const card = person => {
    const path = person.path || `/es/persona/${encodeURIComponent(person.slug)}`;
    return <div className="home-card">
      <a className="home-card-main" href={path}>
        <span className="home-card-art"><Portrait id={person.id} name={person.nombre} locale={locale} sizes={CARD_SIZES}/></span>
        <h3>{person.nombre}</h3>
      </a>
      <p>{person.line}</p>
      <a className="home-text-link" href={`/${locale}?atlas=1&familia=${person.id}`} aria-label={copy.knownFamilyOf(person.nombre)}>{copy.knownFamily} <ArrowRight size={14}/></a>
    </div>;
  };
  return <section className="home-discovery public-section">
    <SectionHead title={copy.knownTitle} href={en ? '/en/people' : '/es/personas'} link={copy.allPeople}/>
    <DiscoveryCarousel items={known} renderItem={card} label={copy.knownTitle} locale={locale}/>
  </section>;
}

// The sovereigns of the chosen year, under the years and off the map.
function Rulers({rulers, year, locale}) {
  const en = locale === 'en', people = (en ? rulers?.people : rulers?.personas) || [];
  if (!people.length) return null;
  const title = HOME_COPY[en ? 'en' : 'es'].rulers(year);
  return <div className="home-atlas-rulers" role="group" aria-label={title}>
    <span className="home-atlas-label">{title}</span>
    <ul>{people.map(r => <li key={r.id}><a href={r.path || `/es/persona/${r.slug}`}><Portrait id={r.id} name={r.nombre} locale={locale} className="home-atlas-ruler-portrait" sizes="48px"/><span><strong>{r.nombre}</strong><small>{en ? r.territory : r.territorio}, {en ? r.from : r.desde}–{en ? r.to : r.hasta}</small></span></a></li>)}</ul>
  </div>;
}

// Twelve stories a day. The static page carries the first ones of the index; the browser puts those of the
// day in their place, like the person of the day, so the page does not depend on the day it was built.
function Stories({initial, locale}) {
  const en = locale === 'en', copy = HOME_COPY[en ? 'en' : 'es'];
  const {data} = useJson('/catalogos/historias-del-dia.json');
  const stories = useMemo(() => {
    const today = storiesOfTheDay(data?.[en ? 'en' : 'es']);
    return today.length ? today : initial;
  }, [data, en, initial]);
  if (!stories.length) return null;
  const storyCard = story => <div className="home-card">
    <a className="home-card-main" href={story.path || `/es/historia/${encodeURIComponent(story.slug)}`}>
      <span className="home-card-art"><StoryCover cover={story.portada} sizes={CARD_SIZES}/></span>
      <h3>{storyTitle(story)}</h3>
    </a>
    <p>{storySummary(story)}</p>
    <small>{storyPeriod(story)} · {story.pasos} {copy.chapters}</small>
  </div>;
  return <section className="home-discovery public-section">
    <SectionHead title={copy.storiesTitle} href={en ? '/en/stories' : '/es/historias'} link={copy.allStories}/>
    <DiscoveryCarousel items={stories} renderItem={storyCard} label={copy.storiesTitle} locale={locale}/>
  </section>;
}

// Both editions share this layout; only the copy and the records differ.
export function HomeContent({ data = HOME_DATA, locale = "es", onEnterAtlas, prerendered = false }) {
  // 6.0.11: the time line previews each year's map here; the button opens the Atlas.
  const [year, setYear] = useState(HOME_YEAR);
  const en = locale === "en";
  const copy = HOME_COPY[en ? "en" : "es"];
  const base = en ? '/en' : '/es';
  const stats = data?.stats || HOME_DATA.stats || {};
  const rulers = (en ? data?.rulersByYear?.[year] : data?.gobernantesPorAnio?.[year]) || (year === HOME_YEAR ? (en ? data?.rulersOfYear : data?.gobernantesAnio) : null);
  const warm = y => { if (typeof Image === 'function') new Image().src = mapImage(y, document.documentElement.dataset.eadeTheme === 'dark', typeof matchMedia === 'function' && matchMedia('(max-width: 980px)').matches); };
  const people = (en ? data?.people : data?.personasDestacadas) || [];
  const dynasties = (en ? data?.dynasties : data?.dinastiasCarrusel) || [];
  const stories = (en ? data?.stories : data?.historiasCarrusel || data?.historiasDestacadas) || [];
  const atlasYear = y => `${base}?atlas=1&anio=${y}&panel=europa`;
  const enterAtlas = event => {
    if (typeof onEnterAtlas !== "function" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onEnterAtlas(null);
  };
  const dynastyCard = dynasty => <a className="home-feature-card home-feature-dynasty" href={dynasty.path || `/es/dinastia/${encodeURIComponent(dynasty.slug)}`}>
    <div className="home-feature-art home-dynasty-art"><DynastyArms dinastia={dynasty.key || dynasty.nombre} size={124} locale={locale}/></div>
    <div className="home-feature-copy"><span>{dynasty.total} {copy.members}</span><h3>{dynasty.nombre}</h3><p>{en ? dynasty.description : dynasty.resumen}</p></div>
  </a>;

  return (
      <main className="public-main public-home home-atlas">
        <section className="home-atlas-hero">
          <div className="home-atlas-map" role="img" aria-label={copy.mapOf(year)} style={{'--home-map-light': `url(${mapImage(year, false)})`, '--home-map-dark': `url(${mapImage(year, true)})`, '--home-map-light-small': `url(${mapImage(year, false, true)})`, '--home-map-dark-small': `url(${mapImage(year, true, true)})`}}><span className="home-atlas-map-year" aria-hidden="true">{year}</span></div>
          <div className="home-atlas-copy">
            <h1>{HOME_TITLES[en ? 'en' : 'es']}</h1>
            <p>{copy.introduction}</p>
            <HomeSearch locale={locale}/>
            <div className="public-hero-actions">
              <a className="public-primary" href={`${base}?atlas=1`} onClick={enterAtlas}>{copy.explore} <ArrowRight size={16} /></a>
              <a className="public-secondary" href={`${base}?atlas=1&tutorial=1`}><GraduationCap size={16} /> {copy.tutorial}</a>
            </div>
          </div>
          <div className="home-atlas-panel">
            <nav className="home-atlas-years" aria-label={copy.travel}>
              <span className="home-atlas-label">{copy.travel}</span>
              <div>{HOME_YEARS.map(y => <button key={y} type="button" aria-pressed={y === year} aria-label={copy.mapOf(y)} onClick={() => setYear(y)} onPointerEnter={() => warm(y)} onFocus={() => warm(y)}>{y}</button>)}</div>
              <a className="home-atlas-open" href={atlasYear(year)}>{copy.openMap} <span className="home-atlas-open-year">{year}</span> <ArrowRight size={15}/></a>
              <a className="home-atlas-open home-atlas-year-page" href={yearPath(year, en ? 'en' : 'es')}>{copy.readAbout} <span className="home-atlas-open-year">{year}</span> <ArrowRight size={15}/></a>
            </nav>
            <Rulers rulers={rulers} year={year} locale={locale}/>
          </div>
        </section>

        <div className="public-hero-stats home-atlas-stats" aria-label={copy.statsLabel}>
          {["personas", "dinastias", "territorios", "historias"].map((key, index) => <span key={key}><strong><Odometer value={stats[key]} locale={locale}/></strong>{copy.stats[index]}</span>)}
        </div>

        <DailyPerson locale={locale}/>

        <KnownPeople people={people} locale={locale}/>

        {!!dynasties.length && <section className="home-discovery public-section">
          <SectionHead title={copy.dynastiesTitle} href={en ? '/en/dynasties' : '/es/dinastias'} link={copy.allDynasties}/>
          <DiscoveryCarousel items={dynasties.map(d => ({...d, id: d.slug || d.path}))} renderItem={dynastyCard} label={copy.dynastiesTitle} locale={locale}/>
        </section>}

        <Stories initial={stories} locale={locale}/>

        <OnThisDay locale={locale}/>

        {/* 7.19.0: a plain summary, in the words people search with, for readers and answer engines. */}
        <section className="public-about-strip public-section home-about">
          <div>
            <h2>{copy.aboutTitle}</h2>
            <p>{copy.about(Object.fromEntries(['personas', 'dinastias', 'territorios'].map(key => [key, Number(stats[key] || 0).toLocaleString(en ? 'en-GB' : 'es-ES')])))}</p>
            <p>{copy.usesTitle}</p>
            <ul>{copy.uses.map(use => <li key={use}>{use}</li>)}</ul>
            <a className="home-text-link" href={copy.aboutHref}>{copy.aboutLink} <ArrowRight size={14}/></a>
          </div>
        </section>
      </main>
  );
}
