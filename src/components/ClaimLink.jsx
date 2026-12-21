import React from 'react';
import {heraldry} from '../content/dinastias/heraldicaV10.js';
import './claim-link.css';

export const reviewScope = claims => {
  const count=claims.filter(c=>c.reviewedAt && c.editor && c.sources?.some(s=>s.locator)).length;
  return count===0 ? 'pending' : count===claims.length ? 'complete' : 'partial';
};
export function ClaimLink({anchor,en=false,checked=false,pending=false}){
  return <div className="claim-link">
    <a href={'#'+anchor}>{en?'Link to this claim':'Enlace a este dato'}</a>
    {checked && <span>{en?'Documented · Partial review':'Documentado · Revisión parcial'} · Codex · <time dateTime="2026-12-20">2026-12-20</time></span>}
    {pending && <span>{en?'Historical review pending':'Revisión histórica pendiente'}</span>}
  </div>;
}

export default function EntityEvidence({data,house=false,en=false}){
  const arms=house && heraldry[data.key||data.nombre];
  const events=data.eventEvidence||[];
  if(!arms&&!events.length)return null;
  return <div className="entity-evidence">
    {arms && <section className="public-content-card" id="armas">
      <h2>{en?'History of the arms':'Historia de las armas'}</h2>
      {arms.map(([key,es,english,title,url,loc,locEn])=><article key={key} id={'evidence-arms-'+key}>
        <p>{en?english:es}</p>
        <small><a href={url}>{title}</a> · {en?locEn:loc}</small>
        <ClaimLink anchor={'evidence-arms-'+key} en={en} checked/>
      </article>)}
    </section>}
    {!!events.length && <details className="public-content-card" suppressHydrationWarning>
      <summary>{en?'Related events and sources':'Acontecimientos relacionados y fuentes'} <small>{events.length}</small></summary>
      {events.map(item=><article key={item.id} id={'evidence-event-'+item.id}>
        <h3><a href={item.path}>{item.name}</a><span>{item.year}</span></h3>
        <p>{item.text}</p>
        <small><a href={item.source.url}>{item.source.titulo}</a> · {item.source.localizador}</small>
        <ClaimLink anchor={'evidence-event-'+item.id} en={en} pending/>
      </article>)}
    </details>}
  </div>;
}
