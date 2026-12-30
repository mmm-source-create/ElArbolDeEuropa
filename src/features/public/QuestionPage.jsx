// V17 · The page of a historical question (/es/pregunta/<slug>, /en/question/<slug>) and the index of all of them
// (/es/preguntas, /en/questions). Static HTML: the short answer first, a chart made from the recorded family ties, the
// explanation with its sources and the people it names.
import React from 'react';
import {usePublicMeta, Breadcrumbs, PersonaMiniCard} from './publicShared.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {catalogMeta} from './publicMeta.js';
import {uniqueSources} from '../../content/uniqueSources.js';
import {QUESTION_INDEX, QUESTION_INDEX_SLUG} from '../../content/preguntas/rutas.js';
import Linked, {linkedParts} from './LinkedText.jsx';
import KinChart from '../kinship/KinChart.jsx';
import KinList from '../kinship/KinList.jsx';
import ShareCard from '../kinship/ShareCard.jsx';
import './events.css';
import './questions.css';

function Page({locale, path, children}) {
  return <div className="public-site">
    <SiteHeader locale={locale} pathname={path} prerendered/>
    <main className="public-main public-catalog question-page">{children}</main>
    <SiteFooter locale={locale}/>
  </div>;
}
const crumbs = (locale, last) => [{label: locale === 'en' ? 'Home' : 'Inicio', href: `/${locale}`}, {label: locale === 'en' ? 'Questions' : 'Preguntas', ...(last ? {href: QUESTION_INDEX[locale]} : {})}, ...(last ? [{label: last}] : [])];

function Faces({people, size = 72}) {
  return <span className="question-faces" aria-hidden="true">{people.map(person => person.retrato
    ? <img key={person.id} src={person.retrato.src} srcSet={person.retrato.srcSet} sizes={`${size}px`} width={size} height={Math.round(size * 1.25)} alt="" loading="lazy" decoding="async" style={{objectPosition: person.retrato.position}}/>
    : <span key={person.id} className="kin-initial">{person.nombre[0]}</span>)}</span>;
}
function QuestionList({items}) {
  return <ul className="question-list">{items.map(item => <li key={item.id}><a href={item.path}>
    <Faces people={item.caras}/><span><strong>{item.nombre}</strong><span>{item.corta}.</span></span>
  </a></li>)}</ul>;
}

export default function QuestionPage({data, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  usePublicMeta(catalogMeta(data.slug, data));
  const [answer, ...sections] = linkedParts([data.resumen, ...data.secciones.map(part => part.texto)], data.enlaces);
  return <Page locale={locale} path={data.path}>
    <Breadcrumbs locale={locale} items={crumbs(locale, data.nombre)}/>
    <header className="question-head">
      <h1>{data.nombre}</h1>
      <p><Linked parts={answer}/></p>
      <div className="question-actions"><ShareCard card={data.tarjeta} url={data.path} locale={locale}/>
        {data.arbol && <a className="question-tree" href={data.arbol}>{tr('Ver en el árbol', 'See it in the tree')}</a>}</div>
    </header>
    {data.grafico.tipo === 'arbol' ? <KinChart scene={data.grafico} people={data.figuras} caption={data.pie} locale={locale}/> : <KinList chart={data.grafico} people={data.figuras} caption={data.pie}/>}
    <div className="event-page-body question-body">
      <article className="public-long-bio event-page-text">
        {data.secciones.map((part, index) => <section key={part.titulo}>
          <h2>{part.titulo}</h2>
          <p><Linked parts={sections[index]}/></p>
          {!!part.fuentes.length && <p className="public-long-bio-refs">{tr('Fuentes:', 'Sources:')} {part.fuentes.map((n, i) => <React.Fragment key={n}>{i > 0 && ' · '}<a href={data.fuentes[n].url} target="_blank" rel="noreferrer">{data.fuentes[n].titulo}</a></React.Fragment>)}</p>}
        </section>)}
      </article>
      <aside className="event-page-side">
        <section className="public-content-card"><h2>{tr('Personas', 'People')}</h2><div className="event-page-people">{data.personas.map(person => <PersonaMiniCard key={person.id} persona={person} compact locale={locale}/>)}</div></section>
        {!!data.seguir.length && <section className="public-content-card"><h2>{tr('Para seguir leyendo', 'Read on')}</h2><ul>{data.seguir.map(item => <li key={item.path}><a href={item.path}>{item.nombre}</a></li>)}</ul></section>}
      </aside>
    </div>
    <section className="public-content-card event-page-sources"><h2>{tr('Fuentes', 'Sources')}</h2><ul>
      {uniqueSources(data.fuentes).map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.titulo}</a>{source.localizador && <small> · {source.localizador}</small>}</li>)}
      <li>{tr('Gráfico: filiaciones y matrimonios del Atlas; la fuente de cada vínculo está en la ficha de cada persona.', 'Chart: parents and marriages recorded in the Atlas; the source of each tie is on the page of each person.')}</li>
    </ul></section>
    {!!data.otras.length && <section className="question-more"><h2>{tr('Otras preguntas', 'Other questions')}</h2><QuestionList items={data.otras}/></section>}
  </Page>;
}

export function QuestionsIndexPage({data, locale = 'es'}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  usePublicMeta(catalogMeta(QUESTION_INDEX_SLUG[locale], data));
  return <Page locale={locale} path={QUESTION_INDEX[locale]}>
    <Breadcrumbs locale={locale} items={crumbs(locale)}/>
    <header className="question-head"><h1>{data.nombre}</h1>
      <p>{tr('Parentescos, herencias y fronteras en una respuesta breve, con su árbol y sus fuentes.', 'Family ties, inheritances and borders in a short answer, with its tree and its sources.')}</p></header>
    {data.temas.map(theme => <section className="question-theme" key={theme.id}><h2>{theme.nombre}</h2><QuestionList items={data.items.filter(item => item.tema === theme.id)}/></section>)}
  </Page>;
}
