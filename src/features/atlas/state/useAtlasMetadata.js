import {useEffect} from 'react';
import {SITE, t} from '../../../app/i18n.js';
import {slugPublico} from '../../../domain/people/personLabels.js';
import {translatedEquivalent} from '../../english/routes.js';
import {setMetaContent, ensureCanonical, setHreflangAlternates} from '../../public/headMetadata.js';
import {rutaEntidadLocalizada, slugPersonaPorLocale} from '../atlasRoutes.js';
import {nombrePrincipal} from '../timelineUtils.js';

// The title, the description and the canonical address of what the Atlas shows.
export function useAtlasMetadata({locale, seleccion, historiaActiva, dinastias, territorios, atlasScene, anioGlobal}) {
  useEffect(() => {
    const isEnglish = locale === "en";
    document.documentElement.lang = isEnglish ? "en" : "es";

    const personaNombre = seleccion ? (nombrePrincipal(seleccion) || seleccion.nombre) : "";
    const dinastiaUnica = !personaNombre && !historiaActiva && dinastias.length === 1 ? dinastias[0] : "";
    const territorioUnico = !personaNombre && !historiaActiva && !dinastiaUnica && territorios.length === 1 ? territorios[0] : "";

    const pageTitle = isEnglish
      ? "The Tree of Europe | Interactive historical and genealogical atlas"
      : atlasScene === "europa"
        ? `Europa en ${anioGlobal ?? 1500} — ${SITE.name}`
      : personaNombre
        ? t("share.personTitle", { name: personaNombre })
        : historiaActiva?.titulo
          ? `${historiaActiva.titulo} — ${SITE.name}`
          : dinastiaUnica
            ? `${dinastiaUnica} — ${SITE.name}`
            : territorioUnico
              ? `${territorioUnico} — ${SITE.name}`
              : t("meta.defaultTitle");

    const description = isEnglish
      ? "Explore the families, dynasties, reigns and political connections that shaped Europe between 1200 and 1800."
      : atlasScene === "europa"
        ? `Mapa político, acontecimientos, protagonistas y gobiernos de Europa en ${anioGlobal ?? 1500}.`
      : personaNombre
        ? `Explora a ${personaNombre}: parentescos, cronología, reinados y territorios en ${SITE.name}.`
        : historiaActiva?.descripcion
          || (dinastiaUnica ? `Explora la dinastía ${dinastiaUnica} en ${SITE.name}.` : "")
          || (territorioUnico ? `Explora las personas, reinados y conexiones históricas de ${territorioUnico} en ${SITE.name}.` : "")
          || t("meta.defaultDescription");

    const canonicalBase = SITE.publicUrl || window.location.origin;
    const spanishEntityPath = seleccion
      ? rutaEntidadLocalizada("es", "persona", slugPersonaPorLocale(seleccion, "es"))
      : historiaActiva
        ? rutaEntidadLocalizada("es", "historia", slugPublico(historiaActiva.titulo))
        : dinastiaUnica
          ? rutaEntidadLocalizada("es", "dinastia", slugPublico(dinastiaUnica))
          : territorioUnico
            ? rutaEntidadLocalizada("es", "territorio", slugPublico(territorioUnico))
            : "/es";
    const entityCanonicalPath = isEnglish
      ? (seleccion
          ? rutaEntidadLocalizada("en", "persona", slugPersonaPorLocale(seleccion, "en"))
          : translatedEquivalent(spanishEntityPath, "en") || "/en")
      : spanishEntityPath;
    const canonicalPath = atlasScene === "europa" ? (isEnglish ? "/en" : "/es") : entityCanonicalPath;
    const canonicalUrl = new URL(canonicalPath, canonicalBase).toString();

    document.title = pageTitle;
    setMetaContent('meta[name="description"]', { name: "description" }, description);
    setMetaContent('meta[property="og:site_name"]', { property: "og:site_name" }, isEnglish ? "The Tree of Europe" : SITE.name);
    setMetaContent('meta[property="og:title"]', { property: "og:title" }, pageTitle);
    setMetaContent('meta[property="og:description"]', { property: "og:description" }, description);
    setMetaContent('meta[property="og:type"]', { property: "og:type" }, "website");
    setMetaContent('meta[property="og:locale"]', { property: "og:locale" }, isEnglish ? "en_GB" : "es_ES");
    setMetaContent('meta[property="og:url"]', { property: "og:url" }, canonicalUrl);
    setMetaContent('meta[name="twitter:card"]', { name: "twitter:card" }, "summary");
    setMetaContent('meta[name="twitter:title"]', { name: "twitter:title" }, pageTitle);
    setMetaContent('meta[name="twitter:description"]', { name: "twitter:description" }, description);
    ensureCanonical(canonicalUrl);

    const esPath = atlasScene === "europa" ? "/es" : spanishEntityPath;
    const enPersonSlug = atlasScene !== "europa" && seleccion ? slugPersonaPorLocale(seleccion, "en") : null;
    const alternates = [
      { hreflang: "es", href: new URL(esPath, canonicalBase).toString() },
      { hreflang: "x-default", href: new URL(esPath, canonicalBase).toString() },
    ];
    if (atlasScene === "europa" || isEnglish || (!seleccion && !historiaActiva && !dinastiaUnica && !territorioUnico)) {
      alternates.push({ hreflang: "en", href: new URL(isEnglish?canonicalPath:"/en", canonicalBase).toString() });
    } else if (enPersonSlug) {
      alternates.push({ hreflang: "en", href: new URL(rutaEntidadLocalizada("en", "persona", enPersonSlug), canonicalBase).toString() });
    }
    setHreflangAlternates(alternates);
  }, [locale, seleccion, historiaActiva, dinastias, territorios, atlasScene, anioGlobal]);
}
