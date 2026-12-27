// The figures of the whole Atlas (scripts/lib/statistics.mjs), as static HTML in both languages.
import {Breadcrumbs, usePublicMeta} from './publicShared.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import Crowny from '../../components/crowny/Crowny.jsx';
import abaco from '../../components/crowny/poses/abaco.js';
import {centuryLabel} from './centuries.js';
import {STATISTICS_META} from './statisticsRoutes.js';
import './statistics.css';

const share = (value, max) => ({'--share': `${(value / max * 100).toFixed(1)}%`});

function Ranking({title, items, number}) {
  const max = items[0]?.total;
  return <section className="stats-block"><h2>{title}</h2>
    <ol className="stats-bars">{items.map(item => <li key={item.path} style={share(item.total, max)}><a href={item.path}>{item.name}</a><b>{number(item.total)}</b></li>)}</ol>
  </section>;
}

function Records({title, items}) {
  return <section className="stats-block"><h2>{title}</h2>
    <ol className="stats-records">{items.map(item => <li key={item.path}><b>{item.figure}</b><span><a href={item.path}>{item.name}</a>{item.detail && <small>{item.detail}</small>}</span></li>)}</ol>
  </section>;
}

export default function StatisticsPage({data, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const meta = STATISTICS_META[en ? 'en' : 'es'];
  usePublicMeta(meta);
  const number = value => value.toLocaleString(en ? 'en-GB' : 'es-ES', {useGrouping: 'always'});
  const catalogue = {people: tr('/es/personas', '/en/people'), dynasties: tr('/es/dinastias', '/en/dynasties'), territories: tr('/es/territorios', '/en/territories')};
  const {coverage} = data, peak = Math.max(...data.centuries.map(([, total]) => total));
  const figures = [
    [data.people, tr('personas', 'people'), catalogue.people],
    [data.dynasties, tr('dinastías', 'dynasties'), catalogue.dynasties],
    [data.territories, tr('territorios', 'territories'), catalogue.territories],
    [data.rulers, tr('personas que gobernaron', 'people who ruled')],
    [data.marriages, tr('matrimonios', 'marriages')],
    [data.lovers, tr('relaciones de amantes', 'love affairs')],
  ];
  const gaps = [
    [coverage.uncertain, tr('Datos aproximados, discutidos o inferidos', 'Approximate, disputed or inferred facts')],
    [coverage.withoutParents, tr('Personas sin padres registrados', 'People without recorded parents')],
    [coverage.incompleteDates, tr('Personas con fecha de nacimiento o muerte incompleta', 'People with an incomplete birth or death date')],
    [coverage.territoryGaps, tr('Huecos de más de 50 años entre dos gobiernos de un territorio', 'Gaps of more than 50 years between two governments of a territory')],
  ];
  return <div className="public-site">
    <SiteHeader locale={locale} pathname={meta.path} prerendered/>
    <main className="public-main stats-page">
      <Breadcrumbs locale={locale} items={[{label: tr('Inicio', 'Home'), href: tr('/es', '/en')}, {label: meta.heading}]}/>
      <header><Crowny pose={abaco} size={150}/><h1>{meta.heading}</h1><p>{tr('Lo que contiene hoy el Atlas, contado sobre la base completa.', 'What the Atlas holds today, counted over the whole database.')}</p></header>
      <dl className="stats-figures">{figures.map(([value, label, href]) => <div key={label}><dt>{href ? <a href={href}>{label}</a> : label}</dt><dd>{number(value)}</dd></div>)}</dl>

      <section className="stats-block"><h2>{tr('Personas por siglo', 'People by century')}</h2>
        <p>{tr('Según el año de nacimiento o, si no se conoce, el de muerte.', 'By year of birth or, when unknown, of death.')}</p>
        <ol className="stats-centuries">{data.centuries.map(([century, total]) => <li key={century} style={{'--bar': (total / peak).toFixed(3)}}><b>{number(total)}</b><i aria-hidden="true"/><a href={`${catalogue.people}?siglo=${century}`} aria-label={`${centuryLabel(century, locale)}: ${number(total)}`}>{centuryLabel(century, locale).slice(3)}</a></li>)}</ol>
      </section>

      <div className="stats-pair">
        <Ranking title={tr('Dinastías con más personas', 'Dynasties with most people')} items={data.houses} number={number}/>
        <Ranking title={tr('Territorios con más personas', 'Territories with most people')} items={data.lands} number={number}/>
      </div>
      <div className="stats-pair">
        <Records title={tr('Los gobiernos más largos', 'The longest reigns')} items={data.longest.map(item => ({...item, figure: `${item.years} ${tr('años', 'years')}`, detail: `${item.territory}, ${item.from}–${item.to}`}))}/>
        <Records title={tr('Con más hijos en el Atlas', 'Most children in the Atlas')} items={data.children.map(item => ({...item, figure: `${item.total} ${tr('hijos', 'children')}`}))}/>
      </div>

      <section className="stats-block" id={tr('cobertura', 'coverage')}><h2>{tr('Datos con fuente precisa', 'Facts with a precise source')}</h2>
        <p>{tr(`${number(coverage.sourced)} de ${number(coverage.claims)} datos enlazan con el pasaje concreto de una fuente. Los demás se apoyan en la bibliografía general de la ficha.`, `${number(coverage.sourced)} of ${number(coverage.claims)} facts link to a precise passage in a source. The rest rely on the general bibliography of the profile.`)}</p>
        <div className="stats-pair">
          <ul className="stats-bars">{coverage.fields.map(({name, sourced, total}) => <li key={name} style={share(sourced, total)}><span>{name}</span><b>{Math.round(sourced / total * 100)} %</b></li>)}</ul>
          <dl className="stats-gaps">{gaps.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{number(value)}</dd></div>)}</dl>
        </div>
      </section>
    </main>
    <SiteFooter locale={locale}/>
  </div>;
}
