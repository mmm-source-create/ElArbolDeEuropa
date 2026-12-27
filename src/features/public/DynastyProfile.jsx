// V13 · The full profile of a house, shared by both languages: chapters, branches, lands by year, marriages and timeline.
import {useEffect, useMemo, useRef, useState} from 'react';
import LinkedText from './LinkedText.jsx';
import {Pause, Play, ChevronLeft, ChevronRight, Maximize2, ArrowRight} from 'lucide-react';
import {Pager, Portrait, Viewer, personPath} from './HouseReader.jsx';
import {HouseSummary} from './DynastyParts.jsx';
import {personThumbnail} from './personThumbnail.js';
import {personaDates} from './publicShared.jsx';
import AnimatedHouseMap from './AnimatedHouseMap.jsx';
import {useHouseChoice} from './useHouseVisit.js';
import {HOUSE_MAPS, branchTreeLink, houseYearLink, rulersInYear} from './houseMaps.js';
import {slugPublico} from '../../domain/people/personLabels.js';
import {EntityLink} from '../english/englishEntityLinks.jsx';


const PersonLink = ({persona}) => <a href={personPath(persona)}>{persona.nombre}</a>;
export const branchYears = ({desde, hasta}, en) => desde == null ? (hasta == null ? '' : `${en ? 'until' : 'hasta'} ${hasta}`)
  : hasta == null ? `${en ? 'from' : 'desde'} ${desde}` : `${desde}–${hasta}`;

function BranchChart({ramas, en}) {
  const start = Math.floor(Math.min(...ramas.map(r => r.inicio)) / 100) * 100, end = Math.ceil(Math.max(...ramas.map(r => r.fin)) / 100) * 100;
  const at = year => `${(year - start) / (end - start) * 100}%`;
  const centuries = Array.from({length: (end - start) / 100 + 1}, (_, i) => start + i * 100);
  return <div className="house-chart" aria-hidden="true">
    <div className="house-chart-scale">{centuries.map(year => <span key={year} style={{left: at(year)}}>{year}</span>)}</div>
    {ramas.map(r => <div key={r.id} className="house-chart-row"><a href={`#${en ? 'branch' : 'rama'}-${r.id}`} tabIndex={-1}>{r.nombre}</a><div className="house-chart-track"><i style={{left: at(r.inicio), width: `max(4px, ${(r.fin - r.inicio) / (end - start) * 100}%)`}}/></div></div>)}
  </div>;
}

// Each branch keeps its colour in every year. The animated maps have colours of their own, so their lists carry none.
const branchColor = i => `var(--branch-${i % 10 + 1})`;

// What the house did not govern in full: hidden until the reader asks for it.
const OTHER_LAYERS = [['delegado', 'Regencias y gobiernos delegados', 'Regencies and delegated governments'], ['dependencia', 'Dependencias', 'Dependencies'], ['pretension', 'Títulos sin control', 'Titles without control']];

