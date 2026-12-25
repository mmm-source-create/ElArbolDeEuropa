import {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowRight, ChevronLeft, ChevronRight, Crown, Pause, Play} from 'lucide-react';
import {loadJsonAsset} from '../../../utils/loadAsset.js';
import {personThumbnail} from '../personThumbnail.js';
import {axisYears, mapYear, rulersIn, timelineOf} from './territoryTimeline.js';
import './territoryTimeline.css';

const PLAY_STEP = 1100;

// The evolution of a territory: its map every ten years, the houses that governed it and who did in the
// chosen year. The page is served with the year of its location map; the rest of the maps load on use.
export default function TerritoryTimeline({territory: t, name = t.nombre, en = false, children}) {
  const tr = (es, english) => en ? english : es;
  const line = useMemo(() => timelineOf(t, name), [t, name]);
  const {situacion, mapas} = t;
  const [year, setYear] = useState(line?.start ?? situacion?.anio);
  const [maps, setMaps] = useState(null), [failed, setFailed] = useState(false), [playing, setPlaying] = useState(false);
  const asked = useRef(false);
  const load = () => {
    if (!mapas || asked.current) return;
    asked.current = true; setFailed(false);
    loadJsonAsset(mapas.archivo).then(data => setMaps(data.mapas)).catch(() => { asked.current = false; setFailed(true); });
  };
  const move = next => { load(); setYear(Math.min(line.to, Math.max(line.from, next))); };
  const next = line?.stops.find(stop => stop > year), previous = line?.stops.findLast(stop => stop < year);
  const step = target => { setPlaying(false); if (target !== undefined) move(target); };
  useEffect(() => {
    if (!playing) return undefined;
    if (next === undefined) { setPlaying(false); return undefined; }
    const timer = setTimeout(() => setYear(next), PLAY_STEP);
    return () => clearTimeout(timer);
  }, [playing, next]);
  const play = () => { load(); if (!playing && next === undefined) setYear(line.from); setPlaying(value => !value); };

  const sampled = mapYear(year), original = year === situacion?.anio || !mapas;
  const extent = original ? situacion?.d : maps ? sampled === null ? '' : maps.findLast(map => map.anio <= sampled)?.d || '' : null;
  const note = en ? situacion?.note : situacion?.nota;
  const caption = !situacion ? '' : original ? `${tr('Extensión hacia', 'Extent around')} ${situacion.anio}${note ? `, ${note}` : ''}`
    : failed ? tr('No se ha podido cargar el mapa de ese año', 'The map of that year could not load')
      : extent === null ? tr('Cargando el mapa…', 'Loading the map…')
        : sampled === null ? tr('Los mapas empiezan en 1205', 'The maps begin in 1205')
          : extent ? `${tr('Extensión hacia', 'Extent around')} ${sampled}` : `${tr('Sin extensión propia en el mapa hacia', 'No extent of its own on the map around')} ${sampled}`;
  const box = mapas?.caja || situacion?.caja;
  const now = useMemo(() => line ? rulersIn(t.gobiernos, year, name) : null, [line, t.gobiernos, year, name]);
  const milestone = line && (t.evolucion || []).findLast(item => item.anio <= year);
  const at = value => `${(value - line.from) / (line.to - line.from) * 100}%`;
  const atlas = `/${en ? 'en' : 'es'}?atlas=1&escena=europa&anio=${mapas ? year : situacion?.anio}`;

  return <section className="territory-stage" aria-label={tr(`${t.nombre} a lo largo del tiempo`, `${t.nombre} through time`)}>
    <header className={`public-page-title territory-hero${situacion ? ' has-map' : ''}`}>
      <div className="territory-hero-copy">{children}</div>
      {situacion && <figure className="territory-map">
        <svg viewBox={box.join(' ')} role="img" aria-label={extent ? tr(`${t.nombre} en el mapa de Europa hacia ${original ? situacion.anio : sampled}`, `${t.nombre} on the map of Europe around ${original ? situacion.anio : sampled}`) : caption}>
          <use href="/mapas/europa-silueta.svg#tierra" className="territory-map-land"/>
          {!original && <path d={situacion.d} className="territory-map-reference" fillRule="evenodd"/>}
          {(extent || extent === null) && <path d={extent ?? situacion.d} className="territory-map-area" data-waiting={extent === null || undefined} fillRule="evenodd"/>}
        </svg>
        <figcaption><span>{caption}</span>{!original && <span className="territory-map-key">{tr('En puntos, hacia', 'Dotted, around')} {situacion.anio}</span>}<a href={atlas}>{tr('Ver toda Europa en ese año', 'See all of Europe that year')} <ArrowRight size={13} aria-hidden="true"/></a></figcaption>
      </figure>}
    </header>
    {line && <div className="territory-time" onPointerEnter={load} onFocus={load}>
      <div className="territory-time-year"><output htmlFor="territory-year">{year}</output>
        <div role="group" aria-label={tr('Recorrer los años', 'Move through the years')}>
          <button type="button" onClick={() => step(previous)} disabled={previous === undefined} aria-label={tr('Cambio anterior', 'Previous change')}><ChevronLeft size={18} aria-hidden="true"/></button>
          <button type="button" onClick={play} aria-pressed={playing} aria-label={playing ? tr('Parar', 'Stop') : tr('Reproducir la evolución', 'Play the evolution')}>{playing ? <Pause size={16} aria-hidden="true"/> : <Play size={16} aria-hidden="true"/>}</button>
          <button type="button" onClick={() => step(next)} disabled={next === undefined} aria-label={tr('Cambio siguiente', 'Next change')}><ChevronRight size={18} aria-hidden="true"/></button>
        </div>
      </div>
      <div className="territory-time-line">
        {!!line.strip.length && <div className="territory-houses" aria-hidden="true">{line.strip.map((house, index) => <span key={house.desde} data-tone={index % 2} data-current={year >= house.desde && year <= house.hasta && !(line.strip[index + 1]?.desde === year) || undefined} data-width={(house.hasta - house.desde) / (line.to - line.from) > .16 ? 'wide' : (house.hasta - house.desde) / (line.to - line.from) > .09 ? 'medium' : undefined}
          style={{left: at(house.desde), width: `${(house.hasta - house.desde) / (line.to - line.from) * 100}%`}} title={`${house.nombre || tr('Sin casa identificada', 'House not identified')} · ${house.desde}–${house.hasta}`} onClick={() => step(house.desde)}><i>{house.nombre}</i></span>)}</div>}
        <input id="territory-year" type="range" min={line.from} max={line.to} step="1" value={year} onChange={event => { setPlaying(false); move(Number(event.target.value)); }}
          aria-label={tr('Año', 'Year')} aria-valuetext={[year, now.shown.map(g => g.persona.nombre).join(', ')].filter(Boolean).join(': ')}/>
        <div className="territory-axis" aria-hidden="true">{(mapas?.cortes || []).map(cut => <b key={cut} style={{left: at(cut)}}/>)}{axisYears(line.from, line.to).map((value, index, all) => <span key={value} data-minor={all.length > 7 && index % 2 === 1 || undefined} style={{left: at(value)}}>{value}</span>)}</div>
      </div>
      <div className="territory-now">
        <div className="territory-now-rulers">
          {now.shown.map(g => { const image = personThumbnail(g.persona.id); return <a key={g.persona.id} href={g.persona.path || `/es/persona/${g.persona.slug}`}>
            <span className="territory-now-portrait">{image ? <img src={image.src} srcSet={image.srcSet} sizes="64px" alt="" decoding="async" style={{objectPosition: image.position}}/> : <Crown size={20} strokeWidth={1.3} aria-hidden="true"/>}</span>
            <span><strong>{g.persona.nombre}</strong><small>{g.englishTitle || g.titulo}{!g.propio && ` · ${g.territorios.slice(0, 2).join(', ')}${g.territorios.length > 2 ? tr(` y ${g.territorios.length - 2} más`, ` and ${g.territorios.length - 2} more`) : ''}`}</small><small>{g.desde === g.hasta ? g.desde : `${g.desde}–${g.hasta}`}</small></span>
          </a>; })}
          {now.more > 0 && <a className="territory-now-more" href={en ? '#succession' : '#sucesion'}>{tr(`y ${now.more} más`, `and ${now.more} more`)}</a>}
          {!now.shown.length && <p>{tr('Sin gobernante registrado en ese año.', 'No recorded ruler in that year.')}</p>}
        </div>
        {!!t.evolucion?.length && <p className="territory-now-milestone">{milestone && <><strong>{milestone.anio}</strong> {milestone.texto}</>}</p>}
      </div>
    </div>}
  </section>;
}
