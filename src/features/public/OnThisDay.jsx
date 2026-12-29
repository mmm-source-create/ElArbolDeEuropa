// The day on the home page: the person of the day and «Hoy en la Historia», under one date. The day is chosen in the
// browser (Madrid time), so the static page never depends on the day it was built. Each month is one light file
// (public/catalogos/efemerides/MM.json, from scripts/generate/generate-home.mjs); the page of the day has every date,
// with its sources.
import {useEffect, useRef, useState} from 'react';
import {ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Map as MapIcon, RotateCcw} from 'lucide-react';
import {useJson} from './publicShared.jsx';
import {pickOfTheDay, todayKey} from './dailyPick.js';
import Portrait from './Portrait.jsx';
import {useTables} from '../../utils/useTables.js';
import {portraitOf} from './portraitEntry.js';
import {documentaryLife} from '../../domain/time/documentaryDates.js';
import {LENGTH, MONTHS, datesToShow, dayKey, dayPath, formatDay, stepDay} from './onThisDayDates.js';
import './on-this-day.css';

const pad = n => String(n).padStart(2, '0');

const COPY = {
  es: {section: 'La fecha de hoy', other: 'Elegir otro día', back: 'Volver a hoy', pick: 'Elegir el día', day: 'Día', month: 'Mes', previous: 'Día anterior', next: 'Día siguiente',
    person: 'Persona del día', house: name => /^(?:Da|Della) /.test(name) ? `casa ${name}` : `casa de ${name}`, biography: 'Leer su biografía', atlas: 'Ver en el Atlas', today: 'Hoy en la Historia', another: 'Ese día en la Historia', all: n => `Ver las ${n} fechas de este día`, page: 'Página de este día'},
  en: {section: 'Today’s date', other: 'Choose another day', back: 'Back to today', pick: 'Choose the day', day: 'Day', month: 'Month', previous: 'Previous day', next: 'Next day',
    person: 'Person of the day', house: name => name.includes('House') ? name : /^(?:Da|Della) /.test(name) ? `${name} family` : `House of ${name}`, biography: 'Read the biography', atlas: 'See in the Atlas', today: 'Today in History', another: 'That day in History', all: n => `See all ${n} dates of this day`, page: 'Page of this day'},
};

function Select({label, value, onChange, children, focus}) {
  const node = useRef(null);
  useEffect(() => { if (focus) node.current?.focus(); }, [focus]);
  return <span className="home-onthisday-select">
    <select ref={node} aria-label={label} value={value} onChange={e => onChange(Number(e.target.value))}>{children}</select>
    <ChevronDown size={14} aria-hidden="true"/>
  </span>;
}

