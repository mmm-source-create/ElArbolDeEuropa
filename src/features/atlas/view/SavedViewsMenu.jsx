import './saved-views.css';
import {useEffect, useId, useRef, useState} from 'react';
import {Bookmark, Pencil, Check, Link2} from 'lucide-react';
import HoldButton from '../../../ui/HoldButton.jsx';
import {BY_ID} from '../../../domain/genealogy/relations.js';
import {openAtlasAddress} from '../atlasNavigation.js';
import {SAVED_VIEW_NAME_LIMIT, SAVED_VIEWS_LIMIT} from '../savedViews.js';

// 6.5.1 · «Guardados»: the favourite people and the named views share one menu, in two tabs.
export default function SavedViewsMenu({vm, onOpen}) {
  const {soloFavoritos, setSoloFavoritos} = vm.filters;
  const {favoritos, alternarFavorito, setFavoritos, favoritosOpen: open, setFavoritosOpen: setOpen} = vm.favorites;
  const {seleccionarPersonaPorId} = vm.selection;
  const {savedViews, guardarVistaActual, nombreSugeridoVista, copiarEnlaceVista, shareStatus} = vm.sharing;
  const {locale} = vm;
  const en = locale === 'en';
  const [tab, setTab] = useState('personas');
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState('');
  const rootRef = useRef(null), inputRef = useRef(null), triggerRef = useRef(null);
  const menuId = useId();
  const {views} = savedViews;
  const total = favoritos.length + views.length;

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = event => { if (!rootRef.current?.contains(event.target)) setOpen(false); };
    const onKey = event => { if (event.key === 'Escape' && !editing) { setOpen(false); triggerRef.current?.focus(); } };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onPointer); document.removeEventListener('keydown', onKey); };
  }, [open, editing, setOpen]);

  useEffect(() => {
    if (!open) return;
    setName(nombreSugeridoVista());
    setStatus('');
    setEditing(null);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = () => { if (!open) onOpen?.(); setOpen(value => !value); };
  const submit = event => {
    event.preventDefault();
    const clean = name.trim();
    if (!clean) { inputRef.current?.focus(); return; }
    const replaced = views.some(view => view.name.toLocaleLowerCase() === clean.toLocaleLowerCase());
    if (guardarVistaActual(clean)) setStatus(replaced ? (en ? `“${clean}” updated` : `«${clean}» actualizada`) : (en ? `“${clean}” saved` : `«${clean}» guardada`));
    else setStatus(en ? 'The view could not be saved: this browser has no room or does not allow it.' : 'No se ha podido guardar la vista: este navegador no tiene espacio o no lo permite.');
  };
  const startEdit = view => { setEditing(view.id); setDraft(view.name); };
  const commitEdit = (event) => {
    event?.preventDefault();
    if (editing && draft.trim()) savedViews.rename(editing, draft);
    setEditing(null);
  };
  const openView = view => { setOpen(false); openAtlasAddress(window, view.href); };
  const tabs = [
    {value: 'personas', label: en ? 'People' : 'Personas', count: favoritos.length},
    {value: 'vistas', label: en ? 'Views' : 'Vistas', count: views.length},
  ];

  return (
    <div className="favorites-control saved-views-control" ref={rootRef}>
      <button ref={triggerRef} type="button" className={`nav-btn favorites-trigger saved-views-trigger ui-tip${open || soloFavoritos ? ' active' : ''}`} data-tip={en ? 'Saved' : 'Guardados'} aria-expanded={open} aria-controls={open ? menuId : undefined} onClick={toggle}>
        <Bookmark size={14} aria-hidden="true"/><span className="ui-sr-only">{en ? 'Saved' : 'Guardados'}</span>
        {total ? <span key={total} className="favorites-count ui-count-bump" aria-label={`${total} ${en ? 'saved' : 'guardados'}`}>{total}</span> : null}
      </button>
      {open && (
        <div id={menuId} className="favorites-menu saved-views-menu" role="group" aria-label={en ? 'Saved' : 'Guardados'}>
          <div className="saved-tabs" role="tablist" aria-label={en ? 'Saved items' : 'Elementos guardados'}>
            {tabs.map(item => <button key={item.value} type="button" role="tab" aria-selected={tab === item.value} onClick={() => setTab(item.value)}>{item.label}<span>{item.count}</span></button>)}
          </div>
          {tab === 'personas' ? (
            <div role="tabpanel" className="saved-tab-panel">
              <div className="favorites-menu-list">
                {favoritos.length ? favoritos.map((id) => (
                  <div key={id} className="favorite-menu-row">
                    <button type="button" onClick={() => { seleccionarPersonaPorId(id); setOpen(false); }}>{BY_ID[id]?.nombre || id}</button>
                    <button type="button" className="favorite-remove" onClick={() => alternarFavorito(id)} title={en ? 'Remove from favourites' : 'Quitar de favoritos'} aria-label={en ? `Remove ${BY_ID[id]?.nombre || id} from favourites` : `Quitar ${BY_ID[id]?.nombre || id} de favoritos`}>×</button>
                  </div>
                )) : <div className="favorites-empty">{en ? 'Mark a record with ★ to save it here.' : 'Marca una ficha con ★ para guardarla aquí.'}</div>}
              </div>
              {favoritos.length > 1 && <div className="favorites-clear"><HoldButton label={en ? 'Press and hold to clear all favourites' : 'Mantén pulsado para borrar todos los favoritos'} onConfirm={() => { setFavoritos([]); setSoloFavoritos(false); }}>{en ? 'Hold to clear all' : 'Mantén para borrar todos'}</HoldButton></div>}
              <label className={`favorites-filter-toggle${favoritos.length ? '' : ' is-disabled'}`}>
                <input type="checkbox" checked={soloFavoritos} disabled={!favoritos.length} onChange={(event) => setSoloFavoritos(event.target.checked)} />
                <span>{en ? 'Show favourites only' : 'Mostrar solo favoritos'}</span>
              </label>
            </div>
          ) : (
            <div role="tabpanel" className="saved-tab-panel">
              <form className="saved-views-form" onSubmit={submit}>
                <label htmlFor={`${menuId}-name`}>{en ? 'Save this view' : 'Guardar esta vista'}</label>
                <p>{en ? 'Keeps the people in the tree, the filters and the year.' : 'Conserva las personas del árbol, los filtros y el año.'}</p>
                <div className="saved-views-form-row">
                  <input id={`${menuId}-name`} ref={inputRef} value={name} maxLength={SAVED_VIEW_NAME_LIMIT} onChange={event => { setName(event.target.value); setStatus(''); }} placeholder={en ? 'Name of the view' : 'Nombre de la vista'} autoComplete="off"/>
                  <button type="submit" disabled={!name.trim()}>{en ? 'Save' : 'Guardar'}</button>
                </div>
                <span className="saved-views-status" role="status">{status || shareStatus}</span>
              </form>
              <div className="favorites-menu-head"><strong>{en ? 'My views' : 'Mis vistas'}</strong><span>{views.length}/{SAVED_VIEWS_LIMIT}</span></div>
              <ul className="favorites-menu-list saved-views-list">
                {views.length ? views.map(view => (
                  <li key={view.id} className="favorite-menu-row saved-view-row">
                    {editing === view.id ? (
                      <form className="saved-view-rename" onSubmit={commitEdit}>
                        <input autoFocus value={draft} maxLength={SAVED_VIEW_NAME_LIMIT} aria-label={en ? `New name for ${view.name}` : `Nuevo nombre para ${view.name}`} onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setEditing(null); } }} onBlur={commitEdit}/>
                        <button type="submit" aria-label={en ? 'Save name' : 'Guardar nombre'}><Check size={14} aria-hidden="true"/></button>
                      </form>
                    ) : (
                      <button type="button" className="saved-view-open" onClick={() => openView(view)}>
                        <span>{view.name}</span>{view.summary ? <small>{view.summary}</small> : null}
                      </button>
                    )}
                    {editing !== view.id && <>
                      <button type="button" className="saved-view-edit" onClick={() => copiarEnlaceVista(view.href)} aria-label={en ? `Copy the link to ${view.name}` : `Copiar el enlace de ${view.name}`} title={en ? 'Copy link' : 'Copiar enlace'}><Link2 size={14} aria-hidden="true"/></button>
                      <button type="button" className="saved-view-edit" onClick={() => startEdit(view)} aria-label={en ? `Rename ${view.name}` : `Cambiar el nombre de ${view.name}`} title={en ? 'Rename' : 'Cambiar nombre'}><Pencil size={14} aria-hidden="true"/></button>
                    </>}
                    <button type="button" className="favorite-remove" onClick={() => savedViews.remove(view.id)} aria-label={en ? `Delete ${view.name}` : `Borrar ${view.name}`} title={en ? 'Delete view' : 'Borrar vista'}>×</button>
                  </li>
                )) : <li className="favorites-empty">{en ? 'Name the current view and save it to come back to it later.' : 'Pon nombre a la vista actual y guárdala para volver a ella cuando quieras.'}</li>}
              </ul>
              {views.length > 1 && <div className="favorites-clear"><HoldButton label={en ? 'Press and hold to delete all saved views' : 'Mantén pulsado para borrar todas las vistas guardadas'} onConfirm={savedViews.clear}>{en ? 'Hold to delete all' : 'Mantén para borrar todas'}</HoldButton></div>}
            </div>
          )}
          <small className="saved-views-note">{en ? 'Saved only in this browser.' : 'Se guardan solo en este navegador.'}</small>
        </div>
      )}
    </div>
  );
}
