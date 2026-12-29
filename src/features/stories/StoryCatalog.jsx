import {useEffect,useLayoutEffect,useMemo,useRef} from 'react';
import {ArrowRight} from 'lucide-react';
import {centuryLabel} from '../public/centuries.js';
import useCatalogParams from '../public/useCatalogParams.js';
import CatalogTools,{CatalogResults,FIRST_ROWS,MoreCards} from '../public/catalog/CatalogTools.jsx';
import EmptyCatalog from '../public/catalog/EmptyCatalog.jsx';
import {VIEW_PARAM,useCatalogReturn,useCatalogView,useOpenCards,useSignature} from '../public/catalog/useCatalogList.js';
import StoryCover from './StoryCover.jsx';
import {catalogStoryAtlasUrl} from './storyModel.js';
import {STORY_COLLECTIONS,mainCollection} from './storyThemes.js';
import {STORY_ORDERS,STORY_STATES,filterStories,inCollection,orderStories,startedStories,storyFacets,storyPeriod,storyReading,storySummary,storyTitle} from './storyCatalogModel.js';
import './stories.css';
import './storyLibrary.css';

const STEP=24;
// The story that opens the library when the reader has none under way.
const FEATURED='lepanto-alianza';
const PARAMS={
  query:{param:'q',initial:''},
  collection:{param:'coleccion',initial:'',valid:value=>STORY_COLLECTIONS.some(c=>c.id===value)},
  century:{param:'siglo',initial:'',valid:value=>/^1\d$/.test(value)},
  state:{param:'lectura',initial:'',valid:value=>STORY_STATES.includes(value)},
  order:{param:'orden',initial:'featured',valid:value=>STORY_ORDERS.includes(value)},
  view: VIEW_PARAM,
};
const NO_FILTERS={query:'',collection:'',century:'',state:''};
// Prerendering has no layout to keep.
const useKeptPlace=typeof window==='undefined'?()=>{}:useLayoutEffect;
const storyPathOf=story=>story.path||`/es/historia/${story.slug}`;
const chapterPathOf=(story,chapter,en)=>`${storyPathOf(story)}/${en?'chapter':'capitulo'}/${chapter}`;
const storyHref=(story,{state,last},en)=>state==='started'?chapterPathOf(story,last,en):storyPathOf(story);
const extent=(story,count,en)=>`${count} ${count===1?en?'chapter':'capítulo':en?'chapters':'capítulos'}${story.minutos?` · ${story.minutos} min`:''}`;

function Progress({reading,en}) {
  const {count,read,done}=reading;
  return <span className="story-card-progress" role="img" aria-label={en?`${done} of ${count} chapters finished, ${read} opened`:`${done} de ${count} capítulos terminados, ${read} abiertos`}><i className="is-visited" style={{width:`${read/count*100}%`}}/><i style={{width:`${done/count*100}%`}}/></span>;
}

function StoryBook({story,reading,hidden,en,locale,list,eager}) {
  const {count,last,state}=reading,period=storyPeriod(story),collection=mainCollection(story);
  const status=state==='finished'?en?'Finished':'Terminada':state==='started'?en?`Chapter ${last} of ${count}`:`Capítulo ${last} de ${count}`:extent(story,count,en);
  if(list)return <a className="catalog-row is-story" href={storyHref(story,reading,en)} hidden={hidden} data-tono={story.portada?.tono}>
    <span className="story-row-cover"><StoryCover cover={story.portada} sizes="72px"/></span>
    <span className="catalog-name"><strong>{storyTitle(story)}</strong></span>
    <span className="catalog-role">{storySummary(story)}</span>
    <span className="catalog-place">{status}</span>
    <span className="catalog-dates">{period}</span>
  </a>;
  return <article className="story-book" hidden={hidden} data-tono={story.portada?.tono||'vino'}>
    <a className="story-book-cover" href={storyHref(story,reading,en)}>
      <StoryCover cover={story.portada} eager={eager}/>
      <span className="story-book-plate"><strong>{storyTitle(story)}</strong><small>{collection&&<span>{en?collection.en:collection.es}</span>}<span>{period}</span></small></span>
    </a>
    <p className="story-book-summary">{storySummary(story)}</p>
    <p className="story-book-meta"><span>{status}</span><a href={catalogStoryAtlasUrl(story,state==='started'?last:1,locale)} aria-label={`${en?'Read in the Atlas':'Leer en el Atlas'}: ${storyTitle(story)}`}>{en?'In the Atlas':'En el Atlas'}</a></p>
    {state!=='new'&&<Progress reading={reading} en={en}/>}
  </article>;
}

