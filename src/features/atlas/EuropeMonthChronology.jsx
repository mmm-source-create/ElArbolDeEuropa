// 7.0.6 · «En este mes»: the dated events, births and deaths of a month of 1789–1815, above the year's
// chronology. Each line keeps its source calendar and links to its source and its people.
import {formatAtlasDate, formatMonth} from '../../domain/time/atlasDate.js';
import {gregorianEquivalent} from '../../domain/time/calendars.js';
import {PERSONAS} from '../../data/personas.js';

const KINDS = {
  nacimiento: ['nacimiento', 'birth'], fallecimiento: ['fallecimiento', 'death'], batalla: ['batalla', 'battle'], tratado: ['tratado', 'treaty'],
  coronacion: ['coronación', 'coronation'], golpe: ['golpe de Estado', 'coup'], ejecucion: ['ejecución', 'execution'], revuelta: ['revuelta', 'revolt'],
  conquista: ['conquista', 'conquest'], matrimonio: ['matrimonio', 'marriage'], abdicacion: ['abdicación', 'abdication'], eleccion: ['elección', 'election'],
  pontificado: ['pontificado', 'pontificate'], sede_vacante: ['sede vacante', 'papal vacancy'], acto: ['acto', 'act'], union: ['unión', 'union'],
  acontecimiento: ['acontecimiento', 'event'],
};
const kindLabel = (kind, en) => (KINDS[kind] || KINDS.acontecimiento)[en ? 1 : 0];
const byId = new Map(PERSONAS.map(p => [p.id, p]));

// Reason shown on a protagonist card for a dated item of the month.
export function monthItemReason(item) {
  const date = {es: formatAtlasDate(item.valor, 'es'), en: formatAtlasDate(item.valor, 'en')};
  if (item.kind === 'nacimiento') return {es: `Nace el ${date.es}`, en: `Born ${date.en}`};
  if (item.kind === 'fallecimiento') return {es: `Muere el ${date.es}`, en: `Dies ${date.en}`};
  const end = item.extremo === 'fin' ? {es: ' (fin)', en: ' (end)'} : {es: '', en: ''};
  return {es: `${item.evento.titulo.es}${end.es} · ${date.es}`, en: `${item.evento.titulo.en}${end.en} · ${date.en}`};
}

export function itemDate(item, locale = 'es') {
  const en = locale === 'en';
  let text = formatAtlasDate(item.valor, locale);
  if (item.fin && item.fin.valor !== item.valor) text += ` – ${formatAtlasDate(item.fin.valor, locale)}`;
  if (item.precision === 'mes') text += en ? ' · day not known' : ' · día no conocido';
  if (item.calendario === 'juliano') {
    const gregorian = gregorianEquivalent(item.valor, 'juliano');
    text += en ? ` · Julian calendar${gregorian ? ` (${formatAtlasDate(gregorian, 'en')} Gregorian)` : ''}` : ` · calendario juliano${gregorian ? ` (${formatAtlasDate(gregorian, 'es')} en el gregoriano)` : ''}`;
  }
  return text;
}

export function MonthChronology({month, items, locale = 'es', onSelect}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  return <div className="europe-month-chronology">
    <h3>{tr('En este mes','This month')} <small>{formatMonth(month, locale)}</small></h3>
    {!items.length && <p className="europe-empty">{tr('Ningún acontecimiento, nacimiento ni muerte del registro tiene fecha dentro de este mes.','No event, birth or death in the registry is dated within this month.')}</p>}
    {items.length > 0 && <ol>{items.map(item => {
      const people = item.persona ? [item.persona] : (item.evento.personas || []).map(id => byId.get(id)).filter(Boolean);
      const title = item.evento ? `${item.evento.titulo[en ? 'en' : 'es']}${item.extremo === 'fin' ? tr(' · termina', ' · ends') : ''}`
        : item.kind === 'nacimiento' ? tr(`Nace ${item.persona.nombre}`, `Birth of ${item.persona.nombre}`) : tr(`Muere ${item.persona.nombre}`, `Death of ${item.persona.nombre}`);
      const source = (item.evento?.fuentes || item.fuentes || [])[0];
      return <li key={item.evento ? `e:${item.evento.id}:${item.extremo || ''}` : `${item.kind}:${item.persona.id}`}>
        <small>{itemDate(item, locale)} · {kindLabel(item.evento ? item.evento.tipo : item.kind, en)}</small>
        <p className="europe-month-chronology-title">{title}</p>
        {people.length > 0 && <div className="europe-event-people">{people.map(p => <button key={p.id} type="button" onClick={() => onSelect(p.id)}>{p.nombre}</button>)}</div>}
        {source?.url && <a href={source.url} target="_blank" rel="noreferrer">{source.title}{(en ? source.locatorEn : source.locator) ? ` · ${en ? source.locatorEn : source.locator}` : ''}</a>}
      </li>;
    })}</ol>}
  </div>;
}
