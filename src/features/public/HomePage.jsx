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
import {KNOWN_PEOPLE, KNOWN_IDS} from '../../content/knownPeople.js';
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

// 6.0.10: the map of Europe opens the home page; below it, a person of the day
// and carousels of people, dynasties and stories.
export {HOME_YEARS} from './homeYears.js';
import {HOME_YEARS} from './homeYears.js';
import {yearPath} from '../../content/anios/rutas.js';
const HOME_YEAR = 1500;
// 6.1.0: an 800 px copy (≈40 KB instead of ≈180 KB) for the narrow layout, where the map is 240 px high.
export {homeMapImage as mapImage} from './homeMapAssets.js';
import {homeMapImage as mapImage} from './homeMapAssets.js';
export const HOME_TITLES = {es: 'Seis siglos de Europa, familia a familia', en: 'Six centuries of Europe, family by family'};

const HOME_COPY = {
  es: {
    eyebrow: 'Genealogía · política · territorio · 1200–1800',
    introduction: 'Un árbol genealógico interactivo de la realeza y la nobleza europeas: sigue los parentescos entre las casas que gobernaron, mira el mapa político de cada año y lee la vida de quienes las formaron, de 1200 a 1800.',
    explore: 'Explorar el atlas', tutorial: 'Tutorial',
    rulers: (year, total) => [`Gobernaban en ${year}`, `${total} soberanos`], allRulers: 'Ver Europa en',
    travel: 'Viaja en el tiempo', readAbout: 'Lee sobre Europa en', mapOf: year => `Mapa de Europa en ${year}`,
    statsLabel: 'Resumen del proyecto', stats: ['personas', 'dinastías', 'territorios', 'historias guiadas'],
    dailyEyebrow: 'Persona del día', readBio: 'Leer su biografía', seeAtlas: 'Verla en el atlas',
    knownEyebrow: 'Para empezar', knownTitle: 'Empieza por un nombre que te suene', knownFamily: 'Ver su familia', knownFamilyOf: name => `Ver la familia de ${name} en el atlas`,
    peopleEyebrow: 'Personas', peopleTitle: 'Figuras de seis siglos', allPeople: 'Todas las personas',
    dynastiesEyebrow: 'Dinastías', dynastiesTitle: 'Las casas que se repartieron Europa', allDynasties: 'Todas las dinastías', members: 'personas',
    storiesEyebrow: 'Historias', storiesTitle: 'Recorridos guiados', allStories: 'Todas las historias', chapters: 'capítulos',
    aboutEyebrow: 'Qué es', aboutTitle: 'Un árbol genealógico de la realeza europea, con mapa y fuentes',
    about: s => `El Árbol de Europa es un atlas gratuito de genealogía histórica: reúne ${s.personas} personas, ${s.dinastias} dinastías y casas nobles y ${s.territorios} territorios de la Europa medieval y moderna, con sus parentescos, matrimonios, reinados y fuentes. El periodo principal es 1200–1800. Se recorre por personas, dinastías, territorios, acontecimientos e historias, además del atlas interactivo y el mapa de Europa por años.`,
    uses: ['Ver cómo estaban emparentados dos reyes, reinas o papas.', 'Seguir una dinastía, como los Habsburgo, los Borbones o los Trastámara, generación a generación.', 'Saber quién gobernaba cada territorio de Europa en un año concreto.', 'Leer biografías con fechas, matrimonios, hijos y las fuentes que los documentan.'],
    aboutLink: 'Más sobre el proyecto', aboutHref: '/es/proyecto',
  },
  en: {
    eyebrow: 'Genealogy · politics · territory · 1200–1800',
    introduction: 'An interactive family tree of European royalty and nobility: follow the kinship between the ruling houses, see the political map of each year and read the lives of the people behind them, from 1200 to 1800.',
    explore: 'Explore the Atlas', tutorial: 'Tutorial',
    rulers: (year, total) => [`Ruling in ${year}`, `${total} sovereigns`], allRulers: 'See Europe in',
    travel: 'Travel in time', readAbout: 'Read about Europe in', mapOf: year => `Map of Europe in ${year}`,
    statsLabel: 'The complete Atlas', stats: ['people', 'dynasties', 'territories', 'guided stories'],
    dailyEyebrow: 'Person of the day', readBio: 'Read the biography', seeAtlas: 'See them in the Atlas',
    knownEyebrow: 'Where to start', knownTitle: 'Start with a name you know', knownFamily: 'See the family', knownFamilyOf: name => `See the family of ${name} in the Atlas`,
    peopleEyebrow: 'People', peopleTitle: 'Figures from six centuries', allPeople: 'All people',
    dynastiesEyebrow: 'Dynasties', dynastiesTitle: 'The houses that divided Europe', allDynasties: 'All dynasties', members: 'people',
    storiesEyebrow: 'Stories', storiesTitle: 'Guided journeys', allStories: 'All stories', chapters: 'chapters',
    aboutEyebrow: 'What it is', aboutTitle: 'A family tree of European royalty, with maps and sources',
    about: s => `The Tree of Europe is a free historical genealogy atlas: ${s.personas} people, ${s.dinastias} royal and noble houses and ${s.territorios} territories of medieval and early modern Europe, with their kinship, marriages, reigns and sources. The main period covered is 1200–1800. Browse it by people, dynasties, territories, events and stories, or through the interactive atlas and the map of Europe year by year.`,
    uses: ['See how two kings, queens or popes were related.', 'Follow a dynasty, such as the Habsburgs, the Bourbons or the Plantagenets, generation by generation.', 'Find out who ruled each European territory in a given year.', 'Read biographies with dates, marriages, children and the sources behind them.'],
    aboutLink: 'About the project', aboutHref: '/en/about',
  },
};

