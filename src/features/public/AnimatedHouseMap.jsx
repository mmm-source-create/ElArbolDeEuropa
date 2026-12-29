import {scrollBehavior} from '../../ui/motion.js';
import {useEffect, useRef, useState} from 'react';
import {ExternalLink, Pause, Play} from 'lucide-react';
import {embedCommand, parseEmbedMessage} from '../labs/movingPolygonsBridge.js';
import {MP_ORIGIN} from '../labs/charlesVMapLab.js';
import './animatedHouseMap.css';
import {houseEmbedUrl, houseMapUrl} from './houseMaps.js';
import {useSiteTheme} from './useSiteTheme.js';

const TEXT = {
  es: {load: 'Cargar el mapa animado', privacy: 'El mapa se carga desde movingpolygons.com al pulsar el botón.', play: 'Reproducir', pause: 'Pausar', wait: 'Cargando el mapa…',
    slow: 'El mapa tarda en responder.', retry: 'Volver a cargar', by: 'Mapa de', data: 'Datos de gobernantes: El Árbol de Europa', full: 'Abrir el mapa completo', close: 'Quitar el mapa',
    before: year => `El mapa animado empieza en ${year}.`, title: name => `Mapa animado de la casa de ${name}`},
  en: {load: 'Load the animated map', privacy: 'The map loads from movingpolygons.com when you press the button.', play: 'Play', pause: 'Pause', wait: 'Loading the map…',
    slow: 'The map is slow to respond.', retry: 'Load again', by: 'Map by', data: 'Ruler data: The Tree of Europe', full: 'Open the full map', close: 'Remove the map',
    before: year => `The animated map starts in ${year}.`, title: name => `Animated map of the house of ${name}`},
};

// All the years in one line, like the scale of a player. On a narrow screen the line scrolls and keeps the chosen year in sight.
export function YearScale({years, year, max, onYear, en}) {
  const scale = useRef(null);
  useEffect(() => {
    const line = scale.current, chosen = line?.querySelector('[aria-pressed="true"]');
    if (chosen && line.scrollWidth > line.clientWidth) line.scrollTo({left: chosen.offsetLeft - (line.clientWidth - chosen.offsetWidth) / 2, behavior: scrollBehavior()});
  }, [year]);
  return <div ref={scale} className="house-years" role="group" aria-label={en ? 'Year' : 'Año'}>{years.map(anio => <button key={anio} type="button" aria-pressed={anio === year} title={anio === max ? (en ? 'Largest extent' : 'Mayor extensión') : undefined} onClick={() => onYear(anio)}>{anio}</button>)}</div>;
}

