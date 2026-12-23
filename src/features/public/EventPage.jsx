import {uniqueSources, canonicalSourceIndex, uniqueIndexes} from '../../content/uniqueSources.js';
// 8.1.0 · The page of an event (/es/evento/<slug>, /en/event/<slug>) and the index of all events
// (/es/eventos, /en/events). Static HTML, like the day pages: the date with its calendar and source, a link to
// the map of its year and to the page of its day, the explanation with links to the people it names, its
// protagonists, houses, territories and stories, and the sources of each section.
import {ClaimLink} from '../../components/ClaimLink.jsx';
import React from 'react';
import {usePublicMeta, Breadcrumbs, PersonaMiniCard} from './publicShared.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {catalogMeta} from './publicMeta.js';
import {dayPath} from './onThisDayDates.js';
import {eventKind, formatEventDate, eventCalendarLabel, eventDateNotes} from './eventDates.js';
export {eventKind, formatEventDate} from './eventDates.js';
import Linked, {linkedParts} from './LinkedText.jsx';
import {EVENT_INDEX, EVENT_INDEX_SLUG} from '../../content/eventos/rutas.js';
import {yearPath, yearPageNear} from '../../content/anios/rutas.js';
import './events.css';

const calendarLabel = eventCalendarLabel;


function Page({locale, path, children}) {
  return <div className="public-site">
    <SiteHeader locale={locale} pathname={path} prerendered/>
    <main className="public-main public-catalog event-page">{children}</main>
    <SiteFooter locale={locale}/>
  </div>;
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
  const home = en ? '/en' : '/es';
  const nearYear = yearPageNear(data.anio);
  return <Page locale={locale} path={data.path}>
    <Breadcrumbs locale={locale} items={[{label: tr('Inicio', 'Home'), href: home}, {label: tr('Acontecimientos', 'Events'), href: EVENT_INDEX[locale]}, {label: data.nombre}]}/>
    <header className="public-page-title event-page-head">
      <span>{eventKind(data.tipo, locale)} · {data.anio}</span>
      <h1>{data.nombre}</h1>
      <p className="event-page-summary"><Linked parts={summaryParts}/></p>
      <dl className="event-page-facts">
        <div><dt>{tr('Fecha', 'Date')}</dt><dd>{data.fecha.precision === 'dia' && month && day ? <a href={dayPath({month, day}, locale)}>{formatEventDate(data.fecha, locale)}</a> : formatEventDate(data.fecha, locale)}{calendar && <small> · {calendar}</small>}{data.fechaFuente && <small> · <a href={data.fechaFuente.url} target="_blank" rel="noreferrer">{tr('Fuente de la fecha', 'Source for the date')}</a></small>}</dd></div>
        {!!dateNotes.length && <div className="event-date-note"><dt>{tr('Datación', 'Dating')}</dt><dd>{dateNotes.join(' ')}</dd></div>}
        {data.lugar && <div><dt>{tr('Lugar', 'Place')}</dt><dd>{data.lugar}</dd></div>}
      </dl>
      <p className="event-page-actions">{!data.matrimonio && !!data.consecuencias?.length && <><a className="event-page-map" href="#consecuencias">{tr('Consecuencias políticas','Political consequences')} ↓</a>{' '}</>}<a className="event-page-map" href={data.mapa}>{tr(`Ver Europa en ${data.anio} en el mapa`, `See Europe in ${data.anio} on the map`)}</a>{nearYear && <> <a className="event-page-map" href={yearPath(nearYear, locale)}>{tr(`Europa en ${nearYear}`, `Europe in ${nearYear}`)}</a></>}</p>
    </header>
    {data.matrimonio && <Marriage data={data} locale={locale} tr={tr}/>}
    {data.imagen && <figure className="event-artwork">
      <a href={data.imagen.source} target="_blank" rel="noreferrer" aria-label={tr('Consultar la obra y sus créditos', 'View the artwork and its credits')}>
        <img src={data.imagen.src} srcSet={data.imagen.srcSet} sizes="(max-width: 720px) 92vw, 1100px" width={data.imagen.width} height={data.imagen.height} alt={data.imagen.alt} fetchPriority="high" decoding="async"/>
      </a>
      <figcaption><strong>{data.imagen.title}</strong><span>{data.imagen.caption}</span><small>{data.imagen.artist} · {data.imagen.date} · {data.imagen.collection} · <a href={data.imagen.licenseUrl} target="_blank" rel="noreferrer">{data.imagen.license}</a> · <a href={data.imagen.source} target="_blank" rel="noreferrer">{tr('Fuente y créditos', 'Source and credits')}</a></small></figcaption>
    </figure>}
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
            <ClaimLink anchor={`evidence-section-${index+1}`} en={en} pending/>
          </details>
        </section>)}
        {data.pacto && <p className="event-page-actions event-section-maps"><a className="event-page-map" href={data.pacto.path}>{data.pacto.nombre} →</a></p>}
        {data.consecuencias?.filter(c=>c.section==null&&!c.phase).map((c,i) => <section id={i===0 ? "consecuencias" : undefined} key={c.url}>
          <h2>{tr('Consecuencias políticas', 'Political consequences')}</h2>
          <p>{c.texto}</p>
          <p className="public-long-bio-refs"><a href={c.url}>{c.titulo}</a> · {c.localizador}</p>
          <ClaimLink anchor="consecuencias" en={en} pending/>
        </section>)}
      </article>
      <aside className="event-page-side">
        {!data.matrimonio && !!data.personas?.length && <section className="public-content-card"><h2>{tr('Protagonistas', 'People involved')}</h2><div className="event-page-people">{data.personas.map(p => <React.Fragment key={p.id}><PersonaMiniCard persona={p} compact locale={locale}/>{data.roles?.[p.id] && <small className="event-role">{data.roles[p.id]}</small>}</React.Fragment>)}</div></section>}
        {!!data.dinastias?.length && <section className="public-content-card"><h2>{tr('Casas', 'Houses')}</h2><ul>{data.dinastias.map(d => <li key={d.path}><a href={d.path}>{d.nombre}{d.es ? ' · ES' : ''}</a></li>)}</ul></section>}
        {!!data.territorios?.length && <section className="public-content-card"><h2>{tr('Territorios', 'Territories')}</h2><ul>{data.territorios.map(t => <li key={t.path}><a href={t.path}>{t.nombre}{t.es ? ' · ES' : ''}</a></li>)}</ul></section>}
        {!!data.historias?.length && <section className="public-content-card"><h2>{tr('En las historias', 'In the stories')}</h2><ul>{data.historias.map(h => <li key={h.path}><a href={h.path}>{h.titulo}</a>{h.capitulo && <small>{h.capitulo}</small>}</li>)}</ul></section>}
      </aside>
    </div>
    <section className="public-content-card event-page-sources"><h2>{tr('Fuentes', 'Sources')}</h2><ul>
      {uniqueSources([data.fechaFuente, ...data.fuentes]).map(f => <li key={f.url}><a href={f.url} target="_blank" rel="noreferrer">{f.titulo}</a>{f.localizador && <small> · {f.localizador}</small>}</li>)}
    </ul></section>
    <nav className="event-page-steps" aria-label={tr('Otros acontecimientos', 'Other events')}>
      {data.anterior ? <a href={data.anterior.path} rel="prev">← {data.anterior.nombre} ({data.anterior.anio})</a> : <span/>}
      {data.siguiente ? <a href={data.siguiente.path} rel="next">{data.siguiente.nombre} ({data.siguiente.anio}) →</a> : <span/>}
    </nav>
  </Page>;
}