function SectionHead({eyebrow, title, href, link}) {
  return <div className="home-discovery-heading"><div><span className="home-eyebrow">{eyebrow}</span><h2>{title}</h2></div><a className="home-text-link" href={href}>{link} <ArrowRight size={14}/></a></div>;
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
      <span className="home-daily-actions"><i className="home-sk home-sk-button"/><i className="home-sk home-sk-button"/></span>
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

// Six well-known people right under the opening, each with a line that leads into the family.
function KnownPeople({people, locale}) {
  const en = locale === 'en', copy = HOME_COPY[en ? 'en' : 'es'];
  const byId = new Map(people.map(person => [person.id, person]));
  const known = KNOWN_PEOPLE.filter(person => byId.has(person.id));
  if (!known.length) return null;
  return <section className="home-known public-section" aria-labelledby="home-known-title">
    <div className="home-discovery-heading"><div><span className="home-eyebrow">{copy.knownEyebrow}</span><h2 id="home-known-title">{copy.knownTitle}</h2></div></div>
    <ul>{known.map(({id, es, en: english}) => {
      const person = byId.get(id), path = person.path || `/es/persona/${encodeURIComponent(person.slug)}`;
      return <li key={id}>
        <a className="home-known-art" href={path} tabIndex={-1} aria-hidden="true"><Portrait id={id} name={person.nombre} locale={locale} sizes="(max-width: 650px) 96px, (max-width: 1100px) 30vw, 190px"/></a>
        <div className="home-known-copy">
          <h3><a href={path}>{person.nombre}</a></h3>
          <p>{en ? english : es}</p>
          <a className="home-text-link" href={`/${locale}?atlas=1&familia=${id}`} aria-label={copy.knownFamilyOf(person.nombre)}>{copy.knownFamily} <ArrowRight size={14}/></a>
        </div>
      </li>;
    })}</ul>
  </section>;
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
  const storyCard = story => <a className="home-feature-card home-feature-story" href={story.path || `/es/historia/${encodeURIComponent(story.slug)}`}>
    <div className="home-feature-art"><StoryCover cover={story.portada} sizes="(max-width: 650px) 76vw, 300px"/><span className="home-story-chapters"><BookOpen size={14}/>{story.pasos} {copy.chapters}</span><span className="home-feature-arrow"><ArrowRight size={19}/></span></div>
    <div className="home-feature-copy"><span>{storyPeriod(story)}</span><h3>{storyTitle(story)}</h3><p>{storySummary(story)}</p></div>
  </a>;
  return <section className="home-discovery public-section">
    <SectionHead eyebrow={copy.storiesEyebrow} title={copy.storiesTitle} href={en ? '/en/stories' : '/es/historias'} link={copy.allStories}/>
    <DiscoveryCarousel items={stories} renderItem={storyCard} label={copy.storiesTitle} locale={locale} hint={en ? 'Find a thread. Follow the story.' : 'Encuentra un hilo. Sigue la historia.'}/>
  </section>;
}

// Both editions share this layout; only the copy and the records differ.
export function HomeContent({ data = HOME_DATA, locale = "es", title, onEnterAtlas, prerendered = false }) {
  // 6.0.11: the time line previews each year's map here; the button opens the Atlas.
  const [year, setYear] = useState(HOME_YEAR);
  const en = locale === "en";
  const copy = HOME_COPY[en ? "en" : "es"];
  const base = en ? '/en' : '/es';
  const stats = data?.stats || HOME_DATA.stats || {};
  const rulers = (en ? data?.rulersByYear?.[year] : data?.gobernantesPorAnio?.[year]) || (year === HOME_YEAR ? (en ? data?.rulersOfYear : data?.gobernantesAnio) : null);
  const warm = y => { if (typeof Image === 'function') new Image().src = mapImage(y, document.documentElement.dataset.eadeTheme === 'dark', typeof matchMedia === 'function' && matchMedia('(max-width: 980px)').matches); };
  const people = (en ? data?.people : data?.personasDestacadas) || [];
  // The six names above the person of the day are not repeated in the carousel.
  const morePeople = people.filter(person => !KNOWN_IDS.includes(person.id));
  const dynasties = (en ? data?.dynasties : data?.dinastiasCarrusel) || [];
  const stories = (en ? data?.stories : data?.historiasCarrusel || data?.historiasDestacadas) || [];
  const atlasYear = y => `${base}?atlas=1&anio=${y}&panel=europa`;
  const enterAtlas = event => {
    if (typeof onEnterAtlas !== "function" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onEnterAtlas(null);
  };
  const [rulersEyebrow, rulersTitle] = copy.rulers(year, rulers?.total || 0);

  const personCard = (person, index) => <a className="home-feature-card home-feature-person" href={person.path || `/es/persona/${encodeURIComponent(person.slug)}`}>
    <div className="home-feature-art"><Portrait id={person.id} name={person.nombre} locale={locale}/><span className="home-feature-index">{String(index + 1).padStart(2, '0')}</span><span className="home-feature-arrow"><ArrowRight size={19}/></span></div>
    <div className="home-feature-copy"><span>{en ? person.role || 'Historical profile' : (person.dinastia && person.dinastia !== 'Sin casa identificada' ? person.dinastia : person.titulo)}</span><h3>{person.nombre}</h3><p>{documentaryLife(person,locale)}</p></div>
  </a>;
  const dynastyCard = dynasty => <a className="home-feature-card home-feature-dynasty" href={dynasty.path || `/es/dinastia/${encodeURIComponent(dynasty.slug)}`}>
    <div className="home-feature-art home-dynasty-art"><DynastyArms dinastia={dynasty.key || dynasty.nombre} size={132} locale={locale}/><span className="home-feature-arrow"><ArrowRight size={19}/></span></div>
    <div className="home-feature-copy"><span>{dynasty.total} {copy.members}</span><h3>{dynasty.nombre}</h3><p>{en ? dynasty.description : dynasty.resumen}</p></div>
  </a>;

  return (
      <main className="public-main public-home home-atlas">
        <section className="home-atlas-hero">
          <div className="home-atlas-map" role="img" aria-label={copy.mapOf(year)} style={{'--home-map-light': `url(${mapImage(year, false)})`, '--home-map-dark': `url(${mapImage(year, true)})`, '--home-map-light-small': `url(${mapImage(year, false, true)})`, '--home-map-dark-small': `url(${mapImage(year, true, true)})`}}><span className="home-atlas-map-year" aria-hidden="true">{year}</span></div>
          <div className="home-atlas-copy">
            <div className="home-eyebrow">{copy.eyebrow}</div>
            <h1>{title || HOME_TITLES[en ? 'en' : 'es']}</h1>
            <p>{copy.introduction}</p>
            <HomeSearch locale={locale}/>
            <div className="public-hero-actions">
              <a className="public-primary" href={`${base}?atlas=1`} onClick={enterAtlas}>{copy.explore} <ArrowRight size={16} /></a>
              <a className="public-secondary" href={`${base}?atlas=1&tutorial=1`}><GraduationCap size={16} /> {copy.tutorial}</a>
            </div>
          </div>
          {!!rulers?.people?.length || !!rulers?.personas?.length ? <aside className="home-atlas-rulers" aria-label={rulersEyebrow}>
            <span className="home-eyebrow">{rulersEyebrow}</span>
            <h2>{rulersTitle}</h2>
            <ul>{(en ? rulers.people : rulers.personas).map(r => <li key={r.id}><a href={r.path || `/es/persona/${r.slug}`}><Portrait id={r.id} name={r.nombre} locale={locale} className="home-atlas-ruler-portrait" sizes="48px"/><span><strong>{r.nombre}</strong><small>{en ? r.territory : r.territorio} · {en ? r.from : r.desde}–{en ? r.to : r.hasta}</small></span></a></li>)}</ul>
          </aside> : null}
          <nav className="home-atlas-years" aria-label={copy.travel}>
            <span className="home-eyebrow">{copy.travel}</span>
            <div>{HOME_YEARS.map(y => <button key={y} type="button" aria-pressed={y === year} aria-label={copy.mapOf(y)} onClick={() => setYear(y)} onPointerEnter={() => warm(y)} onFocus={() => warm(y)}>{y}</button>)}</div>
            <a className="home-atlas-open" href={atlasYear(year)}>{copy.allRulers} <span className="home-atlas-open-year">{year}</span> <ArrowRight size={15}/></a>
            <a className="home-atlas-open home-atlas-year-page" href={yearPath(year, en ? 'en' : 'es')}>{copy.readAbout} <span className="home-atlas-open-year">{year}</span> <ArrowRight size={15}/></a>
          </nav>
        </section>

        <div className="public-hero-stats home-atlas-stats" aria-label={copy.statsLabel}>
          {["personas", "dinastias", "territorios", "historias"].map((key, index) => <span key={key}><strong><Odometer value={stats[key]} locale={locale}/></strong>{copy.stats[index]}</span>)}
        </div>

        <KnownPeople people={people} locale={locale}/>

        <DailyPerson locale={locale}/>

        <OnThisDay locale={locale}/>

        {!!morePeople.length && <section className="home-discovery public-section">
          <SectionHead eyebrow={copy.peopleEyebrow} title={copy.peopleTitle} href={en ? '/en/people' : '/es/personas'} link={copy.allPeople}/>
          <DiscoveryCarousel items={morePeople} renderItem={personCard} label={copy.peopleTitle} locale={locale}/>
        </section>}
        {!!dynasties.length && <section className="home-discovery public-section">
          <SectionHead eyebrow={copy.dynastiesEyebrow} title={copy.dynastiesTitle} href={en ? '/en/dynasties' : '/es/dinastias'} link={copy.allDynasties}/>
          <DiscoveryCarousel items={dynasties.map(d => ({...d, id: d.slug || d.path}))} renderItem={dynastyCard} label={copy.dynastiesTitle} locale={locale} hint={en ? 'Follow a house through the centuries.' : 'Sigue una casa a lo largo de los siglos.'}/>
        </section>}
        <Stories initial={stories} locale={locale}/>
        {/* 7.19.0: a plain summary, in the words people search with, for readers and answer engines. */}
        <section className="public-about-strip public-section home-about">
          <div>
            <span className="home-eyebrow">{copy.aboutEyebrow}</span>
            <h2>{copy.aboutTitle}</h2>
            <p>{copy.about(Object.fromEntries(['personas', 'dinastias', 'territorios'].map(key => [key, Number(stats[key] || 0).toLocaleString(en ? 'en-GB' : 'es-ES')])))}</p>
            <ul>{copy.uses.map(use => <li key={use}>{use}</li>)}</ul>
          </div>
          <a className="home-text-link" href={copy.aboutHref}>{copy.aboutLink} <ArrowRight size={14}/></a>
        </section>
      </main>
  );
}
