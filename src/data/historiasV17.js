import atletaDeCristo from './storiesV17/atletaDeCristo.js';
// Guided stories added after V16. Spanish and English are published together.
export const STORY_DRAFTS_V17=[atletaDeCristo];
const content=(story,en=false)=>({
 id:story.id,titulo:en?story.enTitle:story.esTitle,subtitulo:en?story.enSubtitle:story.esSubtitle,
 descripcion:en?story.enDescription:story.esDescription,disponible:true,recomendadas:story.related,
 fuentes:story.sources.map(s=>({...s,localizador:en?s.localizadorEn:s.localizador})),
 pasos:story.chapters.map(c=>({anio:c.anio,persona:c.personas[0],personas:c.personas,titulo:en?c.enTitle:c.esTitle,texto:en?c.en:c.es,
  fuentes:c.sourceRefs.map(i=>({...story.sources[i],localizador:en?story.sources[i].localizadorEn:story.sources[i].localizador}))})),
});
export const STORIES_V17_ES=STORY_DRAFTS_V17.map(story=>content(story));
export const STORIES_V17_EN=Object.fromEntries(STORY_DRAFTS_V17.map(story=>[story.id,{enSlug:story.enSlug,content:content(story,true)}]));
