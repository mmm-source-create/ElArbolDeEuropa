import SourceList from '../../components/SourceList.jsx';
import './thumbnailLookup.js';
import TerritoryCatalog from './TerritoryCatalog.jsx';
import {englishLabel} from '../english/presentationLabels.js';
import {MAP_READING_GUIDE} from '../../content/mapReadingGuide.js';
import {SITE_NAME,SITE_NAME_EN} from '../../app/siteConfig.js';
import {SOURCE_SECTIONS} from '../../content/sources.js';
import React, {useState, useMemo, useEffect} from 'react';
import {Info, Landmark, Scale, Heart, ExternalLink, Users, Shield, BookOpen, Search, ArrowRight, ArrowLeft, GitBranch} from 'lucide-react';
import {usePublicMeta, PublicLayout, Breadcrumbs, useJson, PersonaMiniCard, rutaEntidad} from './publicShared.jsx';
export {PersonPage, PersonContent} from './PersonPage.jsx';
import ProjectSupport from '../../components/ProjectSupport.jsx';
import DynastyArms from '../../components/DynastyArms.jsx';
import DynastyCard from './DynastyCard.jsx';
import AckPeople from './AckPeople.jsx';
import Crowny from '../../components/crowny/Crowny.jsx';
import duda from '../../components/crowny/poses/duda.js';
import gracias from '../../components/crowny/poses/gracias.js';
import {CREDITOS_ESCUDOS, CREDITOS_HISTORICOS} from '../../content/dinastias/escudos.js';
import {textoBusquedaPersona, normalizarBusquedaPublica, slugPublico} from '../../domain/people/personLabels.js';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import StoryCatalog from '../stories/StoryCatalog.jsx';
import {STORY_PROGRESS_KEY} from '../stories/storyModel.js';
import {featuredOrder, personFacets} from './catalogPreview.js';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import SITE_META from '../../generated/siteMeta.json';
import {INFO_META} from './infoPages.js';
import '../../styles/theme.css';

