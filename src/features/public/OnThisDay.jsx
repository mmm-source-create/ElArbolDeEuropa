// 7.1.0 · «Hoy en la Historia» on the home page. The day is chosen in the browser (Madrid time, like the
// person of the day), so the static page never depends on the day it was built. Each month is one light
// file (public/catalogos/efemerides/MM.json, from scripts/generate/generate-home.mjs).
// 7.2.1 · One capsule for the date (arrows, day, month and a return to today), filters by kind and a
// list in the style of the home panels.
// 7.5.0 · A link to the page of the chosen day.
// 7.5.2 · «Back to today» goes left of the picker, so the picker and the page link keep their place.
import {useEffect, useState} from 'react';
import {ChevronDown, ChevronLeft, ChevronRight, CalendarDays, RotateCcw} from 'lucide-react';
import {useJson} from './publicShared.jsx';
import {todayKey} from './dailyPick.js';
import {Portrait} from './HomeDiscovery.jsx';
import {LENGTH, MONTHS, stepDay, formatDay, KIND, GROUPS, groupOf, calendarNote, dayPath} from './onThisDayDates.js';
import './on-this-day.css';

// Six dates on a computer and three on a phone; the narrow count is applied in on-this-day.css.
const SHOWN = 6, SHOWN_PHONE = 3;
const pad = n => String(n).padStart(2, '0');

function Select({label, value, onChange, children}) {
  return <span className="home-onthisday-select">
    <select aria-label={label} value={value} onChange={e => onChange(Number(e.target.value))}>{children}</select>
    <ChevronDown size={14} aria-hidden="true"/>
  </span>;
}

// 7.9.0: the filters and the first six rows of the list, as placeholders.
function ListSkeleton({filters}) {
  return <div className="home-onthisday-skeleton" aria-hidden="true">
    {filters && <div className="home-onthisday-filters">{[64, 128, 152, 92].map((width, i) => <i key={i} className="home-sk home-sk-chip" style={{width}}/>)}</div>}
    <ol className="home-onthisday-list">{Array.from({length: SHOWN}, (_, i) => <li key={i}>
      <span className="home-onthisday-year"><i className="home-sk home-sk-year"/></span>
      <span className="home-onthisday-art home-sk"/>
      <span className="home-onthisday-copy"><i className="home-sk home-sk-kind"/><i className="home-sk home-sk-line"/><i className="home-sk home-sk-line short"/></span>
    </li>)}</ol>
    <i className="home-sk home-sk-more"/>
  </div>;
}

