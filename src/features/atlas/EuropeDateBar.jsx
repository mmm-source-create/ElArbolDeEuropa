// 7.0.0 · The date bar of Europa and the «Cambios en este mes» list.
// Up to 1788 the bar moves by years; from January 1789 to December 1815 by
// months (V7 proposal, §3–4). A month shows the situation on its last day.
import {useEffect, useMemo, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Pause, Play, SkipForward} from 'lucide-react';
import {MONTHLY_FROM, MONTHLY_THROUGH, isMonthlyYear, effectiveMonth, stepAtlasDate, formatMonth, formatAtlasDate} from '../../domain/time/atlasDate.js';
import {civilDate, civilRange, mandatosAlFinalDelMes} from '../../domain/time/dayModel.js';
import {atlasChangeIndex, nextAtlasChange, changesInMonth, monthsWithChanges, playerStep} from '../../cartography/atlasChanges.js';
import {NAPOLEONIC_TRANSFERS} from '../../cartography/napoleonic/transfers1815.js';
import {TRANSFER_DATES, UNDATED_REASONS, undatedReason} from '../../cartography/napoleonic/dates1815.js';
import {PERSONAS} from '../../data/personas.js';
import {TL_MIN, TL_MAX} from './timelineUtils.js';
import {englishLabel} from '../english/v6/atlasPresentation.js';

