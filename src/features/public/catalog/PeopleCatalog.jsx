import {useMemo} from 'react';
import {Crown} from 'lucide-react';
import {SITE_NAME, SITE_NAME_EN} from '../../../app/siteConfig.js';
import {HOMONYM_YEARS} from '../../../data/homonyms.js';
import DynastyArms from '../../../components/DynastyArms.jsx';
import {armsOf} from '../../../components/armsOf.js';
import {useTables} from '../../../utils/useTables.js';
import ReadingSkeleton from '../../stories/ReadingSkeleton.jsx';
import {englishLabel} from '../../english/presentationLabels.js';
import {personFacets} from '../catalogPreview.js';
import {centuryLabel} from '../centuries.js';
import {PEOPLE_INDEX_PATHS} from '../peopleIndex.js';
import {personaDates, rutaEntidad, useJson, usePublicMeta} from '../publicShared.jsx';
import {personThumbnail} from '../personThumbnail.js';
import useCatalogParams from '../useCatalogParams.js';
import CatalogTools, {CatalogResults, FIRST_ROWS, CatalogHeader, MoreCards} from './CatalogTools.jsx';
import EmptyCatalog from './EmptyCatalog.jsx';
import {PEOPLE_ORDERS, orderPeople, peopleTests, peopleValues} from './peopleCatalog.js';
import {VIEW_PARAM, facetCounts, useCatalogReturn, useCatalogView, useCompleteItems, useOpenCards, useSignature} from './useCatalogList.js';

const STEP = 60;
const PARAMS = {
  query: {param: 'q', initial: ''},
  century: {param: 'siglo', initial: '', valid: value => /^\d{1,2}$/.test(value)},
  role: {param: 'papel', initial: ''},
  region: {param: 'region', initial: ''},
  letter: {param: 'letra', initial: '', valid: value => /^[A-Z]$/.test(value)},
  order: {param: 'orden', initial: 'destacadas', valid: value => PEOPLE_ORDERS.includes(value)},
  view: VIEW_PARAM,
};

function Card({person, locale, list, eager}) {
  useTables();
  const en = locale === 'en', image = personThumbnail(person.id), house = person.dynastyKey || person.dinastia;
  const position = [en ? person.role : person.titulo, person.dinastia !== 'Sin casa identificada' && person.dinastia].filter(Boolean);
  const life = [HOMONYM_YEARS[person.id], (Number.isFinite(person.nac) || Number.isFinite(person.muer)) && personaDates(person, locale)].filter(Boolean)[0];
  const spanish = en && person.path?.startsWith('/es/');
  return <a className={list ? 'catalog-row is-person' : 'catalog-person'} href={person.path || rutaEntidad('persona', person.slug)}>
    <span className={`catalog-portrait${image ? '' : ' is-empty'}`}>{image
      ? <img src={image.src} srcSet={image.srcSet} sizes={list ? '48px' : '(max-width: 600px) 46vw, 190px'} width={image.width} height={image.height} alt={`${en ? 'Portrait of' : 'Retrato de'} ${person.nombre}`} loading={eager ? undefined : 'lazy'} decoding="async" style={{objectPosition: image.position}}/>
      : armsOf(house)?.imagen ? <DynastyArms dinastia={house} size={list ? 22 : 64} locale={locale}/> : <Crown size={list ? 18 : 30} strokeWidth={1.2} aria-hidden="true"/>}</span>
    <span className="catalog-name"><strong>{person.nombre}</strong>{spanish && <small> · ES</small>}{list && person.sobrenombre && <em>{person.sobrenombre}</em>}</span>
    <span className="catalog-role">{position.join(' · ') || (en ? 'Historical profile' : 'Ficha histórica')}</span>
    {list && <span className="catalog-place">{person.region && person.region !== 'Otros' ? en ? englishLabel(person.region) : person.region : ''}</span>}
    <span className="catalog-dates">{life}</span>
  </a>;
}

