import {useEffect,useMemo,useState} from 'react';
import {ArrowRight,Search} from 'lucide-react';
import {centuryLabel} from '../public/centuries.js';
import useCatalogParams from '../public/useCatalogParams.js';
import StoryCollectionTags from './StoryCollectionTags.jsx';
import {catalogStoryAtlasUrl} from './storyModel.js';
import {STORY_COLLECTIONS} from './storyThemes.js';
import {STORY_ORDERS,STORY_STATES,filterStories,orderStories,storyFacets,storyPeriod,storyReading,storySummary,storyTitle} from './storyCatalogModel.js';
import './stories.css';

const STEP=24;
const FILTERS={
  query:{param:'q',initial:''},
  collection:{param:'coleccion',initial:'',valid:value=>STORY_COLLECTIONS.some(c=>c.id===value)},
  century:{param:'siglo',initial:'',valid:value=>/^1\d$/.test(value)},
  state:{param:'lectura',initial:'',valid:value=>STORY_STATES.includes(value)},
  order:{param:'orden',initial:'featured',valid:value=>STORY_ORDERS.includes(value)},
};
const NO_FILTERS={query:'',collection:'',century:'',state:''};
const storyHref=(story,{read,last,count},en)=>{
  const path=story.path||`/es/historia/${story.slug}`;
  return read>0&&read<count?`${path}/${en?'chapter':'capitulo'}/${last}`:path;
};

function Portraits({story}) {
  if(!story.retratos?.length)return null;
  return <span className="story-card-faces" aria-hidden="true">{story.retratos.map(face=><img key={face.id} src={face.src} alt="" width="44" height="44" loading="lazy" decoding="async" style={{objectPosition:face.posicion}}/>)}</span>;
}

function StoryCard({story,reading,hidden,en,locale}) {
  const {count,read,last}=reading,summary=storySummary(story),period=storyPeriod(story);
  return <article className="public-story-card" hidden={hidden}>
    <div className="story-card-top"><Portraits story={story}/><div className="story-card-meta">{period&&<span>{period}</span>}<small>{count} {count===1?en?'chapter':'capítulo':en?'chapters':'capítulos'}{story.minutos?` · ${story.minutos} min`:''}</small></div></div>
    <h3>{storyTitle(story)}</h3>
    {story.revisionPendiente&&<strong className="story-card-review story-review-note">{en?'Needs review':'Pendiente de revisión'}</strong>}
    {summary&&<p>{summary}</p>}
    <StoryCollectionTags story={story} locale={locale}/>
    {read>0&&<div className="story-card-reading"><div className="story-card-progress" role="img" aria-label={en?`${read} of ${count} chapters visited`:`${read} de ${count} capítulos visitados`}><i style={{width:`${Math.round(read/count*100)}%`}}/></div><small>{read===count?en?'Finished':'Terminada':`${read}/${count}`}</small></div>}
    <div className="story-entry-actions">
      <a className="public-primary" href={catalogStoryAtlasUrl(story,read<count?last:1,locale)}>{en?'Read in the Atlas':'Leer en el Atlas'}<ArrowRight size={13}/></a>
      <a className="public-secondary" href={storyHref(story,reading,en)}>{read===0?en?'Read chapters':'Leer capítulos':read<count?en?'Continue chapters':'Continuar capítulos':en?'Read again':'Volver a leer'}<ArrowRight size={13}/></a>
    </div>
  </article>;
}

