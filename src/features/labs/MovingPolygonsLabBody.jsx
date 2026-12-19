import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {FlaskConical, Play, Pause, ExternalLink, ChevronUp, ChevronDown} from 'lucide-react';
import {parseEmbedMessage, embedCommand, chapterIndexForDate} from './movingPolygonsBridge.js';
import {chapterWindow, chapterIndexForKey, chapterEventPage} from './movingPolygonsNavigation.js';
import {MP_MAP, MP_ERAS, MP_CHAPTERS, MP_PEOPLE, embedUrl, fullMapUrl} from './movingPolygonsLab.js';

export const LAB_PATHS = {es: '/es/laboratorio/mapas-animados', en: '/en/lab/animated-maps'};

export const LAB_TEXT = {
 es: {
  crumb: 'Laboratorio', eyebrow: 'Laboratorio · prueba', title: 'Mapas animados',
  lead: 'Ensayo de cómo podrían integrarse en el Árbol los mapas animados de Moving Polygons: el mapa se carga solo cuando lo pides y sus capítulos enlazan con las personas del árbol.',
  badge: 'Página experimental: no está enlazada desde el sitio ni la indexan los buscadores.',
  load: 'Cargar el mapa interactivo',
  chapters: n => `${n} capítulos`, mapBy: 'Mapa de', data: 'Datos de personas:', site: 'El Árbol de Europa',
  full: 'Abrir el mapa completo', unload: 'Volver a la vista previa',
  timeline: 'Capítulos del mapa',
  play: 'Reproducir', pause: 'Pausa', previous: 'Capítulo anterior', next: 'Capítulo siguiente',
  progress: (n, total) => `Capítulo ${n} de ${total}`,
  linkOff: 'Conectando con el mapa…',
  people: 'En el árbol', noPeople: 'Sin personas enlazadas.', selected: 'Capítulo seleccionado',
  testing: 'Qué se prueba aquí',
  tests: [
   'Carga al hacer clic: la página no contacta con terceros hasta que se pulsa el botón.',
   'Crédito visible «Mapa de Moving Polygons» y enlace al mapa completo.',
   'Cada capítulo enlaza a las fichas por su ID estable, que no cambia aunque se corrija un nombre.',
   'Mismo contenido en español e inglés.',
   'Control del mapa desde la página (reproducir, pausar, ir a un capítulo) con los mensajes de control de Moving Polygons.',
  ],
  personPath: slug => `/es/persona/${slug}`, home: 'Inicio', breadcrumb: 'Migas de pan',
  description: 'Prueba de integración de los mapas animados de Moving Polygons en El Árbol de Europa.',
  other: 'English', otherHref: '/en/lab/animated-maps',
 },
 en: {
  crumb: 'Lab', eyebrow: 'Lab · test', title: 'Animated maps',
  lead: 'A trial of how Moving Polygons’ animated maps could sit inside the Tree: the map loads only when you ask for it, and its chapters link to people in the tree.',
  badge: 'Experimental page: not linked from the site and not indexed by search engines.',
  load: 'Load the interactive map',
  chapters: n => `${n} chapters`, mapBy: 'Map by', data: 'People data:', site: 'The Tree of Europe',
  full: 'Open the full map', unload: 'Back to the preview',
  timeline: 'Map chapters',
  play: 'Play', pause: 'Pause', previous: 'Previous chapter', next: 'Next chapter',
  progress: (n, total) => `Chapter ${n} of ${total}`,
  linkOff: 'Connecting to the map…',
  people: 'In the tree', noPeople: 'No linked people.', selected: 'Selected chapter',
  testing: 'What this page tests',
  tests: [
   'Click to load: the page contacts no third party until the button is pressed.',
   'Visible “Map by Moving Polygons” credit and a link to the full map.',
   'Each chapter links to profiles by their stable ID, which survives a corrected name.',
   'The same content in Spanish and English.',
   'Controlling the map from the page (play, pause, go to a chapter) through Moving Polygons’ control messages.',
  ],
  personPath: slug => `/en/person/${slug}`, home: 'Home', breadcrumb: 'Breadcrumb',
  description: 'Integration test of Moving Polygons’ animated maps in The Tree of Europe.',
  other: 'Español', otherHref: '/es/laboratorio/mapas-animados',
 },
};

const yearOf = c => Number(c.date.slice(0, 4));

export function formatChapterDate(date, locale) {
 if (/^\d{4}$/.test(date)) return date;
 const d = new Date(`${date}T12:00:00Z`);
 return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'es-ES', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'}).format(d);
}

function PersonChip({id, locale, t}) {
 const p = MP_PEOPLE[id];
 if (!p) return null;
 const [born, died] = p.years;
 return <a className="mp-person" href={t.personPath(p[locale].slug)} data-person-id={id}>
  <span title={p[locale].name}>{p[locale].name}</span>{born && died ? <small>{born}–{died}</small> : null}
 </a>;
}

