import {canonicalDynastySlug} from '../../data/dynastyAliases.js';
import {DEFAULT_LOCALE} from '../../app/i18n.js';
import {PERSONAS} from '../../data/personas.js';
import {slugBasePersona, slugPublico} from '../../domain/people/personPresentation.js';
import personSlugs from '../../generated/englishPersonSlugs.json' with {type:'json'};
import {TRANSLATED_PEOPLE} from '../english/translatedRoutes.js';

export const PERSONA_SLUG_BASE_COUNT = PERSONAS.reduce((acc, persona) => {
  const base = slugBasePersona(persona, "es");
  acc[base] = (acc[base] || 0) + 1;
  return acc;
}, {});

export const PERSONA_SLUG_POR_ID = Object.fromEntries(PERSONAS.map((persona) => {
  const base = slugBasePersona(persona, "es");
  const slug = PERSONA_SLUG_BASE_COUNT[base] > 1 ? `${base}-${slugPublico(persona.id)}` : base;
  return [persona.id, slug];
}));

const PERSONA_ID_POR_SLUG = Object.fromEntries(
  Object.entries(PERSONA_SLUG_POR_ID).map(([id, slug]) => [slug, id])
);

// The published English address of each person, plus the few exceptions: people without a page,
// and older addresses, which still open the right person (see personSlugs.source.js).
const SIN_INGLES = new Set(personSlugs.without);
const PERSONA_SLUG_EN_POR_ID = {
  ...Object.fromEntries(TRANSLATED_PEOPLE.filter(({id}) => !SIN_INGLES.has(id)).map(({id, en}) => [id, en])),
  ...personSlugs.extra,
};
const PERSONA_ID_POR_SLUG_EN = {
  ...personSlugs.earlier,
  ...Object.fromEntries(Object.entries(PERSONA_SLUG_EN_POR_ID).map(([id, slug]) => [slug, id])),
};

const ROUTE_SEGMENTS = Object.freeze({
  es: Object.freeze({ persona: "persona", dinastia: "dinastia", territorio: "territorio", historia: "historia" }),
  en: Object.freeze({ persona: "person", dinastia: "dynasty", territorio: "territory", historia: "story" }),
});
const ROUTE_TYPE_BY_SEGMENT = Object.freeze({
  es: Object.fromEntries(Object.entries(ROUTE_SEGMENTS.es).map(([tipo, segmento]) => [segmento, tipo])),
  en: Object.fromEntries(Object.entries(ROUTE_SEGMENTS.en).map(([tipo, segmento]) => [segmento, tipo])),
});

export function rutaEntidadLocalizada(locale, tipo, slug) {
  const idioma = locale === "en" ? "en" : "es";
  const segmento = ROUTE_SEGMENTS[idioma]?.[tipo];
  if (!segmento || !slug) return `/${idioma}/`;
  return `/${idioma}/${segmento}/${encodeURIComponent(slug)}`;
}

export function slugPersonaPorLocale(persona, locale) {
  if (!persona) return null;
  if (locale === "en") return PERSONA_SLUG_EN_POR_ID[persona.id] || null;
  return PERSONA_SLUG_POR_ID[persona.id] || slugPublico(persona.nombre);
}

export function rutaPublicaDesdePath(pathname) {
  let path = String(pathname || "/");
  const prefix = path.match(/^\/(es|en)(?=\/|$)/);
  const locale = prefix?.[1] || DEFAULT_LOCALE;
  const localizada = Boolean(prefix);
  if (prefix) path = path.slice(prefix[0].length) || "/";

  const match = path.match(/^\/([^/]+)\/([^/]+)\/?$/);
  if (!match) return { locale, localizada, tipo: null, slug: null };
  const tipo = localizada
    ? ROUTE_TYPE_BY_SEGMENT[locale]?.[match[1]] || null
    : ROUTE_TYPE_BY_SEGMENT.es?.[match[1]] || null;
  if (!tipo) return { locale, localizada, tipo: null, slug: null };
  let slug = match[2];
  try { slug = decodeURIComponent(slug); } catch { /* conserva el slug original */ }
  return { locale, localizada, tipo, slug };
}

export function personaIdDesdeRuta(pathname) {
  const ruta = rutaPublicaDesdePath(pathname);
  if (ruta?.tipo !== "persona") return null;
  return ruta.locale === "en"
    ? PERSONA_ID_POR_SLUG_EN[ruta.slug] || null
    : PERSONA_ID_POR_SLUG[ruta.slug] || null;
}

export function valorPorSlug(slug, valores) {
  return (valores || []).find((valor) => slugPublico(valor) === canonicalDynastySlug(slug)) || null;
}
