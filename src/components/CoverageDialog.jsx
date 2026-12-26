import {useEffect,useMemo,useRef} from 'react';
import {PERSONAS} from '../data/personas.js';
import {TERRITORIOS} from '../data/territorios.js';
import {HISTORIAS} from '../data/historias.js';
import {coverageReport} from '../evidence/claims.js';
import './evidence.css';
import {englishLabel} from '../features/english/v6/englishRuntime.js';

export default function CoverageDialog({onClose,locale='es'}) {
  const en=locale==='en',tr=(es,english)=>en?english:es,term=value=>en?englishLabel(value):value;
  const report=useMemo(()=>coverageReport(PERSONAS,TERRITORIOS,HISTORIAS),[]);
  const closeRef=useRef(null);
  const dialogRef=useRef(null);
  useEffect(()=>{
    const previousFocus=document.activeElement;
    closeRef.current?.focus();
    const onKey=event=>{
      if(event.key==='Escape')onClose();
      if(event.key!=='Tab')return;
      const items=[...dialogRef.current.querySelectorAll('button,summary,a[href],input,select,[tabindex]:not([tabindex="-1"])')].filter(element=>!element.disabled);
      if(!items.length)return;
      const first=items[0],last=items.at(-1);
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    };
    window.addEventListener('keydown',onKey);
    return ()=>{window.removeEventListener('keydown',onKey);previousFocus?.focus?.();};
  },[onClose]);
  const fields=Object.entries(report.byField).sort((a,b)=>b[1].pending-a[1].pending);
  return <div className="evidence-dialog-backdrop" onMouseDown={event=>{if(event.target===event.currentTarget)onClose();}}>
    <section ref={dialogRef} className="evidence-dialog" role="dialog" aria-modal="true" aria-labelledby="evidence-dialog-heading">
      <div className="evidence-dialog-heading"><div><h2 id="evidence-dialog-heading">{tr('Cobertura documental','Documentary coverage')}</h2></div><button ref={closeRef} type="button" onClick={onClose} aria-label={tr('Cerrar cobertura','Close coverage report')}>×</button></div>
      <p>{tr('Cuántos datos de la base enlazan con el pasaje concreto de una fuente. Las demás fichas citan su bibliografía general.','How many facts in the database link to a precise passage in a source. Other profiles cite their general bibliography.')}</p>
      <div className="evidence-metrics">
        <div><strong>{report.total}</strong><span>{tr('Afirmaciones registradas','Recorded claims')}</span></div>
        <div><strong>{report.sourced}</strong><span>{tr('Con pasaje específico','With a specific passage')}</span></div>
        <div><strong>{report.totals.approximate + report.totals.disputed + report.totals.inferred}</strong><span>{tr('Aproximadas, discutidas o inferidas','Approximate, disputed or inferred')}</span></div>
      </div>
      <h3>{tr('Datos incompletos o discutidos','Incomplete or disputed data')}</h3>
      <dl className="evidence-coverage-list">
        <div><dt>{tr('Personas sin padres registrados','People without recorded parents')}</dt><dd>{report.withoutParents}</dd></div>
        <div><dt>{tr('Fechas de nacimiento o muerte incompletas','Incomplete birth or death dates')}</dt><dd>{report.incompleteDates}</dd></div>
        <div><dt>{tr('Gobiernos sin fuente específica','Governments without a specific source')}</dt><dd>{report.governmentsWithoutSource}</dd></div>
        <div><dt>{tr('Afirmaciones marcadas como discutidas','Claims marked as disputed')}</dt><dd>{report.totals.disputed}</dd></div>
        <div><dt>{tr('Huecos de más de 50 años entre gobiernos registrados','Gaps of more than 50 years between recorded governments')}</dt><dd>{report.territoryGaps}</dd></div>
      </dl>
      <details><summary>{tr('Datos sin fuente precisa, por tipo','Facts without a precise source, by type')}</summary><ul>{fields.map(([field,data])=><li key={field}>{term(field)}: {data.pending} {tr('de','of')} {data.total}</li>)}</ul></details>
      <p className="evidence-caveat">{tr('Los huecos entre gobiernos señalan la cobertura de los datos; no prueban ausencia de gobierno.','Gaps between governments show data coverage; they do not prove the absence of government.')}</p>
    </section>
  </div>;
}