// The story that opens the page: the one being read or, without any, the featured one.
function Opening({story,reading,en,locale}) {
  const {count,done,last,state}=reading,started=state==='started';
  return <section className="story-opening" data-tono={story.portada?.tono||'vino'} aria-labelledby="story-opening-title">
    <a className="story-opening-cover" href={storyHref(story,reading,en)} tabIndex={-1} aria-hidden="true"><StoryCover cover={story.portada} sizes="(max-width: 860px) 100vw, 720px" eager/></a>
    <div className="story-opening-text">
      <p>{started?en?'Continue reading':'Continúa leyendo':en?'Featured story':'Historia destacada'}</p>
      <h2 id="story-opening-title"><a href={storyPathOf(story)}>{storyTitle(story)}</a></h2>
      <p>{storySummary(story)}</p>
      <p>{[storyPeriod(story),started?en?`${done} of ${count} chapters finished`:`${done} de ${count} capítulos terminados`:extent(story,count,en)].filter(Boolean).join(' · ')}</p>
      {started&&<Progress reading={reading} en={en}/>}
      <div className="story-entry-actions">
        <a className="story-light-button" href={started?chapterPathOf(story,last,en):storyPathOf(story)}>{started?en?`Go to chapter ${last}`:`Seguir en el capítulo ${last}`:en?'Read the story':'Leer la historia'} <ArrowRight size={16} aria-hidden="true"/></a>
        <a className="story-line-button" href={catalogStoryAtlasUrl(story,started?last:1,locale)}>{en?'Read in the Atlas':'Leer en el Atlas'}</a>
      </div>
    </div>
  </section>;
}

function Collections({groups,en,onOpen}) {
  return <section className="story-shelves" aria-labelledby="story-shelves-title">
    <h2 id="story-shelves-title">{en?'Collections':'Colecciones'}</h2>
    <ul>{groups.map(({id,label,total,tono,cover})=><li key={id}><a href={`?coleccion=${id}`} data-tono={tono} onClick={event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.button)return;event.preventDefault();onOpen(id);}}>
      <span className="story-shelf-cover"><StoryCover cover={cover} sizes="(max-width: 700px) 240px, 280px"/></span>
      <span className="story-shelf-label"><strong>{label}</strong><small>{total} {total===1?en?'story':'historia':en?'stories':'historias'}</small></span>
    </a></li>)}</ul>
  </section>;
}

