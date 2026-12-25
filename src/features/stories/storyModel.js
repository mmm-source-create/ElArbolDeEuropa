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
// Where a chapter saved by an older edition of its story is now. `null`: the chapters have not moved.
function movedChapters(id, count, revision) {
  if (id === 'balduino-saladino' && revision !== 604) return {1:1,2:2,3:4,4:5,5:7,6:8};
  if (id === 'republica-nobles' && revision !== 604) return {1:2,2:3,3:4,4:6,5:7,6:8,7:10,8:11,9:12,10:13,11:14,12:15,13:16};
  if (id === 'reino-partido-dos' && count === 7 && revision !== 4) return {2:1,4:3,5:5,6:5,7:6,8:7};
  // The two Barbarossa chapters precede Sicily in the expanded Third Crusade.
  if (id === 'ricardo-felipe-cruzada' && count >= 8 && revision !== 2) return {1:1,2:4,3:5,4:6,5:7,6:8};
  if (id === 'borgona' && count >= 17 && revision !== 3) return {1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:14,9:15,10:16,11:17};
  return null;
}
// `read`: the chapters that were opened. `done` (14.9.0): those read to the end.
export function normalizeStoryProgress(value, id, count) {
  const moved = movedChapters(id, count, value?.revision);
  const chapter = n => moved ? moved[n] : Number.isInteger(n) && n > 0 && n <= count ? n : undefined;
  const chapters = list => [...new Set((Array.isArray(list) ? list : []).map(chapter).filter(Boolean))];
  const read = chapters(value?.read);
  // Before 14.9.0 opening a chapter was enough: a story with every chapter opened had been given as finished.
  const done = Array.isArray(value?.done) ? chapters(value.done) : count > 0 && read.length === count ? read : [];
  return {last: chapter(value?.last) || 1, read, done};
}
// The chapter where the reader goes on: the last one opened or, once finished, the next one pending.
export function resumeChapter({last, done = []}, count) {
  if (!done.includes(last)) return last;
  const pending = n => !done.includes(n);
  const chapters = Array.from({length: count}, (_, i) => i + 1);
  return chapters.find(n => n > last && pending(n)) || chapters.find(pending) || last;
}
// A chapter counts as finished when its end has been on screen and a third of its reading time has passed.
export const chapterSeconds = text => Math.max(4, Math.round(String(text || '').trim().split(/\s+/).length / 230 * 60 / 3));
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
  catch { return { last: 1, read: [], done: [] }; }
}
const PROGRESS_REVISIONS = {'balduino-saladino': 604, 'republica-nobles': 604, emperadores: 604, 'emperadores-reforma': 604, 'emperadores-sucesion': 604};
function progressRevision(id, count) {
  if (id === 'reino-partido-dos' && count === 7) return 4;
  if (id === 'ricardo-felipe-cruzada' && count >= 8) return 2;
  if (id === 'borgona' && count >= 17) return 3;
  return PROGRESS_REVISIONS[id];
}
// Opening a chapter saves it as visited; `finished` marks it as read to the end (true) or takes the mark away (false).
export function saveStoryProgress(storage, id, count, chapter, finished) {
  const progress = readStoryProgress(storage, id, count);
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > count) return progress;
  const others = progress.done.filter(n => n !== chapter), revision = progressRevision(id, count);
  const next = {last: chapter, read: [...new Set([...progress.read, chapter])],
    done: finished === undefined ? progress.done : finished ? [...others, chapter] : others,
    at: Date.now(), ...(revision ? {revision} : {})};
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
