// V12 · The parts of a territory page that both languages share: location map,
// key facts, history in three parts and people with their portraits.
import {useState} from 'react';
import {ArrowRight, MapPinned} from 'lucide-react';
import LinkedText from './LinkedText.jsx';
import {PersonaMiniCard, SectionHeading} from './publicShared.jsx';
import {TIPOS_GOBIERNO} from '../../content/territorios/instituciones/tipos.js';
import './thumbnailLookup.js';
import './territoryProfile.css';

export const HISTORY_PARTS = ['origen', 'gobierno', 'desenlace'];
const HISTORY_TITLES = {
  origen: [['La formación del territorio', 'Origen'], ['How the territory took shape', 'Origin']],
  gobierno: [['Poder, instituciones y sociedad', 'Gobierno'], ['Power, institutions and society', 'Government']],
  desenlace: [['Cambios de soberanía y final', 'Desenlace'], ['Changes of sovereignty and end', 'Later history']],
};
// Texts of the page in reading order: the generators compute the links with the same list.
export const territoryTexts = data => [data?.resumen || '', ...HISTORY_PARTS.map(part => data?.historia?.[part] || ''), ...(data?.evolucion || []).map(item => item.texto), ...(data?.instituciones || []).map(item => item.texto)];

export function SituationMap({situacion, nombre, en = false}) {
  if (!situacion) return null;
  const {anio, caja, d} = situacion;
  // The highlight keeps the same weight whatever the zoom of the frame.
  const stroke = caja[2] / 260;
  return <figure className="territory-map">
    <svg viewBox={caja.join(' ')} role="img" aria-label={en ? `Location of ${nombre} around ${anio}` : `Situación de ${nombre} hacia ${anio}`}>
      <use href="/mapas/europa-silueta.svg#tierra" className="territory-map-land"/>
      <path d={d} className="territory-map-area" fillRule="evenodd" strokeWidth={stroke}/>
    </svg>
    <figcaption>{en ? 'Extent around' : 'Extensión hacia'} {anio}{(en ? situacion.note : situacion.nota) && `, ${en ? situacion.note : situacion.nota}`} · <a href={`/${en ? 'en' : 'es'}?atlas=1&escena=europa&anio=${anio}`}>{en ? 'See the map of that year' : 'Ver el mapa de ese año'} <ArrowRight size={12} aria-hidden="true"/></a></figcaption>
  </figure>;
}

const years = ({desde, hasta}, en) => desde == null ? (hasta == null ? '' : `${en ? 'until' : 'hasta'} ${hasta}`)
  : hasta == null ? `${en ? 'from' : 'desde'} ${desde}` : desde === hasta ? `${desde}` : `${desde}–${hasta}`;

export function TerritoryFacts({rango, etapas, gobiernos, casas, partes, en = false}) {
  const from = Math.min(...gobiernos.map(g => g.desde)), to = Math.max(...gobiernos.map(g => g.hasta));
  const rulers = new Set(gobiernos.map(g => g.persona.id)).size;
  const facts = [
    [en ? 'Rank' : 'Rango', etapas?.length ? <ul className="territory-ranks">{etapas.map((stage, i) => <li key={i}><span>{years(stage, en)}</span> {stage.rango}</li>)}</ul> : rango],
    rulers > 0 && [en ? 'Recorded rulers' : 'Gobernantes registrados', <>{rulers}<span className="territory-fact-years">{from === to ? from : en ? `between ${from} and ${to}` : `entre ${from} y ${to}`}</span></>],
    casas.length > 0 && [en ? 'Ruling houses' : 'Casas en el gobierno', <>{casas.slice(0, 4).map((casa, i) => <span className="territory-fact-item" key={casa.href}>{i > 0 && ', '}<a href={casa.href}>{casa.nombre}</a></span>)}{casas.length > 4 && <span className="territory-fact-item"> {en ? `and ${casas.length - 4} more` : `y ${casas.length - 4} más`}</span>}</>],
    partes.length > 0 && [en ? 'Part of' : 'Forma parte de', partes.map((parte, i) => <span className="territory-fact-item" key={parte.href}>{i > 0 && ', '}<a href={parte.href}>{parte.nombre}</a></span>)],
  ].filter(Boolean);
  return <dl className="territory-facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function TerritoryHistory({historia, parts, en = false}) {
  if (!historia) return null;
  return <section id={en ? 'history' : 'historia'} className="territory-history" aria-label={en ? 'History of the territory' : 'Historia del territorio'}>
    {HISTORY_PARTS.map((part, i) => historia[part] && <article key={part} className="public-content-card">
      <span>{HISTORY_TITLES[part][en ? 1 : 0][0]}</span><h2>{HISTORY_TITLES[part][en ? 1 : 0][1]}</h2>
      <p><LinkedText parts={parts[i]}/></p>
    </article>)}
  </section>;
}