const n = value => Number(value || 0).toLocaleString('es-ES');
const INFO_PAGES = {
  proyecto: {
    icon: Info,
    ...INFO_META.proyecto,
    sections: [
      // 7.19.0: a plain summary first, in the words people search with.
      { title: "En pocas palabras", paragraphs: [
        `El Árbol de Europa es un árbol genealógico interactivo y gratuito de la realeza y la nobleza europeas, unido a un mapa histórico de Europa. Reúne ${n(SITE_META.personCount)} personas, ${n(SITE_META.dynastyCount)} dinastías y casas nobles, ${n(SITE_META.territoryCount)} territorios y ${n(SITE_META.storyCount)} historias guiadas, sobre todo entre 1200 y 1800.`,
        "Se puede entrar por cinco índices: personas, dinastías, territorios, acontecimientos e historias. A ellos se suman el atlas interactivo y el mapa de Europa por años.",
        "Cada persona tiene su ficha con fechas, padres, cónyuges, hijos, títulos, reinados y las fuentes que los documentan. El atlas está en español y en inglés y no exige registrarse."
      ]},
      { title: "Para qué sirve", paragraphs: [
        "Para ver cómo estaban emparentados dos reyes, reinas, papas o nobles, y por qué caminos llegaba una herencia o una pretensión al trono.",
        "Para seguir una dinastía, como los Habsburgo, los Borbones, los Trastámara o los Valois, generación a generación, con sus ramas y matrimonios.",
        "Para saber quién gobernaba cada reino, ducado o ciudad de Europa en un año concreto, en el mapa político de esa fecha.",
        "Para estudiar o enseñar historia de Europa, preparar una clase o comprobar un dato genealógico con su fuente."
      ]},
      { title: "Qué intenta hacer", paragraphs: [
        "El Árbol de Europa es un proyecto interactivo de genealogía histórica que busca visualizar parentescos, dinastías, reinados y conexiones políticas de la Europa medieval y moderna en una misma red navegable.",
        "La aplicación combina genealogía, cronología y cartografía para que una misma persona pueda estudiarse dentro de su familia, su época y los territorios con los que estuvo vinculada."
      ]},
      { title: "Cómo leer la base", paragraphs: [
        "La ausencia de una relación o de un personaje no implica que históricamente no existiera: puede significar simplemente que todavía no se ha incorporado a la base.",
        "Se priorizan figuras que conectan ramas, ejercen gobierno, fundan una línea relevante o aportan una conexión históricamente útil para la red. Las correcciones documentadas tienen prioridad sobre la mera coherencia visual."
      ]},
      MAP_READING_GUIDE,
      { title: "Ámbito principal", paragraphs: [
        "El periodo principal de trabajo es 1200–1800. El proyecto está en desarrollo y la base continúa ampliándose, corrigiéndose y documentándose.",
        "Lo mantiene Manuel Muriel Cagigal, estudiante de Estudios Europeos con especialización en Relaciones Internacionales."
      ]},
    ],
  },
  fuentes: {
    icon: Landmark,
    ...INFO_META.fuentes,
    sections: SOURCE_SECTIONS,
  },
  licencias: {
    icon: Scale,
    ...INFO_META.licencias,
    sections: [
      { title: "Contenido original", paragraphs: [
        "Salvo indicación expresa en sentido contrario, el código, el diseño, los textos, los recorridos históricos y la estructura original de la base de datos de El Árbol de Europa se mantienen con todos los derechos reservados.",
        "Esta reserva de derechos no se aplica a materiales de terceros, que permanecen sujetos a sus respectivas licencias."
      ]},
      { title: "Cartografía de MapChart", paragraphs: [
        "La base cartográfica utilizada en el mapa procede de MapChart y ha sido modificada y adaptada para este proyecto.",
        "El material cartográfico correspondiente se publica bajo Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0). Esa licencia no se extiende automáticamente al resto del proyecto."
      ], links: [
        ["MapChart", "https://www.mapchart.net/"],
        ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"]
      ]},
      { id: "escudos", title: "Escudos: autores y licencias", paragraphs: [
        "Los dibujos proceden de Wikimedia Commons, de WappenWiki y de las aportaciones de Manuel Muriel Cagigal realizadas con Heraldicon. Cada imagen conserva su autoría, procedencia y licencia o autorización de uso. Las obras propias de Manuel Muriel Cagigal se utilizan con su autorización para el Atlas. Zrinski conserva la licencia CC BY-NC-SA 3.0 de WappenWiki. Las fichas describen las adaptaciones, como la retirada de coronas exteriores o la composición del león coronado de Nassau, y las imágenes para compartir incorporan sus créditos."
      ], links: CREDITOS_ESCUDOS.flatMap(c => [[`${c.dinastia} · ${c.autor} · ${c.licencia}`, c.fuente],...(c.fuentesAdicionales||[]).map(f=>[`${c.dinastia} · ${f.titulo} · ${f.autor} · ${f.licencia}`,f.fuente])]).concat(CREDITOS_HISTORICOS.map(c => [`${c.titulo.replace(/\.\w+$/, '')} · ${c.autor} · ${c.licencia}`, c.fuente]))},
    ],
  },
  agradecimientos: {
    icon: Heart,
    ...INFO_META.agradecimientos,
    sections: [
      { title: "Correcciones y aportaciones", paragraphs: [
        "El Árbol de Europa está preparado para acreditar a quienes detecten errores, aporten documentación o ayuden a mejorar la base. Las correcciones documentadas forman parte esencial del crecimiento del proyecto."
      ]},
      { title: "Lectores que han mejorado el atlas", paragraphs: ["Pulsa un nombre para ver su aportación."], people: [
        ["DecoGambit", "Pomerania Ulterior, fuera del Sacro Imperio (corregido en la 7.6.1)."],
        ["Lars", "Fuentes sobre Frisia, Ravensberg, el obispado de Münster y la guerra de Sucesión de Limburgo."]
      ]},
      { title: "Cartografía", paragraphs: [
        "La representación territorial utiliza como base cartográfica material de MapChart, adaptado para el proyecto bajo sus condiciones de atribución."
      ], links: [["MapChart", "https://www.mapchart.net/"]]},
      { title: "Mapas animados", paragraphs: [
        "Gracias a Chris, de Moving Polygons, que ha convertido los datos del Atlas en mapas animados de dinastías, como el de los Habsburgo entre 1273 y 1918, y los ha adaptado al estilo del Atlas para que puedan verse dentro de él. Al revisar esos mapas encontramos y completamos gobiernos que faltaban."
      ], links: [["Moving Polygons", "https://www.movingpolygons.com/"]]},
      { title: "Heráldica", paragraphs: [
        "Gracias a Heraldicon, la herramienta con la que Manuel Muriel Cagigal ha creado y aportado los escudos propios. La autoría y las condiciones de uso de cada dibujo se indican en sus créditos."
      ], links: [["Heraldicon", "https://heraldicon.org/"]]},
    ],
  },
};

