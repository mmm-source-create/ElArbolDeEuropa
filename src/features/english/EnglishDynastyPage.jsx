import {usePublicMeta} from '../public/publicShared.jsx';
import {entityMeta} from '../public/publicMeta.js';
import EnglishDynasty from './EnglishDynasty.jsx';
import EnglishLayout from './EnglishLayout.jsx';
import '../../styles/theme.css';

export default function EnglishDynastyPage({page}) {
  usePublicMeta(entityMeta('english', page.data, page.slug));
  return <EnglishLayout page={page}><EnglishDynasty data={page.data}/></EnglishLayout>;
}
