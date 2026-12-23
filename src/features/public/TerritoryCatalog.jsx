import Crowny from '../../components/crowny/Crowny.jsx';
import duda from '../../components/crowny/poses/duda.js';
import React,{useEffect,useMemo,useState} from 'react';
import {ArrowRight,Landmark,Search} from 'lucide-react';
import {Breadcrumbs,PublicLayout,useJson,usePublicMeta} from './publicShared.jsx';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import {SITE_NAME,SITE_NAME_EN} from '../../app/siteConfig.js';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import {normalizarBusquedaPublica} from '../../domain/people/personLabels.js';
import {centuryLabel} from './centuries.js';
import {groupByLetter} from './peopleIndex.js';
import useCatalogParams from './useCatalogParams.js';
import {TERRITORY_CLASSES,TERRITORY_NATURES,TERRITORY_REGIONS,filterTerritories,territoryDirectory,territoryExcerpt,territoryFacets,territoryFeaturedOrder,territoryLabel,territoryMatchOrder,territoryOrder,territoryPath} from './territoryCatalog.js';
import './territoryCatalog.css';

const STEP=36;
const FILTERS={
  query:{param:'q',initial:''},
  region:{param:'region',initial:'',valid:value=>value in TERRITORY_REGIONS},
  century:{param:'siglo',initial:'',valid:value=>/^1\d$/.test(value)},
  nature:{param:'naturaleza',initial:'',valid:value=>value in TERRITORY_NATURES},
  type:{param:'tipo',initial:'',valid:value=>value in TERRITORY_CLASSES},
  year:{param:'anio',initial:'',valid:value=>/^\d{3,4}$/.test(value)},
  history:{param:'historia',initial:'',valid:value=>value==='1'},
  letter:{param:'letra',initial:'',valid:value=>/^[A-Z]$/.test(value)},
  view:{param:'orden',initial:'regions',valid:value=>['regions','people','alphabetical'].includes(value)},
};
const NO_FILTERS={query:'',region:'',century:'',nature:'',type:'',year:'',history:'',letter:''};
const initialLetter=name=>normalizarBusquedaPublica(name).charAt(0).toUpperCase();

// `map` is [box, path] of territorios-mapas.json: the box places the shared
// silhouette of Europe behind the outline, drawn on a 120 × 90 grid.
function TerritoryThumb({map}) {
  if(!map)return <span className="territory-thumb is-empty" aria-hidden="true"><Landmark size={20}/></span>;
  const [[x,y,width],path]=map;
  return <span className="territory-thumb" aria-hidden="true"><svg viewBox="0 0 120 90" focusable="false">
    <use href="/mapas/europa-silueta.svg#tierra" className="territory-thumb-land" transform={`scale(${(120/width).toFixed(4)}) translate(${-x} ${-y})`}/>
    <path d={path} className="territory-thumb-area" fillRule="evenodd"/>
  </svg></span>;
}

export function TerritoryCard({item,locale='es',map=null,showRegion=false}) {
  const en=locale==='en',tr=(es,english)=>en?english:es;
  const intervals=item.intervalos||[],path=territoryPath(item);
  const period=intervals.length?`${intervals[0][0]}–${intervals.at(-1)[1]}`:null;
  const people=`${item.total} ${item.total===1?tr('persona','person'):tr('personas','people')}`;
  const rulers=item.gobernantes>0&&`${item.gobernantes} ${item.gobernantes===1?tr('gobernante','ruler'):tr('gobernantes','rulers')}`;
  return <article className="territory-catalog-card">
    <div className="territory-catalog-card-head"><TerritoryThumb map={map}/><div>
      <span className="territory-catalog-type">{territoryLabel(TERRITORY_CLASSES,item.clase,locale)}</span>
      <h3><a href={path}>{item.nombre}</a></h3>
      {period&&<span className="territory-catalog-period" title={tr('Años con gobiernos registrados','Years with recorded governments')}>{period}</span>}
    </div></div>
    {item.resumen&&<p className="territory-catalog-summary">{territoryExcerpt(item.resumen)}</p>}
    {showRegion&&<p className="territory-catalog-regions">{item.regiones.map(region=>territoryLabel(TERRITORY_REGIONS,region,locale)).join(' · ')}</p>}
    <div className="territory-catalog-card-foot"><span>{[rulers,people].filter(Boolean).join(' · ')}</span><span className="territory-catalog-action" aria-hidden="true">{tr('Ver ficha','Read the record')}<ArrowRight size={13}/></span></div>
  </article>;
}