export function EventsIndexPage({data, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  usePublicMeta(catalogMeta(EVENT_INDEX_SLUG[locale], data));
  const centuries = [...new Set(data.items.map(item => Math.floor((item.anio - 1) / 100) + 1))];
  const home = en ? '/en' : '/es';
  const roman = n => ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX'][n] || String(n);
  return <Page locale={locale} path={EVENT_INDEX[locale]}>
    <Breadcrumbs locale={locale} items={[{label: tr('Inicio', 'Home'), href: home}, {label: tr('Acontecimientos', 'Events')}]}/>
    <section className="public-page-title"><span>{tr('Acontecimientos', 'Events')}</span><h1>{data.nombre}</h1>
      <p>{tr(`${data.items.length} acontecimientos con página propia, entre ellos matrimonios, batallas y tratados. Así se explica qué ocurrió, quiénes intervinieron y en qué fuentes se apoya cada dato.`, `${data.items.length} events, including marriages, battles and treaties. Explore the people involved and the sources for each account.`)}</p></section>
    <nav className="event-highlights" aria-label={tr('Selección de acontecimientos','Selected events')}>
      {[['marriages',tr('Matrimonios dinásticos','Dynastic marriages'),item=>item.tipo==='matrimonio'],
        ['pacts',tr('Tratados y sucesiones','Treaties and successions'),item=>['tratado','union','reparto','sancion','ley','eleccion','sucesion'].includes(item.tipo)],
        ['consequences',tr('Batallas y sucesiones','Battles and successions'),item=>['nancy-1477','bosworth-1485','mohacs-1526'].includes(item.id)]
      ].map(([key,title,include])=><section className="public-content-card" key={key}>
        <h2>{title}</h2>
        {data.items.filter(include).map(item=><a key={item.id} href={item.path}><span>{item.anio}</span> {item.nombre}</a>)}
      </section>)}
    </nav>
    {centuries.map(century => <section key={century} className="event-index-century" aria-labelledby={`siglo-${century}`}>
      <h2 id={`siglo-${century}`}>{en ? `${century}${century % 10 === 1 && century !== 11 ? 'st' : century % 10 === 2 && century !== 12 ? 'nd' : century % 10 === 3 && century !== 13 ? 'rd' : 'th'} century` : `Siglo ${roman(century)}`}</h2>
      <ol className="event-index-list">{data.items.filter(item => Math.floor((item.anio - 1) / 100) + 1 === century).map(item => <li key={item.id}>
        <span className="event-index-year">{item.anio}</span>
        <div><a href={item.path}>{item.nombre}</a><small>{eventKind(item.tipo, locale)} · {formatEventDate(item.fecha, locale)}{item.lugar ? ` · ${item.lugar}` : ''}</small><p>{item.resumen}</p></div>
      </li>)}</ol>
    </section>)}
  </Page>;
}
