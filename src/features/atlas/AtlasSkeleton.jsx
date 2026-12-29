import {SiteMark} from '../../components/SiteLogo.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import Crowny from '../../components/crowny/Crowny.jsx';
import carrera from '../../components/crowny/poses/carrera.js';
import {ListFilter,Search} from 'lucide-react';
import {OPENING_PAGE} from '../../app/openingPage.js';
import './atlas-skeleton.css';
export function AtlasLoadError({onRetry,locale='es'}) {
  const en=locale==='en';
  return <div className="atlas-loading-message" role="alert"><strong>{en?'The Atlas could not be loaded.':'No se ha podido cargar el Atlas.'}</strong>
    <p>{en?'Try again or return to the stories.':'Puedes intentarlo de nuevo o volver a las historias.'}</p>
    <button className="public-primary" onClick={onRetry}>{en?'Try again':'Reintentar'}</button>
    <a href={en?'/en/stories':'/es/historias'}>{en?'View stories':'Ver historias'}</a></div>;
}
// Three generations of a family: where each card goes, and the lines between them.
const CARDS=[[214,20],[388,20],[40,170],[214,170],[388,170],[562,170],[127,320],[301,320],[475,320]];
const LINES='M366 48H388M377 48V126M116 170V126H638V170M290 126V170M464 126V170M192 198H214M203 198V276H377V320M203 276V320M540 198H562M551 198V320';
// Since when the visitor has been waiting: the wait goes on when the code arrives and the tree does not.
let waitingSince=null;
export function AtlasSkeletonSurface({locale='es',person=false}) {
  const en=locale==='en',tr=(es,english)=>en?english:es,known=person&&OPENING_PAGE.person?OPENING_PAGE:null;
  const views=[tr('Árbol','Tree'),tr('Mapa','Map'),tr('Los dos','Both'),tr('Europa','Europe')].map(label=><span key={label}>{label}</span>);
  waitingSince??=Date.now();
  return <div className="atlas-bootstrap-surface" aria-hidden="true"><span className="atlas-loading-bar"/>
    <div className="atlas-bs-bar"><SiteMark/><span className="atlas-bs-search"><Search size={14}/>{tr('Buscar personas, casas, lugares, historias…','Search people, houses, places, stories…')}</span>
      <span className="atlas-bs-pills">{views}</span>
      <span className="atlas-bs-actions"><span><ListFilter size={16}/><b>{tr('Filtros','Filters')}</b></span><i className="sk"/><i className="sk"/></span></div>
    <div className="atlas-bs-grid">
      <div className="atlas-bs-tree">
        <svg viewBox="0 0 754 396"><path d={LINES}/>{CARDS.map(([x,y])=><g key={`${x}-${y}`}><rect x={x} y={y} width="152" height="56" rx="6"/><path d={`M${x+16} ${y+22}h84M${x+16} ${y+37}h52`}/></g>)}</svg>
        {person&&<i className="atlas-bs-map"/>}
        <div className="crowny-waiting" style={{animationDelay:`${Math.max(0,3000-Date.now()+waitingSince)}ms`}}><Crowny pose={carrera} size={150}/>{en?'Fetching the whole family…':'Reuniendo a toda la familia…'}</div>
      </div>
      <div className="atlas-bs-panel">
        <div className="atlas-bs-head">{known?.person.portrait?<img src={known.person.portrait.src} style={{objectPosition:known.person.portrait.position}} alt=""/>:<i className="sk"/>}
          <span>{known?<><strong>{known.title}</strong>{known.person.nickname&&<em>«{known.person.nickname}»</em>}{known.person.house&&<small>{known.person.house}</small>}</>:<><b className="sk"/><i className="sk"/><i className="sk"/></>}</span></div>
        <span className="atlas-bs-tabs">{[tr('Resumen','Summary'),tr('Familia','Family'),tr('Coronas','Crowns'),tr('Historias','Stories'),tr('Fuentes','Sources')].map(label=><span key={label}>{label}</span>)}</span>
        <i className="sk"/><i className="sk"/><i className="sk"/><i className="sk"/></div>
    </div>
    <div className="atlas-bs-year"><span className="atlas-bs-pills">{views}</span><span className="atlas-bs-year-label">{tr('Año global','Global year')}</span><b className="sk"/><i className="sk"/></div>
  </div>;
}
const openingPerson=()=>typeof window!=='undefined'&&/^\/(es\/persona|en\/person)\//.test(window.location.pathname);
// The outline of the Atlas (bar, tree, profile and year) until the code arrives;
// Explorer keeps it over its own boxes until it has the tree.
export default function AtlasSkeleton({error=false,onRetry,locale='es'}) {
  const en=locale==='en';
  return <div className={'atlas-loading atlas-bootstrap '+(error ? '' : 'loading')} aria-busy={!error}>
    <SiteHeader variant="atlas" locale={locale}/>
    {error ? <AtlasLoadError onRetry={onRetry} locale={locale}/> : <>
      <span className="atlas-loading-status" role="status">{en?'Loading the Atlas…':'Cargando el atlas…'}</span>
      <main><AtlasSkeletonSurface locale={locale} person={openingPerson()}/></main>
    </>}
  </div>;
}
