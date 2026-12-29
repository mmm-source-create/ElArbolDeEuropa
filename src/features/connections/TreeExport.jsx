import {useRef,useState,useEffect} from 'react';
// The dialog lives on <body>: opened from a menu, it must survive the menu closing.
import {createPortal} from 'react-dom';
import {Download,X} from 'lucide-react';
import {treeSvg,svgToPng,downloadBlob} from './treeExport.js';
import {exportFilename,openPrint,educationalDocuments,embedCode} from './printExport.js';
import {loadEnglishProfiles} from '../english/v6/englishRuntime.js';
import {loadEvidence} from '../../evidence/evidenceRuntime.js';
import './connections.css';
export default function TreeExport({getSelection,label,locale='es'}){
 const en=locale==='en',tr=(es,english)=>en?english:es;
 const dialog=useRef(null),[scope,setScope]=useState('selection'),[status,setStatus]=useState(''),[busy,setBusy]=useState(false),[selection,setSelection]=useState(null),[scene,setScene]=useState(null),[preview,setPreview]=useState(''),[orientation,setOrientation]=useState('landscape'),[margin,setMargin]=useState(12),[code,setCode]=useState('');
 const count=selection?.people.length||0;
 function choose(value){setScope(value);setSelection(getSelection(value));setStatus('');setCode('');}
 function open(){choose('selection');dialog.current.showModal();}
 useEffect(()=>{
  if(!selection)return;setScene(null);setPreview('');
  if(!count)return;
  if(count>300){setStatus(tr('Esta vista es demasiado grande. Elige una rama, una selección de hasta 300 personas o el encuadre visible.','This view is too large. Choose a branch, a selection of up to 300 people, or the visible frame.'));return;}
  let url;try{const next=treeSvg({...selection,margin:Number(margin),locale});setScene(next);url=URL.createObjectURL(new Blob([next.svg],{type:'image/svg+xml;charset=utf-8'}));setPreview(url);}catch(e){setStatus(e.message);}
  return()=>{if(url)URL.revokeObjectURL(url);};
 },[selection,margin,count]);
 async function save(format){setBusy(true);setStatus('');try{if(!scene)throw Error(tr('No hay una vista preparada.','No view is ready.'));const blob=format==='svg'?new Blob([scene.svg],{type:'image/svg+xml;charset=utf-8'}):await svgToPng(scene);downloadBlob(blob,`${exportFilename(selection.title)}.${format}`);setStatus(`${tr('Archivo','File')} ${format.toUpperCase()} ${tr('preparado.','ready.')}`);}catch(error){setStatus(error.message);}finally{setBusy(false);}}
 // 9.3: the bibliography of the documents comes with the evidence, downloaded apart.
 async function educational(part){try{await Promise.all([loadEvidence(),en?loadEnglishProfiles():null]);const docs=educationalDocuments(selection,locale);downloadBlob(new Blob([docs[part]],{type:'text/html;charset=utf-8'}),`${exportFilename(selection.title)}-${part==='activity'?(en?'activity':'actividad'):(en?'answers':'respuestas')}.html`);setStatus(tr('Documento preparado para abrir e imprimir o guardar como PDF.','Document ready to open, print, or save as PDF.'));}catch(e){setStatus(e.message);}}
 return <><button className="nav-btn" type="button" title={tr('Exportar el árbol','Export the tree')} aria-label={tr('Exportar el árbol','Export the tree')} onClick={open}><Download size={14} aria-hidden="true"/>{label && <span>{label}</span>}</button>{typeof document!=='undefined'&&createPortal(<dialog className="tree-export-dialog" ref={dialog} aria-labelledby="tree-export-title">
  <button className="tree-export-close" aria-label={tr('Cerrar exportación','Close export')} onClick={()=>dialog.current.close()}><X size={16}/></button>
  <h2 id="tree-export-title">{tr('Guardar, enseñar y compartir','Save, teach and share')}</h2><p>{tr('Revisa el contenido antes de descargar. Los archivos incluyen nombres completos, fechas y una leyenda.','Review the content before downloading. Files include full names, dates and a legend.')}</p>
  <label>{tr('Contenido','Content')}<select value={scope} onChange={e=>choose(e.target.value)}><option value="selection">{tr('Selección: conexión o personas elegidas','Selection: connection or chosen people')}</option><option value="branch">{tr('Rama: familia inmediata de la persona seleccionada','Branch: immediate family of the selected person')}</option><option value="visible">{tr('Encuadre: tarjetas que intersectan la ventana del árbol','Frame: cards intersecting the tree window')}</option></select></label>
  <p>{count} {tr('personas','people')}{scope==='visible'?tr(' · El encuadre exporta tarjetas completas, sin cortar nombres.',' · The frame exports complete cards without cutting names.'):''}</p>
  <div className="export-print-options"><label>{tr('Orientación al imprimir','Print orientation')}<select value={orientation} onChange={e=>setOrientation(e.target.value)}><option value="landscape">{tr('Horizontal','Landscape')}</option><option value="portrait">{tr('Vertical','Portrait')}</option></select></label><label>{tr('Margen de impresión','Print margin')}<select value={margin} onChange={e=>setMargin(Number(e.target.value))}><option value={8}>8 mm</option><option value={12}>12 mm</option><option value={20}>20 mm</option></select></label></div>
  {preview&&<figure className="export-preview"><img src={preview} alt={`${tr('Vista previa','Preview')}: ${count} ${tr('personas de','people from')} ${selection.title}`}/><figcaption>{tr('Vista previa del contenido y los nombres','Preview of content and names')}</figcaption></figure>}
  {count>40&&<p>{tr('Para imprimir o preparar actividades con nombres legibles, reduce a 40 personas. Puedes conservar una selección mayor en SVG.','For readable printouts or activities, reduce the selection to 40 people. A larger selection can be kept as SVG.')}</p>}{!count&&<p>{tr('Elige una persona o una rama para preparar la exportación.','Choose a person or branch to prepare the export.')}</p>}
  <div className="tree-export-actions"><button className="nav-btn" disabled={busy||!scene} onClick={()=>save('svg')}>{tr('Descargar','Download')} SVG</button><button className="nav-btn" disabled={busy||!scene} onClick={()=>save('png')}>{tr('Descargar','Download')} PNG</button><button className="nav-btn" disabled={!scene||count>40} onClick={()=>{try{openPrint(scene,{orientation,margin,locale});}catch(e){setStatus(e.message);}}}>{tr('Imprimir / Guardar PDF','Print / Save PDF')}</button></div>
  <h3>{tr('Material educativo','Educational material')}</h3><p>{tr('Contexto, cronología, preguntas y fuentes. Las respuestas se descargan en otro documento.','Context, chronology, questions and sources. Answers are downloaded as a separate document.')}</p><div className="tree-export-actions"><button disabled={!count||count>40} onClick={()=>educational('activity')}>{tr('Descargar actividad','Download activity')}</button><button disabled={!count||count>40} onClick={()=>educational('answers')}>{tr('Descargar respuestas','Download answers')}</button></div>
  <h3>{tr('Insertar en otra web','Embed on another website')}</h3><p>{tr('Una ficha o una pequeña selección de hasta 12 personas.','One profile or a small selection of up to 12 people.')}</p><button disabled={!count||count>12} onClick={()=>{try{setCode(embedCode(selection.people.map(p=>p.id)));}catch(e){setStatus(e.message);}}}>{tr('Preparar código insertable','Prepare embed code')}</button>{code&&<label>{tr('Copia este código','Copy this code')}<textarea aria-label={tr('Código insertable','Embed code')} readOnly value={code} onFocus={e=>e.target.select()}/></label>}<p role="status">{busy?tr('Preparando archivo…','Preparing file…'):status}</p>
 </dialog>,document.body)}</>;
}
