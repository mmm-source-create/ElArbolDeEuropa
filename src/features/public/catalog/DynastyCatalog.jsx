import {useMemo} from 'react';
import {Shield} from 'lucide-react';
import {SITE_NAME, SITE_NAME_EN} from '../../../app/siteConfig.js';
import DynastyArms from '../../../components/DynastyArms.jsx';
import {armsOf} from '../../../components/armsOf.js';
import {useTables} from '../../../utils/useTables.js';
import ReadingSkeleton from '../../stories/ReadingSkeleton.jsx';
import {englishLabel} from '../../english/presentationLabels.js';
import {centuryLabel} from '../centuries.js';
import {useJson, usePublicMeta} from '../publicShared.jsx';
import {personThumbnail} from '../personThumbnail.js';
import useCatalogParams from '../useCatalogParams.js';
import CatalogTools, {CatalogResults, FIRST_ROWS, CatalogHeader, MoreCards} from './CatalogTools.jsx';
import EmptyCatalog from './EmptyCatalog.jsx';
import {DYNASTY_ORDERS, dynastyFacets, dynastyTests, dynastyValues, orderDynasties} from './dynastyCatalog.js';
import {VIEW_PARAM, facetCounts, useCatalogReturn, useCatalogView, useCompleteItems, useOpenCards, useSignature} from './useCatalogList.js';

const STEP = 36;
const PARAMS = {
  query: {param: 'q', initial: ''},
  century: {param: 'siglo', initial: '', valid: value => /^\d{1,2}$/.test(value)},
  region: {param: 'region', initial: ''},
  history: {param: 'historia', initial: '', valid: value => value === '1'},
  letter: {param: 'letra', initial: '', valid: value => /^[A-Z]$/.test(value)},
  order: {param: 'orden', initial: 'destacadas', valid: value => DYNASTY_ORDERS.includes(value)},
  view: VIEW_PARAM,
};

// The arms of the house; without published arms, the portrait of its best known person.
function Emblem({item, locale, size}) {
  useTables();
  const key = item.key || item.nombre;
  if (armsOf(key)?.imagen) return <span className="catalog-emblem"><DynastyArms dinastia={key} size={size} locale={locale}/></span>;
  const image = (item.miembros || []).map(person => personThumbnail(person.id)).find(Boolean);
  return <span className={`catalog-emblem ${image ? 'is-portrait' : 'is-empty'}`} aria-hidden="true">{image
    ? <img src={image.src} srcSet={image.srcSet} sizes={`${size * 1.2}px`} alt="" loading="lazy" decoding="async" style={{objectPosition: image.position}}/> : <Shield size={size / 2} strokeWidth={1.2}/>}</span>;
}

function Card({item, locale, list}) {
  const en = locale === 'en', path = item.path || `/es/dinastia/${item.slug}`;
  const years = item.desde == null ? '' : item.desde === item.hasta ? `${item.desde}` : `${item.desde}–${item.hasta}`;
  const people = `${item.total} ${item.total === 1 ? en ? 'person' : 'persona' : en ? 'people' : 'personas'}`;
  if (list) return <a className="catalog-row is-house" href={path}>
    <Emblem item={item} locale={locale} size={28}/>
    <span className="catalog-name"><strong>{item.nombre}</strong></span>
    <span className="catalog-role">{(item.regiones || []).slice(0, 2).map(region => en ? englishLabel(region) : region).join(' · ')}</span>
    <span className="catalog-place">{people}</span>
    <span className="catalog-dates">{years}</span>
  </a>;
  return <article className="catalog-house">
    <Emblem item={item} locale={locale} size={72}/>
    <h2><a href={path}>{item.nombre}</a></h2>
    <p className="catalog-meta">{[people, years].filter(Boolean).join(' · ')}</p>
    {item.resumen && <p className="catalog-summary">{item.resumen}</p>}
    {!!item.miembros?.length && <p className="catalog-members">{item.miembros.slice(0, 3).map((person, index) => <span key={person.id}>{index > 0 && ', '}<a href={person.path || `/es/persona/${person.slug}`}>{person.nombre}</a></span>)}</p>}
  </article>;
}

