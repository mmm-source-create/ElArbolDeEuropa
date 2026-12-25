import {normalizarBusquedaPublica} from '../../domain/people/personLabels.js';
import {centuriesBetween} from '../public/centuries.js';
import {normalizeStoryProgress,resumeChapter} from './storyModel.js';
import {STORY_COLLECTIONS,collectionLabels,storyCollections} from './storyThemes.js';

export const STORY_ORDERS=['featured','chronological','shortest','alphabetical'];
export const STORY_STATES=['new','started','finished'];
export const storyTitle=story=>story.nombre||story.titulo;
export const storySummary=story=>story.subtitulo||story.description||story.descripcion;
export const storyChapters=story=>Array.isArray(story.pasos)?story.pasos.length:story.pasos||0;
export const storyPeriod=story=>Number.isFinite(story.desde)?story.desde===story.hasta?String(story.desde):`${story.desde}–${story.hasta}`:'';

export function storyReading(story,progress={}) {
  const count=storyChapters(story),saved=normalizeStoryProgress(progress[story.id],story.id,count);
  const read=Math.min(saved.read.length,count),done=Math.min(saved.done.length,count);
  return {count,read,done,last:resumeChapter(saved,count),state:!read?'new':done<count?'started':'finished'};
}

export const inCollection=(story,id)=>(story.colecciones||storyCollections(story.id)).includes(id);
// Stories under way, the last one opened first.
export function startedStories(items,progress={}) {
  return items.filter(story=>storyReading(story,progress).state==='started').sort((a,b)=>(progress[b.id]?.at||0)-(progress[a.id]?.at||0));
}

export function storyFacets(items,progress={}) {
  const siglos={},estados={};
  for(const story of items){
    for(const century of centuriesBetween(story.desde,story.hasta))siglos[century]=(siglos[century]||0)+1;
    const {state}=storyReading(story,progress);estados[state]=(estados[state]||0)+1;
  }
  const colecciones=STORY_COLLECTIONS.map(c=>[c.id,items.filter(s=>inCollection(s,c.id)).length]).filter(([,n])=>n);
  return {siglos,estados,colecciones};
}

export function filterStories(items,{query='',collection='',century='',state=''}={},progress={},locale='es') {
  const words=normalizarBusquedaPublica(query).split(/\s+/).filter(Boolean);
  return items.filter(story=>{
    const text=normalizarBusquedaPublica([story.nombre,story.titulo,story.subtitulo,story.descripcion,story.description,...collectionLabels(story,locale)].filter(Boolean).join(' '));
    return words.every(word=>text.includes(word))
      &&(!collection||inCollection(story,collection))
      &&(!century||centuriesBetween(story.desde,story.hasta).includes(Number(century)))
      &&(!state||storyReading(story,progress).state===state);
  });
}

export function orderStories(items,order,locale='es') {
  const byTitle=(a,b)=>storyTitle(a).localeCompare(storyTitle(b),locale);
  const last=value=>Number.isFinite(value)?value:Infinity;
  if(order==='chronological')return items.slice().sort((a,b)=>last(a.desde)-last(b.desde)||last(a.hasta)-last(b.hasta)||byTitle(a,b));
  if(order==='shortest')return items.slice().sort((a,b)=>storyChapters(a)-storyChapters(b)||(a.minutos||0)-(b.minutos||0));
  if(order==='alphabetical')return items.slice().sort(byTitle);
  return items;
}
