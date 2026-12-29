import {usePublicMeta} from '../public/publicShared.jsx';
import {entityMeta} from '../public/publicMeta.js';
import EnglishTerritory from './EnglishTerritory.jsx';
import EnglishLayout from './EnglishLayout.jsx';
import '../../styles/theme.css';

export default function EnglishTerritoryPage({page}) {
  usePublicMeta(entityMeta('english', page.data, page.slug));
  return <EnglishLayout page={page}><EnglishTerritory data={page.data}/></EnglishLayout>;
}