export default function DynastyCatalog({locale = 'es', initialData = null, title: given}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const path = en ? '/en/dynasties' : '/es/dinastias', title = given || tr('Dinastías', 'Dynasties');
  const description = tr('Explora el origen de las casas, sus ramas, herencias y conexiones con las personas del Atlas.', 'Explore the origins, branches, inheritances and connections of the houses in the Atlas.');
  usePublicMeta({title: `${title} — ${en ? SITE_NAME_EN : SITE_NAME}`, description, path});
  const {data, loading, error} = useJson(en ? '/catalogos/dynasties-en.json' : '/catalogos/dinastias.json', initialData);
  const {items, partial} = useCompleteItems(data);
  const saved = useCatalogReturn(path);
  const [filters, update, , ready] = useCatalogParams(PARAMS), [view, setView] = useCatalogView(filters, update);
  const [limit, more] = useOpenCards({path, step: STEP, signature: useSignature(filters), ready: ready && !partial && !loading, saved});
  const tests = useMemo(() => dynastyTests(filters), [filters]);
  const found = useMemo(() => orderDynasties(items.filter(item => Object.values(tests).every(test => test(item))), filters.order, filters.query, locale), [items, tests, filters.order, filters.query, locale]);
  const all = useMemo(() => partial?.facetas || dynastyFacets(items), [items, partial]);
  const counts = useMemo(() => partial ? null : facetCounts(items, tests, dynastyValues), [items, tests, partial]);
  const untouched = !['query', 'century', 'region', 'history', 'letter'].some(key => filters[key]);
  const total = partial && untouched ? partial.total : found.length;
  const options = (key, values, label = value => value) => values.map(([value, n]) => [value, label(value), counts ? counts[key].get(String(value)) || 0 : n]);
  return <main className="public-main public-catalog">
    <CatalogHeader title={title} description={description} locale={locale}/>
    {loading && <ReadingSkeleton kind="catalog-list" list="entities" locale={locale}/>}
    {error && <div className="public-error">{tr('No se ha podido cargar este catálogo. Puedes seguir explorando el atlas.', 'This catalogue could not load. You can continue exploring the Atlas.')}</div>}
    {data && <>
      <CatalogTools locale={locale} label={tr('Buscar, ordenar y filtrar dinastías', 'Search, sort and filter dynasties')} query={filters.query} placeholder={tr('Buscar una casa o una persona…', 'Search a house or a person…')}
        order={filters.order} orders={[['destacadas', tr('Destacadas', 'Featured')], ['personas', tr('Más personas', 'Most people')], ['antiguas', tr('Más antiguas primero', 'Earliest first')], ['alfabetico', tr('Nombre, A–Z', 'Name, A–Z')]]}
        filters={[
          {key: 'century', label: tr('Siglo', 'Century'), value: filters.century, options: options('century', all.siglos, value => centuryLabel(value, locale))},
          {key: 'region', label: tr('Región', 'Region'), value: filters.region, options: options('region', all.regiones, value => en ? englishLabel(value) : value)},
          {key: 'history', label: tr('Historia', 'History'), value: filters.history, options: options('history', all.historia, () => tr('Con historia desarrollada', 'With a developed history'))},
          {key: 'letter', label: tr('Inicial', 'First letter'), value: filters.letter, options: options('letter', all.letras)},
        ]}
        view={view} viewReady={ready} onChange={update} onView={setView}
        status={<>{total} {total === 1 ? tr('dinastía', 'dynasty') : tr('dinastías', 'dynasties')}</>}/>
      <CatalogResults ready={ready} view={view}>{list => <div className={list ? 'catalog-rows' : 'catalog-houses'}>{found.slice(0, list && !ready ? FIRST_ROWS : limit).map(item => <Card key={item.slug} item={item} locale={locale} list={list}/>)}</div>}</CatalogResults>
      {!!found.length && <MoreCards shown={Math.min(limit, found.length)} total={total} onMore={more} locale={locale}/>}
      {!found.length && <EmptyCatalog onClear={() => update({query: '', century: '', region: '', history: '', letter: ''})} locale={locale}>{tr('Ninguna dinastía coincide con estos filtros.', 'No dynasties match these filters.')}</EmptyCatalog>}
      <p className="public-catalog-note public-arms-note">{tr('Escudos: autores, procedencia y licencias en', 'Arms: authors, sources and licences in')} <a href={en ? '/en/licences#escudos' : '/es/licencias#escudos'}>{tr('Licencias', 'Licences')}</a>.</p>
    </>}
  </main>;
}
