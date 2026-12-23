import Breadcrumbs from '../../components/Breadcrumbs.jsx';
import EntityEvidence from '../../components/ClaimLink.jsx';
import './thumbnailLookup.js';
import {connectionUrl} from '../connections/connectionTree.js';
import {entityMeta} from "./publicMeta.js";
import {useMemo,useState} from 'react';
import {ArrowRight,Search,Shield} from 'lucide-react';
import LinkedText,{linkedParts} from './LinkedText.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {useJson,usePublicMeta,PersonaMiniCard} from './publicShared.jsx';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import {normalizarBusquedaPublica,slugPublico} from '../../domain/people/personLabels.js';
import DynastyArms, {ArmsCredit} from '../../components/DynastyArms.jsx';
import {escudoDe,esEmblemaNoHeraldico,nombreEmblema} from '../../content/dinastias/escudos.js';
import './dynasty.css';

import {condicionTexto} from './governmentLabels.js';
import DynastyCard from './DynastyCard.jsx';
import {HouseGovernments,SourcesCard} from './ProfileLists.jsx';
import DynastyProfile,{BranchFilter,profileNav} from './DynastyProfile.jsx';
import {dynastyTexts,splitProfileParts} from '../../domain/genealogy/dynastyTexts.js';
import '../../styles/theme.css';

function DynastyConnection({branch:r,internal=false}) {
  return <section id={r.id} className="dynasty-connection" aria-label={`${r.etiqueta} · ${r.periodo}`}>
    <span className="dynasty-connection-label">{r.etiqueta} · {r.periodo}</span>
    {internal&&<h3>{r.fundador.nombre}</h3>}
    <p>{r.texto}</p>
    <div className="public-entity-members">{r.personas.map(p=><a key={p.id} href={`/es/persona/${p.slug}`}>{p.nombre}</a>)}</div>
    <a className="public-entity-action" href={r.arbol?.ids?.length>1?connectionUrl(r.arbol.ids,r.arbol.criterion):`/es/persona/${r.fundador.slug}?atlas=1`}>Ver la conexión en el árbol <ArrowRight size={12}/></a>
  </section>;
}

function DynastyHouseGroup({title,items,relationship,branches}) {
  if(!items?.length)return null;
  return <div className="dynasty-house-group"><h3>{title}</h3><div className="public-entity-grid">{items.map(item=>{
    const connections=branches.filter(r=>item.conexiones?item.conexiones.includes(r.id):r.origen===item.nombre||r.destino===item.nombre);
    return <DynastyCard key={item.slug} item={item} headingLevel={3} relationship={relationship} showMembers={!connections.length}>
      {!!connections.length&&connections.map(r=><DynastyConnection key={r.id} branch={r}/>)}
    </DynastyCard>;
  })}</div></div>;
}

