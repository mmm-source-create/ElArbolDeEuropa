import {documentaryLife} from './documentaryDates.js';

// The years of a life in one line, «1500–1558»: a date known to the day keeps only its year.
export function shortLife(person, locale = 'es') {
  const years = documentaryLife(person, locale).replace(/\d{1,2} (?:de )?\p{L}+ (?:de )?(\d{3,4})/gu, '$1').replace(' – ', '–');
  if (!/\d/.test(years)) return '';
  return locale === 'en' ? years.replaceAll('antes de ', 'before ').replaceAll('después de ', 'after ') : years;
}
