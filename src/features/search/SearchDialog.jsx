import {useDeferredValue, useEffect, useId, useMemo, useRef, useState} from 'react';
import {ArrowRight, BookOpen, ChartColumn, CalendarDays, CircleHelp, Crown, GitBranch, Landmark, LibraryBig, Link2, List, Map as MapIcon, MapPin, MessageCircleQuestion, Scale, Search, Shield, X} from 'lucide-react';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import SITE_META from '../../generated/siteMeta.json' with {type: 'json'};
import {groupedMatches} from './searchModel.js';
import {kinGroups, readKin} from './kinSearch.js';
import {SEARCH_TOOLS} from './tools.js';
import './search.css';

const COPY = {
  es: {title: 'Buscar en toda la web', placeholder: 'Un nombre, un lugar, un año…', kin: 'También por parentesco:', examples: ['Abuelos de Carlos V', 'Hijos de Isabel la Católica'], close: 'Cerrar', clear: 'Borrar', loading: 'Buscando…', error: 'No se pudo cargar el buscador.', retry: 'Reintentar',
    empty: 'Sin resultados. Prueba con otra forma del nombre.', count: n => `${n} ${n === 1 ? 'resultado' : 'resultados'}`, move: 'moverse', open: 'abrir', leave: 'cerrar',
    types: {person: 'Personas', dynasty: 'Dinastías', territory: 'Territorios', event: 'Acontecimientos', story: 'Historias', question: 'Preguntas', year: 'Años', tool: 'Herramientas del Atlas'},
    all: {person: ['Ver todas las personas', '/es/personas'], dynasty: ['Ver todas las dinastías', '/es/dinastias'], territory: ['Ver todos los territorios', '/es/territorios']}},
  en: {title: 'Search the whole site', placeholder: 'A name, a place, a year…', kin: 'Relatives too:', examples: ['Grandparents of Charles V', 'Philip II’s wives'], close: 'Close', clear: 'Clear', loading: 'Searching…', error: 'Search could not load.', retry: 'Try again',
    empty: 'No results. Try another form of the name.', count: n => `${n} ${n === 1 ? 'result' : 'results'}`, move: 'move', open: 'open', leave: 'close',
    types: {person: 'People', dynasty: 'Dynasties', territory: 'Territories', event: 'Events', story: 'Stories', question: 'Questions', year: 'Years', tool: 'Atlas tools'},
    all: {person: ['See all the people', '/en/people'], dynasty: ['See all the dynasties', '/en/dynasties'], territory: ['See all the territories', '/en/territories']}},
};
const ICONS = {person: Crown, dynasty: Shield, territory: MapPin, event: Landmark, story: BookOpen, question: MessageCircleQuestion, year: CalendarDays};
const TOOL_ICONS = {atlas: GitBranch, link: Link2, map: MapIcon, calendar: CalendarDays, question: MessageCircleQuestion, list: List, numbers: ChartColumn, scale: Scale, book: LibraryBig, help: CircleHelp};

function Picture({item}) {
  const Icon = item.type === 'tool' ? TOOL_ICONS[item.icon] : ICONS[item.type];
  return <span className={`search-picture is-${item.type}`} aria-hidden="true">{item.image
    ? <img src={item.image} alt="" width="40" height="40" decoding="async" style={{objectPosition: item.position || '50% 20%'}}/> : <Icon size={20} strokeWidth={1.65}/>}</span>;
}

