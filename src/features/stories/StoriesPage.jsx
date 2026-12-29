// The index of stories, in both languages.
import {useEffect, useState} from 'react';
import {SITE_NAME, SITE_NAME_EN} from '../../app/siteConfig.js';
import {CatalogHeader} from '../public/catalog/CatalogTools.jsx';
import {useJson, usePublicMeta} from '../public/publicShared.jsx';
import ReadingSkeleton from './ReadingSkeleton.jsx';
import StoryCatalog from './StoryCatalog.jsx';
import {STORY_PROGRESS_KEY} from './storyModel.js';

export default function StoriesPage({locale = 'es', initialData, title: given}) {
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
