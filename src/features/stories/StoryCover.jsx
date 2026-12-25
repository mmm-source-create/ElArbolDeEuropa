import './storyCover.css';

// The cover of a story (src/content/historias/portadas.js): a work, a territory with its people or their portraits.
// It is decoration beside the title, so it stays out of the reading order; the story page gives the credit.
export default function StoryCover({cover, sizes = '(max-width: 600px) 46vw, 280px', eager = false}) {
  if (!cover) return <span className="story-cover" data-tipo="vacia" aria-hidden="true"/>;
  const {tipo, obra, mapa, retratos = []} = cover, loading = eager ? undefined : 'lazy';
  return <span className="story-cover" data-tipo={tipo} data-tono={cover.tono} aria-hidden="true">
    {obra && <img src={obra.src} srcSet={obra.srcSet} sizes={sizes} width={obra.width} height={obra.height} alt="" loading={loading} decoding="async" style={{objectPosition: obra.foco}}/>}
    {mapa && <svg className="story-cover-map" viewBox="0 0 120 120" focusable="false">
      <use href="/mapas/europa-silueta.svg#tierra" className="story-cover-land" transform={`scale(${(120 / mapa[0][2]).toFixed(4)}) translate(${-mapa[0][0]} ${-mapa[0][1]})`}/>
      <path d={mapa[1]} className="story-cover-area" fillRule="evenodd"/>
    </svg>}
    {retratos.length > 0 && <span className="story-cover-people" data-count={retratos.length}>{retratos.map(person => <img key={person.id} src={person.src} srcSet={person.srcSet} sizes={retratos.length > 1 || mapa ? '200px' : sizes} alt="" loading={loading} decoding="async" style={{objectPosition: person.posicion}}/>)}</span>}
  </span>;
}

export function CoverCredit({cover, locale = 'es'}) {
  const work = cover?.obra;
  if (!work) return null;
  const en = locale === 'en', copy = work[en ? 'en' : 'es'];
  // Some dates come from Commons in both languages: «Finales del siglo XVI / Late 16th century».
  const dates = String(work.date || '').split(' / '), date = dates[en ? dates.length - 1 : 0];
  return <p className="story-cover-credit">{en ? 'Cover' : 'Portada'}: <a href={work.source} target="_blank" rel="noreferrer">{copy.title}</a>, {[copy.artist, date].filter(Boolean).join(', ')} · <a href={work.licenseUrl} target="_blank" rel="noreferrer license">{copy.license}</a></p>;
}
