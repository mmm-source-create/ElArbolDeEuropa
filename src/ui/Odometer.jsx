import {useEffect, useRef, useState} from 'react';
import useReducedMotion from './useReducedMotion.js';
import './motion.css';

export default function Odometer({value, locale = 'es'}) {
  const node = useRef(null);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!node.current || typeof IntersectionObserver !== 'function') return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {setVisible(true); observer.disconnect();}
    // 14.5.1 · Wait until the whole figure is well inside the window: at its lower edge the count ended before anyone saw it.
    }, {threshold: 1, rootMargin: '0px 0px -14% 0px'});
    observer.observe(node.current);
    return () => observer.disconnect();
  }, [value]);
  if (!Number.isFinite(value)) return <span>{value ?? '—'}</span>;
  const formatted = new Intl.NumberFormat(locale).format(value);
  // 8.4.2 · The static HTML and the first render carry the plain number: crawlers and readers without
  // JavaScript read «3.262», not the twenty digits of each reel. The reels appear only to animate.
  if (!visible || reduced) return <span ref={node} className="ui-odometer">{formatted}</span>;
  return <span ref={node} className="ui-odometer is-animated">
    <span className="ui-sr-only">{formatted}</span>
    <span aria-hidden="true" className="ui-odometer-visual">{[...formatted].map((character, index) => /\d/.test(character)
      ? <span key={index} className="ui-odometer-digit"><span className="ui-odometer-width">{character}</span><span key={`${index}:${character}`} className="ui-odometer-reel" style={{'--digit': Number(character), '--delay': `${index * 45}ms`}}>{Array.from({length: 20}, (_, n) => <span key={n}>{n % 10}</span>)}</span></span>
      : <span key={index}>{character}</span>)}</span>
  </span>;
}
