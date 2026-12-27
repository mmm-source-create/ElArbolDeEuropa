import {useEffect,useMemo,useState} from 'react';
import {ArrowRight,Landmark} from 'lucide-react';
import {useJson,usePublicMeta} from './publicShared.jsx';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import {SITE_NAME,SITE_NAME_EN} from '../../app/siteConfig.js';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import {normalizarBusquedaPublica} from '../../domain/people/personLabels.js';
import {centuryLabel} from './centuries.js';
import {groupByLetter} from './peopleIndex.js';
import useCatalogParams from './useCatalogParams.js';
import CatalogTools,{CatalogResults,CatalogHeader,MoreCards} from './catalog/CatalogTools.jsx';
import EmptyCatalog from './catalog/EmptyCatalog.jsx';
import {VIEW_PARAM,facetCounts,useCatalogReturn,useCatalogView,useCompleteItems,useOpenCards,useSignature} from './catalog/useCatalogList.js';
import {TERRITORY_CLASSES,TERRITORY_NATURES,TERRITORY_ORDERS,TERRITORY_REGIONS,filterTerritories,orderTerritories,territoryCenturies,territoryDirectory,territoryExcerpt,territoryFacets,territoryFeaturedOrder,territoryLabel,territoryPath} from './territoryCatalog.js';
import './territoryCatalog.css';

const STEP=36;
const initialLetter=name=>normalizarBusquedaPublica(name).charAt(0).toUpperCase();
const PARAMS={
  query:{param:'q',initial:''},
  region:{param:'region',initial:'',valid:value=>value in TERRITORY_REGIONS},
  century:{param:'siglo',initial:'',valid:value=>/^\d{1,2}$/.test(value)},
  type:{param:'tipo',initial:'',valid:value=>value in TERRITORY_CLASSES},
  nature:{param:'naturaleza',initial:'',valid:value=>value in TERRITORY_NATURES},
  history:{param:'historia',initial:'',valid:value=>value==='1'},
  year:{param:'anio',initial:'',valid:value=>/^\d{3,4}$/.test(value)},
  letter:{param:'letra',initial:'',valid:value=>/^[A-Z]$/.test(value)},
  order:{param:'orden',initial:'regions',valid:value=>TERRITORY_ORDERS.includes(value)},
  view: VIEW_PARAM,
};
const NO_FILTERS={query:'',region:'',century:'',type:'',nature:'',history:'',year:'',letter:''};
const VALUES={region:item=>item.regiones||[],century:item=>[...territoryCenturies(item)],type:item=>[item.clase],nature:item=>[item.naturaleza],history:item=>item.editorial?['1']:[],letter:item=>[initialLetter(item.nombre)]};
const testsFor=filters=>({
  ...Object.fromEntries(['query','region','century','type','nature','year','history'].map(key=>[key,item=>!filters[key]||filterTerritories([item],{[key]:filters[key]}).length===1])),
  letter:item=>!filters.letter||initialLetter(item.nombre)===filters.letter,
});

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

export function TerritoryCard({item,locale='es',map=null,showRegion=false,list=false}) {
  const en=locale==='en',tr=(es,english)=>en?english:es;
  const intervals=item.intervalos||[],path=territoryPath(item);
  const period=intervals.length?`${intervals[0][0]}–${intervals.at(-1)[1]}`:null;
  const people=item.total>0&&`${item.total} ${item.total===1?tr('persona','person'):tr('personas','people')}`;
  const rulers=item.gobernantes>0&&`${item.gobernantes} ${item.gobernantes===1?tr('gobernante','ruler'):tr('gobernantes','rulers')}`;
  const type=territoryLabel(TERRITORY_CLASSES,item.clase,locale);
  if(list)return <a className="catalog-row is-land" href={path}>
    <TerritoryThumb map={map}/>
    <span className="catalog-name"><strong>{item.nombre}</strong></span>
    <span className="catalog-role">{type}</span>
    <span className="catalog-place">{rulers||people}</span>
    <span className="catalog-dates">{period}</span>
  </a>;
  return <article className="territory-catalog-card">
    <TerritoryThumb map={map}/>
    <h3><a href={path}>{item.nombre}</a></h3>
    <p className="catalog-meta">{[type,period].filter(Boolean).join(' · ')}</p>
    {item.resumen&&<p className="territory-catalog-summary">{territoryExcerpt(item.resumen)}</p>}
    <p className="territory-catalog-card-foot">{[showRegion&&territoryLabel(TERRITORY_REGIONS,item.regiones[0],locale),rulers,people].filter(Boolean).join(' · ')}</p>
  </article>;
}