function DynastyMap({ficha, year, en}) {
  const [large, setLarge] = useState(false);
  const [attempt, retry] = useState(0);
  const [map, setMap] = useState(null);
  const [layers, setLayers] = useState({});
  const [near, setNear] = useState(false);
  const figure = useRef(null);
  const {archivo} = ficha.mapa;
  // The map is far down the page: its file is requested only when the reader comes near it.
  useEffect(() => {
    if (near || !window.IntersectionObserver) return;
    const observer = new window.IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) setNear(true); }, {rootMargin: '600px'});
    observer.observe(figure.current);
    return () => observer.disconnect();
  }, [near]);
  useEffect(() => {
    if (!near) return;
    const controller = new AbortController();
    fetch(archivo, {signal: controller.signal}).then(r => r.ok ? r.json() : Promise.reject(new Error(String(r.status)))).then(setMap)
      .catch(error => { if (error.name !== 'AbortError') setMap({error: true}); });
    return () => controller.abort();
  }, [archivo, near, attempt]);
  if (map?.error) return <p className="public-muted">{en ? 'The map could not be loaded.' : 'No se ha podido cargar el mapa.'} <button type="button" className="hr-max" onClick={()=>{setMap(null);retry(n=>n+1);}}>{en?'Retry':'Reintentar'}</button></p>;
  const shapes = map?.cortes[year] || {}, shown = ficha.ramas.map((r, i) => ({...r, color: branchColor(i), d: shapes[r.id]})).filter(r => r.d);
  const names = shown.map(r => r.nombre).join(', '), others = OTHER_LAYERS.filter(([id]) => map?.otras[year]?.[id]);
  const drawing = map && <svg viewBox={map.cajas[year].join(' ')} role="img" aria-label={en ? `Lands of the house in ${year}: ${names}` : `Tierras de la casa en ${year}: ${names}`}>
      <use href="/mapas/europa-silueta.svg#tierra" className="house-map-land"/>
      <defs>{OTHER_LAYERS.map(([id], i) => <pattern key={id} id={`house-map-${id}`} width={map.cajas[year][2] / 130} height={map.cajas[year][2] / 130} patternUnits="userSpaceOnUse" patternTransform={`rotate(${[45, -45, 0][i]})`}><rect width={map.cajas[year][2] / 380} height={map.cajas[year][2] / (i === 2 ? 380 : 130)}/></pattern>)}</defs>
      {others.filter(([id]) => layers[id]).map(([id, es, english]) => <path key={id} d={map.otras[year][id]} fillRule="evenodd" className="house-map-other" strokeWidth={map.cajas[year][2] / 500} fill={`url(#house-map-${id})`}><title>{en ? english : es}</title></path>)}
      {shown.map(r => <path key={r.id} d={r.d} fillRule="evenodd" strokeWidth={map.cajas[year][2] / 700} style={{fill: r.color, stroke: r.color}}><title>{r.nombre}</title></path>)}
    </svg>;
  return <figure ref={figure} className="house-map">
    {map ? <>{!large&&drawing}<button type="button" className="hr-enlarge" aria-label={en?'Enlarge map':'Ampliar mapa'} onClick={()=>setLarge(true)}><Maximize2/></button>
      {large&&<Viewer en={en} title={String(year)} close={()=>setLarge(false)}><div className="hr-map-large"><h2>{year}</h2>{drawing}<p>{names}</p></div></Viewer>}</> : <div className="house-map-wait">{near ? <span role="status">{en ? 'Loading the map…' : 'Cargando el mapa…'}</span>
      : <button type="button" className="hr-max" onClick={()=>setNear(true)}>{en?'Load map':'Cargar mapa'}</button>}</div>}
    <figcaption><ul>{shown.map(r => <li key={r.id}><i style={{background: r.color}} aria-hidden="true"/>{r.nombre}</li>)}</ul><a href={`/${en ? 'en' : 'es'}?atlas=1&escena=europa&anio=${year}`}>{en ? `See all of Europe in ${year}` : `Ver toda Europa en ${year}`}</a></figcaption>
    {!!others.length && <fieldset className="house-map-layers"><legend>{en ? 'Also show' : 'Mostrar también'}</legend>{others.map(([id, es, english]) => <label key={id}><input type="checkbox" checked={Boolean(layers[id])} onChange={e => setLayers(current => ({...current, [id]: e.target.checked}))}/> {en ? english : es}</label>)}</fieldset>}
  </figure>;
}

// All the years in one line, like the scale of a player. On a narrow screen the line scrolls and keeps the chosen year in sight.
function YearScale({years, year, max, onYear, en}) {
  const scale = useRef(null);
  useEffect(() => {
    const line = scale.current, chosen = line?.querySelector('[aria-pressed="true"]');
    if (chosen && line.scrollWidth > line.clientWidth) line.scrollTo({left: chosen.offsetLeft - (line.clientWidth - chosen.offsetWidth) / 2, behavior: 'smooth'});
  }, [year]);
  return <div ref={scale} className="house-years" role="group" aria-label={en ? 'Year' : 'Año'}>{years.map(anio => <button key={anio} type="button" aria-pressed={anio === year} title={anio === max ? (en ? 'Largest extent' : 'Mayor extensión') : undefined} onClick={() => onYear(anio)}>{anio}</button>)}</div>;
}


