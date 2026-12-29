import {usePublicMeta} from '../public/publicShared.jsx';
import {entityMeta} from '../public/publicMeta.js';
import {PersonContent} from '../public/PersonPage.jsx';
import EnglishLayout from './EnglishLayout.jsx';

export default function EnglishPersonPage({page}) {
  usePublicMeta(entityMeta('english', page.data, page.slug));
  return <EnglishLayout page={page}><PersonContent persona={page.data} locale="en" path={page.data.path}/></EnglishLayout>;
}
