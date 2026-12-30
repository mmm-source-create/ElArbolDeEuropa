// About, methodology, licences and acknowledgements.
import Breadcrumbs from '../../components/Breadcrumbs.jsx';
import SourceList from '../../components/SourceList.jsx';
import ProjectSupport from '../../components/ProjectSupport.jsx';
import Crowny from '../../components/crowny/Crowny.jsx';
import gracias from '../../components/crowny/poses/gracias.js';
import {usePublicMeta} from '../public/publicShared.jsx';
import {entityMeta} from '../public/publicMeta.js';
import AckPeople from '../public/AckPeople.jsx';
import EnglishLayout from './EnglishLayout.jsx';
import '../public/infoPage.css';
import '../../styles/theme.css';

function PageTitle({ data }) {
  return <><Breadcrumbs locale="en" items={[{label:'Home',href:'/en'},{label:data.nombre}]}/><section className="public-page-title">{data.type==='acknowledgements'&&<Crowny pose={gracias} size={150}/>}<h1>{data.nombre}</h1><p>{data.description}</p></section></>;
}
export default function EnglishInfoPage({page}) {
  const {data} = page;
  usePublicMeta(entityMeta('english', data, page.slug));
  return <EnglishLayout page={page}><main className="public-main public-info-page"><PageTitle data={data}/><div className="public-info-grid">{data.sections.map(section => <section className="public-info-card" key={section.title} id={section.id}><h2>{section.title}</h2>{section.paragraphs?.map(text=><p key={text}>{text}</p>)}{!!section.people?.length&&<AckPeople people={section.people} locale="en"/>}{!!section.links?.length&&(section.links.length > 5 ? <SourceList links={section.links} title={section.title} locale="en" credits={section.id==='escudos'}/> : <div className="public-info-links">{section.links.map(([label,href])=>href.startsWith('/')?<a key={href} href={href}>{label}</a>:<a key={`${href}-${label}`} href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}</div>)}</section>)}{data.type==='about' && <ProjectSupport locale="en" />}</div><p className="english-catalog-note"><a href="/en?atlas=1&continuar=1">Explore the Atlas</a></p></main></EnglishLayout>;
}
