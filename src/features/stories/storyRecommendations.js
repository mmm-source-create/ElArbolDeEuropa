import {slugPublico} from '../../domain/people/personLabels.js';
export function storyRecommendations(story,stories) {
 const people=new Set((story.pasos||[]).flatMap(step=>step.personas||[step.persona]));
 const named=story.recomendadas?.length?story.recomendadas:stories.filter(item=>item.id!==story.id&&item.disponible&&item.pasos?.length)
  .map(item=>({id:item.id,score:new Set(item.pasos.flatMap(step=>step.personas||[step.persona]).filter(id=>people.has(id))).size}))
  .filter(item=>item.score>0).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).slice(0,3).map(item=>item.id);
 return [...new Set(named)].filter(id=>id!==story.id).map(id=>stories.find(item=>item.id===id)).filter(Boolean).map(item=>({id:item.id,titulo:item.titulo,subtitulo:item.subtitulo||'',disponible:Boolean(item.disponible&&item.pasos?.length),path:`/es/historia/${slugPublico(item.titulo)}`}));
}

// 14.9.0 · The three stories closest to one: people in common weigh most, then the territories that few stories name,
// the years they overlap and the collection. The ones chosen by hand in `recomendadas` go first at equal closeness.
const MIN_SHARED_YEARS=5;
// A territory named once in both is a passing mention.
const MIN_MENTIONS=2;
export function relatedStories(story,stories,limit=3) {
 const naming=new Map();
 for(const item of stories)for(const place of item.places.keys())naming.set(place,(naming.get(place)||0)+1);
 const rarity=place=>Math.log(stories.length/naming.get(place));
 return stories.filter(item=>item.id!==story.id).map(item=>{
  const byWeight=(map,other,weigh=()=>1)=>[...map.keys()].filter(key=>other.has(key)).sort((a,b)=>(map.get(b)+other.get(b))*weigh(b)-(map.get(a)+other.get(a))*weigh(a));
  const people=byWeight(story.people,item.people),places=byWeight(story.places,item.places,rarity).filter(place=>Math.max(story.places.get(place),item.places.get(place))>=MIN_MENTIONS);
  const from=Math.max(story.from,item.from),to=Math.min(story.to,item.to),overlap=Math.max(0,to-from);
  const score=Math.min(people.length,6)*2+Math.min(places.reduce((sum,place)=>sum+rarity(place),0),6)
   +(people.length?3:1.5)*overlap/Math.max(1,Math.min(story.to-story.from,item.to-item.from))
   +(item.collections.some(id=>story.collections.includes(id))?1:0)+(story.chosen.includes(item.id)?people.length||places.length?5:1:0);
  return {id:item.id,score,people:people.slice(0,3),places:places.slice(0,3),years:overlap>=MIN_SHARED_YEARS?[from,to]:null};
 }).filter(item=>item.people.length||item.places.length||item.years).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).slice(0,limit);
}
