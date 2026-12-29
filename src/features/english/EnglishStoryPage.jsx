import {usePublicMeta} from '../public/publicShared.jsx';
import {entityMeta} from '../public/publicMeta.js';
import {StoryReader} from '../stories/StoryPage.jsx';

export default function EnglishStoryPage({page}) {
  usePublicMeta(entityMeta('english', page.data, page.slug));
  return <StoryReader key={page.data.path} data={page.data} locale="en" prerendered={page.prerendered !== false}/>;
}
