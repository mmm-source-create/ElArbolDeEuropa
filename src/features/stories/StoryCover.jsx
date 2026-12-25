import './storyCover.css';

// The cover of a story (src/content/historias/portadas.js): one work or the portrait of its main person.
// It is decoration beside the title, so it stays out of the reading order; the story page gives the credit.
export default function StoryCover({cover, sizes = '(max-width: 600px) 46vw, 280px', eager = false}) {
  if (!cover) return <span className="story-cover" data-tipo="vacia" aria-hidden="true"/>;
  const {tipo, tono, obra} = cover;
  return <span className="story-cover" data-tipo={tipo} data-tono={tono} aria-hidden="true">
    <img src={obra.src} srcSet={obra.srcSet} sizes={sizes} width={obra.width} height={obra.height} alt="" loading={eager ? undefined : 'lazy'} decoding="async" style={{objectPosition: obra.foco}}/>
  </span>;
}

export function CoverCredit({cover, locale = 'es'}) {
  const work = cover?.obra;
  if (!work) return null;
  const en = locale === 'en', copy = work[en ? 'en' : 'es'];
  // Some dates come from Commons in both languages: «Finales del siglo XVI / Late 16th century».
  const dates = String(copy.date || '').split(' / '), date = dates[en ? dates.length - 1 : 0];
  return <p className="story-cover-credit">{en ? 'Cover' : 'Portada'}: <a href={work.source} target="_blank" rel="noreferrer">{copy.title}</a>{[copy.artist, date].filter(Boolean).map(part => `, ${part}`).join('')} · {work.licenseUrl ? <a href={work.licenseUrl} target="_blank" rel="noreferrer license">{copy.license}</a> : copy.license}</p>;
}
