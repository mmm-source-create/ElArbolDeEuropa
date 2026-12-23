// V13 · The full profile of a house, shared by both languages: chapters, branches, lands by year, marriages and timeline.
import {useEffect, useRef, useState} from 'react';
import LinkedText from './LinkedText.jsx';
import {PersonaMiniCard, SectionHeading} from './publicShared.jsx';
import DynastyArms from '../../components/DynastyArms.jsx';
import {escudoDe} from '../../content/dinastias/escudos.js';
import {englishCredit, englishReference} from '../english/imageCredits.js';
import {slugPublico} from '../../domain/people/personLabels.js';
import {EntityLink} from '../english/englishEntityLinks.jsx';
import './dynastyProfile.css';

const personPath = p => p.path || `/es/persona/${p.slug}`;
const PersonLink = ({persona}) => <a href={personPath(persona)}>{persona.nombre}</a>;
export const branchYears = ({desde, hasta}, en) => desde == null ? (hasta == null ? '' : `${en ? 'until' : 'hasta'} ${hasta}`)
  : hasta == null ? `${en ? 'from' : 'desde'} ${desde}` : `${desde}–${hasta}`;

const SECTIONS = {
  es: [['capitulos', '#historia', 'Historia'], ['ramas', '#ramas-casa', 'Ramas'], ['cortes', '#tierras', 'Mapa y tierras'], ['matrimonios', '#matrimonios', 'Matrimonios'], ['armas', '#evolucion-armas', 'Armas'], ['cronologia', '#cronologia', 'Cronología']],
  en: [['capitulos', '#history', 'History'], ['ramas', '#branches', 'Branches'], ['cortes', '#lands', 'Map and lands'], ['matrimonios', '#marriages', 'Marriages'], ['armas', '#arms-over-time', 'Arms'], ['cronologia', '#timeline', 'Timeline']],
};
// A profile may have only the branches and the lands of the house.
export const profileNav = (ficha, locale = 'es') => ficha ? SECTIONS[locale].filter(([part]) => ficha[part]?.length).map(([, href, label]) => [href, label]) : [];

function Chapters({ficha, parts, en}) {
  return <section id={en ? 'history' : 'historia'} className="public-section house-chapters">
    <SectionHeading eyebrow={en ? 'From its origins to the end of its rule' : 'De los orígenes al final de su gobierno'}>{en ? 'History of the house' : 'Historia de la casa'}</SectionHeading>
    <aside className="house-founder"><div><span>{en ? 'Founding figure' : 'Figura fundadora'}</span><p><LinkedText parts={parts.fundador}/></p></div><PersonaMiniCard persona={ficha.fundador.persona} locale={en ? 'en' : 'es'} compact/></aside>
    {ficha.capitulos.map((chapter, i) => <article key={chapter.id} className="house-chapter"><header><span>{chapter.periodo}</span><h3>{chapter.titulo}</h3></header><p><LinkedText parts={parts.capitulos[i]}/></p></article>)}
  </section>;
}

function BranchChart({ramas, en}) {
  const start = Math.floor(Math.min(...ramas.map(r => r.inicio)) / 100) * 100, end = Math.ceil(Math.max(...ramas.map(r => r.fin)) / 100) * 100;
  const at = year => `${(year - start) / (end - start) * 100}%`;
  const centuries = Array.from({length: (end - start) / 100 + 1}, (_, i) => start + i * 100);
  return <div className="house-chart" aria-hidden="true">
    <div className="house-chart-scale">{centuries.map(year => <span key={year} style={{left: at(year)}}>{year}</span>)}</div>
    {ramas.map(r => <div key={r.id} className="house-chart-row"><a href={`#${en ? 'branch' : 'rama'}-${r.id}`} tabIndex={-1}>{r.nombre}</a><div className="house-chart-track"><i style={{left: at(r.inicio), width: `max(4px, ${(r.fin - r.inicio) / (end - start) * 100}%)`}}/></div></div>)}
  </div>;
}

