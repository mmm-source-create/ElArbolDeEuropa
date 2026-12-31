import {useEffect, useMemo, useId, useRef, useState} from 'react';
import {ArrowRight, Search, X} from 'lucide-react';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import Crowny from '../../components/crowny/Crowny.jsx';
import SITE_META from '../../generated/siteMeta.json';
import {homeSearchResults} from './homeSearch.js';
import './home-search.css';

const COPY = {
  es: {label:'Buscar en el Atlas',placeholder:'Personas, dinastías, territorios o historias…',hint:'Busca por nombre o por parentesco, como «abuelo de Carlos V».',loading:'Buscando…',error:'No se pudo cargar el buscador.',retry:'Reintentar',empty:'Sin coincidencias. Prueba otro nombre o variante.',clear:'Borrar búsqueda',results:'Resultados de búsqueda',types:{person:'Persona',dynasty:'Dinastía',territory:'Territorio',story:'Historia',event:'Acontecimiento',question:'Pregunta',year:'Año'}},
  en: {label:'Search the Atlas',placeholder:'People, dynasties, territories or stories…',hint:'Search by name or by kinship, such as “grandfather of Charles V”.',loading:'Searching…',error:'Search could not load.',retry:'Try again',empty:'No matches. Try another name or spelling.',clear:'Clear search',results:'Search results',types:{person:'Person',dynasty:'Dynasty',territory:'Territory',story:'Story',event:'Event',question:'Question',year:'Year'}},
};
export default function HomeSearch({locale = 'es'}) {
  const language = locale === 'en' ? 'en' : 'es', copy = COPY[language], id = useId(), input = useRef(null);
  const [interested,setInterested]=useState(false);
  const [query,setQuery] = useState(''), [index,setIndex] = useState(null), [status,setStatus] = useState('idle'), [retry,setRetry] = useState(0);
  const active = query.trim().length >= 2, shouldLoad=active||interested, url = `/catalogos/search-${language}.json?v=${encodeURIComponent(SITE_META.buildVersion)}`;
  useEffect(() => {
    if (!shouldLoad) return;
    let cancelled = false;
    setStatus('loading');
    loadJsonAsset(url).then(data => {if (!cancelled) {setIndex(data.items);setStatus('ready');}}).catch(() => {if (!cancelled) setStatus('error');});
    return () => {cancelled = true;};
  },[shouldLoad,url,retry]);
  // «Abuelo de Carlos V»: the code comes with the index and the family ties only when a relative is asked for.
  const [kin,setKin]=useState(null),[family,setFamily]=useState(null),relative=useMemo(()=>kin?.readKin(query,language) || null,[kin,query,language]),wantsFamily=Boolean(relative);
  useEffect(() => {if (shouldLoad) import('../search/kinSearch.js').then(setKin).catch(() => {});},[shouldLoad]);
  useEffect(() => {if (wantsFamily) loadJsonAsset(`/catalogos/familia.json?v=${encodeURIComponent(SITE_META.buildVersion)}`).then(setFamily).catch(() => setFamily({p:[]}));},[wantsFamily]);
  const results = useMemo(()=>{
    if (!index) return [];
    const relatives = kin && family ? kin.kinGroups(index,family,relative,language).flatMap(group => group.items.map(item => ({...item,label:group.title}))) : [];
    return relatives.length ? relatives : homeSearchResults(index,query);
  },[index,query,kin,family,relative,language]);
  // The drawing of an empty search arrives only when a search is empty.
  const empty = active && status === 'ready' && !results.length && !(wantsFamily && !family), [duda,setDuda] = useState(null);
  useEffect(() => {if (empty) import('../../components/crowny/poses/duda.js').then(module => setDuda(module.default)).catch(() => {});},[empty]);
  return <section className={`home-search${active ? ' is-active' : ''}`} aria-label={copy.label}>
    <form action={language === 'en' ? '/en/people' : '/es/personas'} method="get" role="search" onSubmit={event => {if (results.length) {event.preventDefault();window.location.assign(results[0].path);} else if (status === 'loading') event.preventDefault();}}>
      <label htmlFor={id}>{copy.label}</label>
      <div className="home-search-field"><Search size={20} aria-hidden="true"/><input ref={input} onFocus={()=>setInterested(true)} onPointerEnter={()=>setInterested(true)} id={id} type="search" name="q" value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => {if (event.key === 'Escape') setQuery('');}} placeholder={copy.placeholder} aria-describedby={`${id}-hint`} autoComplete="off"/><button type="button" className="home-search-clear" hidden={!query} onClick={() => {setQuery('');input.current?.focus();}} aria-label={copy.clear}><X size={16} aria-hidden="true"/></button></div>
      <p id={`${id}-hint`} className="home-search-hint">{copy.hint}</p>
    </form>
    {active && <div className="home-search-results" aria-busy={status === 'loading'}>
      <p role="status" className={empty ? 'crowny-empty' : undefined}>{empty && duda && <Crowny pose={duda} size={88}/>}<span>{status === 'error' ? copy.error : status !== 'ready' || (wantsFamily && !family) ? copy.loading : results.length ? `${copy.results} · ${results.length}` : copy.empty}</span></p>
      {status === 'error' && <button className="public-secondary" type="button" onClick={() => setRetry(value => value + 1)}>{copy.retry}</button>}
      {!!results.length && <ul aria-label={copy.results}>{results.map(item => <li key={`${item.label || ''}${item.path}`}><a href={item.path}><span><small>{item.label || copy.types[item.type]}</small><strong>{item.name}</strong>{item.collections?.length ? <span className="home-search-collections">{item.collections.map(label=><span key={label}>{label}</span>)}</span> : item.context && <span>{item.context}</span>}</span><ArrowRight size={16} aria-hidden="true"/></a></li>)}</ul>}
    </div>}
  </section>;
}
