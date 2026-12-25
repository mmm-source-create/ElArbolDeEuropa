import { parseMonth } from '../../domain/time/atlasDate.js';
export const STORY_PROGRESS_KEY = 'eade.storyProgress.v1';
// 7.5.1 · A chapter of 1789–1815 may carry its month (fecha, YYYY-MM): the Atlas opens that month's map.
const STEP_MONTHS = {es: ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'], en: ['January','February','March','April','May','June','July','August','September','October','November','December']};
export const stepMonth = step => { const month = parseMonth(step?.fecha); return month && Number(month.slice(0, 4)) === step.anio ? month : null; };
export function stepDateLabel(step, locale = 'es') {
  const month = stepMonth(step);
  if (!month) return String(step?.anio ?? '');
  const name = STEP_MONTHS[locale === 'en' ? 'en' : 'es'][Number(month.slice(5)) - 1];
  return locale === 'en' ? `${name} ${step.anio}` : `${name} de ${step.anio}`;
}
export function storyPath(slug, chapter = null) {
  return `/es/historia/${encodeURIComponent(slug)}${chapter ? `/capitulo/${chapter}` : ''}`;
}
export function normalizeStoryProgress(value, id, count) {
  const revised = id === 'balduino-saladino' ? {1:1,2:2,3:4,4:5,5:7,6:8} : id === 'republica-nobles' ? {1:2,2:3,3:4,4:6,5:7,6:8,7:10,8:11,9:12,10:13,11:14,12:15,13:16} : null;
  if (revised && value?.revision !== 604) return {last:revised[value?.last]||1,read:[...new Set((Array.isArray(value?.read)?value.read:[]).map(n=>revised[n]).filter(Boolean))]};

  if(id==='reino-partido-dos' && count===7 && value?.revision!==4) {
    const chapters={2:1,4:3,5:5,6:5,7:6,8:7};
    return {last:chapters[value?.last]||1,read:[...new Set((Array.isArray(value?.read)?value.read:[]).map(n=>chapters[n]).filter(Boolean))]};
  }
  // The two Barbarossa chapters precede Sicily in the expanded Third Crusade.
  const legacyCrusade = id === 'ricardo-felipe-cruzada' && count >= 8 && value?.revision !== 2;
  const legacyBurgundy = id === 'borgona' && count >= 17 && value?.revision !== 3;
  const valid = n => Number.isInteger(n) && n > 0 && n <= (legacyCrusade ? 6 : legacyBurgundy ? 11 : count);
  const chapter = n => legacyCrusade && n >= 2 ? n + 2 : legacyBurgundy && n >= 8 ? n + 6 : n;
  return {last:valid(value?.last) ? chapter(value.last) : 1,
    read:[...new Set(Array.isArray(value?.read) ? value.read.filter(valid).map(chapter) : [])]};
}
export function readStoryProgress(storage, id, count) {
  try {
    const all=JSON.parse(storage.getItem(STORY_PROGRESS_KEY))||{};
    if(id.startsWith('emperadores') && all.emperadores && all.emperadores.revision!==604) {
      const old=all.emperadores;
      for(const [key,start,end] of [['emperadores',0,6],['emperadores-reforma',6,12],['emperadores-sucesion',12,19]]) {
        if(key!=='emperadores' && all[key])continue;
        all[key]={revision:604,last:old.last>start&&old.last<=end?old.last-start:1,read:(Array.isArray(old.read)?old.read:[]).filter(n=>n>start&&n<=end).map(n=>n-start)};
      }
      try {storage.setItem(STORY_PROGRESS_KEY,JSON.stringify(all));}catch { /* Storage can be read-only. */ }
    }
    return normalizeStoryProgress(all[id],id,count);
  }
  catch { return { last: 1, read: [] }; }
}
export function saveStoryProgress(storage, id, count, chapter) {
  const progress = readStoryProgress(storage, id, count);
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > count) return progress;
  const next = { last: chapter, read: [...new Set([...progress.read, chapter])], at: Date.now(),
    ...(['balduino-saladino','republica-nobles','emperadores','emperadores-reforma','emperadores-sucesion'].includes(id) ? {revision:604} : id === 'reino-partido-dos' && count===7 ? {revision:4} : id === 'ricardo-felipe-cruzada' && count >= 8 ? {revision:2} : id === 'borgona' && count >= 17 ? {revision:3} : {}) };
  try {
    let all; try { all = JSON.parse(storage.getItem(STORY_PROGRESS_KEY)); } catch { /* Recover corrupt storage. */ }
    storage.setItem(STORY_PROGRESS_KEY, JSON.stringify({ ...(all && typeof all === 'object' && !Array.isArray(all) ? all : {}), [id]: next }));
  } catch { /* Reading remains possible with storage disabled. */ }
  return next;
}
export function storyStepIds(story, chapter) {
  const step = story.pasos?.[chapter - 1];
  return [...new Set(step?.personas || [step?.persona])].filter(Boolean);
}
export function storyPeopleIds(story) {
  return [...new Set([...(story.protagonists || []).map(p => p.id), ...(story.pasos || []).flatMap((_, i) => storyStepIds(story, i + 1))])].filter(Boolean);
}
export function storyChapterPath(story, chapter = null, locale = 'es') {
  if (locale === 'en') {
    const base = story.storyPath || story.path?.replace(/\/chapter\/[1-9][0-9]*$/, '');
    return `${base}${chapter ? `/chapter/${chapter}` : ''}`;
  }
  return storyPath(story.slug, chapter);
}
export function storyAtlasUrl(story, chapter, locale = story.path?.startsWith('/en/') ? 'en' : 'es') {
  const step = story.pasos?.[chapter - 1];
  const atlasRoot = locale === 'en' ? '/en' : '/es';
  if (!step) return `${atlasRoot}?atlas=1`;
  const params = new URLSearchParams({ atlas: '1', vista: 'ambos', anio: String(step.anio), historia: story.id, paso: String(chapter), regreso: storyChapterPath(story, chapter, locale) });
  if (stepMonth(step)) params.set('fecha', stepMonth(step));
  storyPeopleIds(story).forEach(id => params.append('seleccion', id));
  storyStepIds(story, chapter).forEach(id => params.append('resaltar', id));
  return `${atlasRoot}?${params}`;
}
export function safeStoryReturn(search) {
  const path = new URLSearchParams(search).get('regreso');
  return /^(?:\/es\/historia\/[a-z0-9]+(?:-[a-z0-9]+)*\/capitulo|\/en\/story\/[a-z0-9]+(?:-[a-z0-9]+)*\/chapter)\/[1-9][0-9]*$/.test(path || '') ? path : null;
}

// Catalogue records deliberately omit the full chapter content. The Atlas resolves
// the story ID and chapter, including its year and people, on arrival.
export function catalogStoryAtlasUrl(story,chapter=1,locale='es') {
 const path=story.path || `/es/historia/${story.slug}`;
 const params=new URLSearchParams({atlas:'1',vista:'ambos',historia:story.id,paso:String(chapter),regreso:`${path}/${locale==='en'?'chapter':'capitulo'}/${chapter}`});
 return `/${locale === 'en' ? 'en' : 'es'}?${params}`;
}
