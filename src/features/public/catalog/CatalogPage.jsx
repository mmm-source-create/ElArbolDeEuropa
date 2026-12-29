// The page around an index (people, dynasties, territories, stories), the same for both languages.
// Each index has a module of its own, so its page does not download the others.
import {usePublicMeta, PublicLayout} from '../publicShared.jsx';
import {entityMeta} from '../publicMeta.js';
import EnglishLayout from '../../english/EnglishLayout.jsx';
import '../../../styles/theme.css';

const LISTS = {personas: 'people', dinastias: 'dynasties', territorios: 'territories', historias: 'stories'};

function EnglishCatalogPage({Index, tipo, page}) {
  const {data} = page;
  usePublicMeta(entityMeta('english', data, page.slug));
  const initialData = {items: data[LISTS[tipo]] || [], ...(data.partial && {partial: data.partial}), ...(data.directory && {directory: data.directory}), ...(data.territoryFacets && {territoryFacets: data.territoryFacets})};
  return <EnglishLayout page={page}><Index locale="en" initialData={initialData} title={data.nombre}/></EnglishLayout>;
}

export default function catalogPage(Index, tipo) {
  return function CatalogPage({page = null}) {
    if (page?.kind === 'english') return <EnglishCatalogPage Index={Index} tipo={tipo} page={page}/>;
    return <PublicLayout pathname={`/es/${tipo}`} prerendered={Boolean(page)}><Index locale="es" initialData={page?.data || null}/></PublicLayout>;
  };
}