function Lands({ficha,house,name,en,year,setYear}) {
  const animated=HOUSE_MAPS[house];
  const years=useMemo(()=>ficha.cortes.map(c=>c.anio),[ficha]);
  const scale=animated && !years.includes(year)?[...years,year].sort((a,b)=>a-b):years;
  const [playing,play]=useState(false);
  const position=years.indexOf(year);
  useEffect(()=>{
    if(!playing)return;
    const timer=setTimeout(()=>{
      if(position===years.length-1)play(false);
      else setYear(years[position+1]);
    },2200);
    return ()=>clearTimeout(timer);
  },[playing,position,years,setYear]);
  const move=i=>{play(false);setYear(years[(i+years.length)%years.length]);};
  const ariaPlay=playing?(en?'Pause':'Pausar'):(en?'Play':'Reproducir');
  const maximum=<button type="button" className="hr-max" onClick={()=>{play(false);setYear(ficha.mapa.maximo);}}>
    {en?'Largest extent':'Mayor extensión'} · {ficha.mapa.maximo}</button>;
  const branches=animated?rulersInYear(ficha.ramas,year):ficha.cortes[position].ramas;
  const rulerList=<div className={'hr-rulers'+(animated?' wide':'')}>
    {!branches.length&&<p>{en?'No rulers recorded for ':'Sin gobernantes registrados para '}{year}.</p>}
    {branches.map(b=>{
      const i=ficha.ramas.findIndex(r=>r.id===b.rama);
      const branch=ficha.ramas[i];
      return <div key={b.rama}><h3><a href={'#'+(en?'branch-':'rama-')+b.rama}>
        {!animated&&<i style={{background:branchColor(i)}}/>}{branch.nombre}</a>
        <a className="hr-link hr-branch-tree" href={branchTreeLink(branch,year,en,b.gobernantes[0].persona.id)}
          aria-label={(en?'View branch in tree: ':'Ver rama en el árbol: ')+branch.nombre}>
          {en?'View branch in tree':'Ver rama en el árbol'} <ArrowRight size={15}/></a></h3>
        {b.gobernantes.map(({persona:p,territorios:ts})=><div key={p.id} className="hr-ruler">
          <Portrait p={p} size={48}/><div><PersonLink persona={p}/>
            <details key={year} data-ruler={p.id}><summary>{ts.length} {en?(ts.length===1?'territory':'territories'):(ts.length===1?'territorio':'territorios')}</summary>
              {ts.map((t,j)=><span key={t.key||t}>{j>0&&', '}{en?<EntityLink kind="territorio" name={t.key} label={t.name}/>:<a href={'/es/territorio/'+slugPublico(t)}>{t}</a>}</span>)}</details>
          </div></div>)}</div>;
    })}
  </div>;
  return <section id={en?'lands':'tierras'} className="hr-block hr-lands">
    <header className="hr-heading"><div><small>{en?'Dynastic atlas':'Atlas dinástico'}</small><h2>{en?'Lands of the house':'Los dominios de la casa'}</h2></div></header>
    {animated?<><AnimatedHouseMap map={animated} name={name} year={year} years={years} onYear={setYear} en={en}>
      <YearScale years={scale} year={year} max={ficha.mapa.maximo} onYear={setYear} en={en}/>
    </AnimatedHouseMap>{maximum}{rulerList}</>:<div className="hr-land-grid">
      {ficha.mapa.anios.includes(year)?<DynastyMap {...{ficha,year,en}}/>:<p className="house-no-map">{en?'The map covers the years 1200 to 1815.':'El mapa cubre los años 1200 a 1815.'}</p>}
      <div className="hr-scale"><div><strong>{year}</strong>
        <button type="button" aria-label={en?'Previous year':'Fecha anterior'} onClick={()=>move(position-1)}><ChevronLeft/></button>
        <button type="button" aria-label={ariaPlay} onClick={()=>{if(!playing&&position===years.length-1)setYear(years[0]);play(!playing);}}>{playing?<Pause/>:<Play/>}</button>
        <button type="button" aria-label={en?'Next year':'Fecha siguiente'} onClick={()=>move(position+1)}><ChevronRight/></button></div>
        <input type="range" min={0} max={years.length-1} value={position} aria-label={en?'Year':'Año'} aria-valuetext={String(year)} onChange={e=>move(Number(e.target.value))}/>
        <footer>{years[0]} {maximum} {years.at(-1)}</footer>{rulerList}
      </div>
    </div>}
    <p className="public-muted house-note">{en?'The list shows effective rule, excluding regencies, delegated powers and disputed titles. ':'La lista recoge el gobierno efectivo y excluye regencias, poderes delegados y títulos disputados. '}
    {animated?(en?'The animated map also shows lands held by other titles.':'El mapa animado incluye también tierras poseídas por otros títulos.'):(en?'The map groups areas by branch. Borders are approximate and some lands appear only in the list.':'El mapa agrupa las tierras por rama. Las fronteras son aproximadas y algunos territorios solo figuran en la lista.')}</p>
  </section>;
}