export function TerritoryEvolution({evolucion, parts, en = false}) {
  if (!evolucion?.length) return null;
  return <section id={en ? 'timeline' : 'cronologia'}><h2>{en ? 'Political evolution' : 'Evolución política'}</h2>
    <ol className="territory-evolution">{evolucion.map((item, i) => <li key={i}><strong>{item.anio}</strong><span><LinkedText parts={parts[i]}/></span></li>)}</ol>
  </section>;
}

// V13 · Who governed when there was no line of personal rulers: councils, leagues, elected heads or several lords.
export function TerritoryGovernance({instituciones, parts, en = false}) {
  if (!instituciones?.length) return null;
  return <section id={en ? 'who-governed' : 'quien-gobernaba'}><h2>{en ? 'Who governed' : 'Quién gobernaba'}</h2>
    <ol className="territory-governance">{instituciones.map((stage, i) => <li key={i}>
      <p className="territory-governance-kind">{stage.desde != null && <strong>{years(stage, en)}</strong>}<span>{TIPOS_GOBIERNO[stage.tipo][en ? 1 : 0]}</span></p>
      <div><h3>{stage.quien}</h3><p><LinkedText parts={parts[i]}/></p>
        <a className="territory-governance-source" href={stage.fuente.url} target="_blank" rel="noreferrer">{en ? 'Source' : 'Fuente'}: {stage.fuente.titulo}</a></div>
    </li>)}</ol>
  </section>;
}

// V13 · Territories that only existed within a larger state, seen from both sides.
export function TerritoryBelonging({nombre, parteDe, incluye, en = false}) {
  if (!parteDe?.length && !incluye?.length) return null;
  const list = items => <ul className="territory-belonging">{items.map(item => <li key={item.href}><a href={item.href}>{item.nombre}</a> <span>{years(item, en)}</span><p>{item.nota}</p></li>)}</ul>;
  return <section id={en ? 'part-of' : 'parte-de'}>
    {!!parteDe?.length && <><h2>{en ? 'Part of a larger state' : 'Parte de otro territorio'}</h2>{list(parteDe)}</>}
    {!!incluye?.length && <><h2>{en ? 'Territories within it' : 'Territorios incluidos'}</h2><p>{en ? `These territories have their own page, but they were part of ${nombre} during the years shown.` : `Estos territorios tienen ficha propia, pero formaron parte de ${nombre} en los años indicados.`}</p>{list(incluye)}</>}
  </section>;
}

const FIRST_PEOPLE = 24;
export function TerritoryPeople({personas, en = false}) {
  const [limit, setLimit] = useState(FIRST_PEOPLE);
  if (!personas.length) return null;
  return <section id={en ? 'members' : 'personas'} className="public-section">
    <SectionHeading eyebrow={en ? 'Rulers first, then their families and courts' : 'Primero quienes gobernaron; después, sus familias y su entorno'}>{en ? 'Related people' : 'Personas relacionadas'}</SectionHeading>
    <div className="public-person-grid">{personas.slice(0, limit).map(p => <PersonaMiniCard key={p.id} persona={p} locale={en ? 'en' : 'es'} compact/>)}</div>
    {personas.length > limit && <button type="button" className="public-secondary territory-more" onClick={() => setLimit(n => n + 48)}>{en ? `See more (${personas.length - limit} left)` : `Ver más (${personas.length - limit} restantes)`}</button>}
  </section>;
}

export function TerritoryNav({items, en = false}) {
  const shown = items.filter(([, , visible]) => visible);
  if (shown.length < 3) return null;
  return <nav className="territory-nav" aria-label={en ? 'Territory sections' : 'Secciones del territorio'}>{shown.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>;
}
export const TerritoryIcon = () => <div className="public-page-icon"><MapPinned size={22}/></div>;