export default function TerritoryCatalog({locale='es',initialData=null,embedded=false}) {
  const en=locale==='en',tr=(es,english)=>en?english:es;
  const path=en?'/en/territories':'/es/territorios',title=tr('Territorios','Territories');
  const description=tr('Explora entidades históricas, uniones y agrupaciones por región, tipo y gobiernos registrados.','Explore historical entities, unions and groupings by region, type and recorded governments.');
  usePublicMeta({title:`${title} — ${en?SITE_NAME_EN:SITE_NAME}`,description,path});
  const {data,loading,error}=useJson(en?'/catalogos/territories-en.json':'/catalogos/territorios.json',initialData);
  const [complete,setComplete]=useState(null),[loadError,setLoadError]=useState(false),[retry,setRetry]=useState(0);
  const [filters,update]=useCatalogParams(FILTERS);
  const {view}=filters,[limit,setLimit]=useState(STEP);
  const [maps,setMaps]=useState({});
  useEffect(()=>{
    let cancelled=false;
    loadJsonAsset('/catalogos/territorios-mapas.json').then(all=>{if(!cancelled&&all)setMaps(all);}).catch(()=>{/* The cards keep their icon. */});
    return ()=>{cancelled=true;};
  },[]);
  useEffect(()=>{
    if(!data?.partial?.full)return;
    let cancelled=false;setLoadError(false);
    loadJsonAsset(data.partial.full).then(full=>{if(!Array.isArray(full?.items))throw Error('Invalid catalogue');if(!cancelled)setComplete(full.items);}).catch(()=>{if(!cancelled)setLoadError(true);});
    return ()=>{cancelled=true;};
  },[data?.partial?.full,retry]);
  useEffect(()=>{setLimit(STEP);},[filters]);
  const partial=Boolean(data?.partial&&!complete),items=complete||data?.items||[];
  const facets=useMemo(()=>data?.territoryFacets||territoryFacets(items),[data,items]);
  const directory=useMemo(()=>data?.directory||territoryDirectory(items,locale),[data,items,locale]);
  const groups=useMemo(()=>groupByLetter(directory),[directory]);
  const active=Object.keys(NO_FILTERS).filter(key=>filters[key]);
  const folded=['nature','type','year','history'].filter(key=>filters[key]).length;
  const grouped=view==='regions'&&!filters.region&&!filters.query.trim();
  const filtered=useMemo(()=>{
    const found=filterTerritories(items,{...filters,history:Boolean(filters.history)}).filter(item=>!filters.letter||initialLetter(item.nombre)===filters.letter);
    const ordered=view==='people'?territoryOrder(found,locale).sort((a,b)=>b.total-a.total):view==='regions'?territoryFeaturedOrder(found,locale,filters.region||null):territoryOrder(found,locale);
    return territoryMatchOrder(ordered,filters.query);
  },[items,filters,view,locale]);
  const count=partial&&!active.length?data.partial.total:filtered.length;
  const toggle=(key,value)=>update({[key]:filters[key]===value?'':value});
  const setView=next=>update({view:next,...(next==='alphabetical'?{}:{letter:''})});
  const reset=()=>update(NO_FILTERS);
  const letters=useMemo(()=>[...new Set(directory.map(item=>initialLetter(item.n)).filter(letter=>/[A-Z]/.test(letter)))].sort(),[directory]);
  const card=(item,showRegion)=><TerritoryCard key={item.key||item.slug} item={item} locale={locale} map={maps[item.key]} showRegion={showRegion}/>;
  const Wrapper=embedded?React.Fragment:PublicLayout;
  return <Wrapper {...(embedded?{}:{pathname:path,prerendered:Boolean(initialData)})}>
    <main className="public-main public-catalog territory-catalog">
      <Breadcrumbs locale={locale} items={[{label:tr('Inicio','Home'),href:en?'/en':'/es'},{label:title}]}/>
      <header className="public-page-title"><div className="public-page-icon"><Landmark size={22}/></div><span>{tr('Geografía e historia política','Geography and political history')}</span><h1>{title}</h1><p>{description}</p></header>
      {loading&&<ReadingSkeleton kind="catalog-list" list="entities" locale={locale}/>}
      {error&&<p role="alert">{tr('No se ha podido cargar el catálogo.','The catalogue could not load.')}</p>}
      {data&&<>
        {/* 6.3.5: search and regions first, as in the people and dynasty indexes; the other filters stay folded. */}
        <section className="territory-catalog-controls" aria-label={tr('Buscar y filtrar territorios','Search and filter territories')}>
          <label className="public-search"><Search size={16}/><input value={filters.query} onChange={e=>update({query:e.target.value})} placeholder={tr('Buscar nombre, variante o persona…','Search a name, variant or person…')} aria-label={tr('Buscar territorios','Search territories')}/></label>
          <div className="people-facets catalog-facets">
            <div className="people-facets-head">
              <div className="people-order" role="group" aria-label={tr('Orden','Order')}>{[['regions',tr('Por regiones','By region')],['people',tr('Más personas','Most people')],['alphabetical','A–Z']].map(([key,label])=><button key={key} type="button" aria-pressed={view===key} onClick={()=>setView(key)}>{label}</button>)}</div>
              {active.length>0&&<button type="button" className="people-facets-clear" onClick={reset}>{tr('Quitar filtros','Clear filters')} ({active.length})</button>}
            </div>
            {view==='alphabetical'&&<nav className="people-alphabet" aria-label={tr('Filtrar por letra inicial','Filter by first letter')}>{letters.map(letter=><button key={letter} type="button" aria-pressed={filters.letter===letter} onClick={()=>toggle('letter',letter)}>{letter}</button>)}</nav>}
            <div className="people-facet"><span>{tr('Región','Region')}</span><div>
              {Object.keys(TERRITORY_REGIONS).filter(key=>facets.regiones[key]).map(key=><button key={key} type="button" aria-pressed={filters.region===key} onClick={()=>toggle('region',key)}>{territoryLabel(TERRITORY_REGIONS,key,locale)}<small>{facets.regiones[key]}</small></button>)}
            </div></div>
            <div className="people-facet"><span>{tr('Siglo','Century')}</span><div>
              {Object.entries(facets.siglos||{}).map(([century,n])=><button key={century} type="button" aria-pressed={filters.century===century} title={tr('Con gobiernos registrados en ese siglo','With governments recorded in that century')} onClick={()=>toggle('century',century)}>{centuryLabel(Number(century),locale)}<small>{n}</small></button>)}
            </div></div>
            <details className="territory-catalog-more" open={folded>0||undefined}>
              <summary>{tr('Más filtros','More filters')}{folded?<small> · {folded}</small>:null}</summary>
              <div className="people-facet"><span>{tr('Naturaleza','Entity kind')}</span><div>
                {Object.keys(TERRITORY_NATURES).filter(key=>facets.naturalezas[key]).map(key=><button key={key} type="button" aria-pressed={filters.nature===key} onClick={()=>toggle('nature',key)}>{territoryLabel(TERRITORY_NATURES,key,locale)}<small>{facets.naturalezas[key]}</small></button>)}
              </div></div>
              <div className="people-facet"><span>{tr('Tipo','Type')}</span><div>
                <select className="territory-catalog-select" value={filters.type} onChange={e=>update({type:e.target.value})} aria-label={tr('Tipo de territorio','Territory type')}><option value="">{tr('Todos los tipos','All types')}</option>{Object.keys(facets.clases).sort((a,b)=>territoryLabel(TERRITORY_CLASSES,a,locale).localeCompare(territoryLabel(TERRITORY_CLASSES,b,locale),locale)).map(key=><option key={key} value={key}>{territoryLabel(TERRITORY_CLASSES,key,locale)} ({facets.clases[key]})</option>)}</select>
              </div></div>
              <div className="people-facet"><span>{tr('Año','Year')}</span><div className="territory-catalog-year">
                <input type="number" inputMode="numeric" step="1" value={filters.year} onChange={e=>update({year:e.target.value})} placeholder={tr('Por ejemplo, 1500','For example, 1500')} aria-label={tr('Con gobierno registrado en el año','With a government recorded in the year')} aria-describedby="territory-year-help"/>
                <small id="territory-year-help">{tr('Territorios con algún mandato registrado ese año.','Territories with a government recorded in that year.')}</small>
              </div></div>
              <div className="people-facet"><span>{tr('Historia','History')}</span><div>
                <button type="button" aria-pressed={Boolean(filters.history)} onClick={()=>toggle('history','1')}>{tr('Con historia desarrollada','With a developed history')}</button>
              </div></div>
            </details>
          </div>
        </section>
        <div className="territory-catalog-results-head"><p role="status">{count} {count===1?tr('territorio','territory'):tr('territorios','territories')}{partial&&active.length?tr(' · resultados iniciales',' · initial results'):''}</p><a className="territory-catalog-az" href="#territory-directory" onClick={()=>{const list=document.getElementById('territory-directory');if(list)list.open=true;}}>{tr('Ver todos los territorios en el índice de la A a la Z','See every territory in the A–Z index')}</a></div>
        {partial&&<p className="territory-catalog-load" role="status">{loadError?<>{tr('No se ha podido cargar la lista ampliada. El índice A–Z contiene todas las fichas.','The extended list could not load. The A–Z index contains every record.')} <button type="button" onClick={()=>setRetry(n=>n+1)}>{tr('Reintentar','Retry')}</button></>:tr('Cargando el resto del catálogo… El índice A–Z ya está disponible.','Loading the rest of the catalogue… The A–Z index is already available.')}</p>}
        {grouped&&filtered.length>0?<div className="territory-catalog-sections">{Object.keys(TERRITORY_REGIONS).map(region=>{
          const members=territoryFeaturedOrder(filtered.filter(item=>item.regiones.includes(region)),locale,region);if(!members.length)return null;
          const total=partial&&!active.length?facets.regiones[region]:members.length;
          return <section className="territory-catalog-region" key={region}><div className="territory-catalog-region-head"><h2>{territoryLabel(TERRITORY_REGIONS,region,locale)}<small>{total}</small></h2>{total>6&&<button type="button" onClick={()=>{update({region});document.querySelector('.territory-catalog-results-head')?.scrollIntoView?.({block:'start'});}}>{tr('Ver todos','View all')}<ArrowRight size={13} aria-hidden="true"/></button>}</div><div className="territory-catalog-grid">{members.slice(0,6).map(item=>card(item,false))}</div></section>;
        })}</div>:<><div className="territory-catalog-grid">{filtered.slice(0,limit).map(item=>card(item,!filters.region))}</div>{count>limit&&filtered.length>limit&&<button className="public-secondary people-more" type="button" onClick={()=>setLimit(n=>n+STEP)}>{tr('Ver más','Show more')} ({count-limit} {tr('restantes','remaining')})</button>}{!filtered.length&&<p className="territory-catalog-empty crowny-empty"><Crowny pose={duda} size={112}/><span>{tr('Ningún territorio coincide con estos filtros.','No territories match these filters.')}{active.length>0&&<> <button type="button" className="people-facets-clear" onClick={reset}>{tr('Quitar filtros','Clear filters')}</button></>}</span></p>}</>}
        <details id="territory-directory" className="territory-catalog-directory" onToggle={e=>{if(e.currentTarget.open&&window.location.hash==='#territory-directory')e.currentTarget.scrollIntoView({block:'start'});}}><summary>{tr('Índice completo de territorios A–Z','Complete A–Z territory index')} <span>({directory.length})</span></summary><p>{tr('Todos los territorios, con enlace directo a su ficha.','Every territory, with a direct link to its record.')}</p><nav className="people-index-letters" aria-label={tr('Letras del índice','Index letters')}>{groups.map(([letter])=><a key={letter} href={`#territory-letter-${letter}`}>{letter}</a>)}</nav>{groups.map(([letter,entries])=><section key={letter} id={`territory-letter-${letter}`} className="people-index-group"><h2>{letter}</h2><ul>{entries.map(item=><li key={item.p}><a href={item.p}>{item.n}</a></li>)}</ul></section>)}</details>
      </>}
    </main>
  </Wrapper>;
}