export default function DynastyPage({slug,initialData=null}) {
  const {data:d,loading,error}=useJson(`/dinastias-meta/${encodeURIComponent(slug)}.json`,initialData);
  const [query,setQuery]=useState('');
  const [limit,setLimit]=useState(36);
  const [branch,setBranch]=useState('');
  const showBranch=id=>{setBranch(id);setQuery('');setLimit(36);};
  const members=useMemo(()=>{const q=normalizarBusquedaPublica(query);return (d?.miembros||[]).filter(p=>!branch||p.rama===branch).filter(p=>normalizarBusquedaPublica([p.nombre,p.titulo,...(p.aliases||[])].join(' ')).includes(q));},[d,query,branch]);
  usePublicMeta(entityMeta('dinastia',d,slug));
  const atlas=`/es/dinastia/${d?.slug||slug}?atlas=1`;
  const escudo=escudoDe(d?.nombre);
  const branches=d?.ramas||[];
  const internalBranches=branches.filter(r=>r.origen===d.nombre&&r.destino===d.nombre);
  // 8.4.0: first mentions of people and events in the house's texts link to their pages.
  const parts=linkedParts(dynastyTexts(d),d?.enlaces);
  const [resumenParts,origenParts,trayectoriaParts,legadoParts]=parts;
  // A full profile tells the history in chapters; the other houses keep the three short texts.
  const ficha=d?.ficha,chapters=Boolean(ficha?.capitulos);
  const relationCount=(d?.casasOrigen?.length||0)+(d?.casasDerivadas?.length||0)+(d?.casasConectadas?.length||0)+internalBranches.length;
  const hasConnections=relationCount>0||branches.length>0;
  const history=d&&(d.editorial?<section id="historia" className="dynasty-history">
        <article className="public-content-card"><span>La formación de una casa</span><h2>Origen</h2><p><LinkedText parts={origenParts}/></p></article>
        <article className="public-content-card"><span>Herencias y alianzas</span><h2>Trayectoria</h2><p><LinkedText parts={trayectoriaParts}/></p></article>
        <article className="public-content-card"><span>Continuidades y cambios</span><h2>Legado</h2><p><LinkedText parts={legadoParts}/></p></article>
      </section>:<p className="public-catalog-note">Esta ficha reúne los datos registrados en el Atlas. La historia editorial de esta casa se incorporará en futuras ampliaciones.</p>);
  return <div className="public-site"><SiteHeader pathname={`/es/dinastia/${slug}`} prerendered={Boolean(initialData)}/><main className="public-main dynasty-page">
    <Breadcrumbs items={[{label:'Inicio',href:'/es'},{label:'Dinastías',href:'/es/dinastias'},{label:d?.nombre||'Ficha'}]}/>
    {loading?<ReadingSkeleton kind="entity-body"/>:error||!d?<section className="public-error"><h1>Ficha no disponible</h1><p>No se ha podido cargar esta casa.</p><a href="/es/dinastias">Volver al catálogo de dinastías</a></section>:<>
      <header className="public-page-title dynasty-hero">
        {escudo?<figure className="dynasty-hero-figure"><DynastyArms dinastia={d.nombre} size={76} className="dynasty-hero-arms"/></figure>:<div className="public-page-icon"><Shield size={22}/></div>}<span>Casas y linajes · {d.editorial?'Historia de la dinastía':'Personas del Atlas'}</span>
        <h1>{d.nombre}</h1><p>{d.resumen?<LinkedText parts={resumenParts}/>:'Explora los miembros de esta casa y los territorios vinculados a sus gobiernos registrados.'}</p>
        {escudo&&<p className="dynasty-blazon"><b>{esEmblemaNoHeraldico(escudo) ? nombreEmblema(escudo)+'.' : 'Armas.'}</b> {escudo.blason}{escudo.nota&&<small> {escudo.nota}</small>}{escudo.fuentes?.map(f => <small key={f.url}> <a href={f.url} target="_blank" rel="noreferrer">{f.titulo}</a></small>)}</p>}
        <div className="dynasty-counts"><span><b>{d.total}</b> {d.total===1?'persona registrada':'personas registradas'}</span><span><b>{relationCount}</b> {ficha?relationCount===1?'vínculo con otra casa':'vínculos con otras casas':relationCount===1?'rama o conexión':'ramas y conexiones'}</span></div>
        <a className="public-primary" href={atlas}>Explorar esta casa en el Atlas <ArrowRight size={15}/></a>
      </header>
      <nav className="dynasty-nav" aria-label="Secciones de la dinastía">
        {d.editorial&&!chapters&&<a href="#historia">Historia de la casa</a>}
        {profileNav(ficha).map(([href,label])=><a key={href} href={href}>{label}</a>)}
        {hasConnections&&<a href="#casas">{ficha?'Otras casas':'Casas de origen y ramas'}</a>}
        <a href="#miembros">Personas</a>{!!d.fuentes.length&&<a href="#fuentes">Bibliografía</a>}
      </nav>
      {ficha&&!chapters&&history}
      {ficha&&<DynastyProfile ficha={ficha} parts={splitProfileParts(parts,ficha)} onPeople={showBranch}/>}
      {hasConnections&&<section id="casas" className="public-section">
        <span id="ramas" className="dynasty-anchor" aria-hidden="true"/>
        <div className="public-section-heading"><div><span>Genealogía, herencias y alianzas</span><h2>{ficha?'Vínculos con otras casas':'Casas de origen y ramas'}</h2></div></div>
        <p className="dynasty-intro">El parentesco entre casas y las conexiones por matrimonio o herencia se reúnen aquí. Cada vínculo documentado explica su origen y permite seguir a sus protagonistas en el árbol.</p>
        <DynastyHouseGroup title="Casa de origen" items={d.casasOrigen} relationship="Casa de origen" branches={branches}/>
        <DynastyHouseGroup title="Ramas de esta casa" items={d.casasDerivadas} relationship="Rama de esta casa" branches={branches}/>
        <DynastyHouseGroup title="Alianzas y transmisiones" items={d.casasConectadas} relationship="Casa conectada" branches={branches}/>
        {!!internalBranches.length&&<div className="dynasty-house-group"><h3>Ramas y conexiones internas</h3><div className="dynasty-branches">{internalBranches.map(r=><article key={r.id} className="public-content-card dynasty-branch"><DynastyConnection branch={r} internal/></article>)}</div></div>}
      </section>}
      {!ficha&&history}
      <EntityEvidence data={d} house/>
      {!!d.protagonistas.length&&<section className="public-section"><div className="public-section-heading"><div><span>Personas que conectan la historia</span><h2>Protagonistas y enlaces</h2></div></div><div className="public-person-grid">{d.protagonistas.map(p=><PersonaMiniCard key={p.id} persona={p} compact/>)}</div></section>}
      {!!d.territorios.length&&<section className="public-section"><div className="public-section-heading"><div><span>El contexto territorial</span><h2>Territorios vinculados</h2></div></div><div className="public-entity-members">{d.territorios.map(t=><a key={t} href={`/es/territorio/${slugPublico(t)}`}>{t}</a>)}</div></section>}
      <section id="miembros" className="public-section"><div className="public-section-heading"><div><span>Miembros registrados en esta casa</span><h2>Personas</h2></div></div>
        <label className="public-search"><Search size={16}/><input aria-label="Buscar personas de esta casa" placeholder="Buscar nombre, título o nombre alternativo…" value={query} onChange={e=>{setQuery(e.target.value);setLimit(36);}}/><span role="status">{members.length}</span></label>
        {ficha&&<BranchFilter ramas={ficha.ramas.filter(r=>!r.otra)} value={branch} onChange={showBranch}/>}
        <div className="public-person-grid">{members.slice(0,limit).map(p=><PersonaMiniCard key={p.id} persona={p} compact/>)}</div>
        {!members.length&&<p>No hay personas que coincidan con esta búsqueda.</p>}
        {members.length>limit&&<button className="public-secondary dynasty-more" onClick={()=>setLimit(n=>n+36)}>Mostrar más personas ({limit} de {members.length})</button>}
      </section>
      <HouseGovernments gobiernos={d.gobiernos} personLink={g=><a href={`/es/persona/${g.persona.slug}`}>{g.persona.nombre}</a>} territoryLink={g=><a href={`/es/territorio/${slugPublico(g.territorio)}`}>{g.territorio}</a>} titleOf={g=>g.titulo} conditionOf={g=>condicionTexto(g.condicion)} noteOf={g=>g.nota}/>
      <SourcesCard fuentes={d.fuentes} id="fuentes" eyebrow="Documentación" title="Bibliografía de contexto" note="Repertorios para consultar la historia de la casa. Una referencia general no verifica por sí sola cada filiación o fecha." linkHref="/es/fuentes" linkLabel="Fuentes y metodología del proyecto"/>
      <ArmsCredit dinastia={d.nombre} className="dynasty-page-credit"/>
    </>}
  </main><SiteFooter/></div>;
}
