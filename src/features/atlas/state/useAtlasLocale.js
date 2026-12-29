import {useEffect, useMemo, useState} from 'react';
import {DEFAULT_LOCALE, localeDesdePath} from '../../../app/i18n.js';
import {PERSONAS} from '../../../data/personas.js';
import {rutaEntidadLocalizada, rutaPublicaDesdePath} from '../atlasRoutes.js';
import {applyEnglishPersonPresentation, englishPresentationReady, loadEnglishPresentation} from '../../english/v6/englishRuntime.js';

// The language of the address, and the English names once they are here.
export function useAtlasLocale() {
  const [locale, setLocale] = useState(() => typeof window === 'undefined' ? DEFAULT_LOCALE : localeDesdePath(window.location.pathname));
  // 9.3: the English vocabulary is a separate download. AtlasLoader fetches it
  // before an English Atlas mounts; this covers a later switch to /en/.
  const [englishReady, setEnglishReady] = useState(englishPresentationReady);
  useEffect(() => {
    if (locale !== 'en' || englishReady) return undefined;
    let active = true;
    loadEnglishPresentation().then(() => { if (active) setEnglishReady(true); }).catch(() => {});
    return () => { active = false; };
  }, [locale, englishReady]);
  const english = locale === 'en' && englishReady;
  useMemo(() => { if (english) applyEnglishPersonPresentation(PERSONAS); }, [english]);

  useEffect(() => {
    const normalizarRuta = () => {
      const {pathname, search, hash} = window.location;
      const prefijo = pathname.match(/^\/(es|en)(?=\/|$)/);
      if (prefijo) { setLocale(prefijo[1]); return; }
      // Compatibilidad con los enlaces antiguos: /persona/..., /historia/...
      // pasan a su equivalente /es/... sin recargar la SPA.
      const legacy = rutaPublicaDesdePath(pathname);
      let nuevaRuta = '/es/';
      if (legacy?.tipo && legacy?.slug) nuevaRuta = rutaEntidadLocalizada('es', legacy.tipo, legacy.slug);
      else if (pathname && pathname !== '/') nuevaRuta = `/es${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
      window.history.replaceState(window.history.state, '', `${nuevaRuta}${search}${hash}`);
      setLocale('es');
    };
    normalizarRuta();
    window.addEventListener('popstate', normalizarRuta);
    return () => window.removeEventListener('popstate', normalizarRuta);
  }, []);
  return {locale, english};
}