export function InfoPage({ tipo }) {
  const page = INFO_PAGES[tipo] || INFO_PAGES.proyecto;
  const Icon = page.icon;
  usePublicMeta({ title: `${page.title} — ${SITE_NAME}`, description: page.description, path: `/es/${tipo}` });
  return (
    <PublicLayout>
      <main className="public-main public-info-page">
        <Breadcrumbs items={[{ label: "Inicio", href: "/es" }, { label: page.title }]} />
        <section className="public-page-title">
          {tipo === 'agradecimientos' ? <Crowny pose={gracias} size={150}/> : <div className="public-page-icon"><Icon size={22} /></div>}
          <span>{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </section>
        <div className="public-info-grid">
          {page.sections.map((section) => (
            <section className="public-info-card" key={section.title} id={section.id}>
              <h2>{section.title}</h2>
              {(section.paragraphs || []).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {!!section.people?.length && <AckPeople people={section.people} />}
              {!!section.links?.length && ((tipo === "fuentes") && section.links.length > 5 ? <SourceList links={section.links} title={section.title} locale="es"/> : <div className="public-info-links">{section.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noreferrer">{label} <ExternalLink size={11} /></a>)}</div>)}
            </section>
          ))}
          {tipo === 'proyecto' && <ProjectSupport />}
        </div>
      </main>
    </PublicLayout>
  );
}

const CATALOG_CONFIG = {
  personas: { title: "Personas", eyebrow: "Índice del atlas", description: "Busca por nombre, título, dinastía o territorio.", icon: Users },
  dinastias: { title: "Dinastías", eyebrow: "Casas y linajes", description: "Explora el origen de las casas, sus ramas, herencias y conexiones con las personas del Atlas.", icon: Shield },
  territorios: { title: "Territorios", eyebrow: "Coronas y espacios políticos", description: "Explora los territorios presentes en la base y las figuras que los conectan.", icon: Landmark },
  historias: { title: "Historias", eyebrow: "Recorridos guiados", description: "Historias construidas con las personas, mapas, biografías y cronología de la propia aplicación.", icon: BookOpen },
};

const ROMANOS = {10: "X", 11: "XI", 12: "XII", 13: "XIII", 14: "XIV", 15: "XV", 16: "XVI", 17: "XVII", 18: "XVIII", 19: "XIX"};

function textoCatalogoItem(item, tipo) {
  if (tipo === "personas") return textoBusquedaPersona(item);
  return [item.nombre, ...(item.aliases||[]), ...(item.miembros || []).map((p) => p.nombre)].filter(Boolean).join(" ");
}

export function CatalogPage(props) {
  return props.tipo==='territorios'?<TerritoryCatalog {...props}/>:<GeneralCatalogPage {...props}/>;
}

function GeneralCatalogPage({ tipo, locale='es', initialData=null, embedded=false, catalogTitle=null }) {
  const en=locale==='en', tr=(es,english)=>en?english:es;
  const catalogNames={personas:'People',dinastias:'Dynasties',territorios:'Territories',historias:'Stories'};
  const Wrapper=embedded?React.Fragment:PublicLayout;
  const originalConfig = CATALOG_CONFIG[tipo] || CATALOG_CONFIG.personas;
  const config = en ? {...originalConfig,title:catalogTitle||catalogNames[tipo],eyebrow:{personas:'Atlas index',dinastias:'Houses and lineages',territorios:'Crowns and political territories',historias:'Guided stories'}[tipo],description:{personas:'Search by name, title, dynasty or territory.',dinastias:'Explore the origins, branches, inheritances and connections of the houses in the Atlas.',territorios:'Explore the territories in the database and the people who connect them.',historias:'Stories built from the people, maps, biographies and chronology of the Atlas.'}[tipo]} : originalConfig;
  const Icon = config.icon;
  const { data: initial, loading, error } = useJson(`/catalogos/${tipo}.json`, initialData);
  // 6.1.0: a static page carries the first items; the complete list follows.
  const preview = initial?.partial || null;
  const [complete, setComplete] = useState(null);
  useEffect(() => {
    if (!preview?.full) return;
    let cancelled = false;
    loadJsonAsset(preview.full).then(full => { if (!cancelled && Array.isArray(full?.items)) setComplete(full.items); }).catch(() => {});
    return () => { cancelled = true; };
  }, [preview?.full]);
  const partial = preview && !complete ? preview : null;
  const data = complete ? {...initial, items: complete} : initial;
  const [query, setQuery] = useState("");
  useEffect(() => {setQuery(new URLSearchParams(window.location.search).get("q") || "");}, [tipo]);
  const [soloHistoria, setSoloHistoria] = useState(false);
  // V5.23 · Personas: orden por relevancia o alfabético, filtros y paginación.
  const [orden, setOrden] = useState("destacadas");
  const [filtrosPersona, setFiltrosPersona] = useState({siglo: null, papel: null, region: null, letra: null});
  // Las tarjetas de dinastía son más altas: se muestran de 36 en 36.
  const paso = tipo === "dinastias" ? 36 : 120;
  const [limite, setLimite] = useState(paso);
  const items = Array.isArray(data?.items) ? data.items : [];
  const filtrados = useMemo(() => {
    const q = normalizarBusquedaPublica(query);
    const lista = items.filter(item => (!soloHistoria || tipo !== "dinastias" || item.editorial) && (!q || normalizarBusquedaPublica(textoCatalogoItem(item, tipo)).includes(q)));
    if (tipo !== "personas") return lista;
    const {siglo, papel, region, letra} = filtrosPersona;
    const inicial = item => normalizarBusquedaPublica(item.nombre).charAt(0).toUpperCase();
    const elegidos = lista.filter(item => (siglo === null || (siglo === "sin" ? item.siglo == null : item.siglo === siglo))
      && (!papel || item.papel === papel) && (!region || item.region === region) && (!letra || inicial(item) === letra));
    return orden === "destacadas" && !q ? featuredOrder(elegidos, locale) : elegidos.slice().sort((a,b)=>a.nombre.localeCompare(b.nombre,locale));
  }, [items, query, tipo, soloHistoria, filtrosPersona, orden, locale]);
  useEffect(() => { setLimite(paso); }, [query, filtrosPersona, orden, soloHistoria, paso]);
  const visibles = tipo === "personas" || tipo === "dinastias" ? filtrados.slice(0, limite) : filtrados;
  const facetas = useMemo(() => tipo !== "personas" ? null : partial?.facetas || personFacets(items), [items, tipo, partial]);
  // Progreso de lectura guardado en este navegador (solo se lee tras montar).
  const [progresoHistorias, setProgresoHistorias] = useState({});
  useEffect(() => {
    if (tipo !== "historias") return;
    try { setProgresoHistorias(JSON.parse(window.localStorage.getItem(STORY_PROGRESS_KEY)) || {}); } catch { setProgresoHistorias({}); }
  }, [tipo]);
  const alternarFiltro = (clave, valor) => setFiltrosPersona(actual => ({...actual, [clave]: actual[clave] === valor ? null : valor}));
  const filtrosActivos = Object.values(filtrosPersona).filter(v => v !== null).length;
  // While only the first items are loaded, the counts are those of the whole catalogue.
  const cuenta = partial && !query.trim() && !filtrosActivos && !soloHistoria ? partial.total : filtrados.length;
  const verMas = visibles.length < cuenta && <button type="button" className="public-secondary people-more" onClick={() => setLimite(n => n + paso)}>{tr("Ver más","Show more")} ({cuenta - visibles.length} {tr("restantes","remaining")})</button>;
  usePublicMeta({
    title: `${config.title} — ${en?SITE_NAME_EN:SITE_NAME}`,
    description: config.description,
    path: en ? `/en/${{personas:"people",dinastias:"dynasties",territorios:"territories",historias:"stories"}[tipo]}` : `/es/${tipo}`,
  });

  return (
    <Wrapper {...(embedded?{}:{pathname:`/es/${tipo}`,prerendered:Boolean(initialData)})}>
      <main className="public-main public-catalog">
        <Breadcrumbs locale={locale} items={[{ label: tr("Inicio","Home"), href: en?"/en":"/es" }, { label: config.title }]} />
        <section className="public-page-title">
          <div className="public-page-icon"><Icon size={22} /></div><span>{config.eyebrow}</span><h1>{config.title}</h1><p>{config.description}</p>
        </section>
        {tipo !== "historias" && <label className="public-search"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`${tr("Buscar en","Search")} ${config.title.toLowerCase()}…`} aria-label={`${tr("Buscar en","Search")} ${config.title.toLowerCase()}`} /><span>{filtrados.length}</span></label>}

        {tipo === "dinastias" && <div className="dynasty-editorial-filter people-facet"><div><button type="button" aria-pressed={soloHistoria} onClick={()=>setSoloHistoria(value=>!value)}>{tr('Mostrar solo casas con historia desarrollada','Show only houses with a developed history')}</button></div></div>}
        {loading && <ReadingSkeleton kind="catalog-list" list={tipo === "personas" ? "people" : tipo === "historias" ? "stories" : "entities"}/>}
        {error && <div className="public-error">{tr('No se ha podido cargar este catálogo. Puedes seguir explorando el atlas.','This catalogue could not load. You can continue exploring the Atlas.')}</div>}

        {!loading && !error && tipo === "personas" && facetas && (
          <section className="people-facets" aria-label={tr('Ordenar y filtrar personas','Sort and filter people')}>
            <div className="people-facets-head">
              <div className="people-order" role="group" aria-label={tr("Orden","Order")}>
                {[["destacadas", tr("Destacadas","Featured")], ["alfabetico", "A–Z"]].map(([valor, etiqueta]) => <button key={valor} type="button" aria-pressed={orden === valor} onClick={() => { setOrden(valor); if (valor === "destacadas") setFiltrosPersona(a => ({...a, letra: null})); }}>{etiqueta}</button>)}
              </div>
              {filtrosActivos > 0 && <button type="button" className="people-facets-clear" onClick={() => setFiltrosPersona({siglo: null, papel: null, region: null, letra: null})}>{tr("Quitar filtros","Clear filters")} ({filtrosActivos})</button>}
            </div>
            {orden === "alfabetico" && <nav className="people-alphabet" aria-label={tr('Índice alfabético','Alphabetical index')}>{facetas.letras.map(letra => <button key={letra} type="button" aria-pressed={filtrosPersona.letra === letra} onClick={() => alternarFiltro("letra", letra)}>{letra}</button>)}</nav>}
            <div className="people-facet"><span>{tr("Siglo","Century")}</span><div>{facetas.siglos.map(([siglo, n]) => <button key={siglo} type="button" aria-pressed={filtrosPersona.siglo === siglo} onClick={() => alternarFiltro("siglo", siglo)}>{en?"c.":"s."} {ROMANOS[siglo] || siglo}<small>{n}</small></button>)}</div></div>
            <div className="people-facet"><span>{tr("Papel","Role")}</span><div>{facetas.papeles.map(([papel, n]) => <button key={papel} type="button" aria-pressed={filtrosPersona.papel === papel} onClick={() => alternarFiltro("papel", papel)}>{en?englishLabel(papel):papel}<small>{n}</small></button>)}</div></div>
            <div className="people-facet"><span>{tr("Región","Region")}</span><div>{facetas.regiones.map(([region, n]) => <button key={region} type="button" aria-pressed={filtrosPersona.region === region} onClick={() => alternarFiltro("region", region)}>{region === "Otros" ? tr("Sin territorio registrado","No recorded territory") : en?englishLabel(region):region}<small>{n}</small></button>)}</div></div>
          </section>
        )}
        {!loading && !error && tipo === "personas" && (
          <>
            <div className="public-catalog-note">{cuenta} {cuenta === 1 ? tr("persona","person") : tr("personas","people")}{orden === "destacadas" && !query.trim() ? tr(" · las más relevantes primero: con retrato, biografía extensa y gobiernos registrados"," · most relevant first: portraits, extended biographies and recorded governments") : ""}</div>
            <p className="public-catalog-note"><a href={en?"/en/people/a-z":"/es/personas/indice"}>{tr("Ver todas las personas en el índice de la A a la Z","See everyone in the A–Z index")}</a></p>
            <div className="public-person-list">{visibles.map((persona) => <PersonaMiniCard key={persona.id} persona={persona} compact locale={locale}/>)}</div>
            {verMas}
            {!filtrados.length && <p className="public-muted crowny-empty"><Crowny pose={duda} size={112}/><span>{tr("Ninguna persona coincide con estos filtros. Prueba con otra grafía o quita algún filtro.","No people match these filters. Try another spelling or remove a filter.")}</span></p>}
          </>
        )}

        {!loading && !error && (tipo === "dinastias" || tipo === "territorios") && (
          <div className="public-entity-grid">
            {visibles.map((item) => tipo === 'dinastias' ? <DynastyCard key={item.slug} item={item} locale={locale}/> : (
              <article key={item.slug} className="public-entity-card">
                <div className="public-entity-card-head"><div className="public-entity-heading">{tipo === "dinastias" && <DynastyArms dinastia={item.key||item.nombre} size={30} locale={locale}/>}<div><span>{tipo === "dinastias" ? (item.editorial ? tr("Historia de la dinastía","History of the house") : tr("Dinastía","Dynasty")) : tr("Territorio","Territory")}</span><h2>{item.nombre}</h2></div></div><strong aria-label={`${item.total} ${tr("personas","people")}`}>{item.total}<small aria-hidden="true">{item.total === 1 ? tr("persona","person") : tr("personas","people")}</small></strong></div>
                {tipo === "dinastias" && item.resumen && <p className="public-muted public-dynasty-summary">{item.resumen}</p>}
                {!!item.miembros?.length && <div className="public-entity-members">{item.miembros.map((p) => <a key={p.id} href={p.path || rutaEntidad("persona", p.slug)}>{p.nombre}</a>)}</div>}
                <a className="public-entity-action" href={item.path || rutaEntidad(tipo === "dinastias" ? "dinastia" : "territorio", item.slug)}>{tr("Ver ficha","Read the record")} <ArrowRight size={13} /></a>
              </article>
            ))}
          </div>
        )}
        {!loading && !error && tipo === "dinastias" && verMas}
        {!loading && !error && tipo === "dinastias" && <p className="public-catalog-note public-arms-note">{tr("Escudos: autores, procedencia y licencias en","Arms: authors, sources and licences in")} <a href={en?"/en/licences#escudos":"/es/licencias#escudos"}>{tr("Licencias","Licences")}</a>.</p>}

        {!loading && !error && tipo === "historias" && <StoryCatalog items={items} progress={progresoHistorias} locale={locale}/>}
      </main>
    </Wrapper>
  );
}