export function ChapterSelector({selected, choose, lang}) {
 const t = LAB_TEXT[lang];
 const selector = useRef(null);
 const visible = useMemo(() => chapterWindow(MP_CHAPTERS, selected), [selected]);
 const onKeyDown = event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const index = chapterIndexForKey(event.key, selected, MP_CHAPTERS.length);
  if (index === null) return;
  event.preventDefault();
  choose(index);
 };
 return <div className="mp-chapter-selector">
  <div className="mp-selector-controls">
   <button type="button" disabled={selected === 0} onClick={() => choose(selected - 1)} aria-label={t.previous} title={t.previous}><ChevronUp size={20} aria-hidden="true"/></button>
   <span aria-label={t.progress(selected + 1, MP_CHAPTERS.length)}>{selected + 1} / {MP_CHAPTERS.length}</span>
   <button type="button" disabled={selected === MP_CHAPTERS.length - 1} onClick={() => choose(selected + 1)} aria-label={t.next} title={t.next}><ChevronDown size={20} aria-hidden="true"/></button>
  </div>
  <div ref={selector} className="mp-chapter-window" role="listbox" tabIndex={0} aria-label={t.timeline} aria-activedescendant={`mp-chapter-${selected}`} onKeyDown={onKeyDown}>
   {MP_ERAS.map(era => {
    const chapters = visible.filter(c => yearOf(c) >= era.from && yearOf(c) <= era.to);
    if (!chapters.length) return null;
    return <div key={era.from} className="mp-chapter-group" role="group" aria-label={era[lang]}>
     <h3 aria-hidden="true">{era[lang]} <small>{era.from}–{era.to}</small></h3>
     {chapters.map(c => <div key={c.i} id={`mp-chapter-${c.i}`} role="option" aria-selected={c.i === selected} aria-posinset={c.i + 1} aria-setsize={MP_CHAPTERS.length} className={`mp-chapter${c.i === selected ? ' is-selected' : ''}`} onClick={() => {choose(c.i); selector.current?.focus({preventScroll: true});}}>
      <time dateTime={c.date}>{formatChapterDate(c.date, lang)}</time><span title={c[lang]}>{c[lang]}</span>
     </div>)}
    </div>;
   })}
  </div>
 </div>;
}

export function ChapterDetail({chapter, lang, eventPage = null}) {
 const t = LAB_TEXT[lang];
 return <aside className="mp-detail" aria-live="polite">
  <span>{t.selected}</span>
  <time dateTime={chapter.date}>{formatChapterDate(chapter.date, lang)}</time>
  {/* 9.x · Alto fijo: el título reserva dos líneas y la lista de personas cuatro filas, para que la caja no cambie de tamaño al pasar de capítulo. */}
  <h3>{eventPage ? <a href={eventPage.path}>{chapter[lang]}</a> : chapter[lang]}</h3>
  <h4>{t.people}</h4>
  <div className="mp-people">{chapter.people.length ? chapter.people.map(id => <PersonChip key={id} id={id} locale={lang} t={t}/>) : <p>{t.noPeople}</p>}</div>
 </aside>;
}

