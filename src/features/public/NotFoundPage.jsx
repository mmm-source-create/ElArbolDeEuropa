import {useEffect} from 'react';
import {ArrowRight, BookOpen, Home} from 'lucide-react';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import Crowny from '../../components/crowny/Crowny.jsx';
import perdido from '../../components/crowny/poses/perdido.js';
import {usePublicMeta} from './publicShared.jsx';
import './public.css';
import '../../styles/theme.css';

const COPY = {
  es: {
    eyebrow: 'Error 404',
    title: 'Esta página ha desaparecido sin dejar descendencia',
    text: 'Puede que haya cambiado de dirección o que nunca haya existido.',
    home: 'Volver a la portada',
    stories: 'Explorar historias',
    atlas: 'Abrir el Atlas',
    description: 'Página no encontrada en El Árbol de Europa.',
  },
  en: {
    eyebrow: 'Error 404',
    title: 'This page has died out without issue',
    text: 'It may have moved to another address, or it may never have existed.',
    home: 'Return home',
    stories: 'Explore stories',
    atlas: 'Open the Atlas',
    description: 'Page not found in The Tree of Europe.',
  },
};

export default function NotFoundPage({locale = 'es'}) {
  const english = locale === 'en';
  const copy = COPY[english ? 'en' : 'es'];
  const home = english ? '/en' : '/es';
  const stories = english ? '/en/stories' : '/es/historias';
  usePublicMeta({title: `${copy.eyebrow} — ${copy.title}`, description: copy.description, path: english ? '/en/404' : '/es/404'});
  useEffect(() => {
    let robots = document.querySelector('meta[name="robots"]');
    const created = !robots;
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex,follow');
    // 6.2.4: a noindex page declares no canonical URL or language alternates.
    const links = [...document.querySelectorAll('link[rel="canonical"], link[data-eade-hreflang]')];
    links.forEach(link => link.remove());
    return () => { if (created) robots.remove(); };
  }, []);

  return <div className="public-site">
    <SiteHeader locale={locale} pathname={english ? '/en/404' : '/es/404'} />
    <main className="public-main public-not-found">
      <section aria-labelledby="not-found-title">
        <div className="public-not-found-mark" role="img" aria-label={copy.eyebrow}><span aria-hidden="true">4</span><Crowny pose={perdido} size={230}/><span aria-hidden="true">4</span></div>
        <h1 id="not-found-title">{copy.title}</h1>
        <p>{copy.text}</p>
        <div className="public-hero-actions">
          <a className="public-primary" href={home}><Home size={15}/>{copy.home}</a>
          <a className="public-secondary" href={stories}><BookOpen size={15}/>{copy.stories}</a>
          <a className="public-not-found-atlas" href={`${home}?atlas=1&continuar=1`}>{copy.atlas}<ArrowRight size={14}/></a>
        </div>
      </section>
    </main>
    <SiteFooter locale={locale}/>
  </div>;
}
