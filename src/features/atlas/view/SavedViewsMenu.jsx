import './saved-views.css';
import {useEffect, useId, useRef, useState} from 'react';
import {Bookmark, Pencil, Check} from 'lucide-react';
import HoldButton from '../../../ui/HoldButton.jsx';
import {SAVED_VIEW_NAME_LIMIT, SAVED_VIEWS_LIMIT} from '../savedViews.js';

// 6.5.0 · «Guardar vista»: guarda con nombre la selección de personas, los filtros y el año.
export default function SavedViewsMenu({vm, onOpen}) {
  const {locale, savedViews, guardarVistaActual, nombreSugeridoVista} = vm;
  const en = locale === 'en';
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState('');
  const rootRef = useRef(null), inputRef = useRef(null), triggerRef = useRef(null);
  const menuId = useId();
  const {views} = savedViews;

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = event => { if (!rootRef.current?.contains(event.target)) setOpen(false); };
    const onKey = event => { if (event.key === 'Escape' && !editing) { setOpen(false); triggerRef.current?.focus(); } };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onPointer); document.removeEventListener('keydown', onKey); };
  }, [open, editing]);

  useEffect(() => {
    if (!open) return;
    setName(nombreSugeridoVista());
    setStatus('');
    setEditing(null);
    window.requestAnimationFrame?.(() => inputRef.current?.select());
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = () => { if (!open) onOpen?.(); setOpen(value => !value); };
  const submit = event => {
    event.preventDefault();
    const clean = name.trim();
    if (!clean) { inputRef.current?.focus(); return; }
    const replaced = views.some(view => view.name.toLocaleLowerCase() === clean.toLocaleLowerCase());
    if (guardarVistaActual(clean)) setStatus(replaced ? (en ? `“${clean}” updated` : `«${clean}» actualizada`) : (en ? `“${clean}” saved` : `«${clean}» guardada`));
  };
  const startEdit = view => { setEditing(view.id); setDraft(view.name); };
  const commitEdit = (event) => {
    event?.preventDefault();
    if (editing && draft.trim()) savedViews.rename(editing, draft);
    setEditing(null);
  };
  const openView = view => { setOpen(false); window.location.assign(view.href); };

  return (
    <div className="favorites-control saved-views-control" ref={rootRef}>
      <button ref={triggerRef} type="button" className={`nav-btn saved-views-trigger ui-tip${open ? ' active' : ''}`} data-tip={en ? 'Saved views' : 'Vistas guardadas'} aria-expanded={open} aria-controls={open ? menuId : undefined} onClick={toggle}>
        <Bookmark size={14} aria-hidden="true"/><span className="ui-sr-only">{en ? 'Saved views' : 'Vistas guardadas'}</span>
        {views.length ? <span className="favorites-count" aria-label={`${views.length} ${en ? 'saved' : 'guardadas'}`}>{views.length}</span> : null}
      </button>
      {open && (
        <div id={menuId} className="favorites-menu saved-views-menu" role="group" aria-label={en ? 'Saved views' : 'Vistas guardadas'}>
          <form className="saved-views-form" onSubmit={submit}>
            <label htmlFor={`${menuId}-name`}>{en ? 'Save this view' : 'Guardar esta vista'}</label>
            <p>{en ? 'Keeps the people in the tree, the filters and the year.' : 'Conserva las personas del árbol, los filtros y el año.'}</p>
            <div className="saved-views-form-row">
              <input id={`${menuId}-name`} ref={inputRef} value={name} maxLength={SAVED_VIEW_NAME_LIMIT} onChange={event => { setName(event.target.value); setStatus(''); }} placeholder={en ? 'Name of the view' : 'Nombre de la vista'} autoComplete="off"/>
              <button type="submit" disabled={!name.trim()}>{en ? 'Save' : 'Guardar'}</button>
            </div>
            <span className="saved-views-status" role="status">{status}</span>
          </form>
          <div className="favorites-menu-head"><strong>{en ? 'My views' : 'Mis vistas'}</strong><span>{views.length}/{SAVED_VIEWS_LIMIT}</span></div>
          <ul className="favorites-menu-list saved-views-list">
            {views.length ? views.map(view => (
              <li key={view.id} className="favorite-menu-row saved-view-row">
                {editing === view.id ? (
                  <form className="saved-view-rename" onSubmit={commitEdit}>
                    <input autoFocus value={draft} maxLength={SAVED_VIEW_NAME_LIMIT} aria-label={en ? `New name for ${view.name}` : `Nuevo nombre para ${view.name}`} onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setEditing(null); } }} onBlur={commitEdit}/>
                    <button type="submit" aria-label={en ? 'Save name' : 'Guardar nombre'}><Check size={13} aria-hidden="true"/></button>
                  </form>
                ) : (
                  <button type="button" className="saved-view-open" onClick={() => openView(view)}>
                    <span>{view.name}</span>{view.summary ? <small>{view.summary}</small> : null}
                  </button>
                )}
                {editing !== view.id && <button type="button" className="saved-view-edit" onClick={() => startEdit(view)} aria-label={en ? `Rename ${view.name}` : `Cambiar el nombre de ${view.name}`} title={en ? 'Rename' : 'Cambiar nombre'}><Pencil size={12} aria-hidden="true"/></button>}
                <button type="button" className="favorite-remove" onClick={() => savedViews.remove(view.id)} aria-label={en ? `Delete ${view.name}` : `Borrar ${view.name}`} title={en ? 'Delete view' : 'Borrar vista'}>×</button>
              </li>
            )) : <li className="favorites-empty">{en ? 'Name the current view and save it to come back to it later.' : 'Pon nombre a la vista actual y guárdala para volver a ella cuando quieras.'}</li>}
          </ul>
          {views.length > 1 && <div className="favorites-clear"><HoldButton label={en ? 'Press and hold to delete all saved views' : 'Mantén pulsado para borrar todas las vistas guardadas'} onConfirm={savedViews.clear}>{en ? 'Hold to delete all' : 'Mantén para borrar todas'}</HoldButton></div>}
          <small className="saved-views-note">{en ? 'Saved only in this browser.' : 'Se guardan solo en este navegador.'}</small>
        </div>
      )}
    </div>
  );
}