export default function MovingPolygonsLabBody({locale = 'es'}) {
 const t = LAB_TEXT[locale === 'en' ? 'en' : 'es'];
 const lang = locale === 'en' ? 'en' : 'es';
 const [attempt, setAttempt] = useState(0);
 const [slow, setSlow] = useState(false);
 const [loaded, setLoaded] = useState(false);
 const [selected, setSelected] = useState(0);
 const [startDate, setStartDate] = useState(null);
 const [link, setLink] = useState({ready: false, playing: false});
 const [eventPages, setEventPages] = useState([]);
 useEffect(() => {
  const controller = new AbortController();
  setEventPages([]);
  fetch(`/catalogos/${lang === 'en' ? 'events-en' : 'eventos'}.json`, {signal: controller.signal})
   .then(response => response.ok ? response.json() : null)
   .then(data => {if (!controller.signal.aborted) setEventPages(Array.isArray(data?.items) ? data.items : []);})
   .catch(() => {});
  return () => controller.abort();
 }, [lang]);
 const frame = useRef(null);
 useEffect(() => {
  setSlow(false);
  if (!loaded || link.ready) return;
  const timer = setTimeout(() => setSlow(true), 15000);
  return () => clearTimeout(timer);
 }, [loaded, link.ready, attempt]);
 const send = useCallback((type, date) => {
  frame.current?.contentWindow?.postMessage(embedCommand(type, date), 'https://www.movingpolygons.com');
 }, []);
 useEffect(() => {
  if (!loaded) { setLink({ready: false, playing: false}); return undefined; }
  const onMessage = event => {
   if (event.source !== frame.current?.contentWindow) return;
   const message = parseEmbedMessage(event);
   if (!message) return;
   if (message.type === 'ready') setLink(l => ({...l, ready: true}));
   if (message.type === 'state') {
    setLink({ready: true, playing: message.playing});
    const index = chapterIndexForDate(MP_CHAPTERS, message.date);
    if (index >= 0) setSelected(index);
   }
  };
  window.addEventListener('message', onMessage);
  return () => window.removeEventListener('message', onMessage);
 }, [loaded]);
 const choose = i => {
  setSelected(i);
  if (loaded && link.ready) send('seek', MP_CHAPTERS[i].date);
 };
 const load = () => { setStartDate(selected > 0 ? MP_CHAPTERS[selected].date : null); setLoaded(true); };
 const [from, to] = MP_MAP.period;
 const span = to - from;
 const eras = MP_ERAS;
 const current = MP_CHAPTERS[selected];
 const currentEvent = useMemo(() => chapterEventPage(current, lang, eventPages), [current, lang, eventPages]);
 const mapTitle = MP_MAP.title[lang];

 return <>
  <nav className="public-breadcrumbs" aria-label={t.breadcrumb}><a href={lang === 'en' ? '/en' : '/es'}>{t.home}</a><span aria-hidden="true">›</span><span>{t.crumb}</span><span aria-hidden="true">›</span><span aria-current="page">{t.title}</span><a className="mp-lang" href={t.otherHref} hrefLang={lang === 'en' ? 'es' : 'en'}>{t.other}</a></nav>
  <header className="public-page-title"><div className="public-page-icon"><FlaskConical size={22}/></div><span>{t.eyebrow}</span><h1>{t.title}</h1><p>{t.lead}</p></header>
  <p className="mp-badge" role="note">{t.badge}</p>

  {/* 8.7.1 · V2: el capítulo, el play y el carrusel a la izquierda; el mapa, más estrecho, a la derecha con la línea temporal debajo. */}
  <section className="mp-stage" aria-label={mapTitle}>
   <div className="mp-side">
    <ChapterDetail chapter={current} lang={lang} eventPage={currentEvent}/>
    <div className="mp-remote">
     <button type="button" disabled={loaded && !link.ready} onClick={loaded ? () => send(link.playing ? 'pause' : 'play') : load}>{loaded && link.playing ? <Pause size={22} aria-hidden="true"/> : <Play size={22} aria-hidden="true"/>}{loaded && !link.ready ? t.linkOff : loaded && link.playing ? t.pause : t.play}</button>
    </div>
    <ChapterSelector selected={selected} choose={choose} lang={lang}/>
   </div>
   <div className="mp-map-card">
    <div className="mp-frame">
     {loaded
      ? <iframe key={attempt} ref={frame} src={embedUrl(MP_MAP, {date: startDate, controls: attempt > 0})} title={`${mapTitle} — Moving Polygons`} loading="eager" allow="fullscreen" referrerPolicy="strict-origin-when-cross-origin"/>
      : <div className="mp-poster">
        <a className="mp-poster-brand" href="https://www.movingpolygons.com/" target="_blank" rel="noopener">Moving Polygons <ExternalLink size={16} aria-hidden="true"/></a>
        <p className="mp-poster-kicker">{from}–{to} · {t.chapters(MP_CHAPTERS.length)}</p>
        <h2>{mapTitle}</h2>
        <button type="button" className="mp-load" onClick={load}><Play size={18} aria-hidden="true"/>{t.load}</button>
       </div>}
    </div>
    <div className="mp-axis" role="group" aria-label={t.timeline}>
     {eras.map(era => <span key={era.from} className="mp-axis-era" style={{left: `${((era.from - from) / span) * 100}%`, width: `${((Math.min(era.to, to) - era.from) / span) * 100}%`}}>{era[lang]}</span>)}
     {MP_CHAPTERS.map((c, i) => <button key={i} type="button" className={`mp-tick${i === selected ? ' is-selected' : ''}`} style={{left: `${((yearOf(c) - from) / span) * 100}%`}} onClick={() => choose(i)} aria-label={`${formatChapterDate(c.date, lang)} · ${c[lang]}`} aria-pressed={i === selected}/>)}
    </div>
    {loaded && slow && !link.ready && <p role="status">
     {lang === 'en' ? 'The map has not responded yet. ' : 'El mapa aún no responde. '}
     <button type="button" onClick={()=>{load(); setAttempt(n=>n+1)}}>{lang === 'en' ? 'Retry with map controls' : 'Reintentar con los controles del mapa'}</button>
    </p>}
    <p className="mp-credit">
     <span className="mp-credit-brand">{t.mapBy} <a href="https://www.movingpolygons.com/" target="_blank" rel="noopener">Moving Polygons</a></span>
     <span>{t.data} <a href={lang === 'en' ? '/en' : '/es'}>{t.site}</a></span>
     <a href={fullMapUrl(MP_MAP)} target="_blank" rel="noopener">{t.full} <ExternalLink size={13} aria-hidden="true"/></a>
     {loaded ? <button type="button" className="mp-unload" onClick={() => setLoaded(false)}>{t.unload}</button> : null}
    </p>
   </div>
  </section>

  <section className="mp-testing"><h2>{t.testing}</h2><ul>{t.tests.map(x => <li key={x}>{x}</li>)}</ul></section>
 </>;
}