export default function OnThisDay({locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es, lang = en ? 'en' : 'es';
  const [today, setToday] = useState(null);
  const [date, setDate] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [filter, setFilter] = useState('all');
  useEffect(() => { const [, m, d] = todayKey().split('-').map(Number); setToday({month: m, day: d}); setDate({month: m, day: d}); }, []);
  const {data, error} = useJson(`/catalogos/efemerides/${pad(date?.month || 1)}.json`);
  if (error) return null;
  const title = tr('Hoy en la Historia', 'Today in History');
  // 7.9.0: until the day is known, a skeleton of the whole section (date, picker,
  // note, filters and six rows) keeps its final height.
  if (!date) return <section className="home-onthisday public-section" aria-busy="true" aria-label={title}>
    <div className="home-onthisday-head" aria-hidden="true">
      <div className="home-onthisday-heading"><span className="home-eyebrow"><CalendarDays size={13}/> {title}</span><span className="home-sk home-sk-day"/></div>
      <div className="home-onthisday-controls"><span className="home-sk home-sk-picker"/><span className="home-sk home-sk-link"/></div>
    </div>
    <span className="home-sk home-sk-note" aria-hidden="true"/>
    <ListSkeleton filters/>
  </section>;
  const choose = next => { setDate(next); setExpanded(false); setFilter('all'); };
  const isToday = today && date.month === today.month && date.day === today.day;
  const entries = data?.[`${pad(date.month)}-${pad(date.day)}`] || [];
  const counts = Object.fromEntries(GROUPS.map(group => [group, entries.filter(e => groupOf(e.k) === group).length]));
  const visible = filter === 'all' ? entries : entries.filter(e => groupOf(e.k) === filter);
  const shown = expanded ? visible : visible.slice(0, SHOWN);
  const GROUP_LABEL = {acontecimientos: tr('Acontecimientos', 'Events'), vidas: tr('Nacimientos y muertes', 'Births and deaths'), gobiernos: tr('Gobiernos', 'Reigns')};
  return <section className="home-onthisday public-section" aria-labelledby="home-onthisday-title">
    <div className="home-onthisday-head">
      <div className="home-onthisday-heading">
        <span className="home-eyebrow"><CalendarDays size={13} aria-hidden="true"/> {isToday ? title : tr('Un día en la Historia', 'A day in History')}</span>
        <h2 id="home-onthisday-title">{formatDay(date, locale)}</h2>
      </div>
      <div className="home-onthisday-controls">
        {/* 7.5.2 · Before the picker: the controls sit on the right, so the button grows leftwards and nothing else moves. */}
        {!isToday && today && <button type="button" className="home-onthisday-today" onClick={() => choose(today)}><RotateCcw size={13} aria-hidden="true"/> {tr('Volver a hoy', 'Back to today')}</button>}
        <div className="home-onthisday-picker" role="group" aria-label={tr('Elegir el día', 'Choose the day')}>
          <button type="button" onClick={() => choose(stepDay(date, -1))} aria-label={tr('Día anterior', 'Previous day')}><ChevronLeft size={17}/></button>
          <Select label={tr('Día', 'Day')} value={date.day} onChange={day => choose({...date, day})}>
            {Array.from({length: LENGTH[date.month - 1]}, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
          </Select>
          <Select label={tr('Mes', 'Month')} value={date.month} onChange={month => choose({month, day: Math.min(date.day, LENGTH[month - 1])})}>
            {MONTHS[lang].map((name, i) => <option key={name} value={i + 1}>{name}</option>)}
          </Select>
          <button type="button" onClick={() => choose(stepDay(date, 1))} aria-label={tr('Día siguiente', 'Next day')}><ChevronRight size={17}/></button>
        </div>
        <a className="home-onthisday-page" href={dayPath(date, locale)}>{tr('Página del día', 'Page of the day')}</a>
      </div>
    </div>
    <p className="home-onthisday-note">{tr('Lo que ocurrió un día como este: acontecimientos, nacimientos, muertes y relevos de gobierno, cada uno en el calendario de su fuente.', 'What happened on a day like this: events, births, deaths and changes of government, each in the calendar of its source.')} <a href={en ? '/en/events' : '/es/eventos'}>{tr('Ver todos los acontecimientos', 'Browse all events')} →</a></p>
    {entries.length > 0 && <div className="home-onthisday-filters" role="group" aria-label={tr('Filtrar por tipo', 'Filter by kind')}>
      <button type="button" aria-pressed={filter === 'all'} onClick={() => { setFilter('all'); setExpanded(false); }}>{tr('Todo', 'All')} <span>{entries.length}</span></button>
      {GROUPS.filter(group => counts[group]).map(group => <button type="button" key={group} data-group={group} aria-pressed={filter === group} onClick={() => { setFilter(group); setExpanded(false); }}>
        {GROUP_LABEL[group]} <span>{counts[group]}</span></button>)}
    </div>}
    {!data && <><span className="home-onthisday-status" role="status">{tr('Cargando…', 'Loading…')}</span><ListSkeleton filters/></>}
    {data && !entries.length && <p className="home-onthisday-empty">{tr('No hay ninguna fecha documentada para este día. Prueba con otro.', 'No date is documented for this day. Try another.')}</p>}
    {shown.length > 0 && <ol className={`home-onthisday-list${expanded ? ' is-expanded' : ''}`}>{shown.map(entry => {
      const text = entry[lang], note = calendarNote(entry, locale);
      return <li key={`${entry.k}:${entry.id}:${entry.v}:${entry.es.t}`} data-group={groupOf(entry.k)}>
        <span className="home-onthisday-year">{entry.y}</span>
        <a className="home-onthisday-art" href={text.p} tabIndex={-1} aria-hidden="true"><Portrait id={entry.id} locale={locale} className="home-onthisday-portrait" sizes="48px"/></a>
        <div className="home-onthisday-copy">
          <span className="home-onthisday-kind">{KIND[entry.k][en ? 1 : 0]}</span>
          <a className="home-onthisday-title" href={text.e || text.p}>{text.t}</a>
          {(note || entry.f) && <small>{note}{note && entry.f ? ' · ' : ''}{entry.f ? <a href={entry.f.u} target="_blank" rel="noreferrer">{tr('Fuente', 'Source')}: {entry.f.t}</a> : null}</small>}
        </div>
      </li>;
    })}</ol>}
    {visible.length > SHOWN_PHONE && <button type="button" className={`home-onthisday-more${visible.length > SHOWN ? '' : ' is-phone'}`} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      {expanded ? tr('Mostrar menos', 'Show fewer') : tr(`Ver las ${visible.length} fechas`, `See all ${visible.length} dates`)}<ChevronDown size={15} aria-hidden="true"/></button>}
  </section>;
}
