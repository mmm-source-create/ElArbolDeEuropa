import './crowny.css';

// Crowny, the crown of the logo with arms and legs. Decorative: the words beside it carry the message.
// It never goes next to biographies, sources, maps or events (docs/crowny.md).
export default function Crowny({pose, size = 120, className = ''}) {
  return <span className={`crowny ${className}`.trim()} style={{'--crowny-size': `${size}px`}} aria-hidden="true" dangerouslySetInnerHTML={{__html: pose}}/>;
}