const FIRST_RULERS = 8;
function Branch({branch: r, parent, parts, en, onPeople}) {
  const [open, setOpen] = useState(false);
  const rulers = open ? r.gobernantes : r.gobernantes.slice(0, FIRST_RULERS), years = branchYears(r, en);
  const house = r.otra && (r.ruta || `/es/dinastia/${slugPublico(r.otra)}`);
  return <article id={`${en ? 'branch' : 'rama'}-${r.id}`} className="public-content-card house-branch">
    <span>{[years, parent && `${en ? 'from' : 'sale de'} ${parent.nombre}`].filter(Boolean).join(' · ')}</span>
    <h3>{r.casa ? <a href={house}>{r.nombre}</a> : r.nombre}</h3>
    <p><LinkedText parts={parts}/></p>
    {!!rulers.length && <><h4>{en ? 'Rulers' : 'Gobernantes'}</h4><ul>{rulers.map(g => <li key={g.persona.id}><PersonLink persona={g.persona}/> <small>{g.desde}–{g.hasta}</small></li>)}</ul></>}
    <div className="house-branch-actions">
      {r.gobernantes.length > rulers.length && <button type="button" onClick={() => setOpen(true)}>{en ? `${r.gobernantes.length - rulers.length} more rulers` : `${r.gobernantes.length - rulers.length} gobernantes más`}</button>}
      <a href={`${house || ''}#${en ? 'members' : 'miembros'}`} onClick={house ? undefined : () => onPeople(r.id)}>{en ? `${r.total} ${r.total === 1 ? 'person' : 'people'} in this branch` : `${r.total} ${r.total === 1 ? 'persona' : 'personas'} de esta rama`}</a>
    </div>
  </article>;
}

function Branches({ficha, parts, en, onPeople}) {
  const byId = new Map(ficha.ramas.map(r => [r.id, r]));
  return <section id={en ? 'branches' : 'ramas-casa'} className="public-section">
    <SectionHeading eyebrow={en ? 'One lineage, several lines' : 'Un linaje, varias líneas'}>{en ? 'Branches of the house' : 'Ramas de la casa'}</SectionHeading>
    <p className="dynasty-intro">{en ? 'Each branch gathers the male-line descendants of the person who began it. The dates mark the time in which it governed or was separate from the others.' : 'Cada rama reúne a los descendientes por línea masculina de quien la inició. Las fechas marcan el tiempo en que gobernó o estuvo separada de las demás.'}</p>
    <BranchChart ramas={ficha.ramas} en={en}/>
    <div className="house-branches">{ficha.ramas.map((r, i) => <Branch key={r.id} branch={r} parent={byId.get(r.de)} parts={parts.ramas[i]} en={en} onPeople={onPeople}/>)}</div>
  </section>;
}

// Each branch keeps its colour in every year.
const branchColor = i => `var(--branch-${i % 10 + 1})`;

// What the house did not govern in full: hidden until the reader asks for it.
const OTHER_LAYERS = [['delegado', 'Regencias y gobiernos delegados', 'Regencies and delegated governments'], ['dependencia', 'Dependencias', 'Dependencies'], ['pretension', 'Títulos sin control', 'Titles without control']];

