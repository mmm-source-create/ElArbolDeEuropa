import React, {useRef, useId} from 'react';

// Long lists of links in a fixed-height window. `credits` names the entries of the coats of arms.
export default function SourceList({links, title, locale, credits = false}) {
  const box = useRef(null), id = useId();
  const en = locale === 'en';
  const noun = en ? (credits ? 'credits' : 'sources') : (credits ? 'créditos' : 'fuentes');
  const previous = en ? `Previous ${noun}` : credits ? 'Créditos anteriores' : 'Fuentes anteriores';
  const next = en ? `Next ${noun}` : credits ? 'Créditos siguientes' : 'Fuentes siguientes';
  const move = direction => box.current.scrollBy({top: direction * box.current.clientHeight * .85});
  return <>
    <div className="source-list-controls">
      <span>{links.length} {noun}</span>
      <button type="button" aria-controls={id} aria-label={previous} onClick={()=>move(-1)}>↑</button>
      <button type="button" aria-controls={id} aria-label={next} onClick={()=>move(1)}>↓</button>
    </div>
    <div id={id} role="region" aria-label={title} tabIndex={0} ref={box} className="public-info-links source-list">
      {links.map(([label,href])=><a key={href+label} href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}
    </div>
  </>;
}
