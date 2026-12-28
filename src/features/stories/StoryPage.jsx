import Breadcrumbs from '../../components/Breadcrumbs.jsx';
import {uniqueSources} from '../../content/uniqueSources.js';
import {ENGLISH_STORY_CONTEXTS} from '../english/storyContexts622.js';
import {eventRouteById,eventPath} from '../../content/eventos/rutas.js';
import StoryCollectionTags from './StoryCollectionTags.jsx';
import StoryMap from './StoryMap.jsx';
import {STORY_MAPS} from '../../domain/genealogy/animatedHouses.js';
import StoryArtworks from './StoryArtworks.jsx';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, GitBranch } from 'lucide-react';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import { useJson, usePublicMeta } from '../public/publicShared.jsx';
import { entityMeta } from '../public/publicMeta.js';
import { storyChapterPath, storyAtlasUrl, readStoryProgress, resumeChapter, saveStoryProgress, storyStepIds, stepDateLabel } from './storyModel.js';
import './stories.css';
import './storyPage.css';
import ReadingSkeleton from './ReadingSkeleton.jsx';
import LinkedText from '../public/LinkedText.jsx';
import StoryCover, { CoverCredit } from './StoryCover.jsx';
import useChapterReading from './useChapterReading.js';
import StoryRecommendations from './StoryRecommendations.jsx';
import '../../styles/theme.css';

export default function StoryPage({ slug, chapter = null, initialData = null }) {
  const { data, loading, error } = useJson(`/historias-meta/${slug}${chapter ? `/capitulo/${chapter}` : ''}.json`, initialData);
  usePublicMeta(entityMeta('historia', data, slug));
  if (loading || error || !data) return <div className="public-site"><SiteHeader/><main className="public-main story-page" aria-busy={loading}>
    {loading ? <ReadingSkeleton/> : <div className="public-error" role="alert"><h1>Historia no disponible</h1><p>No se ha podido abrir esta historia o capítulo.</p><button className="public-primary" onClick={() => window.location.reload()}>Reintentar</button> <a className="public-secondary" href="/es/historias">Ver historias</a></div>}
  </main><SiteFooter/></div>;
  return <StoryReader key={`${data.id}:${data.chapter || 0}`} data={data} prerendered={Boolean(initialData)}/>;
}

// «, 5 años después»: the time between two chapters, which the reader feels better than two dates.
function elapsed(step, next, en) {
  const years = next.anio - step.anio;
  if (!(years > 0)) return '';
  return en ? `, ${years} ${years === 1 ? 'year' : 'years'} later` : `, ${years} ${years === 1 ? 'año' : 'años'} después`;
}

