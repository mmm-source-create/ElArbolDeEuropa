import {BY_ID} from '../../domain/genealogy/relations.js';
import {KNOWN_IDS} from '../../content/knownPeople.js';
import {Search, ArrowRight, Plus, UserRoundPlus} from 'lucide-react';
import './atlas-growth.css';

// First-visit guidance lives inside the empty tree. Later, one bar at its foot adds the chosen
// person or their family, says what was added and undoes it, without moving the tree.
export default function AtlasGrowth({ids,onStart,onHelp,selected,additions,onExpand,onAdd,onReveal,onConnect,onUndo,feedback,inTree,hidden,locale='es'}) {
 const en=locale==='en',tr=(es,english)=>en?english:es;
 const name=selected?.nombre, family=additions?.family?.length||0;
 if (hidden) return <aside className="atlas-growth-bar" aria-label={tr('Persona oculta','Hidden person')}><span>{tr(`Ahora ${name} no se ve en el árbol.`,`${name} is not showing in the tree right now.`)}</span><button type="button" onClick={onReveal}>{tr('Quitar filtros y mostrar','Clear filters and show')}</button></aside>;
 if (!Array.isArray(ids)) return null;
 if (selected && !inTree && !feedback) return <aside className="atlas-growth-bar" aria-label={tr('Añadir al árbol','Add to the tree')}><span>{tr(`${name} no está en el árbol.`,`${name} is not in the tree.`)}</span>
  <button type="button" className="is-primary" onClick={()=>onAdd(selected.id)}><Plus size={14} aria-hidden="true"/>{tr('Añadir','Add')}</button>
  {family>1&&<button type="button" onClick={()=>onExpand('family')}>{tr('Con su familia','With family')} <small>+{family}</small></button>}</aside>;
 if (feedback || (inTree && family)) {
  const count=feedback?.count, text=!feedback?'':feedback.kind==='person'?tr(`${feedback.person}, en el árbol.`,`${feedback.person} is in the tree.`)
   :feedback.kind==='path'?tr(`El camino se queda en el árbol: +${count} ${count===1?'persona':'personas'}.`,`The path stays in the tree: +${count} ${count===1?'person':'people'}.`)
   :tr(`+${count} ${count===1?'persona':'personas'} de la familia de ${feedback.person}.`,`+${count} ${count===1?'person':'people'} from ${feedback.person}’s family.`);
  return <aside className="atlas-growth-bar" aria-label={tr('Ampliar el árbol','Expand the tree')}>
   <span role="status" hidden={!text}>{text}</span>
   {inTree&&family>0&&feedback?.kind!=='path'&&<button type="button" className="is-primary" onClick={()=>onExpand('family')}><UserRoundPlus size={14} aria-hidden="true"/>{feedback?.kind==='person'?tr('Añadir su familia','Add their family'):tr(`Añadir la familia de ${name}`,`Add the family of ${name}`)} <small>+{family}</small></button>}
   {feedback?.kind==='person'&&ids.length>1&&<button type="button" onClick={onConnect}>{tr('Conectar','Connect')}</button>}
   {feedback&&<button type="button" className="is-quiet" onClick={onUndo}>{tr('Deshacer','Undo')}</button>}
  </aside>;
 }
 if (ids.length) return null;
 return <section className="atlas-start" aria-label={tr('Comenzar una familia','Start a family')}><Search size={20} aria-hidden="true"/><h2>{tr('Una persona es un buen comienzo','One person is a good start')}</h2><p>{tr('Busca arriba un nombre y aparecerá en el árbol, o empieza con la familia de una de estas personas.','Search for a name above and it will appear in the tree, or begin with the family of one of these people.')}</p><div>{KNOWN_IDS.map(id=><button type="button" className="nav-btn" key={id} onClick={()=>onStart(id)}>{BY_ID[id].nombre}<ArrowRight size={14}/></button>)}</div><button type="button" className="atlas-start-help" onClick={onHelp}>{tr('¿Primera visita? Abrir tutorial','First visit? Open tutorial')}</button></section>;
}
