import {STORY_COLLECTIONS,storyCollections} from './storyThemes.js';
import './storyCover.css';
// Each collection keeps here the colour it gives to its stories.
export default function StoryCollectionTags({story,locale='es'}) {
 const ids=story.colecciones || storyCollections(story.id),collections=STORY_COLLECTIONS.filter(c=>ids.includes(c.id));
 return collections.length ? <div className="story-collection-tags" aria-label={locale==='en'?'Collections':'Colecciones'}>{collections.map(c=><span key={c.id} data-tono={c.tono}>{locale==='en'?c.en:c.es}</span>)}</div> : null;
}