function Branches({ficha,parts,en,onPeople}) {
  const rows=ficha.ramas, prefix=en?'branch-':'rama-';
  const [active,select]=useHouseChoice('branch',rows[0].id,id=>rows.some(r=>r.id===id));
  const panel=useRef(null);
  useEffect(()=>{
    function follow(){
      const hash=window.location.hash.slice(1);
      const target=rows.find(r=>hash===prefix+r.id);
      if(target){
        select(target.id);
        panel.current.scrollIntoView({block:'start'});
      }
    }
    if (!window.history.state?.houseVisit) follow();
    window.addEventListener('hashchange',follow);
    return ()=>window.removeEventListener('hashchange',follow);
  },[rows,prefix]);
  const tree=parent=><ul>{rows.filter(r=>r.de===parent).map(r=><li key={r.id}>
    <button type="button" aria-pressed={r.id===active} onClick={()=>{
      select(r.id);
      if(window.matchMedia('(max-width: 800px)').matches)panel.current.scrollIntoView({block:'start'});
    }}><span>{r.nombre}</span><small>{branchYears(r,en)}</small></button>
    {rows.some(child=>child.de===r.id)&&tree(r.id)}
  </li>)}</ul>;
  return <section id={en?'branches':'ramas-casa'} className="hr-block">
    <header className="hr-heading"><div><small>{en?'Genealogy':'Genealogía'}</small><h2>{en?'Branches of the house':'Las ramas de la casa'}</h2></div></header>
    <div className="hr-family"><div className="hr-tree">{tree(undefined)}</div>
      <div className="hr-branch" ref={panel}>{rows.map((r,i)=>{
        const house=r.otra&&(r.ruta||'/es/dinastia/'+slugPublico(r.otra));
        const parent=rows.find(b=>b.id===r.de);
        return <article key={r.id} id={prefix+r.id} hidden={r.id!==active}>
          <small>{branchYears(r,en)}{parent&&' · '+parent.nombre}</small><h3>{house?<a href={house}>{r.nombre}</a>:r.nombre}</h3>
          <p><LinkedText parts={parts.ramas[i]}/></p>
          {!!r.gobernantes.length&&<><h4>{en?'Rulers':'Gobernantes'}</h4>
            <ul>{r.gobernantes.map(g=><li key={g.persona.id}><Portrait p={g.persona} size={48}/><PersonLink persona={g.persona}/><small>{g.desde}–{g.hasta}</small></li>)}</ul></>}
          <a className="hr-link" href={(house||'')+(en?'#members':'#miembros')} onClick={house?undefined:()=>onPeople(r.id)}>
            {r.total} {en?(r.total===1?'person in this branch':'people in this branch'):(r.total===1?'persona de esta rama':'personas de esta rama')} <ArrowRight/></a>
        </article>;
      })}</div>
    </div>
    <details className="hr-extra"><summary>{en?'Compare the dates of the branches':'Comparar las fechas de las ramas'}</summary><BranchChart ramas={rows} en={en}/></details>
  </section>;
}

function MapLink({ficha,house,en,setYear,year}) {
  const href=houseYearLink(house,ficha.mapa.anios,year,en);
  if(!href)return null;
  const local=href.startsWith('#');
  return <a className="hr-link" href={href} onClick={local?()=>setYear(year):undefined}>
    {local?(en?'View the map for ':'Ver el mapa de '):(en?'Europe in ':'Europa en ')}{year}<ArrowRight size={16}/></a>;
}

function Marriages({ficha,parts,en,setYear,house}) {
  const [index,select]=useHouseChoice('marriage',0,i=>!!ficha.matrimonios[i]);
  return <section id={en?'marriages':'matrimonios'} className="hr-block">
    <header className="hr-heading"><div><small>{en?'Dynastic alliances':'Alianzas dinásticas'}</small><h2>{en?'Decisive marriages':'Matrimonios decisivos'}</h2></div></header>
    <div className="hr-weddings">{ficha.matrimonios.map((m,i)=><button type="button" key={i} aria-pressed={i===index} onClick={()=>select(i)}>
      <b>{m.anio}</b>{m.personas.map(p=>p.nombre).join(' · ')}</button>)}</div>
    {ficha.matrimonios.map((m,i)=>{
      return <article className="hr-vow" key={i} hidden={i!==index}>
        <div className="hr-couple">{m.personas.map(p=><a key={p.id} href={personPath(p)}>
          <Portrait p={p} size={240}/><b>{p.nombre}</b><small>{personaDates(p,en?'en':'es')}</small></a>)}</div>
        <div><small>{en?'Marriage':'Matrimonio'} · {m.anio}</small>
          <h3>{m.personas.map((p,j)=><span key={p.id}>{j>0&&<em>{en?' and ':' y '}</em>}<PersonLink persona={p}/></span>)}</h3>
          <p><LinkedText parts={parts.matrimonios[i]}/></p>
          <MapLink {...{ficha,house,en,setYear}} year={m.anio}/>
        </div></article>;
    })}
  </section>;
}


