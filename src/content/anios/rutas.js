// 8.5.0 · «Europa por años»: one page per year of the home time line (src/features/public/homeYears.js), in each
// language: /es/europa/<año> and /en/europe/<year>, with their indexes /es/europa and /en/europe. The texts live
// in src/content/anios/; the data of each page (map, rulers, figures, events) is computed by
// scripts/generate/generate-anios.mjs into public/catalogos (anio-<año>.json, year-<year>.json).
import {HOME_YEARS} from '../../features/public/homeYears.js';

export const YEARS = Object.freeze([...HOME_YEARS]);
export const YEAR_BASE = Object.freeze({es: '/es/europa', en: '/en/europe'});
export const YEAR_INDEX = YEAR_BASE;
export const YEAR_INDEX_SLUG = Object.freeze({es: 'europa-por-anos', en: 'europe-by-year'});
export const yearPath = (year, locale) => `${YEAR_BASE[locale]}/${year}`;
export const yearCatalogSlug = (year, locale) => `${locale === 'en' ? 'year' : 'anio'}-${year}`;

// The year a path names, with its locale, or null.
export function yearFromPath(pathname) {
  const match = String(pathname).replace(/(.)\/$/, '$1').match(/^\/(es\/europa|en\/europe)\/(\d{4})$/);
  if (!match || !YEARS.includes(Number(match[2]))) return null;
  return {year: Number(match[2]), locale: match[1].startsWith('en') ? 'en' : 'es'};
}
// The year a catalogue slug names (anio-…, year-…), with its locale, or null.
export function yearFromCatalogSlug(slug) {
  const match = String(slug).match(/^(anio|year)-(\d{4})$/);
  if (!match || !YEARS.includes(Number(match[2]))) return null;
  return {year: Number(match[2]), locale: match[1] === 'year' ? 'en' : 'es'};
}
// The index a path or a catalogue slug names, or null.
export const yearIndexLocale = path => {
  const clean = String(path).replace(/(.)\/$/, '$1');
  return clean === YEAR_INDEX.es ? 'es' : clean === YEAR_INDEX.en ? 'en' : null;
};
// The year page within ten years of a given year, the nearest one, or null: event pages link to it.
export const yearPageNear = year => YEARS.filter(item => Math.abs(item - year) <= 10).sort((a, b) => Math.abs(a - year) - Math.abs(b - year) || a - b)[0] ?? null;
