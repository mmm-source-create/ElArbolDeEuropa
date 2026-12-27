import {ArrowRight, GraduationCap} from 'lucide-react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {usePublicMeta, PublicLayout, useJson} from './publicShared.jsx';
import {HOME_META} from './publicMeta.js';
import HOME_DATA from '../../generated/home.json';
import Portrait from './Portrait.jsx';
import StoryCover from '../stories/StoryCover.jsx';
import HomeSearch from './HomeSearch.jsx';
import OnThisDay from './OnThisDay.jsx';
import KingdomChart from './KingdomChart.jsx';
import DynastyArms from '../../components/DynastyArms.jsx';
import Odometer from '../../ui/Odometer.jsx';
import {storyPeriod, storyTitle} from '../stories/storyCatalogModel.js';
import {storiesOfTheDay} from './dailyPick.js';
import {HOME_YEARS, HOME_YEAR} from './homeYears.js';
import {homeMapImage as mapImage} from './homeMapAssets.js';
import {yearPath} from '../../content/anios/rutas.js';
import '../../styles/theme.css';
import './home-atlas.css';

export function HomePage({ onEnterAtlas, onOpenPanel, prerendered = false }) {
  usePublicMeta(HOME_META);

  return (
    <PublicLayout pathname="/es" prerendered={prerendered}>
      <HomeContent data={HOME_DATA} onEnterAtlas={onEnterAtlas} onOpenPanel={onOpenPanel} />
    </PublicLayout>
  );
}

export const HOME_TITLES = {es: 'Árbol genealógico de la realeza europea', en: 'The family tree of European royalty'};

const HOME_COPY = {
  es: {
    introduction: 'Reyes, reinas, papas y nobles de 1200 a 1800: quiénes fueron sus padres, con quién se casaron y qué territorios gobernaron.',
    known: 'Los más conocidos:', explore: 'Abrir el Atlas', tutorial: 'Tutorial',
    reigning: 'Reinaban en', chooseYear: 'Elegir el año', openMap: 'Abrir el mapa de', readAbout: 'Qué pasaba en', mapOf: year => `Mapa de Europa en ${year}`,
    dynastiesTitle: 'Las grandes dinastías de Europa', allDynasties: total => `Ver las ${total} dinastías`, members: 'personas',
    lineTitle: 'De Isabel la Católica a María Antonieta', lineLink: 'Ver el parentesco entre otras dos personas', parent: {mother: 'madre de', father: 'padre de'},
    storiesTitle: 'Historias por capítulos', allStories: total => `Ver las ${total} historias`, chapters: 'capítulos',
    aboutTitle: 'Qué es El Árbol de Europa',
    about: 'Es un atlas gratuito de genealogía histórica, con mapa y fuentes. Reúne personas, dinastías y territorios de la Europa medieval y moderna, sobre todo de 1200 a 1800.',
    usesTitle: 'Aquí puedes:',
    uses: ['Ver qué parentesco había entre dos reyes, reinas o papas.', 'Seguir a los Habsburgo, los Borbones, los Trastámara u otra dinastía, de padres a hijos.', 'Saber quién gobernaba un territorio en un año concreto.', 'Leer biografías con sus fechas, matrimonios, hijos y fuentes.'],
    stats: ['personas', 'dinastías', 'territorios', 'historias'],
    aboutLink: 'Más sobre el proyecto', aboutHref: '/es/proyecto',
  },
  en: {
    introduction: 'Kings, queens, popes and nobles from 1200 to 1800: who their parents were, whom they married and which lands they ruled.',
    known: 'Best known:', explore: 'Open the Atlas', tutorial: 'Tutorial',
    reigning: 'Reigning in', chooseYear: 'Choose the year', openMap: 'Open the map of', readAbout: 'What happened in', mapOf: year => `Map of Europe in ${year}`,
    dynastiesTitle: 'The great dynasties of Europe', allDynasties: total => `See all ${total} dynasties`, members: 'people',
    lineTitle: 'From Isabella of Castile to Marie Antoinette', lineLink: 'See how two other people were related', parent: {mother: 'mother of', father: 'father of'},
    storiesTitle: 'Stories in chapters', allStories: total => `See all ${total} stories`, chapters: 'chapters',
    aboutTitle: 'What is The Tree of Europe?',
    about: 'A free atlas of historical genealogy, with maps and sources. It covers the people, dynasties and territories of medieval and early modern Europe, mostly between 1200 and 1800.',
    usesTitle: 'Here you can:',
    uses: ['See how two kings, queens or popes were related.', 'Follow the Habsburgs, the Bourbons, the Plantagenets or another dynasty from parents to children.', 'Find out who ruled a territory in a given year.', 'Read biographies with dates, marriages, children and sources.'],
    stats: ['people', 'dynasties', 'territories', 'stories'],
    aboutLink: 'About the project', aboutHref: '/en/about',
  },
};

