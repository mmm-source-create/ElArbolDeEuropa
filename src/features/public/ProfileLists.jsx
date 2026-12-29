// 9.x · Lists shared by person and house pages: the vertical carousel of governments
// and the numbered list of sources. A house shows the same look as a person's profile.
import {scrollBehavior} from '../../ui/motion.js';
import React, {useState, useEffect, useRef} from 'react';
import {ExternalLink, ChevronUp, ChevronDown} from 'lucide-react';
import {uniqueSources} from '../../content/uniqueSources.js';

// Sources as a tidy two-column list: the publisher or archive in small capitals,
// the work below it, and an arrow that marks the external link.
export function sourceParts(title='') {
  const parts=String(title).split(' · ');
  return parts.length>1?{publisher:parts[0],work:parts.slice(1).join(' · ')}:{publisher:'',work:parts[0]};
}

const sourceItem=(f,i)=>{const {publisher,work}=sourceParts(f.titulo);return <li key={f.url||i}><a className="public-source-link" href={f.url} target="_blank" rel="noreferrer">{publisher&&<small>{publisher}</small>}<span>{work}</span><ExternalLink size={14} aria-hidden="true"/></a></li>;};
export const SourceList=({fuentes})=><ol className="public-sources-list">{fuentes.map(sourceItem)}</ol>;

// V10 · Each address appears once, whatever the number of claims or sections that cite it.
const SOURCES_SHOWN=8;
export function SourcesCard({fuentes:given,id,eyebrow,title,note,linkHref,linkLabel,children}) {
  const fuentes=uniqueSources(given);
  if(!fuentes.length&&!children)return null;
  // 14.2.0 · A long bibliography opens on request; every link stays in the HTML.
  const long=fuentes.length>SOURCES_SHOWN+2;
  const first=long?fuentes.slice(0,SOURCES_SHOWN):fuentes, rest=long?fuentes.slice(SOURCES_SHOWN):[];
  return <section id={id} className="public-content-card public-sources-card">
    <span>{eyebrow}</span>
    <h2>{title} <small>{fuentes.length}</small></h2>
    <ol className="public-sources-list">{first.map(sourceItem)}</ol>
    {!!rest.length&&<details className="public-sources-more"><summary>{linkHref?.startsWith('/en')?`Show ${rest.length} more sources`:`Ver ${rest.length} fuentes más`}</summary><ol className="public-sources-list" start={first.length+1} style={{counterReset:`src ${first.length}`}}>{rest.map(sourceItem)}</ol></details>}
    <p className="public-muted">{note} <a href={linkHref}>{linkLabel}</a>.</p>
    {children}
  </section>;
}

// With many titles the list becomes a vertical carousel, like the chapters of the
// animated-map lab: a fixed-height window, arrows to move one row, a counter, and every
// row still in the HTML (it scrolls inside the window).
export const REIGNS_CAROUSEL_FROM=6;
export function ReignsCarousel({title,rows,en,className=''}) {
  const view=useRef(null);
  const total=rows.length;
  const [range,setRange]=useState([1,Math.min(5,total)]);
  const measure=()=>{
    const box=view.current;
    if(!box)return;
    const items=[...box.children];
    const top=box.scrollTop, bottom=top+box.clientHeight;
    let first=items.findIndex(item=>item.offsetTop+item.offsetHeight/2>=top);
    let last=items.length-1;
    for(let i=items.length-1;i>=0;i--){if(items[i].offsetTop+items[i].offsetHeight/2<=bottom){last=i;break;}}
    if(first<0)first=0;
    setRange([first+1,Math.max(first+1,last+1)]);
  };
  useEffect(()=>{measure();},[total]);
  const go=step=>{
    const box=view.current;
    if(!box)return;
    const items=[...box.children];
    const target=items[Math.max(0,Math.min(items.length-1,range[0]-1+step))];
    if(target)box.scrollTo({top:target.offsetTop,behavior:scrollBehavior()});
  };
  const label=en?{prev:'Previous titles',next:'Next titles',list:title}:{prev:'Títulos anteriores',next:'Títulos siguientes',list:title};
  return <div className={`public-reigns public-reigns-carousel ${className}`.trim()}>
    <div className="public-reigns-head"><strong>{title}</strong><div className="public-reigns-controls">
      <button type="button" onClick={()=>go(-1)} disabled={range[0]<=1} aria-label={label.prev} title={label.prev}><ChevronUp size={16} aria-hidden="true"/></button>
      <span aria-live="polite">{range[0]}–{range[1]} / {total}</span>
      <button type="button" onClick={()=>go(1)} disabled={range[1]>=total} aria-label={label.next} title={label.next}><ChevronDown size={16} aria-hidden="true"/></button>
    </div></div>
    <div ref={view} className="public-reigns-window" tabIndex={0} role="region" aria-label={label.list} onScroll={measure}>{rows}</div>
  </div>;
}

// The governments of a house's members, written as the rows of a person's reigns:
// person, title and territory on the left, the years on the right, status and note below.
export function HouseGovernments({gobiernos,en=false,personLink,territoryLink,titleOf,conditionOf,noteOf}) {
  if(!gobiernos?.length)return null;
  const title=en?'Recorded governments of members':'Gobiernos registrados de los miembros';
  const rows=gobiernos.map((g,i)=><div key={`${g.persona.id}-${i}`} className="dynasty-reign-row">
    <span className="dynasty-reign-person">{personLink(g)}</span>
    <b>{g.desde}–{g.hasta}</b>
    <span className="dynasty-reign-title">{titleOf(g)} · {territoryLink(g)}</span>
    <small>{conditionOf(g)}{noteOf(g)&&<> · {noteOf(g)}</>}</small>
  </div>);
  return <section className="public-content-card dynasty-governments">
    <span>{en?'Titles and territories':'Títulos y territorios'}</span>
    <h2>{title} <small>{gobiernos.length}</small></h2>
    <p className="public-muted">{en?'Includes nominal titles, regencies and disputes when recorded. Annual intervals do not establish continuous or exclusive control.':'Incluye títulos nominales, regencias y disputas cuando constan. Los intervalos son anuales y no implican un control continuo ni exclusivo.'}</p>
    {rows.length<=REIGNS_CAROUSEL_FROM?<div className="public-reigns dynasty-reigns">{rows}</div>:<ReignsCarousel title={en?'Chronological order':'Orden cronológico'} rows={rows} en={en} className="dynasty-reigns"/>}
  </section>;
}
