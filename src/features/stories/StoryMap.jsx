// The animated map of a story, on its first page: its years are those of the chapters.
import {useMemo, useState} from 'react';
import AnimatedHouseMap, {YearScale} from '../public/AnimatedHouseMap.jsx';
import {storyChapterPath} from './storyModel.js';

export default function StoryMap({map: source, data, locale = 'es'}) {
  const en = locale === 'en', {pasos} = data;
  const years = useMemo(() => [...new Set(pasos.map(p => p.anio))].filter(y => y >= source.from && y <= source.to).sort((a, b) => a - b), [pasos, source]);
  const map = useMemo(() => ({...source, from: years[0], to: years.at(-1), start: years[0]}), [source, years]);
  const [year, setYear] = useState(map.start);
  const scale = years.includes(year) ? years : [...years, year].sort((a, b) => a - b);
  const reached = years.filter(y => y <= year).at(-1);
  const chapters = pasos.map((p, i) => ({...p, n: i + 1})).filter(p => p.anio === reached);
  return <section className="story-map" id={en ? 'map' : 'mapa'}>
    <h2>{en ? 'The story on the map' : 'La historia en el mapa'}</h2>
    <AnimatedHouseMap map={map} year={year} years={years} onYear={setYear} en={en}><YearScale years={scale} year={year} onYear={setYear} en={en}/></AnimatedHouseMap>
    <ul className="story-map-chapters">{chapters.map(p => <li key={p.n}><a href={storyChapterPath(data, p.n, locale)}><span>{p.anio}</span>{p.titulo}</a></li>)}</ul>
  </section>;
}
