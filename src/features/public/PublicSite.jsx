import SourceList from '../../components/SourceList.jsx';
import './thumbnailLookup.js';
import './infoPage.css';
import {CatalogHeader} from './catalog/CatalogTools.jsx';
import PeopleCatalog from './catalog/PeopleCatalog.jsx';
import DynastyCatalog from './catalog/DynastyCatalog.jsx';
import TerritoryCatalog from './TerritoryCatalog.jsx';
import {MAP_READING_GUIDE} from '../../content/mapReadingGuide.js';
import {SITE_NAME,SITE_NAME_EN} from '../../app/siteConfig.js';
import {SOURCE_SECTIONS} from '../../content/sources.js';
import {useState, useEffect} from 'react';
import {ExternalLink, BookOpen} from 'lucide-react';
import {usePublicMeta, PublicLayout, Breadcrumbs, useJson} from './publicShared.jsx';
export {PersonPage, PersonContent} from './PersonPage.jsx';
import ProjectSupport from '../../components/ProjectSupport.jsx';
import AckPeople from './AckPeople.jsx';
import Crowny from '../../components/crowny/Crowny.jsx';
import gracias from '../../components/crowny/poses/gracias.js';
import {CREDITOS_ESCUDOS, CREDITOS_HISTORICOS} from '../../content/dinastias/escudos.js';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import StoryCatalog from '../stories/StoryCatalog.jsx';
import {STORY_PROGRESS_KEY} from '../stories/storyModel.js';
import SITE_META from '../../generated/siteMeta.json';
import {INFO_META} from './infoPages.js';
import '../../styles/theme.css';

const n = value => Number(value || 0).toLocaleString('es-ES');
const INFO_PAGES = {
  proyecto: {
    ...INFO_META.proyecto,
    sections: [
      // 7.19.0: a plain summary first, in the words people search with.
      { title: "En pocas palabras", paragraphs: [
        `El Árbol de Europa es un árbol genealógico interactivo y gratuito de la realeza y la nobleza europeas, unido a un mapa histórico de Europa. Reúne ${n(SITE_META.personCount)} personas, ${n(SITE_META.dynastyCount)} dinastías, ${n(SITE_META.territoryCount)} territorios y ${n(SITE_META.storyCount)} historias guiadas, sobre todo entre 1200 y 1800.`,
        "Cada persona tiene su ficha con fechas, familia, títulos, reinados y fuentes. Está en español y en inglés y no exige registrarse."
      ]},
      { title: "Para qué sirve", paragraphs: [
        "Ver cómo estaban emparentados dos reyes, reinas, papas o nobles.",
        "Seguir una dinastía, como los Habsburgo, los Borbones o los Trastámara, generación a generación.",
        "Saber quién gobernaba cada reino, ducado o ciudad de Europa en un año concreto.",
        "Preparar una clase o comprobar un dato genealógico con su fuente."
      ]},
      { title: "Cómo leer la base", paragraphs: [
        "Si falta una persona o un parentesco, puede que todavía no se haya incorporado: no significa que no existiera. Tienen prioridad quienes gobernaron, fundaron una línea o unen varias ramas."
      ]},
      { title: "Ámbito principal", paragraphs: [
        "El periodo principal es 1200–1800. La base sigue ampliándose y corrigiéndose.",
        "Lo mantiene Manuel Muriel Cagigal, estudiante de Estudios Europeos con especialización en Relaciones Internacionales."
      ]},
      MAP_READING_GUIDE,
    ],
  },
  fuentes: {
    ...INFO_META.fuentes,
    sections: SOURCE_SECTIONS,
  },
  licencias: {
    ...INFO_META.licencias,
    sections: [
      { title: "Contenido original", paragraphs: [
        "Salvo indicación expresa, el código, el diseño, los textos, los recorridos históricos y la estructura original de la base de datos tienen todos los derechos reservados. Los materiales de terceros conservan sus propias licencias."
      ]},
      { title: "Cartografía de MapChart", paragraphs: [
        "La base cartográfica procede de MapChart y se ha modificado para este proyecto. Ese material se publica bajo Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0), una licencia que no se extiende al resto del proyecto."
      ], links: [
        ["MapChart", "https://www.mapchart.net/"],
        ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"]
      ]},
      { id: "escudos", title: "Escudos: autores y licencias", paragraphs: [
        "Los dibujos proceden de Wikimedia Commons, de WappenWiki y de Manuel Muriel Cagigal, que ha creado los suyos con Heraldicon y autoriza su uso en el Atlas. Cada uno conserva su autoría y su licencia; el de Zrinski, la CC BY-NC-SA 3.0 de WappenWiki. Las adaptaciones, como la retirada de coronas exteriores, se describen en cada ficha."
      ], links: CREDITOS_ESCUDOS.flatMap(c => [[`${c.dinastia} · ${c.autor} · ${c.licencia}`, c.fuente],...(c.fuentesAdicionales||[]).map(f=>[`${c.dinastia} · ${f.titulo} · ${f.autor} · ${f.licencia}`,f.fuente])]).concat(CREDITOS_HISTORICOS.map(c => [`${c.titulo.replace(/\.\w+$/, '')} · ${c.autor} · ${c.licencia}`, c.fuente]))},
    ],
  },
  agradecimientos: {
    ...INFO_META.agradecimientos,
    sections: [
      { title: "Correcciones y aportaciones", paragraphs: [
        "Quien detecta un error o aporta documentación figura en esta página."
      ]},
      { title: "Lectores que han mejorado el atlas", paragraphs: ["Pulsa un nombre para ver su aportación."], people: [
        ["DecoGambit", "Pomerania Ulterior, fuera del Sacro Imperio (corregido en la 7.6.1)."],
        ["Lars", "Fuentes sobre Frisia, Ravensberg, el obispado de Münster y la guerra de Sucesión de Limburgo."]
      ]},
      { title: "Cartografía", paragraphs: [
        "El mapa utiliza como base material de MapChart, adaptado para el proyecto."
      ], links: [["MapChart", "https://www.mapchart.net/"]]},
      { title: "Mapas animados", paragraphs: [
        "Gracias a Chris, de Moving Polygons, que ha convertido los datos del Atlas en mapas animados de dinastías, como el de los Habsburgo entre 1273 y 1918. Su trabajo también ayudó a encontrar gobiernos que faltaban."
      ], links: [["Moving Polygons", "https://www.movingpolygons.com/"]]},
      { title: "Heráldica", paragraphs: [
        "Gracias a Heraldicon, la herramienta con la que Manuel Muriel Cagigal ha creado los escudos propios."
      ], links: [["Heraldicon", "https://heraldicon.org/"]]},
    ],
  },
};

