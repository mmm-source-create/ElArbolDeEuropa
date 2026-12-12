// 7.5.0 · The page of one day of «Hoy en la Historia» / “Today in History”, in each language. Every date of
// the day with its kind, calendar and source, links to the previous and next day and to every day of the month,
// so that the 366 pages can be reached through plain links. Static HTML, like the A–Z index.
import {usePublicMeta, Breadcrumbs} from './publicShared.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {SITE_NAME, SITE_NAME_EN} from '../../app/siteConfig.js';
import {LENGTH, MONTHS, KIND, GROUPS, groupOf, stepDay, formatDay, dayPath, dayTitle, dayDescription, calendarNote} from './onThisDayDates.js';
import './on-this-day.css';

export default function DayPage({data, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es, lang = en ? 'en' : 'es';
  const date = {month: data.month, day: data.day}, path = dayPath(date, locale);
  const items = data.items || [];
  usePublicMeta({title: `${dayTitle(date, locale)} — ${en ? SITE_NAME_EN : SITE_NAME}`, description: dayDescription(date, items.length, locale), path});
  const previous = stepDay(date, -1), next = stepDay(date, 1);
  const GROUP_LABEL = {acontecimientos: tr('Acontecimientos', 'Events'), vidas: tr('Nacimientos y muertes', 'Births and deaths'), gobiernos: tr('Gobiernos', 'Reigns')};
  const home = en ? '/en' : '/es';
  return <div className="public-site">
    <SiteHeader locale={locale} pathname={path} prerendered/>
    <main className="public-main public-catalog day-page">
      <Breadcrumbs locale={locale} items={[{label: tr('Inicio', 'Home'), href: home}, {label: tr('Hoy en la Historia', 'Today in History'), href: home}, {label: formatDay(date, locale)}]}/>
      <section className="public-page-title"><span>{tr('Un día en la Historia', 'A day in History')}</span><h1>{data.nombre}</h1>
        <p>{tr(`${items.length} ${items.length === 1 ? 'fecha documentada' : 'fechas documentadas'}: acontecimientos, nacimientos, muertes y relevos de gobierno, cada uno en el calendario de su fuente.`, `${items.length} documented ${items.length === 1 ? 'date' : 'dates'}: events, births, deaths and changes of government, each in the calendar of its source.`)}</p></section>
      <nav className="day-page-steps" aria-label={tr('Otros días', 'Other days')}>
        <a href={dayPath(previous, locale)} rel="prev">← {formatDay(previous, locale)}</a>
        <a href={dayPath(next, locale)} rel="next">{formatDay(next, locale)} →</a>
      </nav>
      {GROUPS.map(group => {
        const list = items.filter(entry => groupOf(entry.k) === group);
        if (!list.length) return null;
        return <section key={group} className="day-page-group" aria-labelledby={`grupo-${group}`}>
          <h2 id={`grupo-${group}`}>{GROUP_LABEL[group]}</h2>
          <ol className="home-onthisday-list">{list.map(entry => {
            const text = entry[lang], note = calendarNote(entry, locale);
            return <li key={`${entry.k}:${entry.id}:${entry.v}:${entry.es.t}`} data-group={group}>
              <span className="home-onthisday-year">{entry.y}</span>
              <div className="home-onthisday-copy">
                <span className="home-onthisday-kind">{KIND[entry.k][en ? 1 : 0]}</span>
                <a className="home-onthisday-title" href={text.e || text.p}>{text.t}</a>
                {(note || entry.f) && <small>{note}{note && entry.f ? ' · ' : ''}{entry.f ? <a href={entry.f.u} target="_blank" rel="noreferrer">{tr('Fuente', 'Source')}: {entry.f.t}</a> : null}</small>}
              </div>
            </li>;
          })}</ol>
        </section>;
      })}
      <nav className="day-page-month" aria-label={tr(`Días de ${MONTHS.es[date.month - 1]}`, `Days of ${MONTHS.en[date.month - 1]}`)}>
        <h2>{tr(`Otros días de ${MONTHS.es[date.month - 1]}`, `Other days of ${MONTHS.en[date.month - 1]}`)}</h2>
        <ul>{Array.from({length: LENGTH[date.month - 1]}, (_, i) => i + 1).map(day => <li key={day}>{day === date.day
          ? <span aria-current="page">{day}</span> : <a href={dayPath({month: date.month, day}, locale)}>{day}</a>}</li>)}</ul>
      </nav>
    </main>
    <SiteFooter locale={locale}/>
  </div>;
}