// `children` is the scale of years: it shares one bar with the play button, right under the map.
// The map loads only when asked, once: later years travel as messages and do not load it again.
// `rulers`: the page lists the rulers of the year under the map.
export default function AnimatedHouseMap({map, name, year, years, onYear, en = false, rulers = false, children}) {
  const t = TEXT[en ? 'en' : 'es'], title = map.title ? map.title[en ? 'en' : 'es'] : t.title(name), theme = useSiteTheme();
  const frame = useRef(null), sent = useRef(null);
  const [src, setSrc] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [link, setLink] = useState({ready: false, playing: false});
  const [frameYear, setFrameYear] = useState(null);
  const [slow, setSlow] = useState(false);
  const send = (type, date) => frame.current?.contentWindow?.postMessage(embedCommand(type, date), MP_ORIGIN);
  const load = () => { setFrameYear(null); sent.current = null; setLink({ready: false, playing: false}); setSrc(houseEmbedUrl(map, {en, theme, year})); setAttempt(n => n + 1); };

  useEffect(() => {
    if (!src) return undefined;
    let timer;
    const onMessage = event => {
      if (event.source !== frame.current?.contentWindow) return;
      const message = parseEmbedMessage(event);
      // The map answers a little before it applies the year of its address: a seek sent at once would be lost.
      if (message?.type === 'ready') { clearTimeout(timer); timer = setTimeout(() => setLink(l => ({...l, ready: true})), 600); }
      if (message?.type === 'state') {
        setLink(l => ({...l, playing: message.playing}));
        // A paused seek reports the last mapped change, which can predate
        // the chosen event. Only playback changes the reader's selection.
        const current = Number(message.date?.slice(0, 4));
        if (!(current >= map.from)) return;
        if (current <= map.to) setFrameYear(current);
        if (!message.playing) return;
        if (current > map.to) {
          send('pause');
          send('seek', `${map.to}-12-31`);
        }
        sent.current = Math.min(current, map.to);
        onYear(sent.current);
      }
    };
    window.addEventListener('message', onMessage);
    return () => { clearTimeout(timer); window.removeEventListener('message', onMessage); };
  }, [src, years, onYear, map]);
  useEffect(() => {
    if (!link.ready || sent.current === year) return;
    sent.current = year;
    if (link.playing) send('pause');
    send('seek', `${Math.max(year, map.from)}-12-31`);
  }, [year, link, map]);
  // A change of theme or language with the map open loads it again: both come in the address.
  useEffect(() => {
    setFrameYear(null);
    setLink({ready: false, playing: false});
    setSrc(current => current && houseEmbedUrl(map, {en, theme, year: sent.current ?? map.start}));
    sent.current = null;
  }, [theme, en, map]);
  useEffect(() => {
    setSlow(false);
    if (!src || link.ready) return undefined;
    const timer = setTimeout(() => setSlow(true), 30000);
    return () => clearTimeout(timer);
  }, [src, link.ready, attempt]);

  // At the last year, play starts again from the first one.
  const toggle = () => {
    if (!link.playing && year === years.at(-1)) send('seek', `${map.from}-12-31`);
    send(link.playing ? 'pause' : 'play');
  };

  return <figure className="house-animated">
    <div className="house-animated-frame">
      {src ? <iframe key={attempt} ref={frame} src={src} title={`${title} — Moving Polygons`} allow="fullscreen" referrerPolicy="strict-origin-when-cross-origin"/>
        : <div className="house-animated-poster">
          <svg viewBox="330 330 560 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="/mapas/europa-silueta.svg#tierra"/></svg>
          <div><span>Moving Polygons · {map.from}–{map.to}</span><strong>{title}</strong>
            <button type="button" onClick={load}><Play size={16} aria-hidden="true"/>{t.load}</button><small>{t.privacy}</small></div>
        </div>}
    </div>
    <div className="house-animated-bar">
      {src && <button type="button" className="house-animated-play" disabled={!link.ready} aria-label={!link.ready ? t.wait : link.playing ? t.pause : t.play} title={!link.ready ? t.wait : link.playing ? t.pause : t.play} onClick={toggle}>
        {link.playing ? <Pause size={16} aria-hidden="true"/> : <Play size={16} aria-hidden="true"/>}</button>}
      {children}
    </div>
    <figcaption>
      {year < map.from && <span role="status">{t.before(map.from)}</span>}
      {src && link.ready && !link.playing && frameYear && frameYear < year &&
        <span role="status">{rulers && `${en ? 'Rulers in' : 'Gobernantes de'} ${year} · `}{en ? 'Last mapped change in' : 'Último cambio en el mapa en'} {frameYear}</span>}
      {slow && !link.ready && <span role="status">{t.slow} <button type="button" onClick={load}>{t.retry}</button></span>}
      <span>{t.by} <a href="https://www.movingpolygons.com/" target="_blank" rel="noopener">Moving Polygons</a> · {t.data}</span>
      {map.onlyEnglish && !en && <span>Los textos del mapa están en inglés</span>}
      <a href={houseMapUrl(map, en)} target="_blank" rel="noopener">{t.full} <ExternalLink size={14} aria-hidden="true"/></a>
      {src && <button type="button" onClick={() => setSrc(null)}>{t.close}</button>}
    </figcaption>
  </figure>;
}
