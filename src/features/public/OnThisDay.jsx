// 7.1.0 · «Hoy en la Historia» on the home page. The day is chosen in the browser (Madrid time, like the
// person of the day), so the static page never depends on the day it was built. Each month is one light
// file (public/catalogos/efemerides/MM.json, from scripts/generate/generate-home.mjs).
import {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight, CalendarDays} from 'lucide-react';
import {useJson} from './publicShared.jsx';
import {todayKey} from './dailyPick.js';
import {Portrait} from './HomeDiscovery.jsx';
import {LENGTH, MONTHS, stepDay, formatDay} from './onThisDayDates.js';
import './on-this-day.css';

const SHOWN = 4;
const KIND = {
  acontecimiento: ['Acontecimiento', 'Event'], nacimiento: ['Nacimiento', 'Birth'], fallecimiento: ['Muerte', 'Death'],
  inicio: ['Comienza un gobierno', 'A reign begins'], fin: ['Termina un gobierno', 'A reign ends'],
};
const pad = n => String(n).padStart(2, '0');


function calendarNote(entry, locale) {
  if (entry.c !== 'juliano') return '';
  const en = locale === 'en';
  if (!entry.g) return en ? 'Julian calendar' : 'calendario juliano';
  const [y, m, d] = entry.g.split('-').map(Number);
  return en ? `Julian calendar; ${d} ${MONTHS.en[m - 1]} ${y} in the Gregorian` : `calendario juliano; ${d} de ${MONTHS.es[m - 1]} de ${y} en el gregoriano`;
}

export default function OnThisDay({locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es, lang = en ? 'en' : 'es';
  const [date, setDate] = useState(null);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => { const [, m, d] = todayKey().split('-').map(Number); setDate({month: m, day: d}); }, []);
  const {data, error} = useJson(`/catalogos/efemerides/${pad(date?.month || 1)}.json`);
  if (error) return null;
  const title = tr('Hoy en la Historia', 'Today in History');
  if (!date) return <section className="home-onthisday public-section" aria-busy="true" aria-label={title}><span className="home-eyebrow">{title}</span></section>;
  const choose = next => { setDate(next); setExpanded(false); };
  const entries = data?.[`${pad(date.month)}-${pad(date.day)}`] || [];
  const shown = expanded ? entries : entries.slice(0, SHOWN);
  return <section className="home-onthisday public-section" aria-labelledby="home-onthisday-title">
    <div className="home-onthisday-head">
      <div><span className="home-eyebrow"><CalendarDays size={13} aria-hidden="true"/> {title}</span><h2 id="home-onthisday-title">{formatDay(date, locale)}</h2></div>
      <div className="home-onthisday-picker" role="group" aria-label={tr('Elegir el día', 'Choose the day')}>
        <button type="button" onClick={() => choose(stepDay(date, -1))} aria-label={tr('Día anterior', 'Previous day')}><ArrowLeft size={15}/></button>
        <select aria-label={tr('Día', 'Day')} value={date.day} onChange={e => choose({...date, day: Number(e.target.value)})}>
          {Array.from({length: LENGTH[date.month - 1]}, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
        </select>
        <select aria-label={tr('Mes', 'Month')} value={date.month} onChange={e => { const month = Number(e.target.value); choose({month, day: Math.min(date.day, LENGTH[month - 1])}); }}>
          {MONTHS[lang].map((name, i) => <option key={name} value={i + 1}>{name}</option>)}
        </select>
        <button type="button" onClick={() => choose(stepDay(date, 1))} aria-label={tr('Día siguiente', 'Next day')}><ArrowRight size={15}/></button>
      </div>
    </div>
    <p className="home-onthisday-note">{tr('Acontecimientos, nacimientos, muertes y relevos de gobierno documentados con este día y mes, cada uno en el calendario de su fuente.', 'Events, births, deaths and changes of government documented on this day and month, each in the calendar of its source.')}</p>
    {!data && <p className="home-onthisday-empty" role="status">{tr('Cargando…', 'Loading…')}</p>}
    {data && !entries.length && <p className="home-onthisday-empty">{tr('No hay ninguna fecha documentada para este día. Prueba con otro.', 'No date is documented for this day. Try another.')}</p>}
    {shown.length > 0 && <ol className="home-onthisday-list">{shown.map(entry => {
      const text = entry[lang], note = calendarNote(entry, locale);
      return <li key={`${entry.k}:${entry.id}:${entry.v}:${entry.es.t}`}>
        <a className="home-onthisday-art" href={text.p} tabIndex={-1} aria-hidden="true"><Portrait id={entry.id} className="home-onthisday-portrait" sizes="56px"/></a>
        <div>
          <span className="home-onthisday-year">{entry.y}</span>
          <a className="home-onthisday-title" href={text.p}>{text.t}</a>
          <small>{KIND[entry.k][en ? 1 : 0]}{note ? ` · ${note}` : ''}{entry.f ? <> · <a href={entry.f.u} target="_blank" rel="noreferrer">{entry.f.t}</a></> : null}</small>
        </div>
      </li>;
    })}</ol>}
    {entries.length > SHOWN && <button type="button" className="home-onthisday-more" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      {expanded ? tr('Mostrar menos', 'Show fewer') : tr(`Ver las ${entries.length} fechas de este día`, `See all ${entries.length} dates of this day`)}</button>}
  </section>;
}
