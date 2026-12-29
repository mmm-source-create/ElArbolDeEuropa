// 14.8 · Shared navigation, artwork viewer and people gallery for both editions.
import {enlarge} from '../../ui/motion.js';
import {useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Crown, Search, X} from 'lucide-react';
import {normalizarBusquedaPublica} from '../../domain/people/personLabels.js';
import {personaDates, useJson} from './publicShared.jsx';
import {personThumbnail} from './personThumbnail.js';

export function Pager({index, count, select, en}) {
  if (count < 2) return null;
  const number = n => String(n).padStart(2, '0');
  return <div className="hr-pager">
    <button type="button" onClick={()=>select((index+count-1)%count)} aria-label={en?'Previous':'Anterior'}><ArrowLeft/></button>
    <span aria-live="polite">{number(index+1)} / {number(count)}</span>
    <button type="button" onClick={()=>select((index+1)%count)} aria-label={en?'Next':'Siguiente'}><ArrowRight/></button>
  </div>;
}

export function Viewer({title, close, en, children, onKeyDown}) {
  const ref = useRef(null);
  useEffect(()=>{
    const box = ref.current;
    box.showModal();
    return ()=>box.close();
  }, []);
  return <dialog ref={ref} className="hr-viewer" aria-label={title} onKeyDown={onKeyDown}
    onCancel={close} onClick={e=>{if(e.target===ref.current) close();}}>
    <div><button type="button" className="hr-close" aria-label={en?'Close':'Cerrar'} onClick={close}><X/></button>
      {children}</div>
  </dialog>;
}

// The picture of the page grows into the one of the window.
export const openPicture=(from,update)=>enlarge({from:()=>from,to:()=>document.querySelector('.hr-viewer[open] img'),update});

export function HouseNav({sections, en}) {
  const nav = useRef(null);
  useEffect(()=>{
    const bar = nav.current, header = document.querySelector('.site-header');
    const links = Array.from(bar.querySelectorAll('a'));
    const targets = links.map(a=>document.getElementById(a.hash.slice(1)));
    let last;
    function mark(){
      const point = bar.getBoundingClientRect().bottom+45;
      const i = targets.findLastIndex(node=>node && node.getBoundingClientRect().top<=point);
      const current = window.scrollY+window.innerHeight >= document.documentElement.scrollHeight-2 ? links.at(-1) : links[Math.max(0,i)];
      if (current===last) return;
      last?.removeAttribute('aria-current');
      current.setAttribute('aria-current','location');
      if(bar.scrollWidth>bar.clientWidth) bar.scrollLeft=current.offsetLeft-16;
      last=current;
    }
    function resize(){
      bar.closest('.dynasty-page').style.setProperty('--hr-top',(header?.offsetHeight||0)+'px');
      mark();
    }
    const observer = header && window.ResizeObserver && new window.ResizeObserver(resize);
    observer?.observe(header);
    resize();
    window.addEventListener('scroll',mark,{passive:true});
    return ()=>{ observer?.disconnect(); window.removeEventListener('scroll',mark); };
  },[sections]);
  return <nav ref={nav} className="hr-nav" aria-label={en?'Dynasty sections':'Secciones de la dinastía'}>
    {sections.map(([href,label])=><a key={href} href={href}>{label}</a>)}
  </nav>;
}

export function Portrait({p, size=160}) {
  const img = personThumbnail(p.id);
  return <span className="hr-portrait">{img
    ? <img src={img.src} srcSet={img.srcSet} sizes={size+'px'} loading="lazy" decoding="async" alt="" style={{objectPosition:img.position}}/>
    : <Crown aria-hidden="true"/>}</span>;
}
export const personPath = p => p.path || '/es/persona/'+p.slug;

function Preview({p,en,close}) {
  const path=personPath(p), english=path.startsWith('/en/');
  const {data} = useJson((english?'/english-meta/person-':'/personas-meta/')+path.split('/').pop()+'.json');
  const summary=english?data?.summary||data?.resumen:data?.resumen;
  return <Viewer title={p.nombre} close={close} en={en}>
    <Portrait p={p} size={370}/>
    <div><small>{personaDates(p,en?'en':'es')}</small><h2>{p.nombre}</h2>
      {summary && <p lang={english?'en':'es'}>{summary}</p>}
      <a className="hr-link" href={path}>{en?'Open profile'+(english?'':' · ES'):'Abrir la ficha'} <ArrowRight/></a>
    </div>
  </Viewer>;
}

export function HousePeople({members, featured, branches, filter, setFilter, en=false}) {
  const [person,setPerson]=useState(null);
  const {branch,query,limit}=filter;
  const q=normalizarBusquedaPublica(query);
  const leaders = new Set(featured.map(p=>p.id));
  const matches=members.filter(p=>(!branch || p.rama===branch) && normalizarBusquedaPublica(
    [p.nombre,p.titulo,p.role,p.sobrenombre,...(p.aliases||[])].join(' ')).includes(q)).sort((a,b)=>Number(leaders.has(b.id))-Number(leaders.has(a.id)));
  const options=branches?.filter(r=>!r.otra);
  return <section id={en?'members':'miembros'} className="hr-block hr-gallery">
    <header className="hr-heading"><div><small>{en?'Portrait gallery':'Galería de retratos'}</small>
      <h2>{en?'Members of the house':'Personas de la casa'}</h2></div><b role="status">{matches.length}</b></header>
    <div className="hr-filters">
      <label><Search/><input type="search" aria-label={en?'Search people in this record':'Buscar personas de esta casa'}
        placeholder={en?'Search by name or title':'Buscar por nombre o título'} value={query} onChange={e=>setFilter({...filter,query:e.target.value,limit:12})}/></label>
      {!!options?.length&&<select aria-label={en?'Branch':'Rama'} value={branch} onChange={e=>setFilter({...filter,branch:e.target.value,limit:12})}>
        <option value="">{en?'All branches':'Todas las ramas'}</option>{options.map(b=><option key={b.id} value={b.id}>{b.nombre}</option>)}
      </select>}
    </div>
    <div className="hr-members">{matches.slice(0,limit).map(p=><a key={p.id} href={personPath(p)} aria-haspopup="dialog"
      onClick={e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();setPerson(p);}}}>
      <Portrait p={p} size={218}/><strong>{p.nombre}</strong><small>{personaDates(p,en?'en':'es')}</small>
    </a>)}</div>
    {matches.length>limit&&<button type="button" className="hr-more" onClick={()=>setFilter({...filter,limit:limit+18})}>
      {en?'Show more people':'Mostrar más personas'} · {limit} / {matches.length}</button>}
    {!matches.length&&<button type="button" className="hr-more" onClick={()=>setFilter(initialFilter)}>
      {en?'No matches. Clear filters':'Sin resultados. Limpiar filtros'}</button>}
    {person&&<Preview p={person} en={en} close={()=>setPerson(null)}/>}
  </section>;
}
export const initialFilter={branch:'',query:'',limit:12};
