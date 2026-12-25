import {useState} from 'react';
import {ChevronDown, Crown} from 'lucide-react';
import DynastyArms from '../../components/DynastyArms.jsx';
import {isNamedDynasty} from '../../data/dynastyNames.js';
import {personThumbnail} from '../public/personThumbnail.js';

const FIRST = 12;
const span = (from, to) => from === to ? `${from}` : `${from}–${to}`;

// Consecutive terms of one house make one stretch of the succession.
export function byHouse(rows) {
  const stretches = [];
  for (const row of rows) {
    const last = stretches.at(-1), house = row.persona.dinastia || null;
    if (last && last.casa === house) last.filas.push(row);
    else stretches.push({casa: house, filas: [row]});
  }
  return stretches;
}

// The succession of one territory, shared by both languages: portraits, terms and the house that governed.
// A long list opens at the end of its first terms; the rest is already in the page.
export default function SuccessionHouses({rows, title, first = FIRST, en = false, houseLink, children}) {
  const [open, setOpen] = useState(false);
  const all = open || rows.length <= first + 3;
  let index = 0;
  return <div className="territory-succession-group">
    {title && <h3>{title}</h3>}
    {byHouse(rows).map(({casa, filas}) => {
      const start = index; index += filas.length;
      const named = casa && isNamedDynasty(casa), house = named ? houseLink(casa, filas[0].gobierno) : null;
      return <div className="succession-house" key={filas[0].key} data-short={filas.length === 1 || undefined} hidden={!all && start >= first}>
        <div className="succession-house-head">{named && <DynastyArms dinastia={casa} size={26} locale={en ? 'en' : 'es'}/>}
          <p>{house ? <a href={house.href}>{house.nombre}</a> : <span>{en ? 'House not identified' : 'Sin casa identificada'}</span>}<small>{span(filas[0].gobierno.desde, Math.max(...filas.map(row => row.gobierno.hasta)))}</small></p></div>
        <ol className="territory-succession-list">{filas.map((row, i) => { const image = personThumbnail(row.persona.id), g = row.gobierno; return <li key={row.key} hidden={!all && start + i >= first}>
          <span className={`succession-portrait${image ? '' : ' is-empty'}`} aria-hidden="true">{image ? <img src={image.src} srcSet={image.srcSet} sizes="56px" alt="" loading="lazy" decoding="async" style={{objectPosition: image.position}}/> : <Crown size={18} strokeWidth={1.3}/>}</span>
          <div className="territory-succession-card">{children(row)}</div>
          <div className="territory-succession-date">{span(g.desde, g.hasta)}</div>
        </li>; })}</ol>
      </div>;
    })}
    {!all && <button type="button" className="public-secondary succession-more" onClick={() => setOpen(true)}>{en ? `See all ${rows.length} terms` : `Ver los ${rows.length} mandatos`} <ChevronDown size={15} aria-hidden="true"/></button>}
  </div>;
}