export function StoryReader({ data, prerendered = false, locale = 'es' }) {
  const en = locale === 'en';
  const { pasos, chapter, protagonists = [] } = data;
  const [progress, setProgress] = useState({ last: 1, read: [], done: [] });
  // A chapter arrives with its contents folded: on a phone they sit above the text, which must not jump.
  const [timelineOpen, setTimelineOpen] = useState(!chapter);
  useEffect(() => {
    try { setProgress(chapter ? saveStoryProgress(window.localStorage, data.id, pasos.length, chapter) : readStoryProgress(window.localStorage, data.id, pasos.length)); }
    catch { /* Reading remains available when browser storage is disabled. */ }
  }, [data.id, chapter, pasos.length]);
  useEffect(() => {
    const media = window.matchMedia?.('(max-width: 760px)');
    if (!media) return;
    const update = () => setTimelineOpen(!chapter || !media.matches);
    update(); media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [chapter]);
  const count = pasos.length, step = chapter ? pasos[chapter - 1] : null;
  const isDone = n => progress.done.includes(n), resume = resumeChapter(progress, count);
  // Taking the mark away is the reader's decision: the clock does not put it back.
  const [byHand, setByHand] = useState(false), end = useRef(null);
  const mark = finished => { try { setProgress(saveStoryProgress(window.localStorage, data.id, count, chapter, finished)); } catch { /* Without storage there is nothing to mark. */ } };
  useChapterReading({ end, text: step?.texto, chapter, enabled: !byHand && !isDone(chapter), onFinished: () => mark(true) });
  const next = chapter ? pasos[chapter] : null;
  const stepIds = storyStepIds(data, chapter);
  const people = step ? protagonists.filter(p => stepIds.includes(p.id)) : protagonists;
  const chapterPath = n => storyChapterPath(data, n, locale);
  const title = en ? data.title : data.storyTitle;
  const storiesPath = en ? '/en/stories' : '/es/historias';
  // The next chapter is fetched while this one is read, so it opens at once.
  useEffect(() => {
    if (!next || navigator.connection?.saveData) return;
    const link = Object.assign(document.createElement('link'), { rel: 'prefetch', href: chapterPath(chapter + 1) });
    document.head.append(link);
    return () => link.remove();
  }, [data.id, chapter]);
  return <div className="public-site"><SiteHeader locale={locale} pathname={chapterPath(chapter)} prerendered={prerendered}/>
    <main className="public-main story-page">
      <Breadcrumbs locale={locale} items={[{label: en ? 'Home' : 'Inicio', href: en ? '/en' : '/es'}, {label: en ? 'Stories' : 'Historias', href: storiesPath},
        ...(chapter ? [{label: title, href: chapterPath()}, {label: `${en ? 'Chapter' : 'Capítulo'} ${chapter}: ${step.titulo}`}] : [{label: title}])]}/>
      <header className="story-hero" data-tono={data.portada?.tono || 'vino'} data-chapter={chapter || undefined}>
        <StoryCover cover={data.portada} sizes={chapter ? '(max-width: 760px) 100vw, 380px' : '(max-width: 860px) 100vw, 620px'} eager/>
        <div className="story-hero-text">
          {chapter ? <p className="story-hero-story"><a href={chapterPath()}>{title}</a></p> : null}
          <h1>{data.nombre}</h1>
          {!chapter && <p className="story-hero-lead">{en ? data.subtitle : data.subtitulo}</p>}
          <p className="story-hero-meta">{chapter ? `${en ? 'Chapter' : 'Capítulo'} ${chapter} ${en ? 'of' : 'de'} ${pasos.length}, ${stepDateLabel(step, locale)}` : [data.period, `${pasos.length} ${en ? 'chapters' : 'capítulos'}`].filter(Boolean).join(', ')}</p>
          {!chapter && <div className="story-entry-actions">
            <a className="story-light-button" href={chapterPath(resume)}>{progress.done.length === count ? en ? 'Read it again' : 'Volver a leerla' : progress.read.length ? en ? `Continue with chapter ${resume}` : `Seguir en el capítulo ${resume}` : en ? 'Start reading' : 'Empezar a leer'}<ArrowRight size={15} aria-hidden="true"/></a>
            <a className="story-line-button" href={storyAtlasUrl(data, resume, locale)}>{en ? 'Read in the Atlas' : 'Leer en el Atlas'}</a></div>}
          <div className="story-progress"><ol aria-hidden="true">{pasos.map((_, i) => <li key={i} data-read={isDone(i + 1) ? 'done' : progress.read.includes(i + 1) ? 'visited' : undefined} data-current={chapter === i + 1 || undefined}/>)}</ol>
            <span title={en ? 'A chapter is finished when you reach its end. Saved in this browser, for both languages.' : 'Un capítulo está terminado cuando llegas a su final. Se guarda en este navegador y vale para los dos idiomas.'}>{en ? `${progress.done.length} of ${count} chapters finished` : `${progress.done.length} de ${count} capítulos terminados`}</span></div>
        </div>
      </header>
      {!chapter && data.contexto && !en && <p className="story-context">{data.contexto}</p>}{!chapter && en && ENGLISH_STORY_CONTEXTS[data.id] && <p className="story-context">{ENGLISH_STORY_CONTEXTS[data.id]}</p>}
      <div className="story-layout" data-chapter={chapter || undefined}><article className="story-reading">
        {step ? <><p className="story-text"><LinkedText text={step.texto} links={step.enlaces}/></p>
          <p className="story-done" ref={end}><button type="button" aria-pressed={isDone(chapter)} onClick={() => { setByHand(true); mark(!isDone(chapter)); }}><Check size={16} aria-hidden="true"/>{isDone(chapter) ? en ? 'Chapter finished' : 'Capítulo terminado' : en ? 'Mark as finished' : 'Marcar como terminado'}</button></p>
          <ChapterEvent id={step.evento} locale={locale}/><StoryArtworks storyId={data.id} chapter={chapter} locale={locale}/><div className="story-atlas-action"><a className="public-primary" href={storyAtlasUrl(data, chapter, locale)}><GitBranch size={14} aria-hidden="true"/>{en ? 'View the story in the Atlas' : 'Ver la historia en el Atlas'}</a><p>{en ? 'The whole story stays in the tree; this chapter’s people are highlighted.' : 'Toda la historia permanece en el árbol; este capítulo destaca a sus protagonistas.'}</p></div>
          <nav className="story-pagination" aria-label={en ? 'Chapter navigation' : 'Navegación de capítulos'}>
            {next && <a className="story-next" rel="next" href={chapterPath(chapter + 1)} data-tono={data.portada?.tono || 'vino'}><small>{en ? 'Next chapter' : 'Siguiente capítulo'}, {stepDateLabel(next, locale)}{elapsed(step, next, en)}</small><strong>{next.titulo}</strong><ArrowRight size={20} aria-hidden="true"/></a>}
            <a className="story-previous" href={chapterPath(chapter > 1 ? chapter - 1 : null)} rel={chapter > 1 ? 'prev' : undefined}><ArrowLeft size={14} aria-hidden="true"/>{chapter > 1 ? `${en ? 'Previous' : 'Anterior'}: ${pasos[chapter - 2].titulo}` : en ? 'About this story' : 'Presentación de la historia'}</a>
            {!next && <a className="story-previous" href={chapterPath()}>{en ? 'Back to the start of the story' : 'Volver al principio de la historia'}</a>}</nav></> : <div className="story-introduction"><p>{en ? data.description : data.descripcion}</p><StoryCollectionTags story={data} locale={locale}/><CoverCredit cover={data.portada} locale={locale}/></div>}
        {!chapter && STORY_MAPS[data.id] && <StoryMap map={STORY_MAPS[data.id]} data={data} locale={locale}/>}
        {chapter === count && <StoryRecommendations items={data.recommendations} locale={locale}/>}
        <section className="story-cast"><h2>{step ? en ? 'People in this chapter' : 'Personajes de este capítulo' : en ? 'People in the story' : 'Protagonistas'}</h2><div className="story-people">{people.map(p => <details key={p.id}><summary>{p.nombre}</summary>{en ? <>{p.summary ? <p>{p.summary}</p> : <p>A translation of this profile is not yet available.</p>}{p.enPath && <a href={p.enPath} target="_blank" rel="noreferrer">English profile ↗</a>}<a href={`/es/persona/${p.slug}`} target="_blank" rel="noreferrer">Full profile and sources in Spanish ↗</a></> : <><p>{p.resumen || p.biografia || 'Consulta la ficha para conocer los datos registrados.'}</p><a href={`/es/persona/${p.slug}`} target="_blank" rel="noreferrer">Ficha completa (otra pestaña) ↗</a></>}</details>)}</div></section>
        {!chapter && <StoryRecommendations items={data.recommendations} locale={locale} ending={false}/>}
        <details className="story-sources"><summary>{en ? 'Sources and coverage' : 'Fuentes y límites de cobertura'}</summary><p>{en ? 'Coverage is selective. Source titles remain in their original language; the Spanish records retain the detailed documentary notes.' : 'Este recorrido reúne los acontecimientos y personas documentados por el proyecto. Las fichas conservan las notas sobre fechas inciertas y filiaciones.'}</p><a href={en ? '/en/methodology' : '/es/fuentes'}>{en ? 'Sources and methodology' : 'Metodología y bibliografía'}</a><ul>{uniqueSources(data.fuentes || []).map((f, i) => <li key={i}>{f.url ? <a href={f.url} target="_blank" rel="noreferrer">{f.label || f.titulo || f.url}</a> : (f.label || f.titulo || String(f))}</li>)}</ul></details>
      </article><aside className="story-timeline"><details open={timelineOpen} onToggle={e => setTimelineOpen(e.currentTarget.open)}><summary>{en ? 'Timeline and chapters' : 'Cronología y capítulos'}<span>{chapter ? `${chapter} / ${pasos.length}` : pasos.length}</span></summary><ol className="story-chapters">{pasos.map((p, i) => <li key={i} className={chapter === i + 1 ? 'is-current' : ''}><a href={chapterPath(i + 1)} aria-current={chapter === i + 1 ? 'page' : undefined}><span className="story-chapter-year">{p.anio}</span><span>{p.titulo}{isDone(i + 1) ? <small data-done><Check size={13} aria-hidden="true"/>{en ? 'Finished' : 'Terminado'}</small> : progress.read.includes(i + 1) && <small>{en ? 'Visited' : 'Visitado'}</small>}</span></a></li>)}</ol></details></aside></div>
    </main><SiteFooter locale={locale}/></div>;
}

const chapterEvents={
  'utrecht-1713':['Paz de Utrecht','Peace of Utrecht'],
  'pragmatica-1713':['Pragmática Sanción','Pragmatic Sanction'],
  'narva-1700':['Batalla de Narva','Battle of Narva'],
  'poltava-1709':['Batalla de Poltava','Battle of Poltava'],
  'nystad-1721':['Paz de Nystad','Treaty of Nystad'],
  'repartos-1772-1795':['Los repartos de Polonia','The partitions of Poland'],
  'pirineos-1659':['Paz de los Pirineos','Peace of the Pyrenees'],
};
function ChapterEvent({id,locale}){
  const route=id&&eventRouteById(id);
  if(!route)return null;
  return <p className="story-chapter-event"><a className="public-event-chip" href={eventPath(route,locale)}>
    <small>{locale==='en'?'Related event':'Acontecimiento relacionado'}</small>{chapterEvents[id][locale==='en'?1:0]} <ArrowRight size={13} aria-hidden="true"/>
  </a></p>;
}
