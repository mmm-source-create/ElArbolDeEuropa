import {uniqueSources, canonicalSourceIndex, uniqueIndexes} from '../../content/uniqueSources.js';
// 8.1.0 · The page of an event (/es/evento/<slug>, /en/event/<slug>) and the index of all events
// (/es/eventos, /en/events). Static HTML, like the day pages: the date with its calendar and source, a link to
// the map of its year and to the page of its day, the explanation with links to the people it names, its
// protagonists, houses, territories and stories, and the sources of each section.
import {ClaimLink} from '../../components/ClaimLink.jsx';
import React, {useState} from 'react';
import MuseumCover from './MuseumCover.jsx';
import {ArrowDown, ArrowLeft, ArrowRight, Map as MapIcon, Search} from 'lucide-react';
import {usePublicMeta, Breadcrumbs, PersonaMiniCard} from './publicShared.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {catalogMeta} from './publicMeta.js';
import {dayPath} from './onThisDayDates.js';
import {eventKind, formatEventDate, eventCalendarLabel, eventDateNotes} from './eventDates.js';
export {eventKind, formatEventDate} from './eventDates.js';
import Linked, {linkedParts} from './LinkedText.jsx';
import {EXHIBITED} from '../../content/eventos/exhibit.js';
import {EVENT_INDEX, EVENT_INDEX_SLUG} from '../../content/eventos/rutas.js';
import {yearPath, yearPageNear} from '../../content/anios/rutas.js';
import './events.css';

const calendarLabel = eventCalendarLabel;


function Page({locale, path, opening, children}) {
  return <div className="public-site">
    <SiteHeader locale={locale} pathname={path} prerendered/>
    <main className="event-page">
      {opening}
      <div className="public-main public-catalog">{children}</div>
    </main>
    <SiteFooter locale={locale}/>
  </div>;
}

function Step({event, rel, label}) {
  if (!event) return <span/>;
  return <a href={event.path} rel={rel}>
    {event.imagen && <img src={event.imagen.src} alt="" width={event.imagen.width} height={event.imagen.height} loading="lazy" decoding="async"/>}
    <span><small>{label} · {event.anio}</small><strong>{event.nombre}</strong></span>
  </a>;
}

function Marriage({data, locale, tr}) {
  const {parents, tree, phases, related} = data.matrimonio;
  return <section className="event-marriage">
    <h2>{tr('Las dos familias', 'The two families')}</h2>
    <div className="marriage-pair">
      {data.personas.map((person,i)=><div className="public-content-card" key={person.id}>
        <PersonaMiniCard persona={person} compact locale={locale}/>
        <h3>{tr('Padres', 'Parents')}</h3>
        {parents[i].map(p=><a href={p.path} key={p.id}>{p.nombre}</a>)}
      </div>)}
    </div>
    <a className="event-page-map" href={tree}>{tr('Ver a la pareja y sus padres en el árbol','See the couple and their parents in the tree')} →</a>
    <ol className="marriage-phases">
      {phases.map(({fecha,texto,fuente,mapa,person})=><li key={fecha.valor}>
        <div><time>{formatEventDate(fecha,locale)}</time><small>{eventCalendarLabel(fecha,locale)}</small></div>
        <div>{person ? <a href={person.path}>{texto}</a> : texto} <a className="phase-source" href={data.fuentes[fuente].url} title={data.fuentes[fuente].localizador}>{tr('Fuente','Source')}</a></div>
        <a href={mapa}>{tr('Mapa','Map')} · {fecha.valor.slice(0,4)} →</a>
      </li>)}
    </ol>
    {related && <p className="marriage-related">{tr('La otra boda de la doble alianza','The other wedding in the double alliance')} · <a href={related.path}>{related.nombre} →</a></p>}
  </section>;
}

