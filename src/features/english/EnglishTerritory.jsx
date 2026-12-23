import Breadcrumbs from '../../components/Breadcrumbs.jsx';
import Institutions from '../../components/Institutions.jsx';
import EntityEvidence from '../../components/ClaimLink.jsx';
import {ArrowRight} from 'lucide-react';
import LinkedText,{linkedParts} from '../public/LinkedText.jsx';
import {SourcesCard} from '../public/ProfileLists.jsx';
import {SituationMap,TerritoryBelonging,TerritoryEvolution,TerritoryGovernance,TerritoryFacts,TerritoryHistory,TerritoryIcon,TerritoryNav,TerritoryPeople,territoryTexts} from '../public/TerritoryProfile.jsx';
import {isNamedDynasty} from '../../data/dynastyNames.js';
import {translatedEquivalent} from './routes.js';
import {EntityLink,entityPath,rankLabel} from './englishEntityLinks.jsx';
import EnglishSuccession from './EnglishSuccession.jsx';
import '../../components/crowns.css';

// V12 · The English territory page, with the same parts and order as the Spanish one (TerritoryPage.jsx).
export default function EnglishTerritory({data:d}){
 const [resumenParts,origenParts,gobiernoParts,desenlaceParts,...evolucionParts]=linkedParts(territoryTexts(d),d.enlaces);
 const casas=d.dinastias.filter(t=>isNamedDynasty(t.key)).map(t=>({nombre:t.name,href:entityPath('dinastia',t.key)}));
 const relatedPath=t=>translatedEquivalent(`/es/territorio/${t.slug}`,'en')||`/es/territorio/${t.slug}`;
 const partes=d.relacionados.filter(t=>!(d.componentes||[]).some(c=>c.name===t.nombre)).map(t=>({nombre:t.nombre,href:relatedPath(t)}));
 const enlazar=items=>items?.map(t=>({...t,href:t.path}));
 const kind=d.naturaleza==='agrupacion'?'Exploration grouping':d.naturaleza==='compuesta'?'Composite entity':'Historical entity';
 return <main className="public-main territory-page">
  <Breadcrumbs locale="en" items={[{label:'Home',href:'/en'},{label:'Territories',href:'/en/territories'},{label:d.nombre}]}/>
  <header className={`public-page-title territory-hero${d.situacion?' has-map':''}`}><div className="territory-hero-copy"><TerritoryIcon/>
   <span>{rankLabel(d.clase)} · {kind}</span><h1>{d.nombre}</h1>
   <p>{d.resumen?.trim()?<LinkedText parts={resumenParts}/>:d.nota||`This page gathers the governments and connections recorded for ${d.nombre}. The series may be incomplete: a missing record does not mean that the territory had no government.`}</p>
   <div className="territory-actions"><a className="public-primary" href={d.path?`${d.path}?atlas=1`:`/en?atlas=1&territorio=${encodeURIComponent(d.key)}`}>Open in the Atlas <ArrowRight size={15}/></a>{!!d.gobiernos.length&&<a className="public-secondary" href="#succession">Explore succession <ArrowRight size={15}/></a>}</div>
  </div><SituationMap situacion={d.situacion} nombre={d.nombre} en/></header>
  <TerritoryFacts en rango={rankLabel(d.clase)} etapas={(d.etapas||[]).map(e=>({...e,rango:e.clase}))} gobiernos={d.gobiernos} casas={casas} partes={partes}/>
  <TerritoryNav en items={[['#history','History',d.historia],['#who-governed','Who governed',d.instituciones?.length],['#timeline','Political evolution',d.evolucion?.length],['#succession','Succession',d.gobiernos.length],['#members','People',d.personas.length],['#sources','Sources',d.fuentes?.length]]}/>
  {d.nota&&d.resumen?.trim()&&d.nota!==d.resumen&&<p>{d.nota}</p>}
  {!!d.pertenencias?.length&&<p>{d.pertenencias.map((v,i)=><span key={i}>Part of <EntityLink kind="territorio" name={v.key} label={v.name}/> from {v.desde}. </span>)}</p>}
  {d.naturaleza&&d.naturaleza!=='entidad'&&!!d.componentes?.length&&<section><h2>Territories in this group</h2><p>Each component keeps its own titles and chronology. This grouping does not establish continuous sovereignty over all of them.</p><div className="territory-links">{d.componentes.map(c=><EntityLink key={c.key} kind="territorio" name={c.key} label={c.name}/>)}</div></section>}
  <TerritoryHistory en historia={d.historia} parts={[origenParts,gobiernoParts,desenlaceParts]}/>
  <TerritoryGovernance en instituciones={d.instituciones} parts={evolucionParts.slice(d.evolucion?.length||0)}/>
  <TerritoryBelonging en nombre={d.nombre} parteDe={enlazar(d.parteDe)} incluye={enlazar(d.incluye)}/>
  <TerritoryEvolution en evolucion={d.evolucion} parts={evolucionParts}/>
  {!!d.uniones?.length&&<section className="historical-unions"><h2>Unions and separations</h2><p>Sharing a sovereign did not mean sharing every institution. These sequences include breaks and changes of government.</p>{d.uniones.map(u=><details key={u.id} id={`union-${u.id}`} className="crown-details"><summary>{u.titulo}</summary><p>{u.resumen}</p><p><strong>Institutions.</strong> {u.instituciones}</p><div className="crown-related">{u.territorios.map(t=><EntityLink key={t.key} kind="territorio" name={t.key} label={t.name}/>)}</div><ol className="crown-accessions">{u.etapas.map((e,i)=><li key={`${e.anio}-${i}`}><strong>{e.anio} · {e.titulo}</strong><p>{e.texto}</p><div className="crown-related">{e.personas.map(p=><a key={p.id} href={p.path}>{p.nombre}{p.path.startsWith('/es/')?' · ES':''}</a>)}</div></li>)}</ol><div className="crown-sources">{u.fuentes.map(f=><a key={f.url} href={f.url} target="_blank" rel="noreferrer">{f.titulo}</a>)}</div></details>)}</section>}
  <Institutions place={d.key} en/>
  {!!d.gobiernos.length&&<><EnglishSuccession territory={d}/>
   <details className="territory-government-details"><summary>See every recorded government</summary><p>Includes regencies, branches, nominal titles and disputes when recorded. Intervals are annual and do not imply continuity or completeness.</p><div className="territory-table"><table><thead><tr><th>Person</th><th>Territory and title</th><th>Period</th><th>Status</th></tr></thead><tbody>{d.gobiernos.map((g,i)=><tr key={`${g.persona.id}-${i}`}><td><a href={g.persona.path}>{g.persona.nombre}{g.persona.path.startsWith('/es/')?' · ES':''}</a></td><td>{g.englishTitle} · <EntityLink kind="territorio" name={g.territorio} label={g.englishTerritory}/></td><td>{g.desde}–{g.hasta}</td><td>{g.englishCondition}{g.englishNote&&<small>{g.englishNote}</small>}</td></tr>)}</tbody></table></div></details></>}
  {casas.length>4&&<section><h2>Dynasties in the recorded governments</h2><div className="territory-links">{casas.map(t=><a key={t.href} href={t.href}>{t.nombre}</a>)}</div></section>}
  {!!d.historias?.length&&<section><h2>Related stories</h2><div className="territory-links">{d.historias.map(h=><a key={h.slug} href={h.path}>{h.titulo}{h.revisionPendiente?' · Needs review':''}{h.path.startsWith('/es/')?' · Spanish original':''}</a>)}</div></section>}
  {!!d.eventos?.length&&<section><h2>Events linked to its people</h2><ul>{d.eventos.slice(0,30).map((e,i)=><li key={e.id||i}>{e.anio} · {e.titulo}</li>)}</ul></section>}
  <TerritoryPeople en personas={d.personas}/>
  <EntityEvidence data={d} en/>
  <SourcesCard fuentes={d.fuentes} id="sources" eyebrow="Documentation" title="Sources" note="Reference works for the history of the territory. The dates of each government carry their own source on the person's page. Bibliographic titles retain their original language." linkHref="/en/methodology" linkLabel="Sources and methodology"/>
 </main>;
}
