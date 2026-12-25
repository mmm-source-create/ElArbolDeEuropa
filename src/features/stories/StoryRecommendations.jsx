import StoryCover from './StoryCover.jsx';
export default function StoryRecommendations({items=[],locale='es'}) {
 if(!items.length)return null;
 const en=locale==='en';
 return <section className="story-next-reading" id="seguir-leyendo" aria-labelledby="story-next-title"><h2 id="story-next-title">{en?'Keep reading':'Para seguir leyendo'}</h2><div className="story-follow-list">{items.map(item=>{
  const spanish=en&&item.disponible&&!item.path.startsWith('/en/');
  const content=<><StoryCover cover={item.portada} sizes="(max-width: 700px) 100vw, 260px"/><div><h3>{item.titulo}</h3><p>{item.subtitulo}</p>{(spanish||!item.disponible)&&<small>{item.disponible?'In Spanish':en?'In preparation':'En preparación'}</small>}</div></>;
  return item.disponible?<a key={item.id} className="story-follow-card" data-tono={item.portada?.tono} href={item.path}>{content}</a>:<article key={item.id} className="story-follow-card is-coming">{content}</article>;
 })}</div></section>;
}
