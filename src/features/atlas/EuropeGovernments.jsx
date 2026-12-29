import React,{useMemo,useState} from 'react';
import {ChevronDown,Search} from 'lucide-react';
import {IMAGENES_PERSONAS} from '../../data/imagenesPersonas.js';
import {responsiveImage} from '../../utils/responsiveImage.js';
import {governmentTableAt} from '../../cartography/europePanorama.js';
import {normalizarBusquedaPublica,slugPublico} from '../../domain/people/personLabels.js';
import {AUTHORITY_LABELS} from '../../cartography/mapAuthorities.js';
import {COLLECTIVE_AUTHORITIES} from '../../cartography/politicalMapIndex.js';
import {componentesDe} from '../../data/territorios.js';
import {FILTER_REGIONS,regionResolver} from '../../domain/filters/filterRegions.js';
import {englishLabel,englishNote} from '../english/v6/englishRuntime.js';
import {translatedEquivalent} from '../english/routes.js';
import {civilRange, mandatoEnDia} from '../../domain/time/dayModel.js';
import {formatMonth} from '../../domain/time/atlasDate.js';

const {personRegion}=regionResolver(componentesDe);
// Entities of the government table that are not components of a mapped root.
const ENTITY_REGION={
 'Charolais':1,'Principado episcopal de Cambrai':1,'Austria Anterior':3,'Tirol y Austria Anterior':3,
 'Monarquía Hispánica':0,'Monarquía de los Habsburgo austríacos':3,'Dinamarca-Noruega':5,'Monarquía danesa':5,
 'Anhalt':3,'Anhalt-Dessau':3,'Anhalt-Zerbst':3,'Sajonia-Lauenburgo':3,'Schleswig':5,
 'Urgel':0,'Castellbó':0,'Gandía':0,'Brasil':0,
 'Montbéliard':1,'Saint-Pol':1,'Soissons':1,'Albret':1,'Alençon':1,'Angulema':1,'Anjou':1,'Aquitania':1,'Armagnac':1,'Artois':1,'Bearne':1,'Berry':1,'Borbón':1,'Borgoña':1,'Bretaña':1,'Champaña':1,'Clermont':1,'Condado de Borgoña':1,'Dreux':1,'Ducado de Auvernia':1,'Estados Belgas Unidos':1,'Estados de Holanda':1,'Foix':1,'Guisa':1,'La Marche':1,'Luxemburgo':1,'Maine':1,'Namur':1,'Nevers':1,'Normandía':1,'Orleans':1,'Penthièvre':1,'Poitou':1,'Provenza':1,'República Bátava':1,'República francesa':1,'Rethel':1,'Toulouse':1,'Valois':1,'Vendôme':1,'Évreux':1,
 'Northumbria':2,'Huntingdon':2,'Galloway':2,'Carrick':2,'Annandale':2,'Clanricarde':2,'Condado de Clancare':2,'Condado de Desmond':2,'Condado de Thomond':2,'Condado de Tyrconnell':2,'Condado de Tyrone':2,'Condado de Ulster':2,'Connacht':2,'Desmond':2,'Kildare':2,'Leinster':2,'Ormond':2,'Richmond':2,'Thomond':2,'Tír Chonaill':2,'Tír Eoghain':2,'York':2,
 'Confederación Suiza':3,'Habsburgo':3,'Ansbach':3,'Austria Interior':3,'Baden':3,'Berg':3,'Brunswick':3,'Cléveris':3,'Hannover':3,'Hesse':3,'Hesse-Darmstadt':3,'Hesse-Kassel':3,'Holstein':3,'Jülich':3,'Kulmbach':3,'Mark':3,'Mecklemburgo':3,'Meißen':3,'Moravia':3,'Nassau':3,'Núremberg':3,'Oldemburgo':3,'Palatinado-Neoburgo':3,'Pomerania':3,'Ravensberg':3,'Silesia':3,'Suabia':3,'Tirol':3,'Turingia':3,'Württemberg':3,'Condado de Bihar':3,'Condado de Temes':3,
 'Gravina':4,'Piamonte':4,'Fano':4,'Cesena':4,'Rímini':4,'Administración de ocupación austro-rusa de Lombardía':4,'Administración francesa de Piamonte':4,'Comuna y República de Florencia':4,'Forlì':4,'Imola':4,'Pesaro':4,'República Cisalpina':4,'Venecia':4,'Saluzzo':4,'Tarento':4,
 'Curlandia':6,
 'Acaya':7,'Durazzo':7,'Albania':7,'Comuna de Mljet':7,'Dobruja':7,'Eslavonia':7,'Gran Principado de Transilvania':7,'Herzegovina':7,'Imperio otomano':7,'Kosovo':7,'Monte Athos autónomo bajo autoridad otomana':7,'Morea':7,'Morea veneciana · núcleos':7,'Prilep':7,'Principado de Transilvania':7,'República de Ragusa':7,'Sirmia':7,'Trebisonda':7,'Voivodato de Transilvania':7,'Zeta':7,
 'Antioquía':8,'Armenia cilicia':8,'Transjordania':8,'Trípoli':8,
};
// Kingdoms and empires are shown as cards, always in the same order so that a
// crown keeps its place while the year changes; the rest is listed by region.
const POWER_ORDER=['Sacro Imperio','Alemania','Francia','Castilla','Inglaterra','Gran Bretaña','Reino Unido','Imperio otomano','Bizancio','Estados Pontificios','Austria','Polonia','Rusia','Aragón','Portugal','Hungría','Bohemia','Dinamarca','Suecia','Prusia','Nápoles','Sicilia','Escocia','Noruega','Navarra','León','Serbia','Bulgaria','Horda de Oro'];
const powerRank=row=>Math.min(POWER_ORDER.length,...row.governments.flatMap(g=>g.mandates.map(m=>POWER_ORDER.indexOf(m.territorio))).filter(i=>i>=0));
const CARDS=8;
const MAJOR_TITLE=/\b(emperador|emperatriz|rey|reina|sult[aá]n|zar|zarina|papa|kan|basileus)\b/i;
export function governmentTier(row){
 const titles=[row.label,...row.governments.flatMap(g=>g.mandates.map(m=>m.titulo||''))].join(' ');
 return row.id==='sacro-imperio'||MAJOR_TITLE.test(titles)?0:1;
}
export function governmentRegion(row){
 if(row.label in ENTITY_REGION)return FILTER_REGIONS[ENTITY_REGION[row.label]];
 return personRegion([row.label,...row.governments.flatMap(g=>g.mandates.map(m=>m.territorio)),...(row.collectives||[]).map(c=>c.territorio)]);
}

