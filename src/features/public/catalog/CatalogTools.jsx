import {useId, useState} from 'react';
import {LayoutGrid, List, Search, SlidersHorizontal, X} from 'lucide-react';
import Breadcrumbs from '../../../components/Breadcrumbs.jsx';
import './catalog.css';

// 14.6.0 · One set of controls for the indexes of people, dynasties and territories. They take two rows, so
// the results start on the first screen; every filter in use is a chip that removes itself.

const SEARCH_ID = 'buscar';

// `search`: the page opens with other things, so a magnifier beside the title goes straight to the search box.
export function CatalogHeader({title, description, locale, search = null}) {
  const en = locale === 'en';
  const toSearch = event => {
    const input = document.getElementById(SEARCH_ID);
    if (!input) return;
    event.preventDefault();
    input.focus({preventScroll: true});
    input.closest('.catalog-tools').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start'});
  };
  return <>
    <Breadcrumbs locale={locale} items={[{label: en ? 'Home' : 'Inicio', href: en ? '/en' : '/es'}, {label: title}]}/>
    <header className="catalog-title"><h1>{title}</h1>{search && <a className="catalog-to-search" href={`#${SEARCH_ID}`} onClick={toSearch} aria-label={search} title={search}><Search size={20} aria-hidden="true"/></a>}<p>{description}</p></header>
  </>;
}

// `folded` keeps the filters behind their button on every screen, not only on phones.
// `filters`: [{key, label, value, options: [[value, label, count]], text?}]. A filter without options is a year.
export default function CatalogTools({locale = 'es', label, query, placeholder, filters, order, orders, view, viewReady = true, onChange, onView, status, link, folded = false}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const [open, setOpen] = useState(false), id = useId();
  const active = filters.filter(filter => filter.value);
  const textOf = filter => filter.options ? filter.options.find(([value]) => String(value) === filter.value)?.[1] || filter.value : `${filter.label} ${filter.value}`;
  const clear = () => onChange(Object.fromEntries([['query', ''], ...filters.map(filter => [filter.key, ''])]));
  return <section className="catalog-tools" data-folded={folded || undefined} aria-label={label}>
    <div className="catalog-bar">
      <label className="public-search"><Search size={16} aria-hidden="true"/><input id={SEARCH_ID} type="search" value={query} onChange={event => onChange({query: event.target.value})} placeholder={placeholder} aria-label={placeholder.replace('…', '')}/></label>
      <button type="button" className="catalog-filters-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}><SlidersHorizontal size={16} aria-hidden="true"/>{tr('Filtros', 'Filters')}{active.length > 0 && <b>{active.length}</b>}</button>
      <label className="catalog-order"><span>{tr('Ordenar por', 'Sort by')}</span><select value={order} onChange={event => onChange({order: event.target.value})}>{orders.map(([value, text]) => <option key={value} value={value}>{text}</option>)}</select></label>
      <div className="catalog-view" data-pending={viewReady ? undefined : ''} role="group" aria-label={tr('Vista', 'View')}>
        <button type="button" aria-pressed={view === 'gallery'} onClick={() => onView('gallery')}><LayoutGrid size={16} aria-hidden="true"/><span>{tr('Galería', 'Gallery')}</span></button>
        <button type="button" aria-pressed={view === 'list'} onClick={() => onView('list')}><List size={16} aria-hidden="true"/><span>{tr('Lista', 'List')}</span></button>
      </div>
    </div>
    <div className="catalog-filters" id={id} data-open={open || undefined}>{filters.map(filter => filter.options
      ? <select key={filter.key} aria-label={filter.label} data-active={filter.value ? '' : undefined} value={filter.value} onChange={event => onChange({[filter.key]: event.target.value})}>
        <option value="">{filter.label}</option>
        {filter.options.map(([value, text, count]) => <option key={value} value={value} disabled={count === 0 && String(value) !== filter.value}>{text}{count !== undefined && ` (${count})`}</option>)}
      </select>
      : <input key={filter.key} type="number" inputMode="numeric" aria-label={filter.text || filter.label} title={filter.text} data-active={filter.value ? '' : undefined} value={filter.value} placeholder={filter.label} onChange={event => onChange({[filter.key]: event.target.value})}/>)}
    </div>
    <div className="catalog-status">
      <p role="status">{status}</p>
      {(active.length > 0 || query) && <ul className="catalog-chips" aria-label={tr('Filtros activos', 'Active filters')}>
        {query && <li><button type="button" onClick={() => onChange({query: ''})} aria-label={`${tr('Quitar la búsqueda', 'Remove the search')}: ${query}`}>«{query}»<X size={14} aria-hidden="true"/></button></li>}
        {active.map(filter => <li key={filter.key}><button type="button" onClick={() => onChange({[filter.key]: ''})} aria-label={`${tr('Quitar el filtro', 'Remove the filter')}: ${textOf(filter)}`}>{textOf(filter)}<X size={14} aria-hidden="true"/></button></li>)}
        {active.length + Boolean(query) > 1 && <li><button type="button" className="catalog-clear" onClick={clear}>{tr('Quitar todos', 'Clear all')}</button></li>}
      </ul>}
      {link}
    </div>
  </section>;
}

// The static page cannot know whether the reader prefers the list, so it carries both views and
// catalog.css shows the chosen one from the first paint. Once `ready`, only that view remains.
// `children` draws the results: true for the list.
export function CatalogResults({ready, view, children}) {
  return ['gallery', 'list'].filter(name => !ready || name === view).map(name => <div key={name} className={ready ? undefined : `catalog-first-${name}`}>{children(name === 'list')}</div>);
}
// Rows of the list in the static page: enough for a tall screen.
export const FIRST_ROWS = 24;

export function MoreCards({shown, total, onMore, locale}) {
  if (shown >= total) return null;
  return <button type="button" className="public-secondary people-more" onClick={onMore}>{locale === 'en' ? 'Show more' : 'Ver más'} ({total - shown} {locale === 'en' ? 'remaining' : 'restantes'})</button>;
}
