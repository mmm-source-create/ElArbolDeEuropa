import React, {useEffect, useRef, useState} from 'react';

// 8.7.2: readers are credited in the same pills as MapChart or Heraldicon; a tap opens a short note on their contribution.
export default function AckPeople({people, locale = 'es'}) {
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  useEffect(() => {
    if (open == null) return undefined;
    const outside = event => { if (!ref.current?.contains(event.target)) setOpen(null); };
    const escape = event => { if (event.key === 'Escape') setOpen(null); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open]);
  const close = locale === 'en' ? 'Close' : 'Cerrar';
  return <div className="public-info-links public-ack-people" ref={ref}>
    {people.map(([name, contribution], index) => {
      const id = `ack-note-${index}`;
      const isOpen = open === index;
      return <span className="public-ack-person" key={name}>
        <button type="button" aria-expanded={isOpen} aria-controls={isOpen ? id : undefined} onClick={() => setOpen(isOpen ? null : index)}>{name}</button>
        {isOpen && <span className="public-ack-note" id={id} role="note">
          <strong>{name}</strong>
          <span>{contribution}</span>
          <button type="button" className="public-ack-close" aria-label={close} onClick={() => setOpen(null)}>×</button>
        </span>}
      </span>;
    })}
  </div>;
}
