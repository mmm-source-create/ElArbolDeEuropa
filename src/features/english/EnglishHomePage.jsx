import {usePublicMeta} from '../public/publicShared.jsx';
import {entityMeta} from '../public/publicMeta.js';
import HomeContent from '../public/HomeContent.jsx';
import EnglishLayout from './EnglishLayout.jsx';
import '../../styles/theme.css';

export default function EnglishHomePage({page}) {
  usePublicMeta(entityMeta('english', page.data, page.slug));
  return <EnglishLayout page={page}><HomeContent data={page.data} locale="en"/></EnglishLayout>;
}
