import Breadcrumbs from '../../components/Breadcrumbs.jsx';
import EntityEvidence from '../../components/ClaimLink.jsx';
import '../public/thumbnailLookup.js';
import {escudoDe,nombreEmblema} from '../../content/dinastias/escudos.js';
import DynastyArms, {ArmsCredit, ArmsSources} from '../../components/DynastyArms.jsx';
import {useState} from 'react';
import {ArrowRight,Search,Shield} from 'lucide-react';
import LinkedText,{linkedParts} from '../public/LinkedText.jsx';
import DynastyCard from '../public/DynastyCard.jsx';
import {HouseGovernments,SourcesCard} from '../public/ProfileLists.jsx';
import {PersonaMiniCard,SectionHeading} from '../public/publicShared.jsx';
import DynastyProfile,{BranchFilter,profileNav} from '../public/DynastyProfile.jsx';
import {dynastyTexts,splitProfileParts} from '../../domain/genealogy/dynastyTexts.js';
import {EntityLink} from './englishEntityLinks.jsx';
import EnglishTerritory from './EnglishTerritory.jsx';
import {normalizarBusquedaPublica} from '../../domain/people/personLabels.js';
import {connectionUrl} from '../connections/connectionTree.js';
import '../public/dynasty.css';
function EnglishDynastyConnection({branch:r,internal=false}) {
 return <section id={r.id} className="dynasty-connection" aria-label={`${r.etiqueta} · ${r.periodo}`}>
  <span className="dynasty-connection-label">{r.etiqueta} · {r.periodo}</span>
  {internal&&<h3>{r.fundador.nombre}</h3>}<p>{r.texto}</p>
  <div className="public-entity-members">{r.personas.map(p=><a key={p.id} href={p.path}>{p.nombre}{p.path.startsWith('/es/')?' · ES':''}</a>)}</div>
  <a className="public-entity-action" href={r.arbol?.ids?.length>1?connectionUrl(r.arbol.ids,r.arbol.criterion,'en'):`${r.fundador.path?.startsWith('/en/person/')?r.fundador.path:'/en'}?atlas=1&familia=${encodeURIComponent(r.fundador.id)}`}>View the connection in the tree <ArrowRight size={12}/></a>
 </section>;
}
export default function EnglishEntity({data}){
 return data.type==='dynasty'?<EnglishDynasty data={data}/>:<EnglishTerritory data={data}/>;
}
function EnglishDynasty({data:d}){
 const [query,setQuery]=useState('');
 const [branch,setBranch]=useState('');
 const showBranch=id=>{setBranch(id);setQuery('');};
 const ficha=d.ficha,chapters=Boolean(ficha?.capitulos);
 const members=d.miembros.filter(p=>!branch||p.rama===branch).filter(p=>normalizarBusquedaPublica([p.nombre,p.role,p.sobrenombre,...(p.aliases||[])].join(' ')).includes(normalizarBusquedaPublica(query)));
 const internalBranches=d.ramas.filter(r=>r.origen===d.key&&r.destino===d.key);
 const relationCount=(d.casasOrigen?.length||0)+(d.casasDerivadas?.length||0)+(d.casasConectadas?.length||0)+internalBranches.length;
 const historySections=[['Origin',d.origen],['Development',d.trayectoria],['Legacy',d.legado]].filter(([,text])=>text?.trim());
 // 8.4.0: first mentions of people and events in the texts link to their pages (same order as the generator).
 const parts=linkedParts(dynastyTexts(d),d.enlaces);
 const [resumenParts,...restParts]=parts;
 const historyParts={Origin:restParts[0],Development:restParts[1],Legacy:restParts[2]};
 const history=historySections.length>0&&<section id="history" className="dynasty-history">{historySections.map(([title,text])=><article key={title} className="public-content-card"><h2>{title}</h2><p><LinkedText parts={historyParts[title]}/></p></article>)}</section>;
 return <main className="public-main dynasty-page">
  <Breadcrumbs locale="en" items={[{label:'Home',href:'/en'},{label:'Dynasties',href:'/en/dynasties'},{label:d.nombre}]}/>
  <header className="public-page-title dynasty-hero">
   {d.arms?<figure className="dynasty-hero-figure"><DynastyArms dinastia={d.key} size={76} locale="en"/></figure>:<div className="public-page-icon"><Shield size={22}/></div>}
   <span>{`Houses and lineages · ${historySections.length?'History of the house':'People in the Atlas'}`}</span><h1>{d.nombre}</h1>{d.resumen?.trim()&&<p><LinkedText parts={resumenParts}/></p>}
   {d.arms?.blazon&&<p className="dynasty-blazon"><b>{nombreEmblema(escudoDe(d.key),'en')}.</b> {d.arms.blazon}{d.arms.note&&<small> {d.arms.note}</small>}{d.arms.fuentes&&<ArmsSources fuentes={d.arms.fuentes}/>}</p>}
   <div className="dynasty-counts"><span><b>{d.total}</b> {d.total===1?'recorded person':'recorded people'}</span><span><b>{relationCount}</b> {ficha?relationCount===1?'link with another house':'links with other houses':relationCount===1?'branch or connection':'branches and connections'}</span></div>
   <a className="public-primary" href={d.path?`${d.path}?atlas=1`:`/en?atlas=1&dinastia=${encodeURIComponent(d.key)}`}>Explore this house in the Atlas <ArrowRight size={15}/></a>
  </header>
   <nav className="dynasty-nav" aria-label="Dynasty sections">{!chapters&&historySections.length>0&&<a href="#history">History of the house</a>}{profileNav(ficha,'en').map(([href,label])=><a key={href} href={href}>{label}</a>)}{relationCount>0&&<a href="#houses">{ficha?'Other houses':'Parent houses and branches'}</a>}<a href="#members">People</a>{d.fuentes.length>0&&<a href="#sources">Bibliography</a>}</nav>
   {ficha&&!chapters&&history}
   {ficha&&<DynastyProfile ficha={ficha} parts={splitProfileParts(parts,ficha)} en onPeople={showBranch}/>}
   {relationCount>0&&<section id="houses" className="public-section"><SectionHeading eyebrow="Genealogy, inheritance and alliances">{ficha?'Links with other houses':'Parent houses and branches'}</SectionHeading><p className="dynasty-intro">Descent, marriage and inheritance connect houses in different ways. Each documented link retains its own explanation.</p>
    {[['Parent house',d.casasOrigen],['Branches of this house',d.casasDerivadas],['Alliances and inheritances',d.casasConectadas]].filter(([,houses])=>houses.length).map(([title,houses])=><div key={title} className="dynasty-house-group"><h3>{title}</h3><div className="public-entity-grid">{houses.map(h=><DynastyCard key={h.slug} item={h} headingLevel={3} relationship={title} locale="en" showMembers={!d.ramas.some(r=>h.conexiones?.includes(r.id))}>{d.ramas.filter(r=>h.conexiones?.includes(r.id)).map(r=><EnglishDynastyConnection key={r.id} branch={r}/>)}</DynastyCard>)}</div></div>)}
   {!!internalBranches.length&&<div className="dynasty-house-group"><h3>Branches and connections within the house</h3><div className="dynasty-branches">{internalBranches.map(r=><article key={r.id} className="public-content-card dynasty-branch"><EnglishDynastyConnection branch={r} internal/></article>)}</div></div>}
   </section>}
   {!ficha&&history}
   <EntityEvidence data={d} house en/>
   {!!d.protagonistas.length&&<section className="public-section"><SectionHeading eyebrow="People who connect the history">Protagonists and connections</SectionHeading><div className="public-person-grid">{d.protagonistas.map(p=><PersonaMiniCard key={p.id} persona={p} locale="en" compact/>)}</div></section>}
   {!!d.territorios.length&&<section className="public-section"><SectionHeading eyebrow="Territorial context">Linked territories</SectionHeading><div className="public-entity-members">{d.territorios.map(t=><EntityLink key={t.key} kind="territorio" name={t.key} label={t.name}/>)}</div></section>}
  <section id="members" className="public-section"><SectionHeading eyebrow="Recorded members of this house">People in this house</SectionHeading><label className="public-search"><Search size={16}/><input aria-label="Search people in this record" placeholder="Search names, nicknames or roles…" value={query} onChange={e=>setQuery(e.target.value)}/><span role="status">{members.length}</span></label>{ficha&&<BranchFilter en ramas={ficha.ramas.filter(r=>!r.otra)} value={branch} onChange={showBranch}/>}<div className="public-person-grid">{members.map(p=><PersonaMiniCard key={p.id} persona={p} locale="en" compact/>)}</div>{!members.length&&<p role="status">No people match this search.</p>}</section>
  <HouseGovernments en gobiernos={d.gobiernos} personLink={g=><a href={g.persona.path}>{g.persona.nombre}{g.persona.path.startsWith('/es/')?' · ES':''}</a>} territoryLink={g=><EntityLink kind="territorio" name={g.territorio} label={g.englishTerritory}/>} titleOf={g=>g.englishTitle} conditionOf={g=>g.englishCondition} noteOf={g=>g.englishNote}/>
  {!!d.historias?.length&&<section><h2>Related stories</h2><div className="territory-links">{d.historias.map(h=><a key={h.slug} href={h.path}>{h.titulo}{h.revisionPendiente?' · Needs review':''}{h.path.startsWith('/es/')?' · Spanish original':''}</a>)}</div></section>}
  <SourcesCard fuentes={d.fuentes} id="sources" eyebrow="Documentation" title="Contextual bibliography" note="General references do not by themselves verify every relationship or date. Bibliographic titles retain their original language." linkHref="/en/methodology" linkLabel="Sources and methodology"/>
  {d.arms?.drawn&&<ArmsCredit dinastia={d.key} locale="en" className="dynasty-page-credit"/>}
  {d.arms&&!d.arms.drawn&&<small className="dynasty-arms-credit dynasty-page-credit">{nombreEmblema(escudoDe(d.key),'en')}: <a href={d.arms.fuente} target="_blank" rel="noreferrer">{d.arms.autor}</a> · {d.arms.licenciaUrl?<a href={d.arms.licenciaUrl} target="_blank" rel="noreferrer license">{d.arms.licencia}</a>:d.arms.licencia} · {d.arms.procedencia==='Aportación del autor'?'Supplied by the author':d.arms.procedencia||'Wikimedia Commons'}. {d.arms.modifications}</small>}
 </main>;
}
