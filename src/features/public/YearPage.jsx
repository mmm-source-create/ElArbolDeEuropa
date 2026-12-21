import {uniqueSources, canonicalSourceIndex, uniqueIndexes} from '../../content/uniqueSources.js';
// 8.5.0 · «Europa por años»: the page of one year (/es/europa/<año>, /en/europe/<year>) and the index of all of
// them (/es/europa, /en/europe). Static HTML: the map of that year (the same image as the home time line, in the
// light and the dark theme), what was happening with its sources, who ruled, a few figures computed from the data
// for that year and the dated events around it, with links to the Atlas, people, territories and events.
import React from 'react';
import {usePublicMeta, Breadcrumbs} from './publicShared.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {catalogMeta} from './publicMeta.js';
import {homeMapImage} from './homeMapAssets.js';
import {formatEventDate} from './eventDates.js';
import Linked, {linkedParts} from './LinkedText.jsx';
import {YEARS, yearPath, YEAR_INDEX, YEAR_INDEX_SLUG} from '../../content/anios/rutas.js';
import './events.css';
import './years.css';

const number = (n, locale) => Number(n || 0).toLocaleString(locale === 'en' ? 'en-GB' : 'es-ES');

function Page({locale, path, children}) {
  return <div className="public-site">
    <SiteHeader locale={locale} pathname={path} prerendered/>
    <main className="public-main public-catalog event-page year-page">{children}</main>
    <SiteFooter locale={locale}/>
  </div>;
}

function YearMap({year, alt, atlas, locale, priority = true}) {
  const en = locale === 'en';
  const src = dark => homeMapImage(year, dark), small = dark => homeMapImage(year, dark, true);
  const image = dark => <img className={dark ? 'year-map-dark' : 'year-map-light'} src={src(dark)} srcSet={`${small(dark)} 800w, ${src(dark)} 2000w`} sizes="(max-width: 860px) 94vw, 1100px" width="2000" height="1524" alt={alt} loading={dark || !priority ? 'lazy' : undefined} fetchPriority={!dark && priority ? 'high' : undefined} decoding="async"/>;
  return <figure className="year-map">
    <a href={atlas} aria-label={en ? `Open Europe in ${year} in the interactive Atlas` : `Abrir Europa en ${year} en el Atlas interactivo`}>{image(false)}{image(true)}</a>
    <figcaption>{en ? `Europe in ${year}, from the Atlas data. Each colour is a state; open the Atlas to see its name, its ruler and its borders year by year.` : `Europa en ${year}, según los datos del Atlas. Cada color es un Estado; abre el Atlas para ver su nombre, su gobernante y sus fronteras año a año.`}</figcaption>
  </figure>;
}

function YearNav({current, locale}) {
  const en = locale === 'en';
  return <nav className="year-page-years" aria-label={en ? 'Europe year by year' : 'Europa por años'}>
    {YEARS.map(year => year === current ? <span key={year} aria-current="page">{year}</span> : <a key={year} href={yearPath(year, locale)}>{year}</a>)}
  </nav>;
}

