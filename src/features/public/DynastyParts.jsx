// The opening, the summary and the arms of a house page, shared by both languages.
import {useEffect,useState,useRef} from 'react';
import SectionNav from '../../components/SectionNav.jsx';
import {Pager,Viewer,openPicture} from './HouseReader.jsx';
import {scrollBehavior} from '../../ui/motion.js';
import {ArrowUpRight, Shield, ZoomIn} from 'lucide-react';
import LinkedText from './LinkedText.jsx';
import {PersonaMiniCard, SectionHeading} from './publicShared.jsx';
import DynastyArms, {ArmsCredit, ArmsSources} from '../../components/DynastyArms.jsx';
import {esEmblemaNoHeraldico, nombreEmblema} from '../../content/dinastias/emblemas.js';
import {armsImage} from '../../components/armsImage.js';
import {armsOf} from '../../components/armsOf.js';
import {HISTORIC_ARMS} from '../../content/dinastias/escudosHistoricos.js';
import {englishCredit, englishReference} from '../english/imageCredits.js';
import {HOUSE_MAPS} from '../../domain/genealogy/animatedHouses.js';

function ShieldCredit({image, en}) {
  const say = text => en ? englishCredit(text) : text, author = en && image.en?.autor || say(image.autor);
  return <>{en ? 'Image: ' : 'Imagen: '}<a href={image.fuente} target="_blank" rel="noreferrer">{author}</a>, {image.licenciaUrl ? <a href={image.licenciaUrl} target="_blank" rel="noreferrer license">{say(image.licencia)}</a> : say(image.licencia)}.</>;
}

export function HouseHero({house, name, summary, count, relations, ficha, gallery, href, en=false}) {
  const [zoom,setZoom]=useState(false);
  const arms=armsOf(house), locale=en?'en':'es', sign=esEmblemaNoHeraldico(arms);
  const label=sign ? nombreEmblema(arms,locale) : en?'Coat of arms':'Escudo';
  const n=ficha?.ramas?.length, plates=gallery?.length || (arms?.imagen?1:0);
  const stats=[
    [count,en?(count===1?'Person':'People'):(count===1?'Persona':'Personas'),en?'members':'miembros'],
    n ? [n,en?'Branches':'Ramas',en?'branches':'ramas-casa'] : [relations,en?(relations===1?'branch or connection':'Connections'):(relations===1?'Conexión':'Conexiones'),null],
    [plates,plates===1?label:en?'Coats of arms':'Escudos',en?'arms-of-the-house':'escudo']
  ];
  const image=<DynastyArms dinastia={house} size={270} locale={locale}/>;
  return <header className={'dynasty-hero'+(arms?.imagen?' has-image':'')}>
    <div><small>{en?'Dynasty':'Casa dinástica'}{house==='Habsburgo'&&(en?' · 11th – 20th centuries':' · Siglos XI – XX')}</small>
      <h1>{name}</h1></div>
    {arms?.imagen&&<figure>
      <button type="button" aria-haspopup="dialog" aria-label={(en?'Enlarge · ':'Ampliar · ')+label} onClick={event=>openPicture(event.currentTarget.querySelector('img'),()=>setZoom(true))}>{image}<ZoomIn/></button>
      <figcaption>{house==='Habsburgo'?(en?'Arms of the Counts of Habsburg':'Armas de los condes de Habsburgo'):label+' · '+name}</figcaption>
      {zoom&&<Viewer title={name} en={en} close={()=>setZoom(false)}>{image}<div><h2>{name}</h2><ShieldCredit image={arms.imagen} en={en}/></div></Viewer>}
    </figure>}
    <div className="hr-summary" id={en?'summary':'resumen'}>
      {summary&&<p>{summary}</p>}
      <div className="dynasty-counts">{stats.filter(([v])=>v>0).map(([v,text,id])=>id?<a key={id} href={'#'+id}><b>{v}</b> {text}</a>:<span key="relations"><b>{v}</b> {text}</span>)}</div>
      <div className="hr-actions"><a href={href} aria-label={en?'Explore this house in the Atlas':'Explorar esta casa en el Atlas'}>{en?'Explore in the Atlas':'Explorar en el Atlas'} <ArrowUpRight/></a>
        {!!plates&&<a href={en?'#arms-of-the-house':'#escudo'}><Shield/>{sign?label:en?'Read the arms':'Leer el escudo'}</a>}</div>
    </div>
  </header>;
}

export function HouseSummary({founder, parts, en}) {
  return founder?<aside className="house-founder"><span>{en?'Founding figure':'Figura fundadora'}</span>
    <PersonaMiniCard persona={founder} locale={en?'en':'es'} compact/><p><LinkedText parts={parts}/></p></aside>:null;
}

export function Opening({d,house,href,relations,summary,history,en=false}) {
  const f=d.ficha, gallery=f?.armas||d.armas, shield=armsOf(house);
  const links=[];
  const add=(when,es,english)=>{if(when)links.push(en?english:es);};
  add(f?.cortes?.length||HOUSE_MAPS[house],['#tierras','Mapa y tierras'],['#lands','Map and lands']);
  add(shield?.imagen||gallery?.length,['#escudo',esEmblemaNoHeraldico(shield)?'Emblema':'Heráldica'],['#arms-of-the-house',esEmblemaNoHeraldico(shield)?'Emblem':'Heraldry']);
  add(f?.ramas?.length,['#ramas-casa','Ramas'],['#branches','Branches']);
  add(f?.matrimonios?.length,['#matrimonios','Matrimonios'],['#marriages','Marriages']);
  add(f?.capitulos||history,['#historia',f?'Historia':'Historia de la casa'],['#history',f?'History':'History of the house']);
  add(relations,['#casas','Otras casas'],['#houses','Other houses']);
  add(true,['#miembros','Personas'],['#members','People']);
  add(d.fuentes.length,['#fuentes','Fuentes'],['#sources','Sources']);
  return <>
    <HouseHero {...{house,href,relations,summary,gallery,en}} name={d.nombre} ficha={f} count={d.total}/>
    <SectionNav sections={links} label={en?'Dynasty sections':'Secciones de la dinastía'}/>
  </>;
}

