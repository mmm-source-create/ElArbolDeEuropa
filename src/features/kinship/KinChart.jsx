// V17 · The family chart of a question page: static HTML with a link to each person. The grid places the people of the
// scene (kinScene.js) and one SVG underneath draws the lines, so it fits a phone without a separate version.
import React from 'react';
import {sceneStrokes} from './kinScene.js';
import './kinChart.css';

export default function KinChart({scene, people, caption, locale = 'es'}) {
  const en = locale === 'en';
  const byId = new Map(people.map(person => [person.id, person]));
  const {nodes, cols, rows, ends = []} = scene;
  const order = [...nodes].sort((a, b) => a.y - b.y || a.x - b.x);
  return <figure className={`kin-chart${cols > 3 ? ' is-tight' : ''}`} style={{'--kin-cols': cols, '--kin-rows': rows}}>
    <div className="kin-chart-stage">
      <svg viewBox={`0 0 ${cols} ${rows}`} preserveAspectRatio="none" aria-hidden="true">
        {sceneStrokes(scene).map((line, i) => <polyline key={i} points={line.points.map(point => point.join(',')).join(' ')} className={line.marriage ? 'is-marriage' : undefined}/>)}
      </svg>
      <ul>{order.map(node => {
        const person = byId.get(node.id);
        return <li key={node.id} style={{gridColumn: `${node.x * 2 + 1} / span 2`, gridRow: node.y + 1}}>
          <a href={person.path} className={ends.includes(node.id) ? 'is-end' : undefined}>
            {person.retrato ? <img src={person.retrato.src} srcSet={person.retrato.srcSet} sizes="64px" width="64" height="80" alt="" decoding="async" style={{objectPosition: person.retrato.position}}/> : <span className="kin-initial" aria-hidden="true">{person.nombre[0]}</span>}
            <strong>{person.corto || person.nombre}</strong><small>{person.nota || person.fechas}</small>
          </a>
        </li>;
      })}</ul>
    </div>
    <figcaption>{caption} <span>{en ? 'Solid line: parent and child. Dashed line: marriage.' : 'Línea continua: padres e hijos. Discontinua: matrimonio.'}</span></figcaption>
  </figure>;
}
