// The links of a house with others, in both languages: one small card per house, in one grid
// (origin, branches, alliances), with what joins them and the way to see it in the tree.
import {ArrowRight} from 'lucide-react';
import DynastyArms from '../../components/DynastyArms.jsx';
import {connectionUrl} from '../connections/connectionTree.js';

const GROUPS = [
  ['casasOrigen', 'Casa de origen', 'Parent house'],
  ['casasDerivadas', 'Rama de esta casa', 'Branch of this house'],
  ['casasConectadas', 'Alianza o herencia', 'Alliance or inheritance'],
];
// The English edition marks the records that only exist in Spanish.
const spanishOnly = (en, path) => en && path.startsWith('/es/') ? ' · ES' : '';
const personPath = person => person.path || `/es/persona/${person.slug}`;

function treeUrl({arbol, fundador}, en) {
  if (arbol?.ids?.length > 1) return connectionUrl(arbol.ids, arbol.criterion, en ? 'en' : 'es');
  if (!en) return `/es/persona/${fundador.slug}?atlas=1`;
  return `${fundador.path?.startsWith('/en/person/') ? fundador.path : '/en'}?atlas=1&familia=${encodeURIComponent(fundador.id)}`;
}

function Connection({branch, en}) {
  const label = `${branch.etiqueta} · ${branch.periodo}`;
  return <section id={branch.id} className="house-link-tie" aria-label={label}>
    <h4>{label}</h4>
    <p>{branch.texto}</p>
    <p className="house-link-people">{branch.personas.map((person, index) => <span key={person.id}>{index > 0 && ', '}<a href={personPath(person)}>{person.nombre}</a>{spanishOnly(en, personPath(person))}</span>)}</p>
    <a className="house-link-tree" href={treeUrl(branch, en)}>{en ? 'View the connection in the tree' : 'Ver la conexión en el árbol'} <ArrowRight size={14} aria-hidden="true"/></a>
  </section>;
}

const tiesOf = (item, branches) => branches.filter(branch => item.conexiones ? item.conexiones.includes(branch.id) : [branch.origen, branch.destino].includes(item.key || item.nombre));

function HouseCard({item, relationship, ties, en}) {
  const path = item.path || `/es/dinastia/${item.slug}`;
  const people = `${item.total} ${item.total === 1 ? en ? 'person' : 'persona' : en ? 'people' : 'personas'}`;
  return <article className="house-link">
    <header><DynastyArms dinastia={item.key || item.nombre} size={40} locale={en ? 'en' : 'es'}/><div>
      <small>{relationship} · {people}</small>
      <h3><a href={path}>{item.nombre}</a>{spanishOnly(en, path)}</h3>
    </div></header>
    {ties.length ? ties.map(branch => <Connection key={branch.id} branch={branch} en={en}/>) : item.resumen && <p>{item.resumen}</p>}
  </article>;
}

export default function HouseLinks({data, internal = [], en = false}) {
  // Within each group, the houses with a documented tie go first: rows of cards of similar height.
  const houses = GROUPS.flatMap(([key, es, english]) => (data[key] || []).map(item => ({item, relationship: en ? english : es, ties: tiesOf(item, data.ramas || [])}))
    .sort((a, b) => Number(!a.ties.length) - Number(!b.ties.length)));
  return <>
    {!!houses.length && <div className="house-links">{houses.map(house => <HouseCard key={house.item.slug} {...house} en={en}/>)}</div>}
    {!!internal.length && <>
      <h3 className="house-links-title">{en ? 'Branches and connections within the house' : 'Ramas y conexiones internas'}</h3>
      <div className="house-links">{internal.map(branch => <article key={branch.id} className="house-link"><header><h3>{branch.fundador.nombre}</h3></header><Connection branch={branch} en={en}/></article>)}</div>
    </>}
  </>;
}
