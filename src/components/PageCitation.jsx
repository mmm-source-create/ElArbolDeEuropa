import {Quote, Copy, X, Download} from 'lucide-react';
import React, {useRef,useState,useId} from 'react';
import {pageReference,formatReference} from './pageCitation.js';
import './pageCitation.css';

export default function PageCitation({locale}) {
  const dialog=useRef(null), field=useRef(null), heading=useId();
  const [page,setPage]=useState(null), [format,setFormat]=useState('text'), [status,setStatus]=useState('');
  const tr=(es,en)=>locale==='en'?en:es;
  const label=tr('Citar esta página','Cite this page');
  const value=page?formatReference(page,format):'';
  function open(){
    setPage(pageReference(document,locale));
    setStatus('');
    dialog.current.showModal();
  }
  async function copy(){
    try {
      await navigator.clipboard.writeText(value);
      setStatus(tr('Cita copiada','Citation copied'));
    } catch {
      field.current.focus();
      field.current.select();
      setStatus(tr('Texto seleccionado. Usa la opción Copiar del dispositivo.','Text selected. Use your device’s Copy command.'));
    }
  }
  return <>
    <button className="citation-trigger" type="button" aria-haspopup="dialog" onClick={open}><Quote size={15} aria-hidden="true"/>{label}</button>
    <dialog className="page-citation" ref={dialog} aria-labelledby={heading}>
      <div className="citation-heading">
        <h2 id={heading}>{label}</h2>
        <button type="button" aria-label={tr('Cerrar','Close')} onClick={()=>dialog.current.close()}><X size={18}/></button>
      </div>
      <label>{tr('Formato','Format')}
        <select value={format} onChange={e=>{setFormat(e.target.value);setStatus('')}}>
          <option value="text">{tr('Referencia bibliográfica','Bibliographic reference')}</option>
          <option value="bib">BibLaTeX (.bib)</option><option value="ris">RIS (.ris)</option>
        </select>
      </label>
      <textarea ref={field} readOnly aria-label={tr('Referencia','Reference')} rows={format==='text'?5:9} value={value}/>
      <div className="citation-actions">
        <button type="button" onClick={copy}><Copy size={15} aria-hidden="true"/>{tr('Copiar','Copy')}</button>
        {format!=='text' && <a download={'tree-of-europe.'+format} href={'data:text/plain;charset=utf-8,'+encodeURIComponent(value)}><Download size={15} aria-hidden="true"/>{tr('Descargar','Download')}</a>}
      </div>
      <span role="status">{status}</span>
    </dialog>
  </>;
}