export default function EventPage({data, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  // Sections cite sources by position: repeated addresses point at their first entry, with every passage kept.
  const canonical = canonicalSourceIndex(data.fuentes);
  const passages = (refs, n) => [...new Set(refs.filter(k => canonical[k] === n).map(k => data.fuentes[k]?.localizador).filter(Boolean))].join(' · ');
  usePublicMeta(catalogMeta(data.slug, data));
  const [summaryParts, ...sectionParts] = linkedParts([data.resumen, ...data.secciones.map(part => part.texto)], data.enlaces);
  const [, month, day] = (data.fecha?.valor || '').split('-').map(Number);
  const calendar = calendarLabel(data.fecha, locale);
  const dateNotes = eventDateNotes(data.fecha, locale);
  const nearYear = yearPageNear(data.anio);
  const opening = <MuseumCover item={data} locale={locale} tr={tr}>
    <header className="museum-copy">
      <p className="museum-kind">{eventKind(data.tipo, locale)} · {formatEventDate(data.fecha, locale) || data.anio}</p>
      <h1>{data.nombre}</h1>
      <p className="museum-summary"><Linked parts={summaryParts}/></p>
      <div className="museum-actions">
        <a className="museum-primary" href={data.mapa}><MapIcon size={16} aria-hidden="true"/>{tr(`Mapa de ${data.anio}`, `Map of ${data.anio}`)}</a>
        {!data.matrimonio && !!data.consecuencias?.length &&
          <a href="#consecuencias">{tr('Consecuencias','Consequences')}<ArrowDown size={16} aria-hidden="true"/></a>}
      </div>
    </header>
  </MuseumCover>;
  return <Page locale={locale} path={data.path} opening={opening}>
    <dl className="event-page-facts">
      <div><dt>{tr('Fecha', 'Date')}</dt><dd>{data.fecha.precision === 'dia' && month && day ? <a href={dayPath({month, day}, locale)}>{formatEventDate(data.fecha, locale)}</a> : formatEventDate(data.fecha, locale)}{calendar && <small> · {calendar}</small>}{data.fechaFuente && <small> · <a href={data.fechaFuente.url} target="_blank" rel="noreferrer">{tr('Fuente de la fecha', 'Source for the date')}</a></small>}</dd></div>
      {!!dateNotes.length && <div className="event-date-note"><dt>{tr('Datación', 'Dating')}</dt><dd>{dateNotes.join(' ')}</dd></div>}
      {data.lugar && <div><dt>{tr('Lugar', 'Place')}</dt><dd>{data.lugar}</dd></div>}
      {nearYear && <div><dt>{tr('Contexto','Context')}</dt><dd><a href={yearPath(nearYear, locale)}>{tr(`Europa en ${nearYear}`, `Europe in ${nearYear}`)}</a></dd></div>}
    </dl>
    {data.matrimonio && <Marriage data={data} locale={locale} tr={tr}/>}
    <div className="event-page-body">
      <article className="public-long-bio event-page-text" aria-label={tr('Qué ocurrió', 'What happened')}>
        {data.secciones.map((part, index) => <section key={part.titulo} id={`evidence-section-${index+1}`}>
          <h2 id={data.consecuencias?.some(c=>c.section===index)?'consecuencias':undefined}>{part.titulo}</h2>
          <p><Linked parts={sectionParts[index]}/></p>
          {part.year && <div className="event-page-actions event-section-maps">
            {[part.year-1,part.year,part.year+1].map(y=><a key={y} className="event-page-map" href={`/${locale}?atlas=1&escena=europa&anio=${y}`}>{tr('Mapa','Map')} · {y}</a>)}
          </div>}
          {!!part.fuentes?.length && <p className="public-long-bio-refs">{tr('Fuentes:', 'Sources:')} {uniqueIndexes(part.fuentes, canonical).map((n, i) => data.fuentes[n] && <React.Fragment key={n}>{i > 0 && ' · '}<a href={data.fuentes[n].url} target="_blank" rel="noreferrer">{data.fuentes[n].titulo}</a></React.Fragment>)}</p>}
          <details className="event-passages"><summary>{tr('Pasajes y enlace permanente','Source passages and permalink')}</summary>
            {uniqueIndexes(part.fuentes, canonical).map(n=>data.fuentes[n] && <p key={n}><a href={data.fuentes[n].url}>{data.fuentes[n].titulo}</a> · {passages(part.fuentes, n)}</p>)}
            <ClaimLink anchor={`evidence-section-${index+1}`} en={en}/>
          </details>
        </section>)}
        {data.pacto && <p className="event-page-actions event-section-maps"><a className="event-page-map" href={data.pacto.path}>{data.pacto.nombre} →</a></p>}
        {data.consecuencias?.filter(c=>c.section==null&&!c.phase).map((c,i) => <section id={i===0 ? "consecuencias" : undefined} key={c.url}>
          <h2>{tr('Consecuencias políticas', 'Political consequences')}</h2>
          <p>{c.texto}</p>
          <p className="public-long-bio-refs"><a href={c.url}>{c.titulo}</a> · {c.localizador}</p>
          <ClaimLink anchor="consecuencias" en={en}/>
        </section>)}
      </article>
      <aside className="event-page-side">
        {!data.matrimonio && !!data.personas?.length && <section className="public-content-card"><h2>{tr('Protagonistas', 'People involved')}</h2><div className="event-page-people">{data.personas.map(p => <React.Fragment key={p.id}><PersonaMiniCard persona={p} compact locale={locale}/>{data.roles?.[p.id] && <small className="event-role">{data.roles[p.id]}</small>}</React.Fragment>)}</div></section>}
        {!!data.dinastias?.length && <section className="public-content-card"><h2>{tr('Casas', 'Houses')}</h2><ul>{data.dinastias.map(d => <li key={d.path}><a href={d.path}>{d.nombre}{d.es ? ' · ES' : ''}</a>
          {d.mapa && <> · <a href={d.mapa} aria-label={tr(`Dominios de ${d.nombre} en ${data.anio}`,`Lands of ${d.nombre} in ${data.anio}`)}>{tr('Mapa','Map')} · {data.anio}</a></>}</li>)}</ul></section>}
        {!!data.territorios?.length && <section className="public-content-card"><h2>{tr('Territorios', 'Territories')}</h2><ul>{data.territorios.map(t => <li key={t.path}><a href={t.path}>{t.nombre}{t.es ? ' · ES' : ''}</a></li>)}</ul></section>}
        {!!data.historias?.length && <section className="public-content-card"><h2>{tr('En las historias', 'In the stories')}</h2><ul>{data.historias.map(h => <li key={h.path}><a href={h.path}>{h.titulo}</a>{h.capitulo && <small>{h.capitulo}</small>}</li>)}</ul></section>}
      </aside>
    </div>
    <section className="public-content-card event-page-sources"><h2>{tr('Fuentes', 'Sources')}</h2><ul>
      {uniqueSources([data.fechaFuente, ...data.fuentes]).map(f => <li key={f.url}><a href={f.url} target="_blank" rel="noreferrer">{f.titulo}</a>{f.localizador && <small> · {f.localizador}</small>}</li>)}
    </ul></section>
    <nav className="event-page-steps" aria-label={tr('Otros acontecimientos', 'Other events')}>
      <Step event={data.anterior} rel="prev" label={tr('Anterior', 'Previous')}/>
      <Step event={data.siguiente} rel="next" label={tr('Siguiente', 'Next')}/>
    </nav>
  </Page>;
}

// The kinds a reader looks for; the page of each event keeps its precise one.
const GROUPS = [
  ['battles', 'Batallas y conquistas', 'Battles and conquests', ['batalla', 'conquista', 'revuelta']],
  ['marriages', 'Bodas dinásticas', 'Dynastic marriages', ['matrimonio']],
  ['treaties', 'Tratados y uniones', 'Treaties and unions', ['tratado', 'union', 'reparto']],
  ['crowns', 'Coronas y leyes', 'Crowns and laws', ['eleccion', 'sucesion', 'coronacion', 'ley', 'sancion', 'dieta']],
];
const plain = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX'];
const centuryOf = item => Math.floor((item.anio - 1) / 100) + 1;
const ordinal = n => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`;

function Exhibit({items, locale, tr}) {
  const [shown, setShown] = useState(0);
  const item = items[shown], go = step => setShown((shown + step + items.length) % items.length);
  return <MuseumCover item={item} locale={locale} tr={tr} index>
    <div className="museum-copy">
      <div aria-live="polite" aria-atomic="true">
        <p className="museum-kind">{eventKind(item.tipo, locale)} · {formatEventDate(item.fecha, locale) || item.anio}</p>
        <h2>{item.nombre}</h2>
        <p className="museum-summary">{item.resumen}</p>
      </div>
      <div className="museum-actions"><a className="museum-primary" href={item.path}>{tr('Ver el acontecimiento', 'See the event')}<ArrowRight size={16} aria-hidden="true"/></a></div>
      <div className="event-reel" role="group" aria-label={tr('Elegir obra', 'Choose artwork')}>
        <button type="button" onClick={() => go(-1)} aria-label={tr('Obra anterior', 'Previous work')}><ArrowLeft size={16}/></button>
        {items.map((other, index) => <button key={other.id} type="button" className="event-reel-work" aria-pressed={index === shown} aria-label={other.nombre} onClick={() => setShown(index)}><img src={other.imagen.src} alt="" width={other.imagen.width} height={other.imagen.height} decoding="async"/></button>)}
        <button type="button" onClick={() => go(1)} aria-label={tr('Obra siguiente', 'Next work')}><ArrowRight size={16}/></button>
      </div>
    </div>
  </MuseumCover>;
}

export function EventsIndexPage({data, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  usePublicMeta(catalogMeta(EVENT_INDEX_SLUG[locale], data));
  const [group, setGroup] = useState(null);
  const [query, setQuery] = useState('');
  const kinds = GROUPS.find(([key]) => key === group)?.[3];
  const words = plain(query).split(/\s+/).filter(Boolean);
  const items = data.items.filter(item => (!kinds || kinds.includes(item.tipo)) && words.every(word => plain([item.nombre, item.alias, item.lugar, item.anio].flat().join(' ')).includes(word)));
  const centuries = [...new Set(items.map(centuryOf))];
  const exhibited = EXHIBITED.map(id => data.items.find(item => item.id === id)).filter(item => item?.imagen);
  const home = en ? '/en' : '/es';
  return <Page locale={locale} path={EVENT_INDEX[locale]} opening={exhibited.length ? <Exhibit items={exhibited} locale={locale} tr={tr}/> : null}>
    <Breadcrumbs locale={locale} items={[{label: tr('Inicio', 'Home'), href: home}, {label: tr('Acontecimientos', 'Events')}]}/>
    <section id="event-list" className="event-index-head"><h1>{data.nombre}</h1>
      <p>{tr(`${data.items.length} acontecimientos con página propia. Cada uno cuenta qué ocurrió, quiénes intervinieron y en qué fuentes se apoya cada dato.`, `${data.items.length} events with a page of their own. Each explains what happened, who took part and the sources for each account.`)}</p></section>
    <div className="event-index-tools">
      <label className="public-search"><Search size={16} aria-hidden="true"/><input value={query} onChange={event => setQuery(event.target.value)} placeholder={tr('Nombre, lugar o año', 'Name, place or year')} aria-label={tr('Buscar acontecimientos', 'Search events')}/></label>
      <div className="people-facet"><div role="group" aria-label={tr('Tipo de acontecimiento', 'Kind of event')}>
        <button type="button" aria-pressed={!group} onClick={() => setGroup(null)}>{tr('Todos', 'All')}<small>{data.items.length}</small></button>
        {GROUPS.map(([key, es, english, types]) => <button key={key} type="button" aria-pressed={group === key} onClick={() => setGroup(group === key ? null : key)}>{tr(es, english)}<small>{data.items.filter(item => types.includes(item.tipo)).length}</small></button>)}
      </div></div>
      {centuries.length > 1 && <nav className="event-index-jump" aria-label={tr('Ir a un siglo', 'Go to a century')}>{centuries.map(century => <a key={century} href={`#siglo-${century}`}>{en ? ordinal(century) : ROMAN[century]}</a>)}</nav>}
    </div>
    <p role="status">{tr(`${items.length} acontecimientos`, `${items.length} events`)}</p>
    {!items.length && <p className="event-index-empty">{tr('Ningún acontecimiento coincide. Prueba con otro nombre o quita el filtro.', 'No event matches. Try another name or remove the filter.')}</p>}
    {centuries.map(century => <section key={century} className="event-index-century" aria-labelledby={`siglo-${century}`}>
      <h2 id={`siglo-${century}`}>{en ? `${ordinal(century)} century` : `Siglo ${ROMAN[century]}`}</h2>
      <ol className="event-gallery">{items.filter(item => centuryOf(item) === century).map(item => <li key={item.id}><a href={item.path}>
        {item.imagen && <span className="event-gallery-art"><img src={item.imagen.src} alt="" width={item.imagen.width} height={item.imagen.height} loading="lazy" decoding="async"/></span>}
        <small>{eventKind(item.tipo, locale)} · {formatEventDate(item.fecha, locale)}</small>
        <h3>{item.nombre}</h3>
        <p>{item.resumen}</p>
      </a></li>)}</ol>
    </section>)}
  </Page>;
}