const habsburgPortraits={ascenso:'ROD1HAB',division:'FED3HAB',expansion:'MAXIM1','dos-monarquias':'FEL2ESP',sucesion:'MARIATERESAHAB',final:'FRAN2HRE'};

function Chapters({ficha,parts,house,en}) {
  const [index,select]=useHouseChoice('chapter',0,i=>!!ficha.capitulos[i]);
  const panel=useRef(null);
  const people=[ficha.fundador.persona,...ficha.ramas.flatMap(b=>b.gobernantes.map(g=>g.persona)),...ficha.matrimonios.flatMap(m=>m.personas)];
  return <section id={en?'history':'historia'} className="hr-block hr-history">
    <header className="hr-heading"><div><small>{en?'History':'Historia'}</small><h2>{house==='Habsburgo'?(en?'From Aargau to Vienna':'De Argovia a Viena'):(en?'History of the house':'Historia de la casa')}</h2></div>
      <Pager {...{index,select,en}} count={ficha.capitulos.length}/></header>
    <div className="hr-chapters"><div>{ficha.capitulos.map((c,i)=><button type="button" key={c.id} aria-pressed={i===index} onClick={()=>{
      select(i);
      if(window.matchMedia('(max-width:800px)').matches)panel.current.scrollIntoView({block:'start'});
    }}><small>{String(i+1).padStart(2,'0')}</small>{c.titulo}<ChevronRight/></button>)}</div>
    <div ref={panel}>{ficha.capitulos.map((c,i)=>{
      const text=parts.capitulos[i];
      const castle=house==='Habsburgo'&&c.id==='origen';
      const portrait=house==='Habsburgo'?people.find(p=>p.id===habsburgPortraits[c.id]):
        people.find(p=>text.some(link=>link.p===personPath(p))&&personThumbnail(p.id));
      return <article key={c.id} hidden={i!==index}>
        <div><small>{c.periodo}</small><h3>{c.titulo}</h3><p><LinkedText parts={text}/></p></div>
        {castle?<a href="https://commons.wikimedia.org/wiki/File:Habsburg_fisch1634.jpg" target="_blank" rel="noreferrer">
          <img alt="" loading="lazy" src="/images/dynasties/habsburg-1634.jpg"/>
          {en?'Habsburg Castle':'Castillo de Habsburg'} · 1634<br/>Hans Ulrich Fisch · {en?'Public domain':'Dominio público'}</a>
        :portrait&&personThumbnail(portrait.id)&&<a href={personPath(portrait)}><Portrait p={portrait} size={250}/>{portrait.nombre}</a>}
      </article>;
    })}</div></div>
    <HouseSummary founder={ficha.fundador.persona} parts={parts.fundador} en={en}/>
  </section>;
}

export default function DynastyProfile({ficha,house,name=house,parts,history,arms,en=false,onPeople}) {
  const map=HOUSE_MAPS[house];
  const [year,setYear]=useHouseChoice('year',map?.start??ficha?.mapa.anios[0],
    y=>Number.isInteger(y)&&(ficha?.cortes.some(c=>c.anio===y)||(map&&y>=map.from&&y<=map.to)));
  useEffect(()=>{
    if(!map || window.history.state?.houseVisit)return;
    const requested=Number(new URLSearchParams(window.location.search).get('anio'));
    if(Number.isInteger(requested)&&requested>=map.from&&requested<=map.to)setYear(requested);
  },[map]);
  if(!ficha)return <>{arms}{history}</>;
  return <>
    <Lands {...{ficha,house,name,en,year,setYear}}/>
    {arms}
    <Branches {...{ficha,parts,en,onPeople}}/>
    {!!ficha.matrimonios?.length&&<Marriages {...{ficha,parts,en,setYear,house}}/>}
    {ficha.capitulos?<Chapters {...{ficha,parts,house,en}}/>:history}
    {ficha.cronologia&&<details className="hr-extra" id={en?'timeline':'cronologia'}>
      <summary>{en?'Timeline of the house':'Cronología de la casa'}</summary>
      <ol className="house-timeline">{ficha.cronologia.map((item,i)=><li key={i}><strong>{item.anio}</strong><span><LinkedText parts={parts.cronologia[i]}/> <MapLink {...{ficha,house,en,setYear}} year={item.anio}/></span></li>)}</ol>
    </details>}
  </>;
}
