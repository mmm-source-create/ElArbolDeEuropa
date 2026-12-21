import {uniqueSources} from '../../content/uniqueSources.js';
import Institutions from '../../components/Institutions.jsx';
import EntityEvidence from '../../components/ClaimLink.jsx';
import {isNamedDynasty} from '../../data/dynastyNames.js';
import {entityMeta} from "./publicMeta.js";
import HistoricalUnions from "../../components/HistoricalUnions.jsx";
import React,{useEffect} from 'react';
import {ArrowRight,Landmark} from 'lucide-react';
import LinkedText,{linkedParts} from './LinkedText.jsx';
import Sucesion from '../atlas/Sucesion.jsx';
import {useJson,usePublicMeta} from './publicShared.jsx';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {slugPublico} from '../../domain/people/personLabels.js';
import './public.css';
import '../../styles/theme.css';
const claseTexto=c=>String(c||'Territorio').replaceAll('_',' ');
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
 const [resumenParts,...evolucionParts]=linkedParts([t?.resumen||'',...(t?.evolucion||[]).map(e=>e.texto)],t?.enlaces);
 return <div className="public-site"><SiteHeader locale="es" pathname={`/es/territorio/${slug}`} prerendered={Boolean(initialData)}/><main className="public-main territory-page">
 <nav className="public-breadcrumbs" aria-label="Migas de pan"><a href="/es">Inicio</a><span aria-hidden="true">›</span><a href="/es/territorios">Territorios</a><span aria-hidden="true">›</span><span aria-current="page">{t?.nombre||'Ficha'}</span></nav>
 {loading&&<ReadingSkeleton kind="entity-body"/>}{error&&<p role="alert">No se ha podido cargar esta ficha. <a href="/es/territorios">Consultar el catálogo</a></p>}
 {t&&<><header className="public-page-title territory-hero"><div className="public-page-icon"><Landmark size={22}/></div><span>{claseTexto(t.clase)} · {t.naturaleza==='agrupacion'?'Agrupación de exploración':t.naturaleza==='compuesta'?'Entidad compuesta':'Entidad histórica'}</span><h1>{t.nombre}</h1>
 <p>{t.resumen?<LinkedText parts={resumenParts}/>:`Esta ficha reúne los gobiernos y las conexiones documentadas en la base para ${t.nombre}. La serie puede ser incompleta: la ausencia de registros no implica que el territorio careciera de gobierno.`}</p>
 <div className="territory-actions"><a className="public-primary" href={atlas}>Abrir en el Atlas <ArrowRight size={15}/></a><a className="public-secondary" href="#sucesion">Explorar sucesión <ArrowRight size={15}/></a></div></header>
 {t.nota&&<p>{t.nota}</p>}
 {!!t.pertenencias?.length&&<p>Vinculado a {t.pertenencias.map((v,i)=><React.Fragment key={i}><a href={`/es/territorio/${slugPublico(v.territorio)}`}>{v.territorio}</a> desde {v.desde}. </React.Fragment>)}</p>}
 {t.naturaleza!=='entidad'&&<section><h2>Territorios del conjunto</h2><p>Cada componente conserva sus títulos y cronología. Esta agrupación no establece una soberanía continua sobre todos ellos.</p><div className="territory-links">{t.componentes.map(n=><a key={n} href={`/es/territorio/${slugPublico(n)}`}>{n}</a>)}</div></section>}
 {!!t.evolucion?.length&&<section><h2>Evolución política</h2><ol className="territory-evolution">{t.evolucion.map((e,i)=><li key={i}><strong>{e.anio}</strong><span><LinkedText parts={evolucionParts[i]}/></span></li>)}</ol></section>}
 {!!t.etapas?.length&&<section><h2>Rango del territorio</h2><p>El rango cambió con el tiempo; los gobiernos conservan su clase propia.</p>{t.etapas.map((e,i)=><p key={i}>{e.desde===null?'Etapa anterior':`Desde ${e.desde}`} · {claseTexto(e.clase)}</p>)}</section>}
 <HistoricalUnions uniones={t.uniones}/>
 <Institutions place={t.nombre}/>
 <Sucesion territorio={t} />
 <details className="territory-government-details"><summary>Consultar todos los gobiernos registrados</summary><p>Incluye regencias, ramas, títulos nominales y disputas cuando constan. Los intervalos son anuales y no implican continuidad ni exhaustividad.</p>
 {!t.gobiernos.length?<p>No hay gobiernos cargados para esta entidad. Consulta las personas relacionadas.</p>:<div className="territory-table"><table><thead><tr><th>Persona</th><th>Territorio y título</th><th>Periodo</th><th>Condición</th></tr></thead><tbody>{t.gobiernos.map((g,i)=><tr key={i}><td><a href={`/es/persona/${g.persona.slug}`}>{g.persona.nombre}</a></td><td>{g.titulo} · {g.territorio}<small>{claseTexto(g.clase)}</small></td><td>{g.desde}–{g.hasta}</td><td>{g.condicion}{g.ambito&&` · ${g.ambito}`}{g.nota&&<small>{g.nota}</small>}</td></tr>)}</tbody></table></div>}</details>
 {!!t.dinastias.length&&<section><h2>Dinastías en los gobiernos registrados</h2><div className="territory-links">{t.dinastias.filter(isNamedDynasty).map(n=><a key={n} href={`/es/dinastia/${slugPublico(n)}`}>{n}</a>)}</div></section>}
 {!!t.historias.length&&<section><h2>Historias relacionadas</h2><div className="territory-links">{t.historias.map(h=><a key={h.slug} href={`/es/historia/${h.slug}`}>{h.titulo}</a>)}</div></section>}
 {!!t.eventos.length&&<section><h2>Acontecimientos vinculados a sus personajes</h2><ul>{t.eventos.slice(0,30).map((e,i)=><li key={e.id||i}>{e.anio||e.desde||e.fecha} · {e.titulo||e.nombre}</li>)}</ul></section>}
 {!!t.relacionados.length&&<section><h2>Entidades relacionadas</h2><div className="territory-links">{t.relacionados.map(n=><a key={n.slug} href={`/es/territorio/${n.slug}`}>{n.nombre}</a>)}</div></section>}
 <section><h2>Personas relacionadas</h2><div className="territory-people">{t.personas.slice(0,36).map(p=><article key={p.id}><h3><a href={`/es/persona/${p.slug}`}>{p.nombre}</a></h3><p>{p.resumen}</p></article>)}</div>{t.personas.length>36&&<p><a href={atlas}>Explorar las {t.personas.length} personas en el Atlas</a></p>}</section>
 <EntityEvidence data={t}/>
 {!!t.fuentes?.length&&<section><h2>Referencias</h2><ul>{uniqueSources(t.fuentes).map(f=><li key={f.url}><a href={f.url} target="_blank" rel="noreferrer">{f.titulo}</a></li>)}</ul></section>}
 </>}
 </main><SiteFooter/></div>;
}
