// 14.5.0 · A person's governments drawn over the years of their life. Each row opens its titles with exact
// dates, status, note and evidence: it replaces the list of recorded governments, and works without JavaScript.
import React from 'react';
import {ChevronDown} from 'lucide-react';
import {CLAIM_TEXTS_621} from '../../english/claimTexts621.js';
import {EvidenceMark} from '../../../components/EvidencePanel.jsx';
import {gobiernosDe} from '../../../domain/genealogy/personAccessors.js';
import {governmentDateRange, governmentCalendarLabel} from '../../../domain/time/governmentDates.js';
import {etiquetaClaseGobierno} from '../../../domain/people/personLabels.js';
import {profileLabel, profileNote, profileEntityPath} from '../../english/profilePresentation.js';
import {lifeYears} from './lifeYears.js';

const ROWS_SHOWN = 16;
const KINDS = {sovereign: ['Gobierno', 'Rule'], delegated: ['Regencia o gobierno delegado', 'Regency or delegated rule'], disputed: ['Disputado u ocupado', 'Disputed or occupied'], titular: ['Título sin gobierno efectivo', 'Title without effective rule']};

// A step that leaves between four and eight years on the axis, whatever the length of the life.
export function axisYears(from, to) {
  const step = [1, 2, 5, 10, 20, 25, 50].find(n => (to - from) / n <= 7) || 100;
  const years = [];
  for (let year = Math.ceil(from / step) * step; year <= to; year += step) years.push(year);
  return years;
}

export default function ReignChart({persona, claims = [], locale = 'es'}) {
  const en = locale === 'en', t = (es, english) => en ? english : es;
  const gobiernos = gobiernosDe(persona), rows = persona.lineaGobiernos || [];
  if (!rows.length) return null;
  const spans = rows.flatMap(row => row.spans.flat());
  const from = Math.min(...spans, ...(Number.isFinite(persona.nac) ? [persona.nac] : []));
  const to = Math.max(...spans, ...(Number.isFinite(persona.muer) ? [persona.muer] : []), from + 1);
  const at = year => (year - from) / (to - from) * 100;
  const bar = ([a, b]) => ({left: `${at(a).toFixed(2)}%`, width: `${(Math.max(at(b) - at(a), 0)).toFixed(2)}%`});
  const years = axisYears(from, to), kinds = Object.keys(KINDS).filter(kind => rows.some(row => row.kind === kind));
  const life = Number.isFinite(persona.nac) && Number.isFinite(persona.muer);
  const events = (persona.eventos || []).filter(event => event.anio >= from && event.anio <= to);

  const mandate = index => {
    const g = gobiernos[index];
    const claim = claims.find(c => c.field === 'Gobierno' && c.value.territorio === g.territorio && c.interval.from === g.desde && c.interval.to === g.hasta && c.value.titulo === g.titulo);
    const path = profileEntityPath('territorio', g.territorio, locale), note = g.nota && (en && CLAIM_TEXTS_621[g.nota] || profileNote(persona, g.nota));
    const status = [...new Set([etiquetaClaseGobierno(persona, g), g.condicion].filter(Boolean).map(text => profileLabel(persona, text)))];
    return <li key={index}><span><strong>{profileLabel(persona, g.titulo)}</strong> · <a href={path}>{profileLabel(persona, g.territorio) || t('Territorio', 'Territory')}{en && path.startsWith('/es/') ? ' · ES' : ''}</a></span>
      <b>{governmentDateRange(g, locale)}</b>
      <small>{status.join(' · ')}{governmentCalendarLabel(g, locale) && ` · ${governmentCalendarLabel(g, locale)}`} {claim && <EvidenceMark claim={claim} locale={locale}/>}</small>
      {note && <small>{note}</small>}</li>;
  };
  const row = (item, index) => {
    const name = item.labels.map(text => profileLabel(persona, text)).join(' / ');
    const single = item.mandates.length === 1 && gobiernos[item.mandates[0]];
    const range = item.spans.length ? item.spans.map(([a, b]) => a === b ? a : `${a}–${b}`).join(', ') : t('sin fecha', 'undated');
    return <details className={`reign is-${item.kind}`} key={index}>
      <summary><span className="reign-name"><strong>{name}</strong><small>{single ? profileLabel(persona, single.titulo) : t(`${item.mandates.length} títulos`, `${item.mandates.length} titles`)}</small></span>
        <span className="reign-track" aria-hidden="true">{item.spans.map((span, i) => <i key={i} style={bar(span)}/>)}</span>
        <span className="reign-years">{range}</span><ChevronDown size={16} aria-hidden="true"/></summary>
      <ul>{item.mandates.map(mandate)}</ul>
    </details>;
  };
  const rest = rows.length > ROWS_SHOWN + 2 ? rows.slice(ROWS_SHOWN) : [];
  return <div className="reign-chart">
    {kinds.length > 1 && <ul className="reign-key">{kinds.map(kind => <li key={kind} className={`is-${kind}`}><i aria-hidden="true"/>{KINDS[kind][en ? 1 : 0]}</li>)}</ul>}
    <div className="reign-rows">
      <div className="reign-axis" aria-hidden="true"><span>{years.map(year => <i key={year} style={{left: `${at(year).toFixed(2)}%`}}><b>{year}</b></i>)}</span></div>
      {life && <div className="reign is-life"><div className="reign-summary"><span className="reign-name"><strong>{t('Vida', 'Life')}</strong>{!!events.length && <small>{t('Con sus acontecimientos', 'With their events')}</small>}</span>
        <span className="reign-track" aria-hidden="true"><i style={bar([persona.nac, persona.muer])}/>{events.map(event => <em key={event.p} style={{left: `${at(event.anio).toFixed(2)}%`}} title={`${event.anio} · ${event.t}`}/>)}</span>
        <span className="reign-years">{lifeYears(persona, locale)}</span></div></div>}
      {(rest.length ? rows.slice(0, ROWS_SHOWN) : rows).map(row)}
      {!!rest.length && <details className="reign-more"><summary>{t(`Ver ${rest.length} más`, `Show ${rest.length} more`)}</summary>{rest.map((item, i) => row(item, i + ROWS_SHOWN))}</details>}
    </div>
  </div>;
}
