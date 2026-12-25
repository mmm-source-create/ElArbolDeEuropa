import SourceList from '../../components/SourceList.jsx';
import './thumbnailLookup.js';
import PeopleCatalog from './catalog/PeopleCatalog.jsx';
import DynastyCatalog from './catalog/DynastyCatalog.jsx';
import TerritoryCatalog from './TerritoryCatalog.jsx';
import {MAP_READING_GUIDE} from '../../content/mapReadingGuide.js';
import {SITE_NAME,SITE_NAME_EN} from '../../app/siteConfig.js';
import {SOURCE_SECTIONS} from '../../content/sources.js';
import {useState, useEffect} from 'react';
import {Info, Landmark, Scale, Heart, ExternalLink, BookOpen} from 'lucide-react';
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

const INDEXES = {personas: PeopleCatalog, dinastias: DynastyCatalog, territorios: TerritoryCatalog, historias: StoriesPage};

export function CatalogPage({tipo, locale = 'es', initialData = null, embedded = false, catalogTitle = null}) {
  const Index = INDEXES[tipo] || PeopleCatalog;
  const page = <Index locale={locale} initialData={initialData} title={catalogTitle}/>;
  return embedded ? page : <PublicLayout pathname={`/es/${tipo}`} prerendered={Boolean(initialData)}>{page}</PublicLayout>;
}

function StoriesPage({locale, initialData, title: given}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const title = given || tr('Historias', 'Stories');
  const description = tr('Historias construidas con las personas, mapas, biografías y cronología de la propia aplicación.', 'Stories built from the people, maps, biographies and chronology of the Atlas.');
  const {data, loading, error} = useJson('/catalogos/historias.json', initialData);
  // Progreso de lectura guardado en este navegador (solo se lee tras montar).
  const [progress, setProgress] = useState({});
  useEffect(() => { try { setProgress(JSON.parse(window.localStorage.getItem(STORY_PROGRESS_KEY)) || {}); } catch { setProgress({}); } }, []);
  usePublicMeta({title: `${title} — ${en ? SITE_NAME_EN : SITE_NAME}`, description, path: en ? '/en/stories' : '/es/historias'});
  return <main className="public-main public-catalog">
    <Breadcrumbs locale={locale} items={[{label: tr('Inicio', 'Home'), href: en ? '/en' : '/es'}, {label: title}]}/>
    <section className="public-page-title"><div className="public-page-icon"><BookOpen size={22}/></div><span>{tr('Recorridos guiados', 'Guided stories')}</span><h1>{title}</h1><p>{description}</p></section>
    {loading && <ReadingSkeleton kind="catalog-list" list="stories"/>}
    {error && <div className="public-error">{tr('No se ha podido cargar este catálogo. Puedes seguir explorando el atlas.', 'This catalogue could not load. You can continue exploring the Atlas.')}</div>}
    {data && <StoryCatalog items={data.items || []} progress={progress} locale={locale}/>}
  </main>;
}
