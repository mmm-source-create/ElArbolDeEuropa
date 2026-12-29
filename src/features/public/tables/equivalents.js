// The address of a story, a house, a territory or a person in the other language.
import {TRANSLATED_DYNASTIES, TRANSLATED_PEOPLE, TRANSLATED_STORIES, TRANSLATED_TERRITORIES} from '../../english/translatedRoutes.js';

let equivalents = null;
function build() {
  equivalents = new Map();
  for (const [items, es, en] of [[TRANSLATED_STORIES, 'historia', 'story'], [TRANSLATED_DYNASTIES, 'dinastia', 'dynasty'], [TRANSLATED_TERRITORIES, 'territorio', 'territory'], [TRANSLATED_PEOPLE, 'persona', 'person']]) {
    for (const item of items) {
      const spanish = `/es/${es}/${item.es}`, english = `/en/${en}/${item.en}`;
      if (!equivalents.has(spanish)) equivalents.set(spanish, english);
      if (!equivalents.has(english)) equivalents.set(english, spanish);
    }
  }
}
export default path => { if (!equivalents) build(); return equivalents.get(path) || null; };