// One sovereign, one place: the duchies and lordships of someone who already has a
// card go into it, and those one person rules in the same region share a line.
// Rows with several rulers, delegates or institutions stay as they are.
const soleSovereign=row=>row.governments.length===1&&!row.collectives?.length&&row.governments[0].kinds.every(kind=>kind==='sovereign')&&!row.governments[0].imprecise?row.governments[0].person.id:null;
export function presentGovernments(rows){
 const majors=rows.filter(row=>row.tier===0).map(row=>({...row,parts:[row],also:[]}))
  .sort((a,b)=>powerRank(a)-powerRank(b)||FILTER_REGIONS.indexOf(a.region)-FILTER_REGIONS.indexOf(b.region)||a.label.localeCompare(b.label,'es'));
 const minors=[];
 for(const row of rows.filter(row=>row.tier!==0)){
  const id=soleSovereign(row);
  const card=id&&(majors.find(m=>m.id!=='sacro-imperio'&&m.governments.some(g=>g.person.id===id))||majors.find(m=>m.governments.some(g=>g.person.id===id)));
  if(card){card.also.push(row);continue;}
  const line=id&&minors.find(m=>m.sole===id&&m.region===row.region);
  if(line)line.parts.push(row);
  else minors.push({...row,sole:id,parts:[row]});
 }
 return {majors,minors:minors.sort((a,b)=>a.label.localeCompare(b.label,'es'))};
}

const joinNames=(names,en)=>new Intl.ListFormat(en?'en':'es',{type:'conjunction'}).format(names);
const unique=values=>[...new Set(values.filter(Boolean))];
const territoryPath=(territory,en)=>{const path=`/es/territorio/${slugPublico(territory)}`;return en?(translatedEquivalent(path,'en')||path):path;};

// A union under one sovereign lists its crowns; each part is translated.
function rowLabel(row,en){
 if(!row.unionParts?.length)return en?englishLabel(row.label):row.label;
 if(!en)return row.label;
 return joinNames(row.unionParts.map(englishLabel),true);
}
// The name links to the territory when the row is a single one.
function RowName({row,en}){
 const territories=unique([...row.governments.flatMap(g=>g.mandates.map(m=>m.territorio)),...(row.collectives||[]).map(c=>c.territorio)]);
 const name=rowLabel(row,en);
 return territories.length===1&&row.id!=='sacro-imperio'?<a href={territoryPath(territories[0],en)}>{name}</a>:name;
}
const changesWithinYear=row=>row.governments.some(a=>row.governments.some(b=>a.person.id!==b.person.id&&a.mandates.some(m=>b.mandates.some(n=>m.hasta===n.desde))));
const span=mandates=>{const spans=unique(mandates.map(m=>`${m.desde}–${m.hasta}`));return spans.length===1?spans[0]:'';};
// Titles and years in one line; plain sovereign rule is the norm, only the exceptions get a label.
function officeText(groups,en){
 const term=value=>en?englishLabel(value):value,mandates=groups.flatMap(g=>g.mandates),titles=unique(mandates.map(m=>m.titulo));
 const shownTitles=titles.slice(0,2).map((title,i)=>i&&!en?term(title).toLocaleLowerCase('es'):term(title)),titleText=shownTitles.join(en?' and ':/^h?i/i.test(shownTitles[1]||'')?' e ':' y ');
 const kinds=unique(groups.flatMap(g=>g.kinds)).filter(kind=>kind!=='sovereign').map(kind=>term(AUTHORITY_LABELS[kind]));
 return unique([titleText,span(mandates),...kinds,groups.some(g=>g.imprecise)&&(en?'date not precise':'fecha no precisa')]).join(' · ');
}

