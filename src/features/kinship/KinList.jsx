// V17 · The charts of the question pages that are not one tree: monarchs of a year, weddings between relatives and who
// received each territory. Rows come checked from scripts/generate/generate-preguntas.mjs.
import React from 'react';
import './kinChart.css';

const Face = ({person}) => person.retrato
  ? <img src={person.retrato.src} srcSet={person.retrato.srcSet} sizes="64px" width="64" height="80" alt="" loading="lazy" decoding="async" style={{objectPosition: person.retrato.position}}/>
  : <span className="kin-initial" aria-hidden="true">{person.nombre[0]}</span>;

export default function KinList({chart, people, caption}) {
  const byId = new Map(people.map(person => [person.id, person]));
  return <figure className={`kin-chart kin-list is-${chart.tipo}`}>
    <ul>{chart.filas.map(row => <li key={row.ids.join('-')}>
      <span className="kin-list-people">{row.ids.map(id => { const person = byId.get(id); return <a key={id} href={person.path}><Face person={person}/><strong>{person.corto || person.nombre}</strong></a>; })}</span>
      {row.tierras ? <span className="kin-list-lands">{row.tierras.map(land => land.path ? <a key={land.nombre} href={land.path}>{land.nombre}</a> : <span key={land.nombre}>{land.nombre}</span>)}</span>
        : <span className="kin-list-text">{row.texto}{row.anio && <small>{row.anio}</small>}</span>}
    </li>)}</ul>
    <figcaption>{caption}</figcaption>
  </figure>;
}
