import {englishRoute} from '../features/english/routes.js';
import {localeDesdePath} from './i18n.js';

// Resolución inicial sin dependencias del DOM; los enlaces conservan el contrato público.
function decodificarSlug(slug) { try { return decodeURIComponent(slug); } catch { return slug; } }

function slugPersonaDesdePath(pathname) {
  const match = String(pathname || "/").match(/^\/(?:es\/)?persona\/([^/]+)\/?$/);
  if (!match) return null;
  return decodificarSlug(match[1]);
}

function catalogoDesdePath(pathname) {
  const match = String(pathname || "/").match(/^\/es\/(personas|dinastias|territorios|historias)\/?$/);
  return match?.[1] || null;
}

function esRutaDesafio(pathname) {
  return /^\/es\/desafio\/?$/.test(String(pathname || "/"));
}


function infoDesdePath(pathname) {
  const match = String(pathname || "/").match(/^\/es\/(proyecto|fuentes|licencias|agradecimientos)\/?$/);
  return match?.[1] || null;
}

function personaIdLegacyDesdeSearch(search) {
  const params = new URLSearchParams(search || "");
  return params.get("persona") || null;
}

export function resolverRuta(rawPathname = "/", search = "") {
    const pathname = rawPathname === "/"
      ? "/es/"
      : /^\/(persona|dinastia|territorio|historia)(?:\/|$)/.test(rawPathname)
        ? `/es${rawPathname}`
        : rawPathname;
    const embedded = pathname.match(/^\/embed\/(?:persona\/([^/]+)|arbol)\/?$/);
    if (embedded) return { locale: 'es', view: 'embed', personId: embedded[1] ? decodificarSlug(embedded[1]) : null };
    const params = new URLSearchParams(search);
    const locale = localeDesdePath(pathname);
    if (/^\/en\/lab\/?$/.test(pathname) || /^\/es\/laboratorio\/?$/.test(pathname)) return {locale,view:'lab-index'};
    if (/^\/en\/lab\/animated-maps\/?$/.test(pathname) || /^\/es\/laboratorio\/mapas-animados\/?$/.test(pathname)) return {locale,view:'lab-moving-polygons'};
    if (/^\/en\/lab\/charles-v-profile\/?$/.test(pathname) || /^\/es\/laboratorio\/ficha-carlos-v\/?$/.test(pathname)) return {locale,view:'lab-charles-v'};
    if (/^\/en\/privacy\/?$/.test(pathname) || /^\/es\/privacidad\/?$/.test(pathname)) return {locale,view:'privacy'};
    if (/^\/en\/?$/.test(pathname) && params.get("atlas") === "1") return {locale,view:"explorer",panel:params.get("panel") || null};
    if (locale === 'en' && params.get('atlas') === '1' && /^\/en\/(?:person|dynasty|territory|story)\//.test(pathname) && englishRoute(pathname)) return {locale,view:'explorer',panel:params.get('panel') || null};
    if (locale === "en") return englishRoute(pathname)
      ? { locale, view: "english", personSlug: null, legacyPersonId: null, catalog: null, info: null, panel: null }
      : { locale, view: "not-found" };

    const personSlug = slugPersonaDesdePath(pathname);
    const legacyPersonId = personaIdLegacyDesdeSearch(search);
    const catalog = catalogoDesdePath(pathname);
    const info = infoDesdePath(pathname);
    const atlasRequested = params.get("atlas") === "1";
    const storyMatch = pathname.match(/^\/es\/historia\/([^/]+)(?:\/capitulo\/([1-9][0-9]*))?\/?$/);
    if (storyMatch && !atlasRequested) return { locale, view: "story", storySlug: decodificarSlug(storyMatch[1]), chapter: storyMatch[2] ? Number(storyMatch[2]) : null };
    const dynastyMatch = pathname.match(/^\/es\/dinastia\/([^/]+)\/?$/);
    if (dynastyMatch && !atlasRequested) return { locale, view: "dynasty", dynastySlug: decodificarSlug(dynastyMatch[1]) };
    const territoryMatch = pathname.match(/^\/es\/territorio\/([^/]+)\/?$/);
    if (territoryMatch && !atlasRequested) return { locale, view: "territory", territorySlug: decodificarSlug(territoryMatch[1]) };
    const panel = params.get("panel") || null;

    if (esRutaDesafio(pathname) || (["/", "/es", "/es/"].includes(pathname) && panel === "desafio")) {
      return { locale, view: "desafio", personSlug: null, legacyPersonId: null, catalog: null, info: null, panel: null };
    }
    if ((personSlug || legacyPersonId) && !atlasRequested) return { locale, view: "person", personSlug, legacyPersonId, catalog: null, info: null, panel: null };
    if (catalog && !atlasRequested) return { locale, view: "catalog", personSlug: null, legacyPersonId: null, catalog, info: null, panel: null };
    if (info && !atlasRequested) return { locale, view: "info", personSlug: null, legacyPersonId: null, catalog: null, info, panel: null };
    if (["/", "/es", "/es/"].includes(pathname) && !atlasRequested && !panel) return { locale, view: "home", personSlug: null, legacyPersonId: null, catalog: null, info: null, panel: null };
    const atlasPath = ["/", "/es", "/es/"].includes(pathname) || Boolean(personSlug || legacyPersonId || storyMatch || dynastyMatch || territoryMatch);
    if (atlasRequested && atlasPath) return { locale, view: "explorer", personSlug, legacyPersonId, catalog: null, info: null, panel };
    if (["/", "/es", "/es/"].includes(pathname) && panel) return { locale, view: "explorer", personSlug, legacyPersonId, catalog: null, info: null, panel };
    return { locale, view: "not-found" };
}