function Portrait({person}){
 const image=IMAGENES_PERSONAS[person.id];
 return image?<img {...responsiveImage(image.archivo,'56px')} alt="" loading="lazy" decoding="async" style={{objectPosition:image.encuadre}}/>:<span className="europe-ruler-initial" aria-hidden="true">{person.nombre[0]}</span>;
}

function Ruler({group,also,en}){
 const term=value=>en?englishLabel(value):value,note=value=>en?englishNote(value):value;
 const mandates=[...group.mandates,...also.flatMap(row=>row.governments[0].mandates)];
 return <div className="europe-ruler">
  <Portrait person={group.person}/>
  <div><button type="button" data-person={group.person.id}>{group.person.nombre}</button>
   <small>{officeText([group],en)}</small>
   {also.length>0&&<p>{en?'Also ':'También '}{joinNames(also.map(row=>rowLabel(row,en)),en)}</p>}
   {(mandates.length>1||group.note||mandates.some(m=>m.nota))&&<details><summary>{mandates.length===1?(en?'More about this title':'Más sobre este título'):`${en?'See the':'Ver los'} ${mandates.length} ${en?'titles':'títulos'}`}</summary>
    <ul>{mandates.map((m,i)=><li key={i}><a href={territoryPath(m.territorio,en)}>{term(m.territorio)}</a> · {term(m.titulo)} · {m.desde}–{m.hasta}{m.condicion!=='efectivo'?` · ${term(m.condicion)}`:''}{m.nota&&<p>{note(m.nota)}</p>}</li>)}</ul>
    {group.note&&<p>{note(group.note)} {group.source&&<a href={group.source} target="_blank" rel="noreferrer">{en?'Source for this grouping':'Fuente de la agrupación'}</a>}</p>}
   </details>}
  </div>
 </div>;
}

function Collective({collective,en}){
 return <div className="europe-collective"><strong>{en?englishLabel(collective.nombre):collective.nombre}</strong><small>{en?englishLabel(collective.cargo):collective.cargo} · {collective.desde}–{collective.hasta}</small><details><summary>{en?'How it was governed':'Cómo se gobernaba'}</summary><p>{en?englishNote(collective.nota):collective.nota}</p><a href={collective.fuente.url} target="_blank" rel="noreferrer">{collective.fuente.title}</a></details></div>;
}

const successionNote=en=><p className="europe-succession">{en?'The government changed hands during the year.':'Hubo un relevo dentro del año.'}</p>;

function EntityCard({row,en}){
 return <article className="europe-entity" style={{'--entity-color':row.color}}>
  <h4><i aria-hidden="true"/><span><RowName row={row} en={en}/></span></h4>
  {row.governments.map(group=><Ruler key={group.person.id+group.key} group={group} also={row.also.filter(other=>other.governments[0].person.id===group.person.id)} en={en}/>)}
  {row.collectives?.map((c,i)=><Collective key={c.nombre+i} collective={c} en={en}/>)}
  {changesWithinYear(row)&&successionNote(en)}
 </article>;
}

function EntityRow({row,en}){
 return <li className="europe-entity-row" style={{'--entity-color':row.color}}>
  <h4><i aria-hidden="true"/><span>{row.parts.map((part,i)=><React.Fragment key={part.id}>{i>0&&(i===row.parts.length-1?(en?' and ':' y '):', ')}<RowName row={part} en={en}/></React.Fragment>)}</span></h4>
  <div>{row.governments.map(group=><p key={group.person.id+group.key}><button type="button" data-person={group.person.id}>{group.person.nombre}</button> <small>{officeText([group,...row.parts.slice(1).flatMap(part=>part.governments)],en)}</small></p>)}
   {row.collectives?.map((c,i)=><Collective key={c.nombre+i} collective={c} en={en}/>)}
   {changesWithinYear(row)&&successionNote(en)}</div>
 </li>;
}

