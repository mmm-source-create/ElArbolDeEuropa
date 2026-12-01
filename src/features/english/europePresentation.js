import stories from '../../generated/europeStoryLabels.json' with {type:'json'};
import {englishLabel} from './v6/atlasPresentation.js';

export const englishStoryTitle = story => stories[story.id]?.title || englishLabel(story.titulo);
export function englishProtagonistReason(text, relatedStories) {
  for (const story of relatedStories) if (stories[story.id]?.labels[text]) return stories[story.id].labels[text];
  return englishLabel(text);
}
