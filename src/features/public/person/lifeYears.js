// 14.5.0 · The years of a life for titles and the family tree: «1768 – 1835». A date known to the day keeps
// only its year here (the key details give it whole); «c.», «antes de» and doubts stay as they are.
import {personaDates} from '../publicShared.jsx';

const DAY = /\d{1,2} (?:de )?\p{L}+ (?:de )?(\d{3,4})/gu;
export function lifeYears(persona, locale = 'es') {
  const years = personaDates(persona, locale).replace(DAY, '$1');
  return /\d/.test(years) ? years : '';
}