export default function YearPage({data, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  usePublicMeta(catalogMeta(data.slug, data));
  const [summaryParts, ...sectionParts] = linkedParts([data.resumen, ...data.secciones.map(part => part.texto)], data.enlaces);
  const home = en ? '/en' : '/es';
  const c = data.cifras || {};
  return <Page locale={locale} path={data.path}>
    <Breadcrumbs locale={locale} items={[{label: tr('Inicio', 'Home'), href: home}, {label: tr('Europa por años', 'Europe year by year'), href: YEAR_INDEX[locale]}, {label: String(data.anio)}]}/>
    <header className="public-page-title event-page-head">
      <span>{tr('Europa por años', 'Europe year by year')}</span>
      <h1>{data.nombre}</h1>
      <p className="event-page-summary"><Linked parts={summaryParts}/></p>
      <dl className="event-page-facts">
        <div><dt>{tr('Fecha de referencia', 'Reference date')}</dt><dd>{tr(`el año ${data.anio}: mapa, gobernantes y cifras corresponden a ese año en los datos del Atlas`, `the year ${data.anio}: map, rulers and figures are those of that year in the Atlas data`)}</dd></div>
      </dl>
      <p className="event-page-actions"><a className="event-page-map" href={data.mapa.atlas}>{tr(`Abrir ${data.anio} en el Atlas interactivo`, `Open ${data.anio} in the interactive Atlas`)}</a></p>
    </header>
    <YearMap year={data.anio} alt={data.mapa.alt} atlas={data.mapa.atlas} locale={locale}/>
    <dl className="year-page-figures" aria-label={tr(`Cifras de ${data.anio}`, `Figures for ${data.anio}`)}>
      <div><dt>{tr('Unidades políticas en el mapa', 'Political units on the map')}</dt><dd>{number(c.estados, locale)}</dd></div>
      <div><dt>{tr('Gobernantes en ejercicio en el Atlas', 'Rulers in office in the Atlas')}</dt><dd>{number(c.soberanos, locale)}</dd></div>
      <div><dt>{tr('Personas del árbol con vida', 'People in the tree alive')}</dt><dd>{number(c.personas, locale)}</dd></div>
      <div><dt>{tr(`Fechas registradas a ±${c.ventana} años`, `Recorded dates within ±${c.ventana} years`)}</dt><dd>{number(c.fechas, locale)}</dd></div>
    </dl>
    <div className="event-page-body">
      <article className="public-long-bio event-page-text" aria-label={tr('Qué estaba ocurriendo', 'What was happening')}>
        {data.secciones.map((part, index) => <section key={part.titulo}>
          <h2>{part.titulo}</h2>
          <p><Linked parts={sectionParts[index]}/></p>
          {!!part.fuentes?.length && <p className="public-long-bio-refs">{tr('Fuentes:', 'Sources:')} {uniqueIndexes(part.fuentes, canonicalSourceIndex(data.fuentes)).map((n, i) => data.fuentes[n] && <React.Fragment key={n}>{i > 0 && ' · '}<a href={data.fuentes[n].url} target="_blank" rel="noreferrer">{data.fuentes[n].titulo}</a></React.Fragment>)}</p>}
        </section>)}
      </article>
      <aside className="event-page-side">
        {!!data.hitos?.length && <section className="public-content-card year-page-dates"><h2>{tr(`Fechas en torno a ${data.anio}`, `Dates around ${data.anio}`)}</h2><ol>
          {data.hitos.map(item => <li key={`${item.fecha}-${item.titulo}`}><small>{formatEventDate({valor: item.fecha, precision: item.precision}, locale)}</small>{item.path ? <a href={item.path}>{item.titulo}</a> : <span>{item.titulo}</span>}</li>)}
        </ol></section>}
      </aside>
    </div>
    {!!data.gobernantes?.length && <section className="year-page-rulers" aria-labelledby="gobernantes">
      <h2 id="gobernantes">{tr(`Quién gobernaba en ${data.anio}`, `Who ruled in ${data.anio}`)}</h2>
      <p>{tr('Los gobernantes de los Estados del mapa que tienen ficha en el árbol, de mayor a menor extensión en el mapa. Si un reinado empezó o terminó ese año, figuran los dos.', 'The rulers of the states on the map who have a page in the tree, from the largest holdings on the map to the smallest. When a reign began or ended that year, both rulers are listed.')}</p>
      <ul>{data.gobernantes.map(person => <li key={person.id}>
        <a href={person.path}><strong>{person.nombre}</strong></a>{person.es && <small> · ES</small>}
        <span>{person.reinos.map((reign, i) => <React.Fragment key={reign.path}>{i > 0 && ', '}<a href={reign.path}>{reign.nombre}</a> <small>{reign.desde}–{reign.hasta}</small></React.Fragment>)}</span>
      </li>)}</ul>
    </section>}
    <section className="public-content-card event-page-sources"><h2>{tr('Fuentes', 'Sources')}</h2><ul>
      {uniqueSources(data.fuentes).map(f => <li key={`${f.url}-${f.localizador || ''}`}><a href={f.url} target="_blank" rel="noreferrer">{f.titulo}</a>{f.localizador && <small> · {f.localizador}</small>}</li>)}
      <li>{tr('Mapa, gobernantes y cifras: datos del Atlas para ese año; las fuentes de cada frontera y de cada reinado están en las fichas de territorio y de persona.', 'Map, rulers and figures: the Atlas data for that year; the sources for each border and each reign are on the territory and person pages.')}</li>
    </ul></section>
    <YearNav current={data.anio} locale={locale}/>
    <nav className="event-page-steps" aria-label={tr('Otros años', 'Other years')}>
      {data.anterior ? <a href={data.anterior.path} rel="prev">← {tr(`Europa en ${data.anterior.anio}`, `Europe in ${data.anterior.anio}`)}</a> : <span/>}
      {data.siguiente ? <a href={data.siguiente.path} rel="next">{tr(`Europa en ${data.siguiente.anio}`, `Europe in ${data.siguiente.anio}`)} →</a> : <span/>}
    </nav>
  </Page>;
}

export function YearsIndexPage({data, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  usePublicMeta(catalogMeta(YEAR_INDEX_SLUG[locale], data));
  const home = en ? '/en' : '/es';
  return <Page locale={locale} path={YEAR_INDEX[locale]}>
    <Breadcrumbs locale={locale} items={[{label: tr('Inicio', 'Home'), href: home}, {label: tr('Europa por años', 'Europe year by year')}]}/>
    <section className="public-page-title"><span>{tr('Europa por años', 'Europe year by year')}</span><h1>{data.nombre}</h1>
      <p>{tr(`${data.items.length} momentos de la historia de Europa, de ${data.items[0]?.anio} a ${data.items.at(-1)?.anio}: el mapa político de cada año, quién gobernaba y qué estaba ocurriendo, con sus fuentes.`, `${data.items.length} moments in European history, from ${data.items[0]?.anio} to ${data.items.at(-1)?.anio}: the political map of each year, who ruled and what was happening, with sources.`)}</p></section>
    <ol className="year-index-list">{data.items.map(item => <li key={item.anio}>
      <a href={item.path}>{[false, true].map(dark => <img key={dark ? 'd' : 'l'} className={dark ? 'year-map-dark' : 'year-map-light'} src={homeMapImage(item.anio, dark, true)} width="800" height="610" alt={dark ? '' : tr(`Mapa de Europa en ${item.anio}`, `Map of Europe in ${item.anio}`)} loading="lazy" decoding="async"/>)}<strong>{item.nombre}</strong></a>
      <p>{item.resumen}</p>
      <small>{tr(`${number(item.estados, locale)} unidades políticas en el mapa · ${number(item.soberanos, locale)} gobernantes en ejercicio`, `${number(item.estados, locale)} political units on the map · ${number(item.soberanos, locale)} rulers in office`)}</small>
    </li>)}</ol>
  </Page>;
}