function DynastyMap({ficha, year, en}) {
  const [map, setMap] = useState(null);
  const [layers, setLayers] = useState({});
  const [near, setNear] = useState(false);
  const figure = useRef(null);
  const {archivo} = ficha.mapa;
  // The map is far down the page: its file is requested only when the reader comes near it.
  useEffect(() => {
    if (near || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) setNear(true); }, {rootMargin: '600px'});
    observer.observe(figure.current);
    return () => observer.disconnect();
  }, [near]);
  useEffect(() => {
    if (!near) return;
    const controller = new AbortController();
    fetch(archivo, {signal: controller.signal}).then(r => r.ok ? r.json() : Promise.reject(new Error(String(r.status)))).then(setMap)
      .catch(error => { if (error.name !== 'AbortError') setMap({error: true}); });
    return () => controller.abort();
  }, [archivo, near]);
  if (map?.error) return <p className="public-muted">{en ? 'The map could not be loaded.' : 'No se ha podido cargar el mapa.'}</p>;
  const shapes = map?.cortes[year] || {}, shown = ficha.ramas.map((r, i) => ({...r, color: branchColor(i), d: shapes[r.id]})).filter(r => r.d);
  const names = shown.map(r => r.nombre).join(', '), others = OTHER_LAYERS.filter(([id]) => map?.otras[year]?.[id]);
  return <figure ref={figure} className="house-map">
    {map ? <svg viewBox={map.cajas[year].join(' ')} role="img" aria-label={en ? `Lands of the house in ${year}: ${names}` : `Tierras de la casa en ${year}: ${names}`}>
      <use href="/mapas/europa-silueta.svg#tierra" className="house-map-land"/>
      <defs>{OTHER_LAYERS.map(([id], i) => <pattern key={id} id={`house-map-${id}`} width={map.cajas[year][2] / 130} height={map.cajas[year][2] / 130} patternUnits="userSpaceOnUse" patternTransform={`rotate(${[45, -45, 0][i]})`}><rect width={map.cajas[year][2] / 380} height={map.cajas[year][2] / (i === 2 ? 380 : 130)}/></pattern>)}</defs>
      {others.filter(([id]) => layers[id]).map(([id, es, english]) => <path key={id} d={map.otras[year][id]} fillRule="evenodd" className="house-map-other" strokeWidth={map.cajas[year][2] / 500} fill={`url(#house-map-${id})`}><title>{en ? english : es}</title></path>)}
      {shown.map(r => <path key={r.id} d={r.d} fillRule="evenodd" strokeWidth={map.cajas[year][2] / 700} style={{fill: r.color, stroke: r.color}}><title>{r.nombre}</title></path>)}
    </svg> : <div className="house-map-wait" role="status">{en ? 'Loading the map…' : 'Cargando el mapa…'}</div>}
    <figcaption><ul>{shown.map(r => <li key={r.id}><i style={{background: r.color}} aria-hidden="true"/>{r.nombre}</li>)}</ul><a href={`/${en ? 'en' : 'es'}?atlas=1&escena=europa&anio=${year}`}>{en ? `See all of Europe in ${year}` : `Ver toda Europa en ${year}`}</a></figcaption>
    {!!others.length && <fieldset className="house-map-layers"><legend>{en ? 'Also show' : 'Mostrar también'}</legend>{others.map(([id, es, english]) => <label key={id}><input type="checkbox" checked={Boolean(layers[id])} onChange={e => setLayers(current => ({...current, [id]: e.target.checked}))}/> {en ? english : es}</label>)}</fieldset>}
  </figure>;
}

function Lands({ficha, en}) {
  const [year, setYear] = useState(ficha.mapa.anios[0]);
  const branches = new Map(ficha.ramas.map((r, i) => [r.id, {nombre: r.nombre, color: branchColor(i)}]));
  return <section id={en ? 'lands' : 'tierras'} className="public-section">
    <SectionHeading eyebrow={en ? 'The same house in different years' : 'La misma casa en distintos años'}>{en ? 'Map and lands over time' : 'Mapa y tierras a lo largo del tiempo'}</SectionHeading>
    <div className="house-years" role="group" aria-label={en ? 'Year' : 'Año'}>{ficha.cortes.map(({anio}) => <button key={anio} type="button" aria-pressed={anio === year} onClick={() => setYear(anio)}>{anio}</button>)}</div>
    <p className="house-largest">{en ? 'Largest extent at one time: ' : 'Mayor extensión simultánea: '}<button type="button" onClick={() => setYear(ficha.mapa.maximo)}>{ficha.mapa.maximo}</button></p>
    {ficha.mapa.anios.includes(year) ? <DynastyMap ficha={ficha} year={year} en={en}/> : <p className="public-muted house-no-map">{en ? 'The map covers the years 1200 to 1815.' : 'El mapa cubre los años 1200 a 1815.'}</p>}
    {ficha.cortes.map(cut => <div key={cut.anio} className="house-lands" hidden={cut.anio !== year}>
      {cut.ramas.map(branch => <div key={branch.rama} className="house-lands-branch"><h3><i style={{background: branches.get(branch.rama).color}} aria-hidden="true"/>{branches.get(branch.rama).nombre}</h3>
        <dl>{branch.gobernantes.map(g => <div key={g.persona.id}><dt><PersonLink persona={g.persona}/></dt><dd>{g.territorios.map((t, i) => <span key={t.key || t}>{i > 0 && ', '}{en ? <EntityLink kind="territorio" name={t.key} label={t.name}/> : <a href={`/es/territorio/${slugPublico(t)}`}>{t}</a>}</span>)}</dd></div>)}</dl></div>)}
    </div>)}
    <p className="public-muted house-note">{en ? 'Lands governed by each person according to the Atlas. Regencies, delegated governments and disputed or empty titles are left out. The map joins the areas of each branch and does not draw exact borders; lands without a documented area appear only in the list.' : 'Tierras que gobernaba cada persona según el Atlas. No se cuentan las regencias, los gobiernos delegados ni los títulos disputados o sin poder. El mapa reúne las zonas de cada rama y no traza fronteras exactas; las tierras sin zona documentada aparecen solo en la lista.'}</p>
  </section>;
}

