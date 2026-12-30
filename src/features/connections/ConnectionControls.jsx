import {useCallback,useMemo,useState} from 'react';
import {X,ArrowLeft,ArrowRight,Link as LinkIcon} from 'lucide-react';
import {PERSONAS} from '../../data/personas.js';
import {BY_ID} from '../../domain/genealogy/relations.js';
import {tipoRelacionEntre} from '../../domain/genealogy/relationshipGraph.js';
import {normalizarBusquedaPublica} from '../../domain/people/personLabels.js';
import {atlasSearch} from '../atlas/atlasSearch.js';
import {CONNECTION_LIMIT,connectionUrl} from './connectionTree.js';
import Crowny from '../../components/crowny/Crowny.jsx';
import CrownyTip from '../../components/crowny/CrownyTip.jsx';
import duda from '../../components/crowny/poses/duda.js';
import genealogia from '../../components/crowny/poses/genealogia.js';
import './connections.css';
import ShareCard from '../kinship/ShareCard.jsx';
import {englishLabel} from '../english/v6/englishRuntime.js';

const RELATION_EN={padre:'father',madre:'mother','hijo/a':'child','cónyuge':'spouse'};
const NOTHING={dynasties:[],territories:[],stories:[],events:[],normalize:normalizarBusquedaPublica};