// The faces of the line, closer than in the full portraits: left, top and width, as fractions of the picture.
const FACES = {
  ISAB1CAST: [0.19, 0.0842, 0.52],
  JUANA1CAST: [0.0711, 0.0842, 0.658],
  CARLOS5: [0.1, 0.02, 0.8],
  FEL2ESP: [0.292, 0.0658, 0.396],
  FEL3ESP: [0.368, 0.0671, 0.265],
  ANAAUSTRIAFRA: [0.335, 0.0621, 0.37],
  FELIPE1ORLEANS: [0.275, 0.0738, 0.34],
  ISABELCARLOTAORL: [0.305, 0.0634, 0.392],
  FRAN1HRE: [0.305, 0.0838, 0.33],
  MARIAANTONIETA: [0.18, 0, 0.5],
};
const PORTRAIT_SIZES = '124px';
const STORIES_SHOWN = 5;

function SectionHead({title, href, link}) {
  return <div className="home-head"><h2>{title}</h2><a className="home-link" href={href}>{link}</a></div>;
}

// The chosen year: its sovereigns, the button of its map and the page that tells it.
function YearPanel({year, onYear, sovereigns, copy, locale}) {
  // On a phone the years scroll sideways: the chosen one starts in sight.
  const strip = useRef(null);
  useEffect(() => {
    const node = strip.current, button = node?.querySelector('[aria-pressed="true"]');
    if (button) node.scrollLeft = button.offsetLeft - (node.clientWidth - button.offsetWidth) / 2;
  }, []);
  const warm = y => { if (typeof Image === 'function') new Image().src = mapImage(y, document.documentElement.dataset.eadeTheme === 'dark', typeof matchMedia === 'function' && matchMedia('(max-width: 980px)').matches); };
  return <div className="home-atlas-panel">
    <div className="home-panel-head">
      <h2>{copy.reigning} <span className="home-year">{year}</span></h2>
      <div className="home-atlas-years" ref={strip} role="group" aria-label={copy.chooseYear}>
        <div>{HOME_YEARS.map(y => <button key={y} type="button" aria-pressed={y === year} aria-label={copy.mapOf(y)} onClick={() => onYear(y)} onPointerEnter={() => warm(y)} onFocus={() => warm(y)}>{y}</button>)}</div>
      </div>
      <div className="home-panel-actions">
        <a className="home-atlas-open" href={`/${locale}?atlas=1&anio=${year}&panel=europa`}><span>{copy.openMap} <span className="home-atlas-open-year">{year}</span></span> <ArrowRight size={16}/></a>
        <a className="home-atlas-open" href={yearPath(year, locale)}><span>{copy.readAbout} <span className="home-atlas-open-year">{year}</span></span> <ArrowRight size={16}/></a>
      </div>
    </div>
    <ul className="home-row">{sovereigns.map(person => <li key={person.id}>
      <a className="home-tile" href={person.path} title={person.fullName}>
        <Portrait id={person.id} name={person.fullName} locale={locale} className="home-photo" sizes={PORTRAIT_SIZES}/>
        <strong>{person.name}</strong><small>{person.territory}<br/>{person.from}–{person.to}</small>
      </a>
    </li>)}</ul>
  </div>;
}

function Dynasties({dynasties, history, total, year, copy, locale}) {
  return <section className="home-section home-band">
    <SectionHead title={copy.dynastiesTitle} href={locale === 'en' ? '/en/dynasties' : '/es/dinastias'} link={copy.allDynasties(total)}/>
    {history?.kingdoms && <KingdomChart kingdoms={history.kingdoms} year={year} locale={locale}/>}
    <ul className="home-row home-arms">{dynasties.map(dynasty => <li key={dynasty.key}>
      <a className="home-tile" href={dynasty.path}>
        <DynastyArms dinastia={dynasty.key} size={96} locale={locale}/>
        <strong>{dynasty.nombre}</strong><small>{dynasty.total} {copy.members}</small>
      </a>
    </li>)}</ul>
  </section>;
}

// Ten generations from parent to child, joined by a line.
function FamilyLine({people, copy, locale}) {
  if (!people?.length) return null;
  return <section className="home-section">
    <SectionHead title={copy.lineTitle} href={`/${locale}?atlas=1&vista=arbol&conectar=`} link={copy.lineLink}/>
    <ol className="home-row home-line">{people.map(person => <li key={person.id}>
      <a className="home-tile" href={person.path}>
        <Portrait id={person.id} name={person.name} locale={locale} className="home-photo" crop={FACES[person.id]} sizes="300px"/>
        <span className="home-line-dot" aria-hidden="true"/>
        <strong>{person.name}</strong><small>{person.born}–{person.died}</small>
        {person.parent && <span className="home-line-parent">{copy.parent[person.parent]}</span>}
      </a>
    </li>)}</ol>
  </section>;
}

