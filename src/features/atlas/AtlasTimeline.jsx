import {useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,ChevronLeft,Crosshair,X,ZoomIn,ZoomOut} from 'lucide-react';
import SegmentedControl from '../../ui/SegmentedControl.jsx';
import {EVENT_CATEGORIES,timelineX,timelineYearAt,layoutTimelineEvents,EVENT_GAP,EVENT_GAP_TOUCH,timelineGovernments} from './timelineLayout.js';
import {TL_MIN,TL_MAX,inicioEvento,finEvento,anioInicioPersona,anioFinPersona,etiquetaFechaEvento,formatoFechas} from './timelineUtils.js';
import {BY_ID} from '../../domain/genealogy/relations.js';
import {TIMELINE_SCALES} from './atlasModel.js';
import {governmentSummary} from '../../domain/government/governmentPresentation.js';
import './atlas-timeline.css';
import {englishLabel,englishEventNote} from '../english/v6/englishRuntime.js';
import {eventPagesByAtlasId} from '../../content/eventos/eventLinks.js';
// 8.2.0: the chronology events that have a page of their own link it from their detail.
const EVENT_PAGES=eventPagesByAtlasId();

const AXIS=30,PERIOD=20,DOT=24,TITLE=17,LANE_TITLE=24;
const colorOf=event=>EVENT_CATEGORIES[event.categoria]?.[1]||'#9073ad';
const MODES=[{value:'personas',label:'Personas'},{value:'eventos',label:'Eventos'},{value:'ambos',label:'Ambos'}];
const TOUCH=()=>typeof window!=='undefined'&&Boolean(window.matchMedia?.('(pointer: coarse)').matches);
export default function AtlasTimeline({vm}) {
 const {anioGlobal:year, actualizarAnioDesdeRango:onYear} = vm.date;
 const {seleccion, seleccionarPersonaPorId} = vm.selection;
 const {seleccionarEvento:onEvent} = vm.story;
 const {timelineMode:mode, setTimelineMode, timelineScaleIndex:scaleIndex, setTimelineScaleIndex, tlScrollRef:scrollRef, timelineListRef:listRef, timelineVirtual:virtual, eventoSeleccionado:event, setEventoSeleccionadoId, timelinePeople, eventosOrdenados:allEvents, timelinePxPerYear:scale, timelineTrackWidth:width} = vm.timeline;
 const {locale} = vm;
 const en=locale==='en',tr=(es,english)=>en?english:es,term=value=>en?englishLabel(value):value;
 const modes=en?MODES.map((item,index)=>({...item,label:['People','Events','Both'][index]})):MODES;
 const onSelect=id=>seleccionarPersonaPorId(id,{abrirAtlas:vm.surface.atlasScene==='europa'});
 const [hidden,setHidden]=useState(()=>new Set()),[cursor,setCursor]=useState(null);
 const drag=useRef(null),zoomAnchor=useRef(null),suppressClick=useRef(false);
 const events=useMemo(()=>allEvents.filter(e=>!hidden.has(e.categoria||'otros')),[allEvents,hidden]);
 const categories=useMemo(()=>[...new Set(allEvents.map(e=>e.categoria||'otros'))],[allEvents]);
 // With people below, all the events share one band; on their own, each subject has a lane.
 const {bands,bandsHeight}=useMemo(()=>{
  let top=0;const title=e=>en?englishLabel(e.titulo):e.titulo;
  const list=mode==='personas'?[]:mode==='eventos'?categories.map(key=>({key,events:allEvents.filter(e=>(e.categoria||'otros')===key),rows:3})):[{key:null,events,rows:2}];
  const bands=list.map(({key,events:own,rows})=>{
   const layout=layoutTimelineEvents(own,scale,{rows,title,gap:TOUCH()?EVENT_GAP_TOUCH:EVENT_GAP}),head=key?LANE_TITLE:6,dotsTop=head+layout.periodRows*PERIOD;
   const band={key,top,head,dotsTop,count:own.length,...layout,height:dotsTop+DOT+layout.titleRows*TITLE+6};
   top+=band.height;return band;
  });
  return {bands,bandsHeight:top};
 },[mode,categories,allEvents,events,scale,en]);
 // The open card: the chosen event, or the list of a dot that stands for several.
 const [group,setGroup]=useState(null);
 useEffect(()=>{setGroup(null);},[scale,mode,hidden]);
 const cardRef=useRef(null);
 const listed=group&&!group.events.includes(event)?group.events:null;
 useEffect(()=>{if(event)setGroup(previous=>previous?.events.includes(event)?previous:null);},[event]);
 const cardOpen=mode!=='personas'&&Boolean(event||listed);
 const cardBand=cardOpen?bands.find(b=>!b.key||b.key===((event&&!listed?event:listed[0]).categoria||'otros')):null;
 const cardX=cardOpen?(listed?group.x:timelineX(inicioEvento(event),scale)):0;
 useLayoutEffect(()=>{
  const el=scrollRef.current,card=cardRef.current;if(!el||!card)return;
  // The card follows its dot and stops at the edges.
  const place=()=>{
   const below=AXIS+(mode==='eventos'?(cardBand?.top||0)+(cardBand?.dotsTop||0)+DOT-el.scrollTop:bandsHeight)+4;
   card.style.left=`${Math.max(8,Math.min(el.clientWidth-card.offsetWidth-8,cardX-el.scrollLeft-28))}px`;
   card.style.top=`${Math.max(AXIS+4,Math.min(el.clientHeight-card.offsetHeight-8,below))}px`;
  };
  place();el.addEventListener('scroll',place,{passive:true});
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(place):null;observer?.observe(el);
  return()=>{el.removeEventListener('scroll',place);observer?.disconnect();};
 });
 const closeCard=()=>{setGroup(null);setEventoSeleccionadoId(null);};
 const step=delta=>{const next=sequence[eventIndex+delta];if(next){setGroup(null);onEvent(next);}};
 const openDot=dot=>{if(dot.events.length===1){setGroup(null);onEvent(dot.events[0]);}else{setEventoSeleccionadoId(null);setGroup(dot);}};
 const tickStep=scale<3?50:scale<7?20:10;
 const ticks=[];for(let y=Math.ceil(TL_MIN/tickStep)*tickStep;y<=TL_MAX;y+=tickStep)ticks.push(y);
 useEffect(()=>{
  const el=scrollRef.current;if(!el)return;
  const from=anioInicioPersona(seleccion),through=anioFinPersona(seleccion);
  const middle=Number.isInteger(year)?year:Number.isFinite(from)?(from+(through??from))/2:1500;
  el.scrollLeft=Math.max(0,timelineX(middle,scale)-el.clientWidth/2);
  const row=virtual.byKey.get(`person:${seleccion?.id}`);
  if(row)el.scrollTop=Math.max(0,row.start+row.size/2-(el.clientHeight-(listRef.current?.offsetTop||0))/2);
  // Initial framing only; deliberate panning is retained while the year changes.
 },[]);
 const setZoom=(index,anchor=null)=>{const el=scrollRef.current;if(!el)return;const row=virtual.byKey.get(`person:${seleccion?.id}`),listTop=listRef.current?.offsetTop||0;zoomAnchor.current={...(anchor||{year:TL_MIN+(el.scrollLeft+el.clientWidth/2)/scale,px:el.clientWidth/2}),selected:Boolean(row&&row.start+row.size>el.scrollTop&&row.start<el.scrollTop+el.clientHeight-listTop)};setTimelineScaleIndex(Math.max(0,Math.min(TIMELINE_SCALES.length-1,index)));};
 useEffect(()=>{if(zoomAnchor.current&&scrollRef.current){const a=zoomAnchor.current;scrollRef.current.scrollLeft=timelineX(a.year,scale)-a.px;const row=a.selected&&virtual.byKey.get(`person:${seleccion?.id}`);if(row)scrollRef.current.scrollTop=Math.max(0,row.start+row.size/2-(scrollRef.current.clientHeight-(listRef.current?.offsetTop||0))/2);zoomAnchor.current=null;}},[scale,scrollRef]);
 useEffect(()=>{const el=scrollRef.current;if(!el)return;const wheel=e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const px=e.clientX-el.getBoundingClientRect().left;setZoom(scaleIndex+(e.deltaY<0?1:-1),{year:TL_MIN+(el.scrollLeft+px)/scale,px});};el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);},[scaleIndex,scale,scrollRef]);
 const xFromEvent=e=>e.clientX-e.currentTarget.getBoundingClientRect().left+e.currentTarget.scrollLeft;
 const panStart=e=>{suppressClick.current=false;if(e.button!==0||e.target.closest('.atlas-timeline-axis'))return;drag.current={id:e.pointerId,x:e.clientX,left:e.currentTarget.scrollLeft,moved:false};};
 const panMove=e=>{const x=xFromEvent(e);setCursor(timelineYearAt(x,scale,TL_MIN,TL_MAX));const d=drag.current;if(!d)return;if(!(e.buttons&1)){drag.current=null;return;}if(Math.abs(e.clientX-d.x)>5){d.moved=true;e.currentTarget.setPointerCapture?.(e.pointerId);e.currentTarget.scrollLeft=d.left-(e.clientX-d.x);}};
 const panEnd=e=>{suppressClick.current=Boolean(drag.current?.moved);drag.current=null;if(e.currentTarget.hasPointerCapture?.(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);};
 const choose=(e,action)=>{if(suppressClick.current&&e.detail!==0){e.preventDefault();suppressClick.current=false;return;}suppressClick.current=false;action();};
 const selectedGroups=seleccion?governmentSummary(seleccion,year):[];
 const legend=mode==='ambos'&&<div className="atlas-timeline-legend" role="group" aria-label={tr('Tipos de acontecimientos','Event types')}>{categories.map(c=><button type="button" key={c} style={{'--event-color':EVENT_CATEGORIES[c]?.[1]||'#9073ad'}} aria-pressed={!hidden.has(c)} onClick={()=>setHidden(previous=>{const next=new Set(previous);if(next.has(c))next.delete(c);else next.add(c);return next;})}>{term(EVENT_CATEGORIES[c]?.[0]||c)}</button>)}</div>;
 const sequence=mode==='eventos'?allEvents:events;
 const eventIndex=event?sequence.findIndex(e=>e.id===event.id):-1;
 const card=cardOpen&&<div className="atlas-timeline-card" ref={cardRef} role="region" aria-label={tr('Acontecimiento','Event')} onKeyDown={e=>{if(e.key==='Escape'){e.stopPropagation();closeCard();}}}>
  <div className="atlas-timeline-card-bar">{listed?<small>{listed.length} {tr('acontecimientos','events')} · {etiquetaFechaEvento(listed[0])}{inicioEvento(listed.at(-1))!==inicioEvento(listed[0])?` – ${inicioEvento(listed.at(-1))}`:''}</small>:<>
   {group&&<button type="button" className="atlas-timeline-back" onClick={()=>setEventoSeleccionadoId(null)}><ChevronLeft size={16} aria-hidden="true"/>{group.events.length} {tr('acontecimientos','events')}</button>}
   {!group&&<small style={{'--event-color':colorOf(event)}}><i/>{etiquetaFechaEvento(event)} · {term(EVENT_CATEGORIES[event.categoria]?.[0]||event.categoria)}</small>}</>}
   <span>{!listed&&eventIndex>=0&&<><button type="button" aria-label={tr('Acontecimiento anterior','Previous event')} disabled={eventIndex===0} onClick={()=>step(-1)}><ArrowLeft size={16}/></button><button type="button" aria-label={tr('Acontecimiento siguiente','Next event')} disabled={eventIndex===sequence.length-1} onClick={()=>step(1)}><ArrowRight size={16}/></button></>}<button type="button" aria-label={tr('Cerrar detalle del evento','Close event details')} onClick={closeCard}><X size={16}/></button></span></div>
  {listed?<ul>{listed.map(e=><li key={e.id}><button type="button" style={{'--event-color':colorOf(e)}} onClick={()=>onEvent(e)}><i/><b>{etiquetaFechaEvento(e)}</b><span>{term(e.titulo)}</span></button></li>)}</ul>:<>
   {group&&<small className="atlas-timeline-card-date">{etiquetaFechaEvento(event)}</small>}
   <h3>{term(event.titulo)}</h3><p>{en?englishEventNote(event):event.descripcion}</p>
   {event.personas?.length>0&&<div className="atlas-timeline-card-people">{event.personas.map(id=><button type="button" key={id} onClick={()=>onSelect(id)}>{BY_ID[id]?.nombre||id}</button>)}</div>}
   {EVENT_PAGES.has(event.id)&&<a className="atlas-timeline-event-page" href={EVENT_PAGES.get(event.id)[en?'en':'es']}>{tr('Leer la página del acontecimiento','Read the event page')}</a>}</>}
 </div>;
 return <section className={`atlas-timeline panel ${mode==='eventos'?'only-events':''}`} aria-labelledby="atlas-timeline-title">
  <header className="atlas-timeline-heading"><div><h2 id="atlas-timeline-title">{tr('Línea temporal','Timeline')}</h2><span>{timelinePeople.length} {tr('personas','people')} · {allEvents.length} {tr('acontecimientos','events')}</span></div><div className="atlas-timeline-tools"><SegmentedControl options={modes} value={mode} onChange={setTimelineMode} label={tr('Contenido de la línea temporal','Timeline content')}/><div className="atlas-timeline-zoom" aria-label={tr('Escala temporal','Timeline scale')}><button aria-label={tr('Reducir escala temporal','Zoom timeline out')} disabled={scaleIndex===0} onClick={()=>setZoom(scaleIndex-1)}><ZoomOut size={16}/></button><button aria-label={tr('Centrar en el año global','Centre on selected year')} disabled={!Number.isInteger(year)} onClick={()=>vm.timeline.centerTimelineOnYear(year)}><Crosshair size={16}/></button><button aria-label={tr('Ampliar escala temporal','Zoom timeline in')} disabled={scaleIndex===TIMELINE_SCALES.length-1} onClick={()=>setZoom(scaleIndex+1)}><ZoomIn size={16}/></button></div></div></header>
  {legend}
  <div className="atlas-timeline-body">
  <div className="atlas-timeline-scroll" ref={scrollRef} tabIndex={0} aria-label={tr('Cronología. Flechas para desplazarse; pulsa el eje para elegir un año.','Chronology. Use arrow keys to move; select the axis to choose a year.')} onPointerDown={panStart} onPointerMove={panMove} onPointerUp={panEnd} onPointerCancel={()=>{drag.current=null;}} onPointerLeave={()=>setCursor(null)}>
   <div className="atlas-timeline-content" style={{width:width+280}}>
    <div className="atlas-timeline-axis" role="slider" tabIndex={0} aria-label={tr('Año de la línea temporal','Timeline year')} aria-valuemin={TL_MIN} aria-valuemax={TL_MAX} aria-valuenow={year??1500} onClick={e=>{const rect=e.currentTarget.getBoundingClientRect();onYear(timelineYearAt(e.clientX-rect.left,scale,TL_MIN,TL_MAX));}} onKeyDown={e=>{const delta={ArrowLeft:-1,ArrowRight:1,PageUp:-10,PageDown:10}[e.key];const next=e.key==='Home'?TL_MIN:e.key==='End'?TL_MAX:delta?(year??1500)+delta:null;if(next!==null){e.preventDefault();onYear(Math.max(TL_MIN,Math.min(TL_MAX,next)));}}}>
     {ticks.map(y=><span key={y} className={y%100?undefined:'is-century'} style={{left:timelineX(y,scale)}}>{y}</span>)}
    </div>
    {bands.length>0&&<div className="atlas-timeline-events" role="group" aria-label={tr('Acontecimientos de la cronología','Timeline events')} style={{height:bandsHeight}}>{bands.map(band=><div key={band.key||'all'} className="atlas-timeline-band" style={{top:band.top,height:band.height,backgroundSize:`${tickStep*scale}px 100%`,...(band.key?{'--event-color':EVENT_CATEGORIES[band.key]?.[1]||'#9073ad'}:{})}}>
     {band.key&&<h3><span><i/>{term(EVENT_CATEGORIES[band.key]?.[0]||band.key)} <small>{band.count}</small></span></h3>}
     {band.periods.map(({event:e,x,width:length,row})=><button type="button" key={e.id} className="atlas-timeline-span" aria-pressed={event?.id===e.id} style={{left:x,width:length,top:band.head+row*PERIOD,'--event-color':colorOf(e)}} onClick={click=>choose(click,()=>{setGroup(null);onEvent(e);})} title={`${etiquetaFechaEvento(e)} · ${term(e.titulo)}`}><span>{term(e.titulo)}</span></button>)}
     {band.dots.map(dot=>{const several=dot.events.length>1,active=dot.events.includes(event)||(listed&&group===dot),mixed=new Set(dot.events.map(colorOf)).size>1;return <button type="button" key={dot.events[0].id} className={`atlas-timeline-dot${several?' is-several':''}${active?' is-active':''}`} aria-label={several?`${dot.events.length} ${tr('acontecimientos','events')}, ${inicioEvento(dot.events[0])}–${inicioEvento(dot.events.at(-1))}: ${dot.events.map(e=>term(e.titulo)).join('; ')}`:`${etiquetaFechaEvento(dot.lead)} · ${term(dot.lead.titulo)}`} title={dot.events.map(e=>`${etiquetaFechaEvento(e)} · ${term(e.titulo)}`).join('\n')} style={{left:dot.x,top:band.dotsTop,'--event-color':mixed?'var(--eade-muted)':colorOf(dot.lead),'--title-top':`${DOT-2+(dot.row||0)*TITLE}px`,'--title-width':`${dot.labelWidth}px`}} onClick={click=>choose(click,()=>openDot(dot))}><i>{several?dot.events.length:null}</i>{dot.row!==null&&<span><b>{term(dot.lead.titulo)}</b>{several&&<small>+{dot.events.length-1}</small>}</span>}</button>;})}
    </div>)}</div>}
    <div ref={listRef} className="atlas-timeline-rows" style={{height:mode==='eventos'?0:virtual.total,backgroundSize:`${tickStep*scale}px 100%`}}>
     {event&&mode==='ambos'&&finEvento(event)>inicioEvento(event)&&<span className="atlas-timeline-period" style={{left:timelineX(inicioEvento(event),scale),width:(finEvento(event)-inicioEvento(event))*scale,background:colorOf(event)}} aria-hidden="true"/>}
     {mode!=='eventos'&&virtual.visible.map(row=>row.kind==='group'?<div key={row.key} className="atlas-timeline-group" style={{top:row.start,height:row.size,'--group-color':row.color}}><span>{term(row.label)} <small>{row.count}</small></span></div>:<div key={row.key} className="atlas-timeline-lane" style={{top:row.start,height:row.size}}>{row.people.map(({person,from,through,start,width:lifeWidth,end})=>{const governments=timelineGovernments(person),keys=[...new Set(governments.map(g=>g.key))];return <button key={person.id} type="button" className={`atlas-timeline-person ${seleccion?.id===person.id?'is-selected':''}`} style={{left:start,width:end-start,height:row.size-4,'--person-color':row.color}} onClick={e=>choose(e,()=>onSelect(person.id))} title={`${person.nombre} · ${formatoFechas(person)}${governments.map(g=>`\n${term(g.label)}: ${g.from}–${g.through}`).join('')}`} aria-label={`${person.nombre}. ${formatoFechas(person)}. ${[...new Set(governments.map(g=>term(g.label)))].join(', ')}`}>
      <span className="atlas-timeline-name">{person.nombre}<small>{formatoFechas(person)}</small></span>
      {Number.isFinite(from)&&Number.isFinite(through)&&<i className={`atlas-timeline-life ${!Number.isInteger(person.nac)||!Number.isInteger(person.muer)?"is-incomplete":""}`} style={{width:lifeWidth}}/>}
      {governments.map((g,i)=><i className={`atlas-timeline-reign ${g.kind!=='sovereign'?'is-delegated':''}`} key={i} style={{left:(g.from-from)*scale,width:Math.max(3,(g.through-g.from+1)*scale),top:31+keys.indexOf(g.key)*7,backgroundColor:g.color}}/>)}
     </button>;})}</div>)}
    </div>
    {Number.isInteger(year)&&<span className="atlas-timeline-year" style={{left:timelineX(year,scale)}} aria-hidden="true"><b>{year}</b></span>}
    {cursor!==null&&<span className="atlas-timeline-hover" style={{left:timelineX(cursor,scale)}} aria-hidden="true"><b>{cursor}</b></span>}
   </div>
  </div>
  {card}
  </div>
  <footer className="atlas-timeline-footer">{seleccion?<><strong>{seleccion.nombre}</strong><span>{formatoFechas(seleccion)}{selectedGroups.length?` · ${selectedGroups.map(term).join(' · ')}`:''}</span></>:<span>{tr('Arrastra para desplazarte y pulsa el eje para fijar un año','Drag to move and select the axis to set a year')}</span>}{mode!=='eventos'&&<small><i className="is-life"/>{tr('Vida','Life')}<i className="is-reign"/>{tr('Gobierno','Government')}</small>}</footer>
 </section>;
}
