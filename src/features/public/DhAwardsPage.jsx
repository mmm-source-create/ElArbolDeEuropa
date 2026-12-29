// The page for the voters of the DH Awards, as static HTML in both languages.
import {ArrowRight} from 'lucide-react';
import {usePublicMeta} from './publicShared.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import Portrait from './Portrait.jsx';
import {connectionUrl} from '../connections/connectionTree.js';
import {DH_META, dhTreeUrl} from './dhAwards.js';
import './dhAwards.css';

// The faces, closer than in the full portraits: left, top and width, as fractions of the picture.
const FACES = {
  CARLOS5: [0.1, 0.02, 0.8],
  FEL2ESP: [0.292, 0.0658, 0.396],
  FEL3ESP: [0.368, 0.0671, 0.265],
  CARLOS2ESP: [0.28, 0.1, 0.45],
};

const COPY = {
  en: {
    for: 'For DH Awards 2026 voters',
    lead: 'A free atlas of European dynasties, launched in 2026 in English and Spanish. It covers mostly 1200 to 1815. Family trees, a political map that changes with the year, and the sources behind the facts, all in one place.',
    open: 'Open the Habsburg tree',
    lineTitle: 'Five kings, from father to son',
    ties: {cousin: 'Married his first cousin', niece: 'Married his niece', removed: 'Married his first cousin once removed'},
    last: 'Married twice and had no children',
    pedigree: (places, people) => <>Five generations back, a family tree has {places} places. In the tree of Charles II, only <strong>{people} different people</strong> fill them.</>,
    tryTitle: 'Three things to try',
    tries: [
      ['Find how two people were related', 'Charles II of Spain and Louis XIV of France fought over the same lands. The Atlas draws the family between them.', 'Connect Charles II and Louis XIV'],
      ['Move the map to another year', 'Charles V was elected King of the Romans in 1519. Choose any other year and the map and its rulers change.', 'Open the map of 1519'],
      ['Check where a fact comes from', 'Each profile lists its sources, and marks dates and parents that are approximate or disputed.', 'Read the profile of Philip II'],
    ],
    insideTitle: 'What is inside',
    figures: ['people', 'dynasties', 'territories'],
    sources: (sourced, claims) => `${sourced} of ${claims} facts link to a precise passage in a source. The rest rely on the general bibliography of each profile.`,
    links: [['How the data is built', '/en/methodology'], ['What is still missing', '/en/statistics#coverage'], ['Credits and thanks', '/en/acknowledgements']],
    vote: 'The DH Awards are open to a public vote on', voteLink: 'their website',
  },
  es: {
    for: 'Para quienes votan en los DH Awards 2026',
    lead: 'Un atlas gratuito de las dinastías europeas, publicado en 2026 en español y en inglés. Abarca sobre todo de 1200 a 1815. Árboles genealógicos, un mapa político que cambia con el año y las fuentes de los datos, todo en el mismo sitio.',
    open: 'Abrir el árbol de los Austrias',
    lineTitle: 'Cinco reyes, de padres a hijos',
    ties: {cousin: 'Se casó con su prima hermana', niece: 'Se casó con su sobrina', removed: 'Se casó con una prima hermana de su madre'},
    last: 'Se casó dos veces y no tuvo hijos',
    pedigree: (places, people) => <>Cinco generaciones atrás, un árbol genealógico tiene {places} puestos. En el de Carlos II los ocupan solo <strong>{people} personas distintas</strong>.</>,
    tryTitle: 'Tres cosas que puedes probar',
    tries: [
      ['Averiguar el parentesco entre dos personas', 'Carlos II de España y Luis XIV de Francia se disputaron las mismas tierras. El Atlas dibuja la familia que los une.', 'Conectar a Carlos II y Luis XIV'],
      ['Llevar el mapa a otro año', 'Carlos V fue elegido rey de Romanos en 1519. Elige cualquier otro año y cambian el mapa y sus gobernantes.', 'Abrir el mapa de 1519'],
      ['Comprobar de dónde sale un dato', 'Cada ficha reúne sus fuentes y señala las fechas y los padres aproximados o discutidos.', 'Leer la ficha de Felipe II'],
    ],
    insideTitle: 'Qué contiene',
    figures: ['personas', 'dinastías', 'territorios'],
    sources: (sourced, claims) => `${sourced} de ${claims} datos enlazan con el pasaje concreto de una fuente. Los demás se apoyan en la bibliografía general de cada ficha.`,
    links: [['Cómo se construye la base', '/es/fuentes'], ['Qué falta todavía', '/es/estadisticas#cobertura'], ['Créditos y agradecimientos', '/es/agradecimientos']],
    vote: 'Los DH Awards se deciden por votación pública en', voteLink: 'su web',
  },
};

export default function DhAwardsPage({data, locale = 'en'}) {
  const copy = COPY[locale], meta = DH_META[locale];
  usePublicMeta(meta);
  const number = value => value.toLocaleString(locale === 'en' ? 'en-GB' : 'es-ES', {useGrouping: 'always'});
  const hrefs = [connectionUrl(['CARLOS2ESP', 'LUIS14FRA'], 'sangre', locale), `/${locale}?atlas=1&escena=europa&anio=1519`, data.line[1].path];
  return <div className="public-site">
    <SiteHeader locale={locale} pathname={meta.path} prerendered/>
    <main className="public-main dh-page">
      <header><div>
        <p>{copy.for}</p>
        <h1>{meta.heading}</h1>
        <p className="dh-lead">{copy.lead}</p>
        <a className="public-primary" href={dhTreeUrl(locale)}>{copy.open} <ArrowRight size={16}/></a>
      </div><p className="dh-pedigree">{copy.pedigree(data.places, data.ancestors)}</p></header>

      <section>
        <h2>{copy.lineTitle}</h2>
        <ol className="dh-line">{data.line.map(king => <li key={king.id}>
          <a className="dh-king" href={king.path}>
            <Portrait id={king.id} name={king.name} locale={locale} className="dh-photo" crop={FACES[king.id]} sizes="300px"/>
            <span className="dh-dot" aria-hidden="true"/>
            <strong>{king.name}</strong><small>{king.born}–{king.died}</small>
          </a>
          <p>{king.wife ? <>{copy.ties[king.tie]}, <a href={king.wife.path}>{king.wife.name}</a></> : copy.last}</p>
        </li>)}</ol>
      </section>

      <section>
        <h2>{copy.tryTitle}</h2>
        <ul className="dh-tries">{copy.tries.map(([title, text, link], i) => <li key={title}><h3>{title}</h3><p>{text}</p><a href={hrefs[i]}>{link}</a></li>)}</ul>
      </section>

      <section>
        <h2>{copy.insideTitle}</h2>
        <dl className="dh-figures">{[data.people, data.dynasties, data.territories].map((value, i) => <div key={copy.figures[i]}><dt>{copy.figures[i]}</dt><dd>{number(value)}</dd></div>)}</dl>
        <p className="dh-sources">{copy.sources(number(data.sourced), number(data.claims))}</p>
        <ul className="dh-links">{copy.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        <p className="dh-vote">{copy.vote} <a href="https://dhawards.org/" rel="noopener">{copy.voteLink}</a>.</p>
      </section>
    </main>
    <SiteFooter locale={locale}/>
  </div>;
}