export default function StoryCatalog({items,progress={},locale='es'}) {
  const en=locale==='en',tr=(es,english)=>en?english:es;
  const [filters,update]=useCatalogParams(FILTERS),[limit,setLimit]=useState(STEP);
  useEffect(()=>{setLimit(STEP);},[filters]);
  const available=useMemo(()=>items.filter(s=>s.disponible!==false),[items]);
  const planned=items.filter(s=>s.disponible===false);
  const facets=useMemo(()=>storyFacets(available,progress),[available,progress]);
  const found=useMemo(()=>orderStories(filterStories(available,filters,progress,locale),filters.order,locale),[available,filters,progress,locale]);
  const active=Object.keys(NO_FILTERS).filter(key=>filters[key]).length;
  const toggle=(key,value)=>update({[key]:filters[key]===value?'':value});
  const reset=()=>update(NO_FILTERS);
  const chip=(key,value,label,n)=><button key={value} type="button" aria-pressed={filters[key]===String(value)} onClick={()=>toggle(key,String(value))}>{label}<small>{n}</small></button>;
  const started=active?[]:available.map(story=>({story,reading:storyReading(story,progress)})).filter(({reading})=>reading.state==='started').slice(0,3);
  const orders={featured:tr('Destacadas','Featured'),chronological:tr('Cronológico','Chronological'),shortest:tr('Más breves','Shortest'),alphabetical:'A–Z'};
  const states={new:tr('Sin empezar','Not started'),started:tr('Empezadas','Started'),finished:tr('Terminadas','Finished')};
  return <div className="story-catalog">
    <label className="public-search"><Search size={16}/><input value={filters.query} onChange={e=>update({query:e.target.value})} placeholder={tr('Buscar en historias…','Search stories…')} aria-label={tr('Buscar en historias','Search stories')}/></label>
    <section className="people-facets catalog-facets" aria-label={tr('Ordenar y filtrar historias','Sort and filter stories')}>
      <div className="people-facets-head">
        <div className="people-order" role="group" aria-label={tr('Orden','Order')}>{STORY_ORDERS.map(order=><button key={order} type="button" aria-pressed={filters.order===order} onClick={()=>update({order})}>{orders[order]}</button>)}</div>
        {active>0&&<button type="button" className="people-facets-clear" onClick={reset}>{tr('Quitar filtros','Clear filters')} ({active})</button>}
      </div>
      {facets.colecciones.length>0&&<div className="people-facet"><span>{tr('Colección','Collection')}</span><div>{facets.colecciones.map(([id,n])=>{const c=STORY_COLLECTIONS.find(c=>c.id===id);return chip('collection',id,en?c.en:c.es,n);})}</div></div>}
      {Object.keys(facets.siglos).length>0&&<div className="people-facet"><span>{tr('Siglo','Century')}</span><div>{Object.entries(facets.siglos).map(([century,n])=>chip('century',century,centuryLabel(Number(century),locale),n))}</div></div>}
      {(facets.estados.started||facets.estados.finished||filters.state)&&<div className="people-facet"><span>{tr('Lectura','Reading')}</span><div>{STORY_STATES.map(state=>chip('state',state,states[state],facets.estados[state]||0))}</div></div>}
    </section>
    {started.length>0&&<section className="story-resume" aria-labelledby="story-resume-title"><h2 id="story-resume-title">{tr('Sigue leyendo','Continue reading')}</h2><div>{started.map(({story,reading})=><a key={story.id} href={storyHref(story,reading,en)}>
      <Portraits story={{retratos:story.retratos?.slice(0,1)}}/><span><strong>{storyTitle(story)}</strong><small>{tr(`Capítulo ${reading.last} de ${reading.count}`,`Chapter ${reading.last} of ${reading.count}`)}</small><span className="story-resume-bar" aria-hidden="true"><i style={{width:`${Math.round(reading.read/reading.count*100)}%`}}/></span></span><ArrowRight size={15} aria-hidden="true"/>
    </a>)}</div></section>}
    <p className="public-catalog-note" role="status">{found.length} {found.length===1?tr('historia','story'):tr('historias','stories')}</p>
    {/* Every story stays in the page, so its link does not depend on «Show more». */}
    <div className="public-story-grid public-story-catalog">{found.map((story,index)=><StoryCard key={story.id} story={story} reading={storyReading(story,progress)} hidden={index>=limit} en={en} locale={locale}/>)}</div>
    {found.length>limit&&<button type="button" className="public-secondary people-more" onClick={()=>setLimit(n=>n+STEP)}>{tr('Ver más','Show more')} ({found.length-limit} {tr('restantes','remaining')})</button>}
    {!found.length&&<p className="public-muted story-catalog-empty">{tr('Ninguna historia coincide con estos filtros.','No stories match these filters.')} {active>0&&<button type="button" className="people-facets-clear" onClick={reset}>{tr('Quitar filtros','Clear filters')}</button>}</p>}
    {planned.length>0&&!active&&<div className="story-coming"><h3>{tr('En preparación','In preparation')}</h3><ul className="story-coming-list">{planned.map(s=><li key={s.id}><strong>{storyTitle(s)}</strong><span>{storySummary(s)}</span></li>)}</ul></div>}
  </div>;
}