export default function StoryCatalog({items,progress={},locale='es'}) {
  const en=locale==='en',tr=(es,english)=>en?english:es,path=en?'/en/stories':'/es/historias';
  const saved=useCatalogReturn(path);
  const [filters,update,,ready]=useCatalogParams(PARAMS),[view,setView]=useCatalogView(filters,update);
  const [limit,more]=useOpenCards({path,step:STEP,signature:useSignature(filters),ready,saved});
  // preferences-bootstrap.js hid the stories of the static page: these are already the reader's own.
  useEffect(()=>{if(ready)delete document.documentElement.dataset.eadeStories;},[ready]);
  const available=useMemo(()=>items.filter(s=>s.disponible!==false),[items]);
  const planned=items.filter(s=>s.disponible===false);
  const facets=useMemo(()=>storyFacets(available,progress),[available,progress]);
  const found=useMemo(()=>orderStories(filterStories(available,filters,progress,locale),filters.order,locale),[available,filters,progress,locale]);
  const started=useMemo(()=>startedStories(available,progress),[available,progress]);
  const groups=useMemo(()=>STORY_COLLECTIONS.map(c=>{const stories=available.filter(story=>inCollection(story,c.id));return {id:c.id,label:en?c.en:c.es,total:stories.length,tono:c.tono,cover:(stories.find(story=>story.id===c.portada)||stories[0])?.portada};}).filter(c=>c.total),[available,en]);
  const active=Object.keys(NO_FILTERS).some(key=>filters[key]);
  const opening=started[0]||available.find(story=>story.id===FEATURED)||available[0];
  // A filter hides the opening and the collections above: the controls stay where the reader was using them.
  const tools=useRef(null),place=useRef(null);
  const change=next=>{backTo.current=null;place.current=tools.current?.getBoundingClientRect().top;update(next);};
  useKeptPlace(()=>{if(place.current==null)return;window.scrollBy({top:tools.current.getBoundingClientRect().top-place.current,behavior:'instant'});place.current=null;},[active]);
  // Back from a collection: the library opens again where its collections were.
  const backTo=useRef(null);
  useKeptPlace(()=>{if(active||backTo.current==null)return;window.scrollTo({top:backTo.current,behavior:'instant'});backTo.current=null;},[active]);
  const states={new:tr('Sin empezar','Not started'),started:tr('Empezadas','Started'),finished:tr('Terminadas','Finished')};
  const collection=STORY_COLLECTIONS.find(c=>c.id===filters.collection);
  return <div className="story-catalog">
    {!active&&opening&&<Opening story={opening} reading={storyReading(opening,progress)} en={en} locale={locale}/>}
    {!active&&started.length>1&&<section className="story-resume" aria-labelledby="story-resume-title"><h2 id="story-resume-title">{tr('También tienes a medias','Also under way')}</h2><div>{started.slice(1,4).map(story=>{const reading=storyReading(story,progress);return <a key={story.id} href={storyHref(story,reading,en)}>
      <span className="story-row-cover"><StoryCover cover={story.portada} sizes="72px"/></span><span><strong>{storyTitle(story)}</strong><small>{tr(`Capítulo ${reading.last} de ${reading.count}`,`Chapter ${reading.last} of ${reading.count}`)}</small><Progress reading={reading} en={en}/></span>
    </a>;})}</div></section>}
    {!active&&groups.length>0&&<Collections groups={groups} en={en} onOpen={id=>{const at=window.scrollY;window.history.pushState(window.history.state,'',`?coleccion=${id}`);backTo.current=at;update({collection:id});window.scrollTo({top:0,behavior:'instant'});}}/>}
    <h2 className="story-all" ref={tools}>{collection?en?collection.en:collection.es:active?tr('Resultados','Results'):tr('Todas las historias','All the stories')}</h2>
    <CatalogTools folded locale={locale} label={tr('Buscar, ordenar y filtrar historias','Search, sort and filter stories')} query={filters.query} placeholder={tr('Buscar historias…','Search stories…')}
      order={filters.order} orders={[['featured',tr('Destacadas','Featured')],['chronological',tr('Orden cronológico','Chronological')],['shortest',tr('Más breves','Shortest')],['alphabetical',tr('Título, A–Z','Title, A–Z')]]}
      filters={[
        {key:'collection',label:tr('Colección','Collection'),value:filters.collection,options:groups.map(c=>[c.id,c.label,c.total])},
        {key:'century',label:tr('Siglo','Century'),value:filters.century,options:Object.entries(facets.siglos).map(([century,n])=>[century,centuryLabel(Number(century),locale),n])},
        {key:'state',label:tr('Lectura','Reading'),value:filters.state,options:STORY_STATES.map(state=>[state,states[state],facets.estados[state]||0])},
      ]}
      view={view} viewReady={ready} onChange={change} onView={setView}
      status={<>{found.length} {found.length===1?tr('historia','story'):tr('historias','stories')}</>}/>
    {/* Every story stays in the page, so its link does not depend on «Show more». */}
    <CatalogResults ready={ready} view={view}>{list=><div className={list?'catalog-rows':'story-library'}>{(list&&!ready?found.slice(0,FIRST_ROWS):found).map((story,index)=><StoryBook key={story.id} story={story} reading={storyReading(story,progress)} hidden={index>=limit} en={en} locale={locale} list={list}/>)}</div>}</CatalogResults>
    {!!found.length&&<MoreCards shown={Math.min(limit,found.length)} total={found.length} onMore={more} locale={locale}/>}
    {!found.length&&<EmptyCatalog onClear={()=>change(NO_FILTERS)} locale={locale}>{tr('Ninguna historia coincide con estos filtros.','No stories match these filters.')}</EmptyCatalog>}
    {planned.length>0&&!active&&<div className="story-coming"><h3>{tr('En preparación','In preparation')}</h3><ul className="story-coming-list">{planned.map(s=><li key={s.id}><strong>{storyTitle(s)}</strong><span>{storySummary(s)}</span></li>)}</ul></div>}
  </div>;
}