export default function TerritoryCatalog({locale='es',initialData=null}) {
  const en=locale==='en',tr=(es,english)=>en?english:es;
  const path=en?'/en/territories':'/es/territorios',title=tr('Territorios','Territories');
  const description=tr('Explora entidades históricas, uniones y agrupaciones por región, tipo y gobiernos registrados.','Explore historical entities, unions and groupings by region, type and recorded governments.');
  usePublicMeta({title:`${title} — ${en?SITE_NAME_EN:SITE_NAME}`,description,path});
  const {data,loading,error}=useJson(en?'/catalogos/territories-en.json':'/catalogos/territorios.json',initialData);
  const {items,partial,failed,retry}=useCompleteItems(data);
  const [maps,setMaps]=useState({});
  useEffect(()=>{
    let cancelled=false;
    loadJsonAsset('/catalogos/territorios-mapas.json').then(all=>{if(!cancelled&&all)setMaps(all);}).catch(()=>{/* The cards keep their icon. */});
    return ()=>{cancelled=true;};
  },[]);
  const saved=useCatalogReturn(path);
  const [filters,update,,ready]=useCatalogParams(PARAMS),[view,setView]=useCatalogView(filters,update);
  const [limit,more]=useOpenCards({path,step:STEP,signature:useSignature(filters),ready:ready&&!partial&&!loading,saved});
  const all=useMemo(()=>data?.territoryFacets||territoryFacets(items),[data,items]);
  const directory=useMemo(()=>data?.directory||territoryDirectory(items,locale),[data,items,locale]);
  const groups=useMemo(()=>groupByLetter(directory),[directory]);
  const letters=useMemo(()=>[...new Set(directory.map(item=>initialLetter(item.n)).filter(letter=>/[A-Z]/.test(letter)))].sort(),[directory]);
  const tests=useMemo(()=>testsFor(filters),[filters]);
  const found=useMemo(()=>orderTerritories(items.filter(item=>Object.values(tests).every(test=>test(item))),filters.order,filters.query,locale,filters.region||null),[items,tests,filters.order,filters.query,filters.region,locale]);
  const counts=useMemo(()=>partial?null:facetCounts(items,tests,VALUES),[items,tests,partial]);
  const active=Object.keys(NO_FILTERS).some(key=>filters[key]);
  const total=partial&&!active?partial.total:found.length;
  const count=(key,value,n)=>counts?counts[key].get(String(value))||0:n;
  const labelled=(key,labels,found)=>Object.keys(labels).filter(value=>found[value]).map(value=>[value,territoryLabel(labels,value,locale),count(key,value,found[value])]);
  const grouped=filters.order==='regions'&&!filters.region&&!filters.query.trim();
  const card=(item,showRegion,list)=><TerritoryCard key={item.key||item.slug} item={item} locale={locale} map={maps[item.key]} showRegion={showRegion} list={list}/>;
  const shell=list=>list?'catalog-rows':'territory-catalog-grid';
  return <main className="public-main public-catalog territory-catalog">
    <CatalogHeader title={title} description={description} locale={locale}/>
    {loading&&<ReadingSkeleton kind="catalog-list" list="entities" locale={locale}/>}
    {error&&<p role="alert">{tr('No se ha podido cargar el catálogo.','The catalogue could not load.')}</p>}
    {data&&<>
      <CatalogTools locale={locale} label={tr('Buscar, ordenar y filtrar territorios','Search, sort and filter territories')} query={filters.query} placeholder={tr('Buscar un territorio o una persona…','Search a territory or a person…')}
        order={filters.order} orders={[['regions',tr('Por regiones','By region')],['rulers',tr('Más gobernantes','Most rulers')],['people',tr('Más personas','Most people')],['oldest',tr('Gobiernos más antiguos','Earliest governments')],['alphabetical',tr('Nombre, A–Z','Name, A–Z')]]}
        filters={[
          {key:'region',label:tr('Región','Region'),value:filters.region,options:labelled('region',TERRITORY_REGIONS,all.regiones)},
          {key:'century',label:tr('Siglo','Century'),value:filters.century,options:Object.entries(all.siglos||{}).map(([century,n])=>[century,centuryLabel(Number(century),locale),count('century',century,n)])},
          {key:'type',label:tr('Tipo','Type'),value:filters.type,options:labelled('type',TERRITORY_CLASSES,all.clases).sort((a,b)=>a[1].localeCompare(b[1],locale))},
          {key:'nature',label:tr('Naturaleza','Entity kind'),value:filters.nature,options:labelled('nature',TERRITORY_NATURES,all.naturalezas)},
          {key:'history',label:tr('Historia','History'),value:filters.history,options:[['1',tr('Con historia desarrollada','With a developed history'),counts?count('history','1'):undefined]]},
          {key:'letter',label:tr('Inicial','First letter'),value:filters.letter,options:letters.map(letter=>[letter,letter,counts?count('letter',letter):undefined])},
          {key:'year',label:tr('Año','Year'),text:tr('Con gobierno registrado en el año','With a government recorded in the year'),value:filters.year},
        ]}
        view={view} viewReady={ready} onChange={update} onView={setView}
        status={<>{total} {total===1?tr('territorio','territory'):tr('territorios','territories')}{partial&&active?tr(' · resultados iniciales',' · initial results'):''}</>}
        link={<a className="catalog-az" href="#territory-directory" onClick={()=>{const index=document.getElementById('territory-directory');if(index)index.open=true;}}>{tr('Índice de la A a la Z','A–Z index')}</a>}/>
      {partial&&failed&&<p className="territory-catalog-load" role="status">{tr('No se ha podido cargar la lista ampliada. El índice A–Z contiene todas las fichas.','The extended list could not load. The A–Z index contains every record.')} <button type="button" onClick={retry}>{tr('Reintentar','Retry')}</button></p>}
      <CatalogResults ready={ready} view={view}>{list=>grouped&&found.length>0?<div className="territory-catalog-sections">{Object.keys(TERRITORY_REGIONS).map(region=>{
        const first=list?8:4;
        const members=territoryFeaturedOrder(found.filter(item=>item.regiones.includes(region)),locale,region);if(!members.length)return null;
        const amount=partial&&!active?all.regiones[region]:members.length;
        return <section className="territory-catalog-region" key={region}><div className="territory-catalog-region-head"><h2>{territoryLabel(TERRITORY_REGIONS,region,locale)}<small>{amount}</small></h2>{amount>first&&<button type="button" onClick={()=>{update({region});window.scrollTo({top:0,behavior:'instant'});}}>{tr('Ver todos','View all')}<ArrowRight size={14} aria-hidden="true"/></button>}</div><div className={shell(list)}>{members.slice(0,first).map(item=>card(item,false,list))}</div></section>;
      })}</div>:<div className={shell(list)}>{found.slice(0,limit).map(item=>card(item,!filters.region,list))}</div>}</CatalogResults>
      {!grouped&&!!found.length&&<MoreCards shown={Math.min(limit,found.length)} total={total} onMore={more} locale={locale}/>}
      {!found.length&&<EmptyCatalog onClear={()=>update(NO_FILTERS)} locale={locale}>{tr('Ningún territorio coincide con estos filtros.','No territories match these filters.')}</EmptyCatalog>}
      <details id="territory-directory" className="territory-catalog-directory" onToggle={e=>{if(e.currentTarget.open&&window.location.hash==='#territory-directory')e.currentTarget.scrollIntoView({block:'start'});}}><summary>{tr('Índice completo de territorios A–Z','Complete A–Z territory index')} <span>({directory.length})</span></summary><p>{tr('Todos los territorios, con enlace directo a su ficha.','Every territory, with a direct link to its record.')}</p><nav className="people-index-letters" aria-label={tr('Letras del índice','Index letters')}>{groups.map(([letter])=><a key={letter} href={`#territory-letter-${letter}`}>{letter}</a>)}</nav>{groups.map(([letter,entries])=><section key={letter} id={`territory-letter-${letter}`} className="people-index-group"><h2>{letter}</h2><ul>{entries.map(item=><li key={item.p}><a href={item.p}>{item.n}</a></li>)}</ul></section>)}</details>
    </>}
  </main>;
}
