// V17 · Disputed parentages (/es/genealogias-discutidas, /en/disputed-genealogies): one section for each case, with the
// hypotheses side by side, the parent that the Atlas records and the sources.
import {usePublicMeta, Breadcrumbs} from './publicShared.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {catalogMeta} from './publicMeta.js';
import Linked, {linkedParts} from './LinkedText.jsx';
import './disputes.css';

function Portrait({person, size}) {
  return person.retrato
    ? <img src={person.retrato.src} srcSet={person.retrato.srcSet} sizes={`${size}px`} width={size} height={Math.round(size * 1.25)} alt="" loading="lazy" decoding="async" style={{objectPosition: person.retrato.position}}/>
    : null;
}

function Dispute({item, tr}) {
  const [context, ...rest] = linkedParts([item.contexto, ...item.hipotesis.map(option => option.texto), item.atlas], item.enlaces);
  return <section className="dispute" id={item.ancla}>
    <header>
      <Portrait person={item.persona} size={88}/>
      <div><h2>{item.pregunta}</h2><p><a href={item.persona.path}>{item.persona.nombre}</a> · {item.persona.fechas}</p></div>
    </header>
    <p className="dispute-context"><Linked parts={context}/></p>
    <ul className="dispute-options">{item.hipotesis.map((option, index) => <li key={option.nombre} className={option.atlas ? 'is-recorded' : undefined}>
      <Portrait person={option} size={56}/>
      <div><h3>{option.path ? <a href={option.path}>{option.nombre}</a> : option.nombre}</h3>
        {option.atlas && <span>{tr('En el árbol', 'In the tree')}</span>}
        <p><Linked parts={rest[index]}/></p></div>
    </li>)}</ul>
    <p className="dispute-atlas"><Linked parts={rest.at(-1)}/></p>
    <p className="dispute-sources">{tr('Fuentes:', 'Sources:')} {item.fuentes.map((source, index) => <span key={source.url}>{index > 0 && ' · '}<a href={source.url} target="_blank" rel="noreferrer">{source.titulo}</a>. {source.localizador}</span>)}</p>
  </section>;
}

export default function DisputesPage({data, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  usePublicMeta(catalogMeta(data.slug, data));
  return <div className="public-site">
    <SiteHeader locale={locale} pathname={data.path} prerendered/>
    <main className="public-main public-catalog disputes-page">
      <Breadcrumbs locale={locale} items={[{label: tr('Inicio', 'Home'), href: `/${locale}`}, {label: tr('Fuentes y metodología', 'Sources and methodology'), href: tr('/es/fuentes', '/en/methodology')}, {label: data.nombre}]}/>
      <header className="disputes-head"><h1>{data.nombre}</h1><p>{data.resumen}</p></header>
      <div className="disputes-intro">
        <section><h2>{tr('Qué hace el Atlas', 'What the Atlas does')}</h2><ul>{data.criterios.map(text => <li key={text}>{text}</li>)}</ul></section>
        <nav aria-label={tr('Casos', 'Cases')}><h2>{tr('Casos', 'Cases')}</h2><ul>{data.casos.map(item => <li key={item.ancla}><a href={`#${item.ancla}`}>{item.persona.nombre}</a></li>)}</ul></nav>
      </div>
      {data.casos.map(item => <Dispute key={item.ancla} item={item} tr={tr}/>)}
    </main>
    <SiteFooter locale={locale}/>
  </div>;
}
