import {ArrowRight} from 'lucide-react';
import StoryCover from './StoryCover.jsx';

// What a story shares with this one (generate-historias-relacionadas): the reason to read it.
function Shared({shared, en}) {
  if (!shared) return null;
  const {personas = [], territorios = [], anios} = shared;
  const list = values => new Intl.ListFormat(en ? 'en-GB' : 'es', {type: 'conjunction'}).format(values);
  const rows = [
    personas.length > 0 && [en ? 'People' : 'Personajes', list(personas)],
    territorios.length > 0 && [en ? 'Territories' : 'Territorios', list(territorios)],
    anios && [en ? 'Same years' : 'Misma época', anios.join('–')],
  ].filter(Boolean);
  if (!rows.length) return null;
  return <dl className="story-shared" data-title={en ? 'In common with this story' : 'En común con esta historia'}>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

// The closest story opens large at the end of the last chapter; the presentation of a story lists them alike.
export default function StoryRecommendations({items = [], locale = 'es', ending = true}) {
  if (!items.length) return null;
  const en = locale === 'en';
  return <section className="story-next-reading" id="seguir-leyendo" data-ending={ending || undefined} aria-labelledby="story-next-title">
    <h2 id="story-next-title">{ending ? en ? 'Keep reading' : 'Para seguir leyendo' : en ? 'Related stories' : 'Historias relacionadas'}</h2>
    <div className="story-follow-list">{items.map((item, index) => {
      const spanish = en && item.disponible && !item.path.startsWith('/en/'), lead = ending && index === 0;
      const content = <><StoryCover cover={item.portada} sizes={lead ? '(max-width: 700px) 100vw, 420px' : '(max-width: 700px) 40vw, 400px'}/><div>
        <h3>{item.titulo}</h3><p>{item.subtitulo}</p><Shared shared={item.comparte} en={en}/>
        {(spanish || !item.disponible) && <small>{item.disponible ? 'In Spanish' : en ? 'In preparation' : 'En preparación'}</small>}
        {lead && <span className="story-follow-go">{en ? 'Read this story' : 'Leer esta historia'} <ArrowRight size={16} aria-hidden="true"/></span>}
      </div></>;
      return item.disponible ? <a key={item.id} className="story-follow-card" data-tono={item.portada?.tono} href={item.path}>{content}</a> : <article key={item.id} className="story-follow-card is-coming">{content}</article>;
    })}</div>
  </section>;
}