// Card over the tree, like the filters: the tree keeps its place and draws the path.
export default function ConnectionControls({vm,mobile=false}) {
 const {seleccionarPersonaPorId:onSelect} = vm.selection;
 const {connectionIds:ids, setConnectionIds:onChange, connectionCriterion:criterion, setConnectionCriterion:onCriterion, connectionResult:result, connectionRoute:route, connectionRoutes:routes, setConnectionRouteIndex, connectionAlone, setConnectionAlone, connectionFitsTree, endConnection} = vm.connection;
 const {locale} = vm;
 const en=locale==='en',tr=(es,english)=>en?english:es;
 const [query,setQuery]=useState('');
 const [shareStatus,setShareStatus]=useState('');
 const matches=useMemo(()=>atlasSearch(query,{...NOTHING,people:PERSONAS.filter(p=>!ids.includes(p.id))},6).people,[query,ids]);
 const full=ids.length>=CONNECTION_LIMIT,ready=ids.length>=2;
 const add=id=>{if(!full&&!ids.includes(id)){onChange([...ids,id]);setQuery('');setShareStatus('');
  // On a phone the keyboard would cover the path that has just appeared.
  if(mobile&&ids.length)document.activeElement?.blur?.();}};
 const change=next=>{onChange(next);setShareStatus('');};
 const link=()=>new URL(connectionUrl(ids,criterion,locale),window.location.origin).href;
 async function share(){try{await navigator.clipboard.writeText(link());setShareStatus(tr('Enlace copiado','Link copied'));}catch{setShareStatus(link());}}
 // The picture tells how two people were related; with more there is no single answer.
 const card=useCallback(()=>import('../kinship/atlasCard.js').then(({atlasCard})=>atlasCard(ids[0],ids[1],{route,locale})),[ids,route,locale]);
 const routeIndex=Math.max(0,routes.indexOf(route));
 const links=result.edges.length;
 const label=ids.length===0?tr('Primera persona','First person'):ids.length===1?tr('Segunda persona','Second person'):tr('Añadir a alguien más','Add someone else');
 return <section className={`connection-controls${ready?' is-ready':''}`} aria-label={tr('Conectar personas','Connect people')}>
  <div className="connection-heading"><strong>{tr('Conectar personas','Connect people')}</strong>
   <button type="button" className="connection-close" aria-label={tr('Cerrar Conectar personas','Close Connect people')} onClick={endConnection}><X size={16} aria-hidden="true"/></button></div>
  {ids.length>0&&<ul className="connection-selection">{ids.map(id=><li key={id} className="connection-chip"><button type="button" onClick={()=>onSelect(id)}>{BY_ID[id]?.nombre||id}</button><button type="button" aria-label={`${tr('Quitar','Remove')} ${BY_ID[id]?.nombre||id}`} onClick={()=>change(ids.filter(x=>x!==id))}><X size={14} aria-hidden="true"/></button></li>)}</ul>}
  {!full&&<div className="connection-search"><label><span>{label}</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&matches.length){e.preventDefault();add(matches[0].id);}}} placeholder={tr('Escribe un nombre…','Type a name…')}/></label>
   {!!query.trim()&&<ul aria-label={tr('Resultados para conectar','Connection results')}>{matches.map(p=><li key={p.id}><button type="button" onClick={()=>add(p.id)}>{p.nombre}<small>{en?englishLabel(p.dinastia):p.dinastia}</small></button></li>)}{!matches.length&&<li>{tr('No hay nadie con ese nombre.','Nobody has that name.')}</li>}</ul>}
  </div>}
  {!ready&&<CrownyTip id="conectar" pose={genealogia} locale={locale} title={tr('Cómo conectar a dos personas','How to connect two people')}>{tr('Busca a dos personas o púlsalas en el árbol. Verás el camino más corto entre ellas.','Find two people, or press them in the tree. You will see the shortest path between them.')}</CrownyTip>}
  {ready&&<div className={`connection-status${result.connected?'':' crowny-empty'}`} role="status">{!result.connected&&<Crowny pose={duda} size={64}/>}
   <span>{result.connected?<><b>{links} {links===1?tr('vínculo','link'):tr('vínculos','links')}</b> {ids.length===2?tr('en el camino más corto','in the shortest path'):tr('para unir a todos','to join them all')}</>
    :criterion==='sangre'?tr('No hay parentesco de sangre documentado. Prueba a contar los matrimonios.','There is no documented blood relationship. Try counting marriages.'):tr('No hay conexión documentada entre estas personas.','There is no documented connection between these people.')}</span></div>}
  {route&&<details className="connection-route" open={!mobile}><summary>{tr('Ver el camino paso a paso','See the path step by step')}</summary>
   <ol>{route.map((id,index)=><li key={id}>{index>0&&<span className="connection-route-edge">{en?RELATION_EN[tipoRelacionEntre(route[index-1],id)]||'relative':tipoRelacionEntre(route[index-1],id)}</span>}<button type="button" onClick={()=>onSelect(id)}>{BY_ID[id]?.nombre||id}</button></li>)}</ol>
  </details>}
  {routes.length>1&&<div className="connection-route-switch"><button type="button" aria-label={tr('Camino anterior','Previous path')} onClick={()=>setConnectionRouteIndex((routeIndex-1+routes.length)%routes.length)}><ArrowLeft size={14} aria-hidden="true"/></button><span>{tr('Camino','Path')} {routeIndex+1} {tr('de','of')} {routes.length}</span><button type="button" aria-label={tr('Camino siguiente','Next path')} onClick={()=>setConnectionRouteIndex((routeIndex+1)%routes.length)}><ArrowRight size={14} aria-hidden="true"/></button></div>}
  <div className="connection-options">
   <label><input type="checkbox" checked={criterion!=='sangre'} onChange={e=>onCriterion(e.target.checked?'matrimonio':'sangre')}/> {tr('Contar también los matrimonios','Count marriages too')}</label>
   {connectionFitsTree&&<label><input type="checkbox" checked={connectionAlone} onChange={e=>setConnectionAlone(e.target.checked)}/> {tr('Ver solo el camino','Show only the path')}</label>}
  </div>
  {ready&&<div className="connection-actions"><button type="button" className="connection-done" onClick={endConnection}>{tr('Listo','Done')}</button><button type="button" className="connection-copy" onClick={share}><LinkIcon size={14} aria-hidden="true"/>{tr('Copiar enlace','Copy link')}</button>{ids.length===2&&route&&<ShareCard card={card} url={connectionUrl(ids,criterion,locale)} locale={locale} className="connection-copy" label={tr('Crear imagen','Make an image')}/>}<span role="status">{shareStatus}</span></div>}
 </section>;
}