export default function GovernmentsTable({people,year,month=null,onSelect=()=>{},locale='es',filters,onFilterChange}) {
 const en=locale==='en',tr=(es,english)=>en?english:es;
 const [localFilters,setLocalFilters]=useState({governmentQuery:'',governmentRegion:'all'});
 const [allCards,setAllCards]=useState(false);
 // `governmentRegion` is the open region of the list; 'all' leaves them all closed.
 const {governmentQuery:query,governmentRegion:region}=filters || localFilters;
 const update=patch=>onFilterChange ? onFilterChange(patch) : setLocalFilters(value=>({...value,...patch}));
 // 7.0.0: with a month, the governments in force on its last day; a mandate whose
 // bound in that month is known only by its year stays, marked as not precise.
 const {majors,minors}=useMemo(()=>{
  const day=month?civilRange(month).last:null;
  const table=governmentTableAt(people,year,COLLECTIVE_AUTHORITIES);
  const atDay=day===null?table:table.map(row=>({...row,governments:row.governments.map(group=>{
   const states=group.mandates.map(m=>mandatoEnDia(m,day));
   return {...group,mandates:group.mandates.filter((m,i)=>states[i]!=='no'),imprecise:states.includes('impreciso')};
  }).filter(group=>group.mandates.length)})).filter(row=>row.governments.length||row.collectives?.length);
  return presentGovernments(atDay.map(row=>({...row,tier:governmentTier(row),region:governmentRegion(row)})));
 },[people,year,month]);
 const term=normalizarBusquedaPublica(query),searching=!!term;
 const matches=row=>normalizarBusquedaPublica([...row.parts,...(row.also||[])].flatMap(part=>[part.label,rowLabel(part,en),...(part.collectives||[]).flatMap(c=>[c.nombre,en?englishLabel(c.nombre):c.nombre]),...part.governments.flatMap(g=>[g.person.nombre,...g.mandates.flatMap(m=>[m.territorio,en?englishLabel(m.territorio):m.territorio])])]).join(' ')).includes(term);
 const crowns=majors.filter(matches),others=minors.filter(matches);
 const cards=searching||allCards?crowns:crowns.slice(0,CARDS);
 const regions=FILTER_REGIONS.map(name=>({name,rows:others.filter(row=>row.region===name)})).filter(r=>r.rows.length);
 // One click handler for every ruler button keeps the cards free of callbacks.
 const pick=event=>{const id=event.target.closest('button[data-person]')?.dataset.person;if(id)onSelect(id);};
 return <section className="europe-governments" aria-labelledby="europe-governments-title">
  <div className="europe-section-heading"><h2 id="europe-governments-title">{tr('Quién gobernaba','Who ruled')}</h2>
   <label className="europe-government-search"><Search size={16} aria-hidden="true"/><input type="search" aria-label={tr('Buscar un territorio o un gobernante','Search for a territory or a ruler')} value={query} onChange={e=>update({governmentQuery:e.target.value})} placeholder={tr('Buscar territorio o gobernante','Search territory or ruler')}/></label></div>
  <div onClick={pick}>
   {crowns.length>0&&<><h3 className="europe-government-group">{tr('Reinos e imperios','Kingdoms and empires')} <span>{crowns.length}</span></h3>
    <div className="europe-ruler-grid">{cards.map(row=><EntityCard key={row.id} row={row} en={en}/>)}</div>
    {!searching&&crowns.length>CARDS&&<button type="button" className="europe-more" aria-expanded={allCards} onClick={()=>setAllCards(value=>!value)}>{allCards?tr('Ver menos','Show fewer'):tr(`Ver los ${crowns.length}`,`Show all ${crowns.length}`)}</button>}</>}
   {regions.length>0&&<><h3 className="europe-government-group">{tr('Ducados, señoríos y repúblicas','Duchies, lordships and republics')} <span>{others.length}</span></h3>
    <div className="europe-regions">{regions.map(({name,rows},i)=>{
     const open=searching||region===name,label=en?englishLabel(name):name;
     return <section className="europe-region" key={name}>
      <h4><button type="button" aria-expanded={open} aria-controls={`europe-region-${i}`} disabled={searching} onClick={()=>update({governmentRegion:open?'all':name})}><span>{label}</span><small>{rows.slice(0,5).map(row=>rowLabel(row,en)).join(', ')}</small><b>{rows.length}</b><ChevronDown size={16} aria-hidden="true"/></button></h4>
      <ul id={`europe-region-${i}`} hidden={!open}>{open&&rows.map(row=><EntityRow key={row.id} row={row} en={en}/>)}</ul>
     </section>;
    })}</div></>}
  </div>
  {!crowns.length&&!others.length&&<p className="europe-empty">{searching?tr('Ningún territorio ni gobernante coincide con la búsqueda.','No territory or ruler matches the search.'):tr('No hay gobiernos registrados para este año.','No governments are recorded for this year.')}</p>}
 </section>;
}
