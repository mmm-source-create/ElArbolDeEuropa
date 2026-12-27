// El esqueleto trae sus propios estilos: así se pinta con forma también como fallback de Suspense, antes de que
// llegue el CSS de la página. Solo usa clases skeleton-* y no altera la cascada de las páginas.
import {OPENING_PAGE} from '../../app/openingPage.js';
import './reading-skeleton.css';

const Lines = ({count = 3}) => <div className="skeleton-lines">{Array.from({length:count}, (_, i) => <span key={i}/>)}</div>;
const Cards = ({className, count = 6, lines = 3}) => <div className={className}>{Array.from({length:count}, (_, i) => <div className="skeleton-card" key={i}><Lines count={lines}/></div>)}</div>;
// Catalog lists load under a real title and search box: only the list is a
// placeholder, shaped like the cards that will replace it.
const ListPlaceholder = ({list}) => {
  if (list === 'entities') return <div className="public-entity-grid">{Array.from({length:6},(_,i)=><div className="skeleton-entity" key={i}><div className="skeleton-eyebrow"/><div className="skeleton-entity-title"/><div className="skeleton-chips"><i/><i/><i/><i/></div><div className="skeleton-link"/></div>)}</div>;
  if (list === 'stories') return <><div className="skeleton-story-band"/><div className="skeleton-section-heading"/><div className="skeleton-story-shelf">{Array.from({length:4},(_,i)=><i key={i}/>)}</div></>;
  return <div className="public-person-list">{Array.from({length:8},(_,i)=><div className="skeleton-person" key={i}><div className="skeleton-avatar"/><Lines count={2}/></div>)}</div>;
};
// The title shows as soon as it is known: only what is still on its way is a placeholder.
const Heading = ({title}) => title ? <h1 className="known-title">{title}</h1> : <div className="skeleton-heading"/>;
function Placeholder({kind, list, title}) {
  if (kind === 'catalog-list') return <ListPlaceholder list={list}/>;
  if (kind === 'person') return <><div className="skeleton-breadcrumb"/><div className="public-person-hero"><div><Heading title={title}/><Lines count={4}/><div className="skeleton-button"/></div><div className="skeleton-portrait"/></div><div className="public-person-columns"><div className="skeleton-card"><Lines count={5}/></div><div className="skeleton-card"><Lines count={5}/></div></div></>;
  if (kind === 'home') return <><div className="skeleton-home-hero"><div className="skeleton-eyebrow"/><Heading title={title}/><Lines count={2}/><div className="skeleton-home-actions"><i/><i/></div><div className="skeleton-home-stats"><i/><i/><i/><i/></div></div><div className="skeleton-section-heading"/><div className="skeleton-home-carousel">{Array.from({length:4},(_,i)=><div key={i}><div className="skeleton-portrait"/><Lines count={2}/></div>)}</div></>;
  // Fichas de dinastía y territorio: cabecera centrada con acciones y bloques de lectura. «entity-body» omite la miga
  // cuando la página ya pinta la real.
  if (kind === 'entity' || kind === 'entity-body') return <>{kind === 'entity' && <div className="skeleton-breadcrumb"/>}<div className="skeleton-home-hero"><div className="skeleton-eyebrow"/><Heading title={title}/><Lines count={3}/><div className="skeleton-home-actions"><i/><i/></div></div><Cards className="public-info-grid" count={4} lines={4}/></>;
  if (kind === 'catalog') return <><div className="skeleton-breadcrumb"/><div className="skeleton-catalog-heading"><Heading title={title}/><div className="skeleton-subtitle"/></div><div className="skeleton-search"/><Cards className="public-person-list" count={8} lines={2}/></>;
  if (kind === 'methodology') return <><div className="skeleton-breadcrumb"/><div className="skeleton-catalog-heading"><Heading title={title}/><div className="skeleton-subtitle"/></div><Cards className="public-info-grid" count={4} lines={5}/></>;
  return <><div className="skeleton-breadcrumb"/>{title ? <div className="skeleton-story-band is-page is-titled"><h1 className="known-title">{title}</h1></div> : <div className="skeleton-story-band is-page"/>}<div className="story-layout"><div><Lines count={7}/><div className="skeleton-button"/><div className="skeleton-card"><Lines count={3}/></div></div><div className="skeleton-timeline">{Array.from({length:6},(_,i)=><Lines key={i} count={2}/>)}</div></div></>;
}
export default function ReadingSkeleton({locale = 'es', kind = 'story', list, title = OPENING_PAGE.title}) {
 return <div className={`reading-skeleton reading-skeleton-${kind}`} role="status" aria-live="polite" aria-busy="true"><span className="skeleton-status">{locale === 'en' ? 'Preparing your page…' : 'Preparando página…'}</span><div aria-hidden="true"><Placeholder kind={kind} list={list} title={title}/></div></div>;
}