export default function SearchDialog({locale = 'es', close}) {
  const en = locale === 'en', copy = COPY[en ? 'en' : 'es'], id = useId(), tools = SEARCH_TOOLS[en ? 'en' : 'es'];
  const dialog = useRef(null), input = useRef(null), list = useRef(null);
  const [query, setQuery] = useState(''), [items, setItems] = useState(null), [failed, setFailed] = useState(false), [attempt, setAttempt] = useState(0), [active, setActive] = useState(0);
  const asked = useDeferredValue(query), searching = asked.trim().length >= 2;
  useEffect(() => { const box = dialog.current; if (!box.open) box.showModal(); input.current.focus(); return () => box.close(); }, []);
  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    loadJsonAsset(`/catalogos/search-${en ? 'en' : 'es'}.json?v=${encodeURIComponent(SITE_META.buildVersion)}`).then(data => { if (!cancelled) setItems(data.items); }).catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, [en, attempt]);

  // The family ties are downloaded only when a relative is asked for: «abuelo de Carlos V».
  const relative = useMemo(() => readKin(asked, en ? 'en' : 'es'), [asked, en]), wantsFamily = Boolean(relative);
  const [family, setFamily] = useState(null), [noFamily, setNoFamily] = useState(false), broken = failed || (wantsFamily && noFamily);
  useEffect(() => {
    if (!wantsFamily) return;
    let cancelled = false;
    setNoFamily(false);
    loadJsonAsset(`/catalogos/familia.json?v=${encodeURIComponent(SITE_META.buildVersion)}`).then(data => { if (!cancelled) setFamily(data); }).catch(() => { if (!cancelled) setNoFamily(true); });
    return () => { cancelled = true; };
  }, [wantsFamily, attempt]);

  const groups = useMemo(() => searching ? [...kinGroups(items || [], family, relative, en ? 'en' : 'es'), ...groupedMatches(items || [], asked, {locale: en ? 'en' : 'es', tools})] : [{type: 'tool', total: tools.length, items: tools}], [items, asked, searching, en, tools, family, relative]);
  // The rows in the order in which they are read: the arrows go through them.
  const rows = useMemo(() => groups.flatMap(group => {
    const all = copy.all[group.type], more = searching && all && group.total > group.items.length;
    return [...group.items.map(item => ({group: group.type, item, path: item.path})), ...(more ? [{group: group.type, all: all[0], path: `${all[1]}?q=${encodeURIComponent(asked.trim())}`}] : [])];
  }), [groups, copy, searching, asked]);
  const total = groups.reduce((sum, group) => sum + group.total, 0), waiting = searching && (!items || (wantsFamily && !family)) && !broken;
  const chosen = Math.min(active, rows.length - 1);
  useEffect(() => { setActive(0); list.current?.scrollTo?.({top: 0}); }, [asked]);

  const move = step => {
    if (!rows.length) return;
    const next = (chosen + step + rows.length) % rows.length;
    setActive(next);
    list.current?.querySelector(`[data-row="${next}"]`)?.scrollIntoView?.({block: 'nearest'});
  };
  const onKeyDown = event => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); move(event.key === 'ArrowDown' ? 1 : -1); }
    else if (event.key === 'Enter') {
      event.preventDefault();
      // What is on screen may be one letter behind what has just been typed.
      const link = query === asked && !waiting && list.current?.querySelector(`[data-row="${chosen}"]`);
      if (link) { if (event.metaKey || event.ctrlKey) window.open(link.href, '_blank', 'noopener'); else link.click(); }
    }
  };
  let row = -1;
  return <dialog ref={dialog} className="site-search" aria-label={copy.title} onKeyDown={event => { event.stopPropagation(); if (event.key?.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) event.preventDefault(); }} onClose={close} onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === dialog.current) close(); }}>
    <div className="site-search-box">
      <div className="site-search-field">
        <Search size={20} strokeWidth={1.65} aria-hidden="true"/>
        <input ref={input} type="text" inputMode="search" enterKeyHint="go" role="combobox" aria-label={copy.title} aria-expanded={rows.length > 0} aria-controls={`${id}-list`} aria-autocomplete="list" aria-activedescendant={rows.length ? `${id}-${chosen}` : undefined}
          autoComplete="off" autoCorrect="off" spellCheck="false" placeholder={copy.placeholder} value={query} onChange={event => setQuery(event.target.value)} onKeyDown={onKeyDown}/>
        {query && <button type="button" className="site-search-clear" onClick={() => { setQuery(''); input.current.focus(); }}>{copy.clear}</button>}
        <button type="button" className="site-search-close" aria-label={copy.close} onClick={close}><X size={20} strokeWidth={1.65} aria-hidden="true"/></button>
      </div>
      <div className="site-search-results" ref={list} aria-busy={waiting}>
        <p role="status" className={broken || waiting || (searching && !rows.length) ? 'site-search-note' : 'site-search-status'}>{broken ? copy.error : waiting ? copy.loading : !searching ? '' : rows.length ? copy.count(total) : copy.empty}</p>
        {broken && <button type="button" className="site-search-retry" onClick={() => setAttempt(value => value + 1)}>{copy.retry}</button>}
        {!searching && <p className="site-search-kin">{copy.kin} {copy.examples.map(example => <button type="button" key={example} onClick={() => { setQuery(example); input.current.focus(); }}>{example}</button>)}</p>}
        <div role="listbox" id={`${id}-list`} aria-label={copy.title}>
          {!waiting && groups.map(group => <div role="group" key={group.type} aria-labelledby={`${id}-${group.type}`}>
            <h2 id={`${id}-${group.type}`}>{group.title || copy.types[group.type]}</h2>
            {rows.filter(entry => entry.group === group.type).map(({item, all, path}) => {
              row += 1;
              const own = row;
              return <a key={path} id={`${id}-${own}`} data-row={own} className={all ? 'is-all' : undefined} role="option" aria-selected={own === chosen} tabIndex={-1} href={path} onPointerMove={() => { if (own !== chosen) setActive(own); }}>
                {all ? <span>{all}</span> : <><Picture item={item}/><span className="search-text"><strong>{item.name}</strong>{item.context && <small>{item.context}</small>}</span></>}
                <ArrowRight size={16} aria-hidden="true"/>
              </a>;
            })}
          </div>)}
        </div>
      </div>
      <p className="site-search-keys" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> {copy.move}</span><span><kbd>↵</kbd> {copy.open}</span><span><kbd>Esc</kbd> {copy.leave}</span></p>
    </div>
  </dialog>;
}
