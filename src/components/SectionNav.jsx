import {useEffect, useRef} from 'react';
import './section-nav.css';

// 15.7.0 · The index of a long profile (person, dynasty or territory). It stays below the header while
// the reader goes down the page, and marks the section on screen.
// `sections`: [href, label] with the hash of each section.
export default function SectionNav({sections, label}) {
  const nav = useRef(null);
  useEffect(() => {
    const bar = nav.current, root = document.documentElement, header = document.querySelector('.site-header');
    const links = Array.from(bar.querySelectorAll('a'));
    const targets = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));
    let last;
    function mark() {
      const point = bar.getBoundingClientRect().bottom + 45;
      const i = targets.findLastIndex(node => node && node.getBoundingClientRect().top <= point);
      const current = window.scrollY + window.innerHeight >= root.scrollHeight - 2 ? links.at(-1) : links[Math.max(0, i)];
      if (current === last) return;
      last?.removeAttribute('aria-current');
      current.setAttribute('aria-current', 'location');
      if (bar.scrollWidth > bar.clientWidth) bar.scrollLeft = current.offsetLeft - 16;
      last = current;
    }
    function resize() {
      root.style.setProperty('--header-height', `${header?.offsetHeight || 0}px`);
      mark();
    }
    const observer = header && window.ResizeObserver && new window.ResizeObserver(resize);
    observer?.observe(header);
    resize();
    window.addEventListener('scroll', mark, {passive: true});
    return () => { observer?.disconnect(); window.removeEventListener('scroll', mark); };
  }, [sections]);
  return <nav ref={nav} className="section-nav" aria-label={label}>
    {sections.map(([href, text]) => <a key={href} href={href}>{text}</a>)}
  </nav>;
}
