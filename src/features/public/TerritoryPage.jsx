import Breadcrumbs from '../../components/Breadcrumbs.jsx';
import Institutions from '../../components/Institutions.jsx';
import EntityEvidence from '../../components/ClaimLink.jsx';
import {isNamedDynasty} from '../../data/dynastyNames.js';
import {entityMeta} from "./publicMeta.js";
import HistoricalUnions from "../../components/HistoricalUnions.jsx";
import React,{useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import LinkedText,{linkedParts} from './LinkedText.jsx';
import Sucesion from '../atlas/Sucesion.jsx';
import {useJson,usePublicMeta} from './publicShared.jsx';
import {SourcesCard} from './ProfileLists.jsx';
import {SituationMap,TerritoryBelonging,TerritoryEvolution,TerritoryGovernance,TerritoryFacts,TerritoryHistory,TerritoryIcon,TerritoryNav,TerritoryPeople,territoryTexts} from './TerritoryProfile.jsx';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {slugPublico} from '../../domain/people/personLabels.js';
import './public.css';
import '../../styles/theme.css';
const claseTexto=c=>String(c||'Territorio').replaceAll('_',' ');
const rangoTexto=c=>claseTexto(c).replace(/^./,l=>l.toUpperCase());
export function TerritoryPage({slug,initialData=null}) {
 const {data:t,loading,error}=useJson(`/territorios-meta/${encodeURIComponent(slug)}.json`,initialData);
  usePublicMeta(entityMeta('territorio',t,slug));
 useEffect(()=>{
  if(!t)return;
  const openAnchor=()=>{
   const id=window.location.hash.slice(1);
   if(!id.startsWith('union-')&&!id.startsWith('crisis-'))return;
   const target=document.getElementById(id);
   if(target?.tagName==='DETAILS'){target.open=true;target.scrollIntoView({block:'start'});}
  };
  openAnchor();window.addEventListener('hashchange',openAnchor);
  return ()=>window.removeEventListener('hashchange',openAnchor);
 },[t]);
 const atlas=`/es/territorio/${encodeURIComponent(slug)}?atlas=1`;
 // 8.4.0: first mentions of people and events in the summary and the evolution link to their pages.
 // V12: also in the history of the territory, between both.
 const [resumenParts,origenParts,gobiernoParts,desenlaceParts,...evolucionParts]=linkedParts(territoryTexts(t),t?.enlaces);
 const casas=(t?.dinastias||[]).filter(isNamedDynasty).map(n=>({nombre:n,href:`/es/dinastia/${slugPublico(n)}`}));
 const partes=(t?.relacionados||[]).filter(n=>!t.componentes.includes(n.nombre)).map(n=>({nombre:n.nombre,href:`/es/territorio/${n.slug}`}));
 const enlazar=lista=>lista?.map(n=>({...n,href:`/es/territorio/${n.slug}`}));
 return <div className="public-site"><SiteHeader locale="es" pathname={`/es/territorio/${slug}`} prerendered={Boolean(initialData)}/><main className="public-main territory-page">
 <Breadcrumbs items={[{label:'Inicio',href:'/es'},{label:'Territorios',href:'/es/territorios'},{label:t?.nombre||'Ficha'}]}/>
 {loading&&<ReadingSkeleton kind="entity-body"/>}{error&&<p role="alert">No se ha podido cargar esta ficha. <a href="/es/territorios">Consultar el catálogo</a></p>}
 {t&&<><header className={`public-page-title territory-hero${t.situacion?' has-map':''}`}><div className="territory-hero-copy"><TerritoryIcon/><span>{rangoTexto(t.clase)} · {t.naturaleza==='agrupacion'?'Agrupación de exploración':t.naturaleza==='compuesta'?'Entidad compuesta':'Entidad histórica'}</span><h1>{t.nombre}</h1>
 <p>{t.resumen?<LinkedText parts={resumenParts}/>:t.nota||`Esta ficha reúne los gobiernos y las conexiones documentadas en la base para ${t.nombre}. La serie puede ser incompleta: la ausencia de registros no implica que el territorio careciera de gobierno.`}</p>
 <div className="territory-actions"><a className="public-primary" href={atlas}>Abrir en el Atlas <ArrowRight size={15}/></a>{!!t.gobiernos.length&&<a className="public-secondary" href="#sucesion">Explorar sucesión <ArrowRight size={15}/></a>}</div></div>
 <SituationMap situacion={t.situacion} nombre={t.nombre}/></header>
 <TerritoryFacts rango={rangoTexto(t.clase)} etapas={(t.etapas||[]).map(e=>({...e,rango:claseTexto(e.clase)}))} gobiernos={t.gobiernos} casas={casas} partes={partes}/>
 <TerritoryNav items={[['#historia','Historia',t.historia],['#quien-gobernaba','Quién gobernaba',t.instituciones?.length],['#cronologia','Evolución política',t.evolucion?.length],['#sucesion','Sucesión',t.gobiernos.length],['#personas','Personas',t.personas.length],['#fuentes','Fuentes',t.fuentes?.length]]}/>
 {t.nota&&t.resumen&&t.nota!==t.resumen&&<p>{t.nota}</p>}
 {!!t.pertenencias?.length&&<p>Vinculado a {t.pertenencias.map((v,i)=><React.Fragment key={i}><a href={`/es/territorio/${slugPublico(v.territorio)}`}>{v.territorio}</a> desde {v.desde}. </React.Fragment>)}</p>}
 {t.naturaleza!=='entidad'&&<section><h2>Territorios del conjunto</h2><p>Cada componente conserva sus títulos y cronología. Esta agrupación no establece una soberanía continua sobre todos ellos.</p><div className="territory-links">{t.componentes.map(n=><a key={n} href={`/es/territorio/${slugPublico(n)}`}>{n}</a>)}</div></section>}
 <TerritoryHistory historia={t.historia} parts={[origenParts,gobiernoParts,desenlaceParts]}/>
 <TerritoryGovernance instituciones={t.instituciones} parts={evolucionParts.slice(t.evolucion?.length||0)}/>
 <TerritoryBelonging nombre={t.nombre} parteDe={enlazar(t.parteDe)} incluye={enlazar(t.incluye)}/>
 <TerritoryEvolution evolucion={t.evolucion} parts={evolucionParts}/>
 <HistoricalUnions uniones={t.uniones}/>
 <Institutions place={t.nombre}/>
 {!!t.gobiernos.length&&<><Sucesion territorio={t} />
 <details className="territory-government-details"><summary>Consultar todos los gobiernos registrados</summary><p>Incluye regencias, ramas, títulos nominales y disputas cuando constan. Los intervalos son anuales y no implican continuidad ni exhaustividad.</p>
 <div className="territory-table"><table><thead><tr><th>Persona</th><th>Territorio y título</th><th>Periodo</th><th>Condición</th></tr></thead><tbody>{t.gobiernos.map((g,i)=><tr key={i}><td><a href={`/es/persona/${g.persona.slug}`}>{g.persona.nombre}</a></td><td>{g.titulo} · {g.territorio}<small>{claseTexto(g.clase)}</small></td><td>{g.desde}–{g.hasta}</td><td>{g.condicion}{g.ambito&&` · ${g.ambito}`}{g.nota&&<small>{g.nota}</small>}</td></tr>)}</tbody></table></div></details></>}
 {casas.length>4&&<section><h2>Dinastías en los gobiernos registrados</h2><div className="territory-links">{casas.map(c=><a key={c.href} href={c.href}>{c.nombre}</a>)}</div></section>}
 {!!t.historias.length&&<section><h2>Historias relacionadas</h2><div className="territory-links">{t.historias.map(h=><a key={h.slug} href={`/es/historia/${h.slug}`}>{h.titulo}</a>)}</div></section>}
 {!!t.eventos.length&&<section><h2>Acontecimientos vinculados a sus personajes</h2><ul>{t.eventos.slice(0,30).map((e,i)=><li key={e.id||i}>{e.anio||e.desde||e.fecha} · {e.titulo||e.nombre}</li>)}</ul></section>}
 <TerritoryPeople personas={t.personas}/>
 <EntityEvidence data={t}/>
 <SourcesCard fuentes={t.fuentes} id="fuentes" eyebrow="Documentación" title="Fuentes" note="Obras de referencia para la historia del territorio. Las fechas de cada gobierno llevan su propia fuente en la ficha de la persona." linkHref="/es/fuentes" linkLabel="Fuentes y metodología del proyecto"/>
 </>}
 </main><SiteFooter/></div>;
}