export function InfoPage({ tipo }) {
  const page = INFO_PAGES[tipo] || INFO_PAGES.proyecto;
  usePublicMeta({ title: `${page.title} — ${SITE_NAME}`, description: page.description, path: `/es/${tipo}` });
  return (
    <PublicLayout>
      <main className="public-main public-info-page">
        <Breadcrumbs items={[{ label: "Inicio", href: "/es" }, { label: page.title }]} />
        <section className="public-page-title">
          {tipo === 'agradecimientos' && <Crowny pose={gracias} size={150}/>}
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </section>
        <div className="public-info-grid">
          {page.sections.map((section) => (
            <section className="public-info-card" key={section.title} id={section.id}>
              <h2>{section.title}</h2>
              {(section.paragraphs || []).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {!!section.people?.length && <AckPeople people={section.people} />}
              {!!section.links?.length && (section.links.length > 5 ? <SourceList links={section.links} title={section.title} locale="es" credits={section.id === "escudos"}/> : <div className="public-info-links">{section.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noreferrer">{label} <ExternalLink size={11} /></a>)}</div>)}
            </section>
          ))}
          {tipo === 'proyecto' && <ProjectSupport />}
        </div>
      </main>
    </PublicLayout>
  );
}

const INDEXES = {personas: PeopleCatalog, dinastias: DynastyCatalog, territorios: TerritoryCatalog, historias: StoriesPage};

export function CatalogPage({tipo, locale = 'es', initialData = null, embedded = false, catalogTitle = null}) {
  const Index = INDEXES[tipo] || PeopleCatalog;
  const page = <Index locale={locale} initialData={initialData} title={catalogTitle}/>;
  return embedded ? page : <PublicLayout pathname={`/es/${tipo}`} prerendered={Boolean(initialData)}>{page}</PublicLayout>;
}

function StoriesPage({locale, initialData, title: given}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const title = given || tr('Historias', 'Stories');
  const description = tr('Recorridos por capítulos, con las personas, los mapas y las fechas del Atlas.', 'Stories in chapters, with the people, the maps and the dates of the Atlas.');
  const {data, loading, error} = useJson('/catalogos/historias.json', initialData);
  // Progreso de lectura guardado en este navegador (solo se lee tras montar).
  const [progress, setProgress] = useState({});
  useEffect(() => { try { setProgress(JSON.parse(window.localStorage.getItem(STORY_PROGRESS_KEY)) || {}); } catch { setProgress({}); } }, []);
  usePublicMeta({title: `${title} — ${en ? SITE_NAME_EN : SITE_NAME}`, description, path: en ? '/en/stories' : '/es/historias'});
  return <main className="public-main public-catalog">
    <CatalogHeader title={title} description={description} locale={locale} search={tr('Buscar una historia', 'Search the stories')}/>
    {loading && <ReadingSkeleton kind="catalog-list" list="stories" locale={locale}/>}
    {error && <div className="public-error">{tr('No se ha podido cargar este catálogo. Puedes seguir explorando el atlas.', 'This catalogue could not load. You can continue exploring the Atlas.')}</div>}
    {data && <StoryCatalog items={data.items || []} progress={progress} locale={locale}/>}
  </main>;
}