function DayPicker({date, isToday, onChange, onToday, copy, locale}) {
  return <div className="home-onthisday-controls">
    {/* Before the picker: the controls sit on the right, so the button grows leftwards and nothing else moves. */}
    {!isToday && <button type="button" className="home-onthisday-today" onClick={onToday}><RotateCcw size={14} aria-hidden="true"/> {copy.back}</button>}
    <div className="home-onthisday-picker" role="group" aria-label={copy.pick}>
      <button type="button" onClick={() => onChange(stepDay(date, -1))} aria-label={copy.previous}><ChevronLeft size={16}/></button>
      <Select label={copy.day} value={date.day} onChange={day => onChange({...date, day})} focus>
        {Array.from({length: LENGTH[date.month - 1]}, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
      </Select>
      <Select label={copy.month} value={date.month} onChange={month => onChange({month, day: Math.min(date.day, LENGTH[month - 1])})}>
        {MONTHS[locale].map((name, i) => <option key={name} value={i + 1}>{name}</option>)}
      </Select>
      <button type="button" onClick={() => onChange(stepDay(date, 1))} aria-label={copy.next}><ChevronRight size={16}/></button>
    </div>
  </div>;
}

// A skeleton with the shape of the finished block: what is already known (label and buttons) can be read from the start.
function DailyPerson({picks, dayOfYear, copy, locale}) {
  const pick = dayOfYear ? pickOfTheDay(picks, dayOfYear) : null;
  const {data, error} = useJson(pick && `/catalogos/recomendaciones/${pick.block}.json`);
  const person = pick && data?.items[pick.index], text = person?.[locale];
  if (error) return null;
  const dates = person ? documentaryLife(person, locale).replace(/\s*–\s*/, '–').replace(/^\?–\?$/, '') : '';
  return <div className="home-daily" aria-busy={!person}>
    <h3>{copy.person}</h3>
    {person ? <a className="home-daily-art" href={text.path} tabIndex={-1} aria-hidden="true"><Portrait id={person.id} name={text.nombre} locale={locale} className="home-photo" sizes="(max-width: 650px) 100vw, 260px"/></a>
      : <span className="home-daily-art home-photo home-sk" aria-hidden="true"/>}
    <div className="home-daily-copy">
      {person ? <>
        <strong><a href={text.path}>{text.nombre}</a></strong>
        <p className="home-daily-meta">{[dates, text.casa ? copy.house(text.casa) : text.titulo].filter(Boolean).join(', ')}</p>
        <p className="home-daily-text">{text.texto}</p>
        <div className="home-daily-actions">
          <a className="public-primary" href={text.path}>{copy.biography} <ArrowRight size={16}/></a>
          <a className="public-secondary" href={`${text.path}?atlas=1`}><MapIcon size={16}/> {copy.atlas}</a>
        </div>
      </> : <div aria-hidden="true">
        <span className="home-sk home-sk-title"/><span className="home-sk home-sk-meta"/>
        <span className="home-sk-lines">{[0, 1, 2, 3, 4].map(i => <i key={i} className="home-sk"/>)}</span>
        <span className="home-daily-actions"><span className="public-primary">{copy.biography} <ArrowRight size={16}/></span><span className="public-secondary"><MapIcon size={16}/> {copy.atlas}</span></span>
      </div>}
    </div>
  </div>;
}

function Dates({date, isToday, copy, locale}) {
  useTables();
  const {data, error} = useJson(date && `/catalogos/efemerides/${pad(date.month)}.json`);
  if (error) return null;
  const entries = date && data ? data[dayKey(date)] || [] : null;
  return <div className="home-onthisday" aria-busy={!entries}>
    <h3>{isToday ? copy.today : copy.another}</h3>
    {!entries ? <ol aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <li key={i}><span className="home-onthisday-art home-sk"/><span className="home-sk home-sk-line"/></li>)}</ol>
      : <ol>{datesToShow(entries, id => Boolean(portraitOf(id))).map(entry => {
        const text = entry[locale];
        return <li key={`${entry.k}:${entry.id}:${entry.v}:${entry.es.t}`}><a href={text.e || text.p}>
          <Portrait id={entry.id} locale={locale} className="home-onthisday-art" sizes="56px"/><strong>{entry.y}</strong><span>{text.t}</span>
        </a></li>;
      })}</ol>}
    {date && <a className="home-link" href={dayPath(date, locale)}>{entries?.length > 5 ? copy.all(entries.length) : copy.page}</a>}
  </div>;
}

export default function OnThisDay({locale = 'es', picks}) {
  const copy = COPY[locale];
  const [today, setToday] = useState(null);
  const [chosen, setChosen] = useState(null);
  const [open, setOpen] = useState(false);
  useEffect(() => { const [year, month, day] = todayKey().split('-').map(Number); setToday({year, month, day}); }, []);
  const date = chosen || today, isToday = !date || (date.month === today.month && date.day === today.day);
  return <section className="home-section home-day" aria-label={copy.section}>
    <div className="home-head">
      {date ? <h2>{formatDay(date, locale)}</h2> : <span className="home-sk home-sk-day" aria-hidden="true"/>}
      {open && date ? <DayPicker date={date} isToday={isToday} onChange={setChosen} onToday={() => setChosen(null)} copy={copy} locale={locale}/>
        : <button type="button" className="home-link" onClick={() => setOpen(true)}>{copy.other}</button>}
    </div>
    <div className="home-day-body">
      <DailyPerson picks={picks} dayOfYear={date && `${today.year}-${dayKey(date)}`} copy={copy} locale={locale}/>
      <Dates date={date} isToday={isToday} copy={copy} locale={locale}/>
    </div>
  </section>;
}
