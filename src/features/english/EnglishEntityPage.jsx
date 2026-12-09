import EnglishEntity from './EnglishEntity.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {usePublicMeta} from '../public/publicShared.jsx';
import {entityMeta} from '../public/publicMeta.js';

export function EnglishEntityLayout({data, prerendered}) {
  return <div className="public-site">
    <SiteHeader locale="en" pathname={data.path} prerendered={prerendered}/>
    <EnglishEntity data={data}/>
    <SiteFooter locale="en"/>
  </div>;
}

export default function EnglishEntityPage({page}) {
  usePublicMeta(entityMeta('english', page.data, page.slug));
  return <EnglishEntityLayout data={page.data} prerendered/>;
}
