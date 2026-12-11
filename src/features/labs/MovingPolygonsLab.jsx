import {useEffect} from 'react';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {usePublicMeta} from '../public/publicShared.jsx';
import MovingPolygonsLabBody, {LAB_PATHS, LAB_TEXT} from './MovingPolygonsLabBody.jsx';
import '../public/public.css';
import '../../styles/theme.css';
import './moving-polygons-lab.css';

// 7.15.0: página de laboratorio, sin enlaces desde el sitio y fuera del índice.
function useNoIndex() {
 useEffect(() => {
  if (typeof document === 'undefined') return undefined;
  let robots = document.querySelector('meta[name="robots"]');
  const created = !robots, previous = robots?.getAttribute('content');
  if (!robots) { robots = document.createElement('meta'); robots.setAttribute('name', 'robots'); document.head.appendChild(robots); }
  robots.setAttribute('content', 'noindex,nofollow');
  return () => { if (created) robots.remove(); else robots.setAttribute('content', previous); };
 }, []);
}

export default function MovingPolygonsLab({locale = 'es'}) {
 const lang = locale === 'en' ? 'en' : 'es', t = LAB_TEXT[lang], path = LAB_PATHS[lang];
 usePublicMeta({title: `${t.title} · ${t.crumb} — ${t.site}`, description: t.description, path});
 useNoIndex();
 return <div className="public-site"><SiteHeader locale={lang} pathname={path}/><main className="public-main public-info-page mp-lab" lang={lang}><MovingPolygonsLabBody locale={lang}/></main><SiteFooter locale={lang}/></div>;
}
