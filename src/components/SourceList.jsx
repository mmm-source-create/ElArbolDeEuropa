import React, {useRef, useId} from 'react';

export default function SourceList({links, title, locale}) {
  const box = useRef(null), id = useId();
  const en = locale === 'en';
  const move = direction => box.current.scrollBy({top: direction * box.current.clientHeight * .85});
  return <>
    <div className="source-list-controls">
      <span>{links.length} {en ? 'sources' : 'fuentes'}</span>
      <button type="button" aria-controls={id} aria-label={en ? 'Previous sources' : 'Fuentes anteriores'} onClick={()=>move(-1)}>↑</button>
      <button type="button" aria-controls={id} aria-label={en ? 'Next sources' : 'Fuentes siguientes'} onClick={()=>move(1)}>↓</button>
    </div>
    <div id={id} role="region" aria-label={title} tabIndex={0} ref={box} className="public-info-links source-list">
      {links.map(([label,href])=><a key={href+label} href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}
    </div>
  </>;
}
