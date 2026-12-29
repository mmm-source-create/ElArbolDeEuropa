import StoryArtworks from '../stories/StoryArtworks.jsx';
import {useEffect,useRef,useState} from 'react';
import useChapterReading from '../stories/useChapterReading.js';
import {saveStoryProgress} from '../stories/storyModel.js';
import {ArrowLeft,ArrowRight,BookOpen,ChevronDown,ChevronUp,Crosshair,X} from 'lucide-react';
import {englishStoryRuntime,englishStoryContent} from '../english/v6/englishRuntime.js';
import './story-atlas.css';
import {slugPublico} from '../../domain/people/personLabels.js';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import {settle} from '../../ui/motion.js';
import ProgressMeter from '../../ui/ProgressMeter.jsx';

export default function StoryAtlasGuide({locale,story,index,returnPath,count,onStep,onCenter,onExit,onPerson}) {
 const reading=useRef(null);
 // Folded, the card leaves the tree in view and keeps the way through the chapters.
 const shown=useRef(index);
 const [folded,setFolded]=useState(false);
 useEffect(()=>{if(reading.current)reading.current.scrollTop=0;
  if(shown.current!==index){shown.current=index;settle(reading.current);}},[story.id,index]);
 const en=locale==='en'||returnPath?.startsWith('/en/'),translation=en?englishStoryContent(story.id):null,v6=en?englishStoryRuntime(story.id)?.content:null,step=story.pasos[index];
 const chapter=translation?.chapters[index],v6step=v6?.pasos?.[index],translated=v6step?.texto||chapter?.[1]||(en?null:step?.texto);
 // The Atlas knows every story, but its text only comes with the one that opens.
 const wanted=translated?null:`/historias-meta/${slugPublico(story.titulo)}.json`,[page,setPage]=useState({});
 useEffect(()=>{
  if(!wanted)return undefined;
  let current=true;
  loadJsonAsset(wanted).then(data=>{if(current)setPage({wanted,data});}).catch(()=>{if(current)setPage({wanted,error:true});});
  return ()=>{current=false;};
 },[wanted]);
 const text=translated||(page.wanted===wanted?page.data?.pasos?.[index]?.texto:'');
 // The text scrolls inside its box: its end has to come into view there.
 const end=useRef(null);
 useChapterReading({end,text,chapter:`${story.id}:${index+1}`,enabled:Boolean(step),onFinished:()=>{try{saveStoryProgress(window.localStorage,story.id,story.pasos.length,index+1,true);}catch{/* Storage can be unavailable. */}}});
 if(!step)return null;
 const title=v6?.titulo||translation?.title||story.titulo,heading=v6step?.titulo||chapter?.[0]||step.titulo;
 return <section className={`story-atlas-guide${folded?' is-folded':''}`} aria-label={en?'Story in the Atlas':'Historia en el Atlas'}>
  <div className="story-atlas-context"><BookOpen size={16} aria-hidden="true"/><span>{title} <small>· {index+1} / {story.pasos.length}</small></span><a href={returnPath+(index===story.pasos.length-1?'#seguir-leyendo':'')}>{index===story.pasos.length-1?(en?'Keep reading':'Seguir leyendo'):(en?'Reading view':'Volver a la lectura')} <ArrowRight size={14}/></a><button type="button" aria-expanded={!folded} aria-controls="story-atlas-text" onClick={()=>setFolded(value=>!value)} aria-label={en?'Chapter text':'Texto del capítulo'} title={folded?(en?'Show the text':'Mostrar el texto'):(en?'Hide the text':'Ocultar el texto')}>{folded?<ChevronDown size={16}/>:<ChevronUp size={16}/>}</button><button type="button" onClick={onExit} aria-label={en?'Close story and stay in the Atlas':'Cerrar historia y seguir en el Atlas'}><X size={16}/></button></div>
  <ProgressMeter className="story-atlas-progress" value={index+1} max={story.pasos.length} label={en?'Chapter position':'Posición en la historia'}/>
  <div className="story-atlas-chapter"><nav aria-label={en?'Chapter navigation':'Navegación de capítulos'}><button type="button" disabled={index===0} onClick={()=>onStep(-1)} aria-label={en?'Previous chapter':'Capítulo anterior'}><ArrowLeft size={16}/></button><button type="button" className="story-person-action" onClick={onPerson}>{en?'Profile':'Ver ficha'}</button><button type="button" onClick={onCenter} title={en?'Centre this chapter':'Centrar este capítulo'}><Crosshair size={16}/><span>{en?'Centre':'Centrar'}</span></button><button type="button" disabled={index===story.pasos.length-1} onClick={()=>onStep(1)} aria-label={en?'Next chapter':'Capítulo siguiente'}><ArrowRight size={16}/></button></nav><h2 id="story-atlas-heading"><span>{step.anio}</span> {heading}</h2></div>
  <div ref={reading} id="story-atlas-text" className="story-atlas-reading" hidden={folded} role="region" aria-labelledby="story-atlas-heading" tabIndex={0}><p aria-busy={!text&&!page.error}>{text||(page.error?(en?'The text could not be loaded. Open the reading view.':'No se ha podido cargar el texto. Abre la lectura.'):(en?'Loading the text…':'Cargando el texto…'))}</p><span ref={end} aria-hidden="true"/><StoryArtworks storyId={story.id} chapter={index+1} locale={en?'en':'es'}/></div>
  <small className="story-atlas-selection" hidden={folded}>{en?`${count} people in the tree · this chapter highlighted`:`${count} personas en el árbol · protagonistas del capítulo resaltados`}</small>
 </section>;
}