export default function PeopleCatalog({locale = 'es', initialData = null, title: given}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const path = en ? '/en/people' : '/es/personas', title = given || tr('Personas', 'People');
  const description = tr('Busca por nombre, título, dinastía o territorio.', 'Search by name, title, dynasty or territory.');
  usePublicMeta({title: `${title} — ${en ? SITE_NAME_EN : SITE_NAME}`, description, path});
  const {data, loading, error} = useJson(en ? '/catalogos/people-en.json' : '/catalogos/personas.json', initialData);
  const {items, partial} = useCompleteItems(data);
  const saved = useCatalogReturn(path);
  const [filters, update, , ready] = useCatalogParams(PARAMS), [view, setView] = useCatalogView(filters, update);
  const [limit, more] = useOpenCards({path, step: STEP, signature: useSignature(filters), ready: ready && !partial && !loading, saved});
  const tests = useMemo(() => peopleTests(filters), [filters]);
  const found = useMemo(() => orderPeople(items.filter(item => Object.values(tests).every(test => test(item))), filters.order, filters.query, locale), [items, tests, filters.order, filters.query, locale]);
  const all = useMemo(() => partial?.facetas || personFacets(items), [items, partial]);
  const counts = useMemo(() => partial ? null : facetCounts(items, tests, peopleValues), [items, tests, partial]);
  const untouched = !['query', 'century', 'role', 'region', 'letter'].some(key => filters[key]);
  const total = partial && untouched ? partial.total : found.length;
  const count = (key, value, n) => counts ? counts[key].get(String(value)) || 0 : n;
  const options = (key, values, label = value => value) => values.map(([value, n]) => [value, label(value), count(key, value, n)]);
  return <main className="public-main public-catalog">
    <CatalogHeader title={title} description={description} locale={locale}/>
    {loading && <ReadingSkeleton kind="catalog-list" list="people" locale={locale}/>}
    {error && <div className="public-error">{tr('No se ha podido cargar este catálogo. Puedes seguir explorando el atlas.', 'This catalogue could not load. You can continue exploring the Atlas.')}</div>}
    {data && <>
      <CatalogTools locale={locale} label={tr('Buscar, ordenar y filtrar personas', 'Search, sort and filter people')} query={filters.query} placeholder={tr('Buscar personas…', 'Search people…')}
        order={filters.order} orders={[['destacadas', tr('Destacadas', 'Featured')], ['alfabetico', tr('Nombre, A–Z', 'Name, A–Z')], ['nacimiento', tr('Más antiguas primero', 'Earliest first')], ['recientes', tr('Más recientes primero', 'Latest first')]]}
        filters={[
          {key: 'century', label: tr('Siglo', 'Century'), value: filters.century, options: options('century', all.siglos, value => centuryLabel(value, locale))},
          {key: 'role', label: tr('Papel', 'Role'), value: filters.role, options: options('role', all.papeles, value => en ? englishLabel(value) : value)},
          {key: 'region', label: tr('Región', 'Region'), value: filters.region, options: options('region', all.regiones, value => value === 'Otros' ? tr('Sin territorio registrado', 'No recorded territory') : en ? englishLabel(value) : value)},
          {key: 'letter', label: tr('Inicial', 'First letter'), value: filters.letter, options: all.letras.map(letter => [letter, letter, counts ? count('letter', letter) : undefined])},
        ]}
        view={view} viewReady={ready} onChange={update} onView={setView}
        status={<>{total.toLocaleString(en ? 'en-GB' : 'es-ES')} {total === 1 ? tr('persona', 'person') : tr('personas', 'people')}</>}
        link={<a className="catalog-az" href={PEOPLE_INDEX_PATHS[en ? 'en' : 'es']}>{tr('Índice de la A a la Z', 'A–Z index')}</a>}/>
      <CatalogResults ready={ready} view={view}>{list => <div className={list ? 'catalog-rows' : 'catalog-people'}>{found.slice(0, list && !ready ? FIRST_ROWS : limit).map((person, index) => <Card key={person.id} person={person} locale={locale} list={list} eager={!list && index < 6}/>)}</div>}</CatalogResults>
      {!!found.length && <MoreCards shown={Math.min(limit, found.length)} total={total} onMore={more} locale={locale}/>}
      {!found.length && <EmptyCatalog onClear={() => update({query: '', century: '', role: '', region: '', letter: ''})} locale={locale}>{tr('Ninguna persona coincide con estos filtros. Prueba con otra grafía o quita algún filtro.', 'No people match these filters. Try another spelling or remove a filter.')}</EmptyCatalog>}
    </>}
  </main>;
}
