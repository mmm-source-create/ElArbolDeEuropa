// 10.x · Piezas comunes de los laboratorios: noindex, la barra de migas con el aviso y el enlace a «Europa en <año>».
import {useEffect} from 'react';
import {ArrowRight, CalendarRange, Check, Clock, FlaskConical} from 'lucide-react';
import {LAB_INDEX_PATHS, LAB_INDEX_TEXT, nearYearPage} from './labCatalog.js';

export function useNoIndex() {
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    let robots = document.querySelector('meta[name="robots"]');
    const created = !robots, previous = robots?.getAttribute('content');
    if (!robots) { robots = document.createElement('meta'); robots.setAttribute('name', 'robots'); document.head.appendChild(robots); }
    robots.setAttribute('content', 'noindex,nofollow');
    return () => { if (created) robots.remove(); else robots.setAttribute('content', previous); };
  }, []);
}

// Migas (Inicio › Laboratorio › página), enlace al otro idioma y, debajo, el aviso de página experimental.
export function LabBar({lang = 'es', title = null, otherHref, badge = null, number = null}) {
  const t = LAB_INDEX_TEXT[lang === 'en' ? 'en' : 'es'];
  return <div className="lab-bar">
    <nav className="public-breadcrumbs" aria-label={t.breadcrumb}>
      <a href={lang === 'en' ? '/en' : '/es'}>{t.home}</a><span aria-hidden="true">›</span>
      {title ? <><a href={LAB_INDEX_PATHS[lang]}>{t.crumb}</a><span aria-hidden="true">›</span><span aria-current="page">{title}</span></>
        : <span aria-current="page">{t.crumb}</span>}
      {otherHref ? <a className="mp-lang" href={otherHref} hrefLang={lang === 'en' ? 'es' : 'en'}>{t.other}</a> : null}
    </nav>
    {badge ? <p className="mp-badge" role="note">{number ? <b className="lab-number">{t.lab} {number}</b> : null}{badge}</p> : null}
  </div>;
}

// «Europa en 1519 →»: la página del año más cercano, si hay una a menos de cincuenta años.
export function YearPageLink({year, lang = 'es', className = 'lab-year-link'}) {
  const page = nearYearPage(year, lang);
  if (!page) return null;
  const t = LAB_INDEX_TEXT[lang === 'en' ? 'en' : 'es'];
  return <a className={className} href={page.path}><CalendarRange size={14} aria-hidden="true"/>{t.yearLink(page.year)}</a>;
}

// Lista de pruebas con su estado (funciona / pendiente).
export function LabStatusList({tests, lang}) {
  const t = LAB_INDEX_TEXT[lang];
  return <ul className="lab-tests">{tests.map(test => <li key={test.es} className={`is-${test.status}`}>
    <span className="lab-status" title={t.status[test.status]}>{test.status === 'ok' ? <Check size={14} aria-hidden="true"/> : <Clock size={14} aria-hidden="true"/>}<span className="lab-sr">{t.status[test.status]}: </span></span>
    <span>{test[lang]}</span></li>)}</ul>;
}

// Franja fina para los labs que se montan sobre una página real (la ficha de Carlos V): dice qué laboratorio es,
// lleva al índice y al otro idioma sin añadir unas segundas migas de pan.
export function LabStrip({lang = 'es', lab, note}) {
  const t = LAB_INDEX_TEXT[lang === 'en' ? 'en' : 'es'];
  return <aside className="lab-strip" aria-label={`${t.lab} ${lab.number}`}>
    <div className="lab-strip-inner">
      <FlaskConical size={16} aria-hidden="true"/>
      <p><b>{t.lab} {lab.number} · {lab.title[lang]}</b> <span>{note}</span></p>
      <nav aria-label={t.lab}>
        <a href={LAB_INDEX_PATHS[lang]}>{t.all}</a>
        <a href={lab.paths[lang === 'en' ? 'es' : 'en']} hrefLang={lang === 'en' ? 'es' : 'en'}>{t.other}</a>
      </nav>
    </div>
  </aside>;
}

// Tarjeta de un laboratorio en el índice.
export function LabCard({lab, lang}) {
  const t = LAB_INDEX_TEXT[lang];
  const done = lab.tests.filter(test => test.status === 'ok').length;
  return <article className="lab-card" aria-labelledby={`lab-${lab.key}`}>
    <header>
      <span className="lab-card-number" aria-hidden="true">{lab.number}</span>
      <div>
        <p className="lab-card-meta">{t.partner} {lab.partner} · {t.since} {lab.since}</p>
        <h2 id={`lab-${lab.key}`}><a href={lab.paths[lang]}>{lab.title[lang]}</a></h2>
      </div>
    </header>
    <p className="lab-card-summary">{lab.summary[lang]}</p>
    <h3>{t.tested} <small>{done}/{lab.tests.length} · {t.status.ok.toLowerCase()}</small></h3>
    <LabStatusList tests={lab.tests} lang={lang}/>
    <a className="lab-card-open" href={lab.paths[lang]}>{t.open}<ArrowRight size={16} aria-hidden="true"/></a>
  </article>;
}