export const DATE_BAR_HOME = 1200;
const SHORT = {es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']};

function describeChange(change, locale) {
  const en = locale === 'en';
  if (change.kind === 'traspaso') return en ? change.transfer.noteEn : change.transfer.note;
  const place = en ? englishLabel(change.gobierno.territorio) : change.gobierno.territorio;
  return change.tipo === 'inicio' ? `${en ? 'Begins' : 'Empieza'}: ${change.persona.nombre} · ${place}`
    : `${en ? 'Ends' : 'Termina'}: ${change.persona.nombre} · ${place}`;
}

// 7.0.1 · The player: one step every `ms` milliseconds.
const SPEEDS = [{id: 'lenta', ms: 2200, es: 'Lenta', en: 'Slow'}, {id: 'normal', ms: 1200, es: 'Normal', en: 'Normal'},
  {id: 'rapida', ms: 500, es: 'Rápida', en: 'Fast'}];

export function EuropeDateBar({year, month, onDateChange, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const current = effectiveMonth(year, month);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState('normal');
  const [mode, setMode] = useState('meses');
  const latest = useRef({year, month: current});
  latest.current = {year, month: current};
  // Any manual move stops the player.
  const go = next => { setPlaying(false); onDateChange(next); };
  const step = (delta, unit = 'month') => go(stepAtlasDate({year, month: current}, delta, {unit, min: TL_MIN, max: TL_MAX}));
  const index = useMemo(() => atlasChangeIndex(PERSONAS), []);
  const changed = monthsWithChanges(index);
  const ms = SPEEDS.find(option => option.id === speed).ms;
  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => {
      const next = playerStep(latest.current, mode, index, {min: TL_MIN});
      if (!next) { setPlaying(false); return; }
      onDateChange(next);
    }, ms);
    return () => clearTimeout(timer);
  }, [playing, year, month, mode, ms, index, onDateChange]);
  const atEnd = !playerStep({year, month: current}, mode, index, {min: TL_MIN});
  const togglePlay = () => {
    if (playing) { setPlaying(false); return; }
    // From the last date, the player starts again in January 1789.
    if (atEnd) onDateChange({year: MONTHLY_FROM, month: `${MONTHLY_FROM}-01`});
    setPlaying(true);
  };
  const next = nextAtlasChange(index, current ? civilRange(current).last : civilRange(String(year)).last);
  const goNext = () => go({year: next.year, month: isMonthlyYear(next.year) ? next.date.slice(0, 7) : null});
  const onKeyDown = event => {
    const delta = {ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1}[event.key];
    if (delta) { event.preventDefault(); step(delta, event.shiftKey ? 'year' : 'month'); return; }
    if (event.key === 'PageUp' || event.key === 'PageDown') { event.preventDefault(); step(event.key === 'PageUp' ? -1 : 1, 'year'); return; }
    if (event.key === 'Home') { event.preventDefault(); go({year: DATE_BAR_HOME, month: null}); }
    if (event.key === 'End') { event.preventDefault(); go({year: MONTHLY_THROUGH, month: `${MONTHLY_THROUGH}-12`}); }
  };
  const label = current ? formatMonth(current, locale) : String(year);
  const nextText = next ? `${formatAtlasDate(next.date, locale)} · ${describeChange(next.changes[0], locale)}` : null;
  return <section className="europe-datebar" aria-label={tr('Fecha del panorama','Date of the overview')}>
    <div className="europe-datebar-main">
      <button type="button" onClick={() => step(-1)} aria-label={current ? tr('Mes anterior','Previous month') : tr('Año anterior','Previous year')}><ChevronLeft size={16} aria-hidden="true"/></button>
      <div className="europe-datebar-value" role="slider" tabIndex={0} onKeyDown={onKeyDown}
        aria-label={tr('Fecha. Flechas: un mes desde 1789 (un año antes); Mayús + flechas: un año; Inicio: 1200; Fin: diciembre de 1815.','Date. Arrows: one month from 1789 (one year before); Shift + arrows: one year; Home: 1200; End: December 1815.')}
        aria-valuemin={TL_MIN} aria-valuemax={TL_MAX} aria-valuenow={year} aria-valuetext={label}>
        <strong>{label}</strong>
        <small>{current ? tr('Situación al final del mes','Situation at the end of the month') : year < MONTHLY_FROM ? tr('Por años hasta 1788 · por meses de 1789 a 1815','By year until 1788 · by month from 1789 to 1815') : tr('Por años','By year')}</small>
      </div>
      <button type="button" onClick={() => step(1)} aria-label={current ? tr('Mes siguiente','Next month') : tr('Año siguiente','Next year')}><ChevronRight size={16} aria-hidden="true"/></button>
      <div className="europe-datebar-player" role="group" aria-label={tr('Reproductor','Player')}>
        <button type="button" onClick={togglePlay} aria-pressed={playing}
          aria-label={playing ? tr('Pausar','Pause') : atEnd ? tr('Reproducir desde enero de 1789','Play from January 1789') : tr('Reproducir','Play')}>
          {playing ? <Pause size={15} aria-hidden="true"/> : <Play size={15} aria-hidden="true"/>}
          <span>{playing ? tr('Pausa','Pause') : tr('Reproducir','Play')}</span>
        </button>
        <select value={mode} onChange={event => setMode(event.target.value)} aria-label={tr('Avance del reproductor','Player step')}>
            <option value="meses">{tr('Mes a mes','Month by month')}</option>
            <option value="cambios">{tr('Solo meses con cambios','Only months with changes')}</option>
        </select>
        <select value={speed} onChange={event => setSpeed(event.target.value)} aria-label={tr('Velocidad del reproductor','Player speed')}>
            {SPEEDS.map(option => <option key={option.id} value={option.id}>{en ? option.en : option.es}</option>)}
        </select>
      </div>
      {next && <button type="button" className="europe-datebar-next" onClick={goNext} title={nextText}>
        <SkipForward size={14} aria-hidden="true"/><span>{tr('Siguiente cambio','Next change')}</span><small>{nextText}</small>
      </button>}
    </div>
    {current && <div className="europe-datebar-months" role="group" aria-label={tr(`Meses de ${year}. El punto marca los meses con cambios fechados.`,`Months of ${year}. The dot marks months with dated changes.`)}>
      {SHORT[en ? 'en' : 'es'].map((name, i) => {
        const value = `${year}-${String(i + 1).padStart(2, '0')}`;
        const has = changed.has(value);
        return <button key={value} type="button" aria-pressed={value === current} data-changes={has || undefined}
          aria-label={`${formatMonth(value, locale)}${has ? tr(' · con cambios',' · with changes') : ''}`} onClick={() => go({year, month: value})}>{name}</button>;
      })}
    </div>}
  </section>;
}

const calendarNote = (change, locale) => {
  if (change.calendario !== 'juliano') return '';
  const en = locale === 'en';
  const gregorian = Number.isInteger(change.dia) ? civilDate(change.dia) : null;
  return gregorian ? ` · ${en ? 'Julian calendar' : 'calendario juliano'} (${formatAtlasDate(gregorian, locale)} ${en ? 'Gregorian' : 'en el gregoriano'})`
    : ` · ${en ? 'Julian calendar' : 'calendario juliano'}`;
};