const artwork = item=>item.lamina?HISTORIC_ARMS[item.lamina]:armsOf(item.escudo).imagen;
// The authors' surnames and the short title: enough to recognise the book, whose full reference is in the bibliography.
const shortSource = title=>title.replace('J. Woodward y G. Burnett','Woodward y Burnett').replace(', British and Foreign','');
function ArmsGallery({items,parts,en}) {
  const [index,select]=useState(0),[zoom,setZoom]=useState(false);
  const strip=useRef(null);
  // On a narrow screen the shields share one scrolling row, which keeps the chosen one in sight.
  useEffect(()=>{
    const row=strip.current,chosen=row.children[index];
    if(row.scrollWidth>row.clientWidth)row.scrollTo({left:chosen.offsetLeft-row.offsetLeft-(row.clientWidth-chosen.offsetWidth)/2,behavior:scrollBehavior()});
  },[index]);
  const selected=items[index],image=artwork(selected);
  const pager=<Pager {...{index,select,en}} count={items.length}/>;
  const credit=<ShieldCredit image={image} en={en}/>;
  const img=<img src={armsImage(image.archivo, 270)} alt={selected.blason} loading="lazy"/>;
  return <>
    <header className="hr-heading"><div><small>Armorial</small><h2>{en?'A history of the arms':'La historia del escudo'}</h2></div>{pager}</header>
    <div className="hr-plates" ref={strip}>{items.map((a,i)=><button type="button" key={a.titulo} aria-pressed={i===index} onClick={()=>select(i)}>
      <img src={armsImage(artwork(a).archivo, 32)} alt="" loading="lazy"/><span>{a.titulo}<small>{a.periodo}</small></span></button>)}</div>
    <div className="hr-plate">
      <button type="button" className="hr-specimen" aria-haspopup="dialog" aria-label={en?'Enlarge and view credits':'Ampliar y ver créditos'} onClick={event=>openPicture(event.currentTarget.querySelector('img'),()=>setZoom(true))}>
        <span>{img}</span><ZoomIn/>
      </button>
      <div>{items.map((a,i)=><article key={a.titulo} hidden={i!==index}>
        <small>{a.periodo}</small><h3>{a.titulo}</h3>
        <blockquote>{a.blason}</blockquote><p><LinkedText parts={parts[i]}/></p>
        <div className="hr-ref"><a title={en?englishReference(a.fuente.titulo):a.fuente.titulo} href={a.fuente.url} target="_blank" rel="noreferrer">
          <span>{en?'Source':'Fuente'} · {en?englishReference(shortSource(a.fuente.titulo)):shortSource(a.fuente.titulo)}, {en?englishReference(a.fuente.localizador):a.fuente.localizador}</span> <ArrowUpRight/></a>
          <button type="button" aria-haspopup="dialog" onClick={()=>setZoom(true)}>{en?'Artwork and credits':'Obra y créditos'} ＋</button></div>
      </article>)}</div>
    </div>
    {zoom&&<Viewer title={selected.titulo} en={en} close={()=>setZoom(false)} onKeyDown={e=>{
      if(['ArrowRight','ArrowLeft'].includes(e.key))select((index+(e.key==='ArrowRight'?1:-1)+items.length)%items.length);
    }}>{img}<div><small>{selected.periodo}</small><h2>{selected.titulo}</h2><p>{selected.blason}</p>
      {credit} {en?image.en?.modifications||englishCredit(image.modificaciones):image.modificaciones}{pager}</div></Viewer>}
  </>;
}

export function HouseArms({house, blazon, note, gallery, parts, credit = null, en = false}) {
  const escudo = armsOf(house);
  if (!escudo?.imagen && !gallery?.length) return null;
  const locale = en ? 'en' : 'es', sign = esEmblemaNoHeraldico(escudo);
  return <section id={en ? 'arms-of-the-house' : 'escudo'} className={gallery?.length?"hr-block hr-armorial":"hr-block"}>
    {!gallery?.length&&<SectionHeading eyebrow={en ? 'The sign of the lineage' : 'La señal del linaje'}>{sign ? nombreEmblema(escudo, locale) : en ? 'Arms of the house' : 'Armas de la casa'}</SectionHeading>}
    {gallery?.length ? <ArmsGallery items={gallery} parts={parts} en={en}/>
      : <div className="house-arms-single"><DynastyArms dinastia={house} size={132} locale={locale}/><div>{blazon && <p className="house-blazon">{blazon}</p>}{note && <p>{note}</p>}{escudo.fuentes?.[0]?.voz && <small className="dynasty-arms-credit">{en ? 'Blazon: ' : 'Blasón: '}<ArmsSources fuentes={escudo.fuentes} en={en}/></small>}{credit || <ArmsCredit dinastia={house} locale={locale}/>}</div></div>}
  </section>;
}
