// The Spanish home page. HomeContent.jsx draws it in both languages.
import {usePublicMeta, PublicLayout} from './publicShared.jsx';
import {HOME_META} from './publicMeta.js';
import HOME_DATA from '../../generated/home.json';
import HomeContent from './HomeContent.jsx';
import '../../styles/theme.css';

export default function HomePage({onEnterAtlas, prerendered = false}) {
  usePublicMeta(HOME_META);
  return <PublicLayout pathname="/es" prerendered={prerendered}><HomeContent data={HOME_DATA} onEnterAtlas={onEnterAtlas}/></PublicLayout>;
}