export function EuropeMonthChanges({year, month, locale = 'es', onSelect}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es, term = value => en ? englishLabel(value) : value;
  const current = effectiveMonth(year, month);
  const {governments, transfers} = useMemo(() => current ? changesInMonth(PERSONAS, current) : {governments: [], transfers: []}, [current]);
  const undated = useMemo(() => NAPOLEONIC_TRANSFERS.filter(t => t.from === year && !TRANSFER_DATES[t.id]), [year]);
  const impreciseGovernments = useMemo(() => current ? mandatosAlFinalDelMes(PERSONAS, current).filter(entry => entry.estado === 'impreciso') : [], [current]);
  if (!current) return null;
  // One line per person, date and kind of change, with all the titles it concerns.
  const byPerson = new Map();
  for (const change of governments) {
    const key = `${change.persona.id}|${change.tipo}|${change.valor}|${change.calendario || ''}`;
    if (!byPerson.has(key)) byPerson.set(key, {...change, gobiernos: []});
    byPerson.get(key).gobiernos.push(change.gobierno);
  }
  const titleOf = g => g.titulo && g.territorio && g.titulo !== g.territorio ? `${term(g.titulo)} · ${term(g.territorio)}` : term(g.titulo || g.territorio);
  const items = [
    ...transfers.map(group => ({key: `t:${group.on}:${group.source.url}:${group.source.locator}`, sort: group.on.length === 7 ? `${group.on}-99` : group.on, group})),
    ...[...byPerson.values()].map((change, i) => ({key: `g:${change.persona.id}:${i}`, sort: change.valor?.length === 10 ? change.valor : `${(change.valor || current).slice(0, 7)}-99`, change})),
  ].sort((a, b) => a.sort.localeCompare(b.sort));
  return <section className="europe-month-changes" aria-labelledby="europe-month-changes-title">
    <div className="europe-section-heading"><div><span>{formatMonth(current, locale)}</span><h2 id="europe-month-changes-title">{tr('Cambios en este mes','Changes this month')}</h2></div><b>{items.length}</b></div>
    <p className="europe-note">{tr('Relevos de gobierno y traspasos del mapa fechados dentro del mes, con su día y su calendario. El mapa muestra la situación al final del mes.','Changes of government and map transfers dated within the month, with their day and calendar. The map shows the situation at the end of the month.')}</p>
    {!items.length && <p className="europe-empty">{tr('No hay cambios fechados en este mes.','No dated changes in this month.')}</p>}
    {items.length > 0 && <ol>{items.map(({key, group, change}) => group
      ? <li key={key}><small>{formatAtlasDate(group.on, locale)}{group.precision === 'mes' ? ` · ${tr('día no conocido','day not known')}` : ''} · {en ? group.event[1] : group.event[0]}</small>
          {group.transfers.length === 1 ? <p>{en ? group.transfers[0].noteEn : group.transfers[0].note}</p>
            : <details><summary>{group.transfers.length} {tr('traspasos del mapa','map transfers')}</summary><ul>{group.transfers.map(t => <li key={t.id}>{en ? t.noteEn : t.note}</li>)}</ul></details>}
          <a href={group.source.url} target="_blank" rel="noreferrer">{group.source.title} · {en ? group.source.locatorEn : group.source.locator}</a></li>
      : <li key={key}><small>{formatAtlasDate(change.valor, locale)}{change.valor.length === 7 ? ` · ${tr('día no conocido','day not known')}` : ''}{calendarNote(change, locale)} · {change.tipo === 'inicio' ? tr('empieza su gobierno','government begins') : tr('termina su gobierno','government ends')}</small>
          <button type="button" onClick={() => onSelect(change.persona.id)}>{change.persona.nombre}</button>
          <p>{[...new Set(change.gobiernos.map(titleOf))].join('; ')}</p></li>)}</ol>}
    {(undated.length > 0 || impreciseGovernments.length > 0) && <div className="europe-month-imprecise">
      <h3>{tr('Fecha no precisa','Date not precise')}</h3>
      <p>{tr(`Estos cambios ocurrieron en ${year}, pero las fuentes no dan el mes. No se sitúan en un día inventado: el mapa los dibuja el 31 de diciembre y, hasta entonces, sus celdas llevan un rayado claro.`,`These changes happened in ${year}, but the sources do not give the month. They are not placed on an invented day: the map draws them on 31 December and, until then, their cells carry light hatching.`)}</p>
      {undated.length > 0 && <details><summary>{undated.length} {tr('traspasos del mapa','map transfers')}</summary><ul>{undated.map(t => <li key={t.id}>{en ? t.noteEn : t.note} <small>{UNDATED_REASONS[undatedReason(t.id)][en ? 1 : 0]}</small></li>)}</ul></details>}
      {impreciseGovernments.length > 0 && <details><summary>{impreciseGovernments.length} {tr('mandatos sin fecha precisa en este mes','mandates without a precise date in this month')}</summary><ul>{impreciseGovernments.map(({persona, gobierno}, i) => <li key={`${persona.id}:${i}`}><button type="button" onClick={() => onSelect(persona.id)}>{persona.nombre}</button> · {term(gobierno.territorio)} · {gobierno.desde}–{gobierno.hasta}</li>)}</ul></details>}
    </div>}
  </section>;
}
