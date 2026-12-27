import {useEffect, useId, useState} from 'react';

const FROM = 1200, TO = 1800, SPAN = TO - FROM;
const TICKS = [1200, 1300, 1400, 1500, 1600, 1700, 1800];
// Six kingdoms fit a phone; the rest are hidden there by the style sheet.
const ON_PHONE = new Set([0, 3, 4, 6, 8, 9]);
const COPY = {
  es: {reigned: 'Reinaba en', none: 'Sin soberano'},
  en: {reigned: 'Reigning in', none: 'No sovereign'},
};
const left = year => `${(year - FROM) / SPAN * 100}%`;

// Twelve kingdoms from 1200 to 1800, each with the houses that held it. The slider says who reigned in each one.
export default function KingdomChart({kingdoms, year, locale = 'es'}) {
  const copy = COPY[locale], id = useId();
  const [chosen, setChosen] = useState(year);
  useEffect(() => { setChosen(year); }, [year]);
  return <div className="home-chart" style={{'--chosen': (chosen - FROM) / SPAN}}>
    <div className="home-chart-head">
      <label htmlFor={id}>{copy.reigned} <span className="home-year">{chosen}</span></label>
      <div className="home-chart-scale">
        <input id={id} type="range" min={FROM} max={TO} step="1" value={chosen} onChange={event => setChosen(Number(event.target.value))}/>
        <div className="home-chart-ticks" aria-hidden="true">{TICKS.map(tick => <span key={tick} style={{left: left(tick)}}>{tick}</span>)}</div>
      </div>
    </div>
    <ul>{kingdoms.rows.map((row, index) => {
      const reign = row.rulers.find(([from, to]) => from <= chosen && chosen <= to), [name, slug] = reign ? kingdoms.people[reign[2]] : [];
      return <li key={row.name} data-phone={ON_PHONE.has(index) || undefined}>
        <span className="home-chart-kingdom">{row.name}</span>
        <span className="home-chart-bar" aria-hidden="true">{row.houses.map(([from, to, house, color]) =>
          <i key={from} title={`${house}, ${from}–${to}`} style={{left: left(from), width: `calc(${(Math.min(to + 1, TO) - from) / SPAN * 100}% - 2px)`, '--house': color}}><b>{house}</b></i>)}</span>
        <span className="home-chart-ruler">{name ? <a href={kingdoms.base + slug}>{name}</a> : copy.none}</span>
      </li>;
    })}</ul>
  </div>;
}
