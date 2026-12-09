import EnglishPage from '../english/EnglishPage.jsx';
import EnglishEntityPage from '../english/EnglishEntityPage.jsx';
import StoryPage from '../stories/StoryPage.jsx';
import {PersonPage} from './PublicSite.jsx';
import DynastyPage from './DynastyPage.jsx';
import {TerritoryPage} from './TerritoryPage.jsx';
import CatalogStaticPage from './CatalogStaticPage.jsx';
import '../../styles/theme.css';

// Mismo árbol React, mismos datos y mismas condiciones iniciales en Node y cliente.
// Los componentes se cargan antes de hidratar: ningún Suspense sustituye la ficha.
export default function StaticPublicPage({page}) {
 if(page.kind==='english') {
  if(page.data.type==='dynasty'||page.data.type==='territory')return <EnglishEntityPage page={page}/>;
  return <EnglishPage page={page}/>;
 }
 if(page.kind==='catalogo')return <CatalogStaticPage page={page}/>;
 const props={slug:page.slug,initialData:page.data};
 if(page.kind==='historia')return <StoryPage {...props} chapter={page.chapter}/>;
 if(page.kind==='persona')return <PersonPage {...props} onExplore={()=>window.location.assign(`${page.path}?atlas=1`)}/>;
 if(page.kind==='dinastia')return <DynastyPage {...props}/>;
 if(page.kind==='territorio')return <TerritoryPage {...props}/>;
 throw new Error(`Ficha estática no soportada: ${page.kind}`);
}
