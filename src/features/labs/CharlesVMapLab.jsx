import {useEffect, useRef, useState} from 'react';
import {Map as MapIcon, ExternalLink} from 'lucide-react';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {PersonContent} from '../public/PersonPage.jsx';
import {usePublicMeta, BUILD_VERSION} from '../public/publicShared.jsx';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import {LAB2_PATHS, LAB2_DATA, LAB2_TEXT, LAB2_MOMENTS, LAB2_START_YEAR, MP_ORIGIN, habsburgEmbedUrl, habsburgMapUrl} from './charlesVMapLab.js';
import '../public/public.css';
import '../../styles/theme.css';
import './moving-polygons-lab.css';
import {labByKey} from './labCatalog.js';
import {embedCommand, parseEmbedMessage} from './movingPolygonsBridge.js';
import {LabStrip, YearPageLink, useNoIndex} from './labShared.jsx';

// 8.7.0 · Lab 2: the real profile of Charles V, with the Habsburg map under its header.
// The site's theme (light or dark), followed while the page is open.
function useSiteTheme() {
  const read = () => (typeof document !== 'undefined' && document.documentElement.dataset.eadeTheme === 'dark' ? 'dark' : 'light');
  const [theme, setTheme] = useState(read);
  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return undefined;
    const observer = new MutationObserver(() => setTheme(read()));
    observer.observe(document.documentElement, {attributes: true, attributeFilter: ['data-eade-theme']});
    return () => observer.disconnect();
  }, []);
  return theme;
}

export function HabsburgMapSection({lang = 'es', theme = 'light'}) {
  const t = LAB2_TEXT[lang];
  const [loaded, setLoaded] = useState(false);
  const [year, setYear] = useState(LAB2_START_YEAR);
  // The year of the address is the one the map opens on. Later moments are sent to the
  // open map as messages: reloading the frame would count as another Mapbox map load.
  const [startYear, setStartYear] = useState(LAB2_START_YEAR);
  const frame = useRef(null), ready = useRef(false), wanted = useRef(LAB2_START_YEAR);
  const src = habsburgEmbedUrl({lang, theme, year: startYear});
  const seek = target => frame.current?.contentWindow?.postMessage(embedCommand('seek', `${target}-12-31`), MP_ORIGIN);
  useEffect(() => {
    ready.current = false;
    if (!loaded) return undefined;
    let timer;
    const onMessage = event => {
      if (event.source !== frame.current?.contentWindow || parseEmbedMessage(event)?.type !== 'ready') return;
      // The map says it is ready just before it applies the year of its address.
      timer = setTimeout(() => {
        ready.current = true;
        if (wanted.current !== startYear) seek(wanted.current);
      }, 500);
    };
    window.addEventListener('message', onMessage);
    return () => { clearTimeout(timer); window.removeEventListener('message', onMessage); };
  }, [loaded, src, startYear]);
  const open = target => {
    setYear(target); wanted.current = target;
    if (!loaded) { setStartYear(target); setLoaded(true); }
    else if (ready.current) seek(target);
  };
  return <section className="public-content-card mp-lab2-map" aria-labelledby="mp-lab2-title">
    <span>{t.eyebrow}</span>
    <h2 id="mp-lab2-title">{t.title}</h2>
    <p>{t.lead}</p>
    <div className="mp-lab2-moments" role="group" aria-label={t.moments}>
      {LAB2_MOMENTS.map(m => <button key={m.year} type="button" aria-pressed={m.year === year} onClick={() => open(m.year)}>
        <b>{m.year}</b><small>{m[lang]}</small></button>)}
    </div>
    <p className="mp-lab2-year"><YearPageLink year={year} lang={lang}/></p>
    <div className="mp-frame">
      {loaded
        ? <iframe key={src} ref={frame} src={src} title={`${t.title} — Moving Polygons`} loading="lazy" allow="fullscreen" referrerPolicy="strict-origin-when-cross-origin"/>
        : <div className="mp-poster"><p className="mp-poster-kicker">Moving Polygons · 1273–1918</p><h2>{t.title}</h2>
          <button type="button" className="mp-load" onClick={() => open(year)}><MapIcon size={18} aria-hidden="true"/>{t.load}</button>
          <p className="mp-poster-kicker">{t.privacy}</p></div>}
    </div>
    <p className="mp-credit">
      <span className="mp-credit-brand">{t.mapBy} <a href="https://www.movingpolygons.com/" target="_blank" rel="noopener">Moving Polygons</a></span>
      <span>{t.data} {t.site}</span>
      {loaded ? <button type="button" className="mp-unload" onClick={() => setLoaded(false)}>{t.unload}</button> : null}
      <a href={habsburgMapUrl()} target="_blank" rel="noopener">{t.full}<ExternalLink size={13} aria-hidden="true"/></a>
    </p>
  </section>;
}

export default function CharlesVMapLab({locale = 'es'}) {
  const lang = locale === 'en' ? 'en' : 'es', t = LAB2_TEXT[lang], path = LAB2_PATHS[lang];
  const theme = useSiteTheme();
  const [state, setState] = useState({loading: true, persona: null});
  usePublicMeta({title: `${locale === "en" ? "Charles V" : "Carlos V"} · ${t.crumb} — ${t.site}`, description: t.description, path});
  useNoIndex();
  useEffect(() => {
    let cancelled = false;
    loadJsonAsset(`${LAB2_DATA[lang]}?v=${encodeURIComponent(BUILD_VERSION)}`)
      .then(persona => { if (!cancelled) setState({loading: false, persona}); })
      .catch(() => { if (!cancelled) setState({loading: false, persona: null}); });
    return () => { cancelled = true; };
  }, [lang]);
  const {persona} = state;
  return <div className="public-site"><SiteHeader locale={lang} pathname={path}/>
    <LabStrip lang={lang} lab={labByKey('ficha-carlos-v')} note={t.note}/>
    {state.loading ? <main className="public-main"><ReadingSkeleton kind="person" locale={lang}/></main>
      : persona ? <PersonContent persona={persona} locale={lang} path={persona.path} mapSlot={<HabsburgMapSection lang={lang} theme={theme}/>}/>
        : <main className="public-main"><p role="alert">{t.missing}</p></main>}
    <SiteFooter locale={lang}/></div>;
}