function Marriages({ficha, parts, en}) {
  return <section id={en ? 'marriages' : 'matrimonios'} className="public-section">
    <SectionHeading eyebrow={en ? 'Alliances with lasting effects' : 'Alianzas con consecuencias'}>{en ? 'Decisive marriages' : 'Matrimonios decisivos'}</SectionHeading>
    <div className="house-marriages">{ficha.matrimonios.map((m, i) => <article key={m.anio} className="public-content-card"><span>{m.anio}</span><h3>{m.personas.map((p, k) => <span key={p.id}>{k > 0 && (en ? ' and ' : ' y ')}<PersonLink persona={p}/></span>)}</h3><p><LinkedText parts={parts.matrimonios[i]}/></p></article>)}</div>
  </section>;
}

// Who drew the shield: the author of the reviewed image, or the Atlas from the blazon.
function ShieldCredit({image, en}) {
  if (!image) return en ? 'Drawn by the Atlas from the blazon.' : 'Dibujo del Atlas según el blasón.';
  const say = text => en ? englishCredit(text) : text, author = en && image.en?.autor || say(image.autor);
  return <>{en ? 'Image: ' : 'Imagen: '}<a href={image.fuente} target="_blank" rel="noreferrer">{author}</a>, {image.licenciaUrl ? <a href={image.licenciaUrl} target="_blank" rel="noreferrer license">{say(image.licencia)}</a> : say(image.licencia)}.</>;
}

function Arms({ficha, parts, en}) {
  return <section id={en ? 'arms-over-time' : 'evolucion-armas'} className="public-section">
    <SectionHeading eyebrow={en ? 'How the shield changed' : 'Cómo cambió el escudo'}>{en ? 'Arms of the house' : 'Armas de la casa'}</SectionHeading>
    <ol className="house-arms">{ficha.armas.map((item, i) => <li key={item.titulo} className="public-content-card">
      <DynastyArms dinastia={item.escudo} arms={item.dibujo && {blason: item.blason, capas: item.dibujo}} size={104} label={item.blason}/>
      <div><span>{item.periodo}</span><h3>{item.titulo}</h3><p className="house-blazon">{item.blason}</p><p><LinkedText parts={parts.armas[i]}/></p>
        <small>{en ? 'Source: ' : 'Fuente: '}<a href={item.fuente.url} target="_blank" rel="noreferrer">{en ? englishReference(item.fuente.titulo) : item.fuente.titulo}</a>, {en ? englishReference(item.fuente.localizador) : item.fuente.localizador}. <ShieldCredit image={item.escudo && escudoDe(item.escudo).imagen} en={en}/></small></div>
    </li>)}</ol>
  </section>;
}

function Timeline({ficha, parts, en}) {
  return <section id={en ? 'timeline' : 'cronologia'} className="public-section">
    <SectionHeading eyebrow={en ? 'Turning points' : 'Momentos clave'}>{en ? 'Timeline' : 'Cronología'}</SectionHeading>
    <ol className="house-timeline">{ficha.cronologia.map((item, i) => <li key={item.anio}><strong>{item.anio}</strong><span><LinkedText parts={parts.cronologia[i]}/></span></li>)}</ol>
  </section>;
}

export default function DynastyProfile({ficha, parts, en = false, onPeople}) {
  return <>
    {ficha.capitulos && <Chapters ficha={ficha} parts={parts} en={en}/>}
    <Branches ficha={ficha} parts={parts} en={en} onPeople={onPeople}/>
    <Lands ficha={ficha} en={en}/>
    {ficha.matrimonios?.length > 0 && <Marriages ficha={ficha} parts={parts} en={en}/>}
    {ficha.armas && <Arms ficha={ficha} parts={parts} en={en}/>}
    {ficha.cronologia && <Timeline ficha={ficha} parts={parts} en={en}/>}
  </>;
}

export function BranchFilter({ramas, value, onChange, en = false}) {
  return <label className="house-filter"><span>{en ? 'Branch' : 'Rama'}</span><select value={value} onChange={e => onChange(e.target.value)}><option value="">{en ? 'All branches' : 'Todas las ramas'}</option>{ramas.map(r => <option key={r.id} value={r.id}>{r.nombre}</option>)}</select></label>;
}
