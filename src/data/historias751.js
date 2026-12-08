import bastillaWaterloo from './stories751/bastillaWaterloo.js';
// 7.5.1 · «De la Bastilla a Waterloo», a guided story of 1789–1815 whose chapters carry their month (fecha), so
// that the Atlas opens the monthly map of each one. Spanish and English are published together.
export const STORY_DRAFTS_751=[bastillaWaterloo];
const content=(story,en=false)=>({
 id:story.id,titulo:en?story.enTitle:story.esTitle,subtitulo:en?story.enSubtitle:story.esSubtitle,
 descripcion:en?story.enDescription:story.esDescription,disponible:true,recomendadas:story.related,fuentes:story.sources,
 pasos:story.chapters.map(c=>({anio:c.anio,fecha:c.fecha,persona:c.personas[0],personas:c.personas,titulo:en?c.enTitle:c.esTitle,texto:en?c.en:c.es,fuentes:c.sourceRefs.map(i=>story.sources[i])})),
});
export const STORIES_751_ES=STORY_DRAFTS_751.map(story=>content(story));
export const STORIES_751_EN=Object.fromEntries(STORY_DRAFTS_751.map(story=>[story.id,{enSlug:story.enSlug,content:content(story,true)}]));