// The static page carries the first stories of the index; the browser puts those of the day in their place,
// so the page does not depend on the day it was built.
function Stories({initial, total, copy, locale}) {
  const {data} = useJson('/catalogos/historias-del-dia.json');
  const stories = useMemo(() => {
    const today = storiesOfTheDay(data?.[locale], undefined, STORIES_SHOWN);
    return today.length ? today : initial.slice(0, STORIES_SHOWN);
  }, [data, locale, initial]);
  if (!stories.length) return null;
  return <section className="home-section">
    <SectionHead title={copy.storiesTitle} href={locale === 'en' ? '/en/stories' : '/es/historias'} link={copy.allStories(total)}/>
    <ul className="home-row home-stories">{stories.map(story => <li key={story.id}>
      <a className="home-tile" href={story.path || `/es/historia/${encodeURIComponent(story.slug)}`}>
        <span className="home-photo"><StoryCover cover={story.portada} sizes="(max-width: 1180px) 220px, 246px"/></span>
        <strong>{storyTitle(story)}</strong><small>{storyPeriod(story)}, {story.pasos} {copy.chapters}</small>
      </a>
    </li>)}</ul>
  </section>;
}

// Both editions share this layout; only the copy and the records differ.
export function HomeContent({ data = HOME_DATA, locale: language = 'es', onEnterAtlas }) {
  const locale = language === 'en' ? 'en' : 'es', copy = HOME_COPY[locale], base = `/${locale}`;
  // The time line previews each year's map here; the button opens the Atlas.
  const [year, setYear] = useState(HOME_YEAR);
  const stats = data?.stats || HOME_DATA.stats || {}, history = data?.history;
  const number = key => Number(stats[key] || 0).toLocaleString(locale === 'en' ? 'en-GB' : 'es-ES');
  const dynasties = (locale === 'en' ? data?.dynasties : data?.dinastiasCarrusel) || [];
  const stories = (locale === 'en' ? data?.stories : data?.historiasCarrusel) || [];
  const enterAtlas = event => {
    if (typeof onEnterAtlas !== 'function' || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onEnterAtlas(null);
  };

  return (
      <main className="public-main public-home home-atlas">
        <section className="home-section home-atlas-hero">
          <div className="home-atlas-map" role="img" aria-label={copy.mapOf(year)} style={{'--home-map-light': `url(${mapImage(year, false)})`, '--home-map-dark': `url(${mapImage(year, true)})`, '--home-map-light-small': `url(${mapImage(year, false, true)})`, '--home-map-dark-small': `url(${mapImage(year, true, true)})`}}/>
          <div className="home-atlas-copy">
            <h1>{HOME_TITLES[locale]}</h1>
            <p>{copy.introduction}</p>
            <HomeSearch locale={locale}/>
            {!!history?.known?.length && <p className="home-known"><span>{copy.known}</span>{history.known.map(person => <a key={person.path} href={person.path}>{person.name}</a>)}</p>}
            <div className="public-hero-actions">
              <a className="public-primary" href={`${base}?atlas=1`} onClick={enterAtlas}>{copy.explore} <ArrowRight size={16} /></a>
              <a className="public-secondary" href={`${base}?atlas=1&tutorial=1`}><GraduationCap size={16} /> {copy.tutorial}</a>
            </div>
          </div>
          {!!history?.sovereigns?.[year] && <YearPanel year={year} onYear={setYear} sovereigns={history.sovereigns[year]} copy={copy} locale={locale}/>}
        </section>

        <Dynasties dynasties={dynasties} history={history} total={number('dinastias')} year={year} copy={copy} locale={locale}/>

        <FamilyLine people={history?.line} copy={copy} locale={locale}/>

        <Stories initial={stories} total={number('historias')} copy={copy} locale={locale}/>

        <OnThisDay locale={locale}/>

        {/* 7.19.0: a plain summary, in the words people search with, for readers and answer engines. */}
        <section className="home-section home-band home-about">
          <SectionHead title={copy.aboutTitle} href={copy.aboutHref} link={copy.aboutLink}/>
          <div className="home-about-body">
            <p>{copy.about}</p>
            <div><strong>{copy.usesTitle}</strong><ul>{copy.uses.map(use => <li key={use}>{use}</li>)}</ul></div>
            <dl className="home-atlas-stats">{['personas', 'dinastias', 'territorios', 'historias'].map((key, index) => <div key={key}><dt>{copy.stats[index]}</dt><dd><Odometer value={stats[key]} locale={locale}/></dd></div>)}</dl>
          </div>
        </section>
      </main>
  );
}
