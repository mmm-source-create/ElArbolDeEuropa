import Breadcrumbs from '../../components/Breadcrumbs.jsx';
import EntityEvidence from '../../components/ClaimLink.jsx';
import '../public/thumbnailLookup.js';
import {escudoDe,nombreEmblema} from '../../content/dinastias/escudos.js';
import {HouseArms,Opening} from '../public/DynastyParts.jsx';
import {HousePeople,initialFilter} from '../public/HouseReader.jsx';
import {useHouseChoice,useHousePosition} from '../public/useHouseVisit.js';
import {ArrowRight} from 'lucide-react';
import LinkedText,{linkedParts} from '../public/LinkedText.jsx';
import DynastyCard from '../public/DynastyCard.jsx';
import {HouseGovernments,SourcesCard} from '../public/ProfileLists.jsx';
import {PersonaMiniCard,SectionHeading} from '../public/publicShared.jsx';
import DynastyProfile from '../public/DynastyProfile.jsx';
import {dynastyTexts,splitProfileParts} from '../../domain/genealogy/dynastyTexts.js';
import {EntityLink} from './englishEntityLinks.jsx';
import EnglishTerritory from './EnglishTerritory.jsx';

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
 const [filter,setFilter]=useHouseChoice('gallery',initialFilter, value =>
    typeof value?.query==='string' && typeof value.branch==='string' && Number.isInteger(value.limit));
  useHousePosition(!!d);
  const showBranch=branch=>setFilter({...initialFilter,branch});
  const ficha=d.ficha;
 const internalBranches=d.ramas.filter(r=>r.origen===d.key&&r.destino===d.key);
 const relationCount=(d.casasOrigen?.length||0)+(d.casasDerivadas?.length||0)+(d.casasConectadas?.length||0)+internalBranches.length;
 const historySections=[['Origin',d.origen],['Development',d.trayectoria],['Legacy',d.legado]].filter(([,text])=>text?.trim());
 // 8.4.0: first mentions of people and events in the texts link to their pages (same order as the generator).
 const parts=linkedParts(dynastyTexts(d),d.enlaces);
 const [resumenParts,...restParts]=parts;
 const historyParts={Origin:restParts[0],Development:restParts[1],Legacy:restParts[2]};
 const profileParts=splitProfileParts(parts,ficha),gallery=ficha?.armas||d.armas;
 const armsCredit=d.arms&&<small className="dynasty-arms-credit">{nombreEmblema(escudoDe(d.key),'en')}: <a href={d.arms.fuente} target="_blank" rel="noreferrer">{d.arms.autor}</a> · {d.arms.licenciaUrl?<a href={d.arms.licenciaUrl} target="_blank" rel="noreferrer license">{d.arms.licencia}</a>:d.arms.licencia} · {d.arms.procedencia==='Aportación del autor'?'Supplied by the author':d.arms.procedencia||'Wikimedia Commons'}. {d.arms.modifications}</small>;
 const history=historySections.length>0&&<section id="history" className="dynasty-history">{historySections.map(([title,text])=><article key={title} className="public-content-card"><h2>{title}</h2><p><LinkedText parts={historyParts[title]}/></p></article>)}</section>;
 return <main className="public-main dynasty-page">
  <Breadcrumbs locale="en" items={[{label:'Home',href:'/en'},{label:'Dynasties',href:'/en/dynasties'},{label:d.nombre}]}/>
  <Opening en d={d} house={d.key} href={d.path?`${d.path}?atlas=1`:`/en?atlas=1&dinastia=${encodeURIComponent(d.key)}`} relations={relationCount} history={history} summary={d.resumen?.trim()&&<LinkedText parts={resumenParts}/>}/>
   <DynastyProfile en ficha={ficha} house={d.key} name={d.nombre} parts={profileParts} history={history} onPeople={showBranch}
        arms={<HouseArms en house={d.key} blazon={d.arms?.blazon} note={d.armas?null:d.arms?.note} gallery={gallery} parts={profileParts.armas} credit={armsCredit}/>}/>
      {relationCount>0&&<section id="houses" className="public-section"><SectionHeading eyebrow="Genealogy, inheritance and alliances">{ficha?'Links with other houses':'Parent houses and branches'}</SectionHeading><p className="dynasty-intro">Descent, marriage and inheritance connect houses in different ways. Each documented link retains its own explanation.</p>
    {[['Parent house',d.casasOrigen],['Branches of this house',d.casasDerivadas],['Alliances and inheritances',d.casasConectadas]].filter(([,houses])=>houses.length).map(([title,houses])=><div key={title} className="dynasty-house-group"><h3>{title}</h3><div className="public-entity-grid">{houses.map(h=><DynastyCard key={h.slug} item={h} headingLevel={3} relationship={title} locale="en" showMembers={!d.ramas.some(r=>h.conexiones?.includes(r.id))}>{d.ramas.filter(r=>h.conexiones?.includes(r.id)).map(r=><EnglishDynastyConnection key={r.id} branch={r}/>)}</DynastyCard>)}</div></div>)}
   {!!internalBranches.length&&<div className="dynasty-house-group"><h3>Branches and connections within the house</h3><div className="dynasty-branches">{internalBranches.map(r=><article key={r.id} className="public-content-card dynasty-branch"><EnglishDynastyConnection branch={r} internal/></article>)}</div></div>}
   </section>}
   <EntityEvidence data={d} house en/>
   {!!d.protagonistas.length&&<section className="public-section"><SectionHeading eyebrow="People who connect the history">Protagonists and connections</SectionHeading><div className="public-person-grid">{d.protagonistas.map(p=><PersonaMiniCard key={p.id} persona={p} locale="en" compact/>)}</div></section>}
   {!!d.territorios.length&&<section className="public-section"><SectionHeading eyebrow="Territorial context">Linked territories</SectionHeading><div className="public-entity-members">{d.territorios.map(t=><EntityLink key={t.key} kind="territorio" name={t.key} label={t.name}/>)}</div></section>}
  <HousePeople en members={d.miembros} featured={d.protagonistas} branches={ficha?.ramas} filter={filter} setFilter={setFilter}/>
      <HouseGovernments en gobiernos={d.gobiernos} personLink={g=><a href={g.persona.path}>{g.persona.nombre}{g.persona.path.startsWith('/es/')?' · ES':''}</a>} territoryLink={g=><EntityLink kind="territorio" name={g.territorio} label={g.englishTerritory}/>} titleOf={g=>g.englishTitle} conditionOf={g=>g.englishCondition} noteOf={g=>g.englishNote}/>
  {!!d.historias?.length&&<section><h2>Related stories</h2><div className="territory-links">{d.historias.map(h=><a key={h.slug} href={h.path}>{h.titulo}{h.path.startsWith('/es/')?' · Spanish original':''}</a>)}</div></section>}
  <SourcesCard fuentes={d.fuentes} id="sources" eyebrow="Documentation" title="Contextual bibliography" note="General references do not by themselves verify every relationship or date. Bibliographic titles retain their original language." linkHref="/en/methodology" linkLabel="Sources and methodology"/>
 </main>;
}
