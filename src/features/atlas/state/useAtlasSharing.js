import {useCallback} from 'react';
import {t} from '../../../app/i18n.js';
import {BY_ID} from '../../../domain/genealogy/relations.js';
import {monthYear} from '../../../domain/time/atlasDate.js';
import {connectionUrl} from '../../connections/connectionTree.js';
import {selectionEdges} from '../../connections/selectionLayout.js';
import {storyPeopleIds} from '../../stories/storyModel.js';
import {rutaEntidadLocalizada, slugPersonaPorLocale} from '../atlasRoutes.js';
import {familyIds, writeAtlasIds} from '../progressiveAtlas.js';
import {describeView} from '../savedViews.js';
import {writeStoryNavigation} from '../storyNavigation.js';
import {nombrePrincipal} from '../timelineUtils.js';
import {useSavedViews} from '../useSavedViews.js';
import {useShareStatus} from '../useShareStatus.js';

// The address of what is on screen, to share it, to save it and to print it.
export function useAtlasSharing({scope, filters, connection, date, surface, selection, story, tree, visibleIds, locale}) {
  const {atlasIds, focoSet, mode} = scope, {connectionIds, connectionCriterion, connectionResult, connectionSet, graph} = connection;
  const {query, territorios, territorialFilterMode, dinastias, titulos, siglos, relaciones, soloDocumentados} = filters;
  const {anioGlobal, fechaMes} = date, {vistaPrincipal} = surface, {seleccion} = selection, {historiaActiva, historiaPasoIndex, storyReturn} = story;
  const [shareStatus, showStatus] = useShareStatus();
  const savedViews = useSavedViews();
  const tr = (es, english) => locale === 'en' ? english : es;
  const connecting = mode === 'conexion' && connectionIds.length > 0;

  // 6.5.0: the same link serves «Compartir persona» and «Guardar vista»; a saved view needs no selected person.
  const linkOfView = () => {
    if (connecting) return new URL(connectionUrl(connectionIds, connectionCriterion, locale), window.location.origin).href;
    const url = new URL(window.location.href);
    if (historiaActiva) {
      if (seleccion) url.searchParams.set('persona', seleccion.id);
      url.searchParams.set('vista', vistaPrincipal);
      return writeStoryNavigation(url, historiaActiva, historiaPasoIndex, storyReturn, storyPeopleIds(historiaActiva).filter(id => BY_ID[id])).href;
    }
    url.pathname = seleccion ? rutaEntidadLocalizada(locale, 'persona', slugPersonaPorLocale(seleccion, locale)) : (locale === 'en' ? '/en/' : '/es/');
    url.search = '';
    url.hash = '';
    writeAtlasIds(url, focoSet ? visibleIds : atlasIds);
    if (Number.isFinite(anioGlobal)) url.searchParams.set('anio', String(anioGlobal));
    if (fechaMes && monthYear(fechaMes) === anioGlobal) url.searchParams.set('fecha', fechaMes);
    url.searchParams.set('vista', vistaPrincipal);
    if (query.trim()) url.searchParams.set('q', query.trim());
    if (territorialFilterMode === 'government') url.searchParams.set('criterio', 'gobierno');
    for (const [name, values] of Object.entries({territorio: territorios, dinastia: dinastias, funcion: titulos, siglo: siglos, relacion: relaciones}))
      for (const value of values) url.searchParams.append(name, String(value));
    if (soloDocumentados) url.searchParams.set('evidencia', '1');
    return url.toString();
  };

  const guardarVistaActual = name => {
    const filterCount = [territorios, dinastias, titulos, siglos, relaciones].reduce((sum, list) => sum + list.length, 0) + Number(soloDocumentados) + Number(Boolean(query.trim()));
    savedViews.save({name, href: linkOfView(), summary: describeView({locale, year: anioGlobal, people: connecting ? connectionIds.length : visibleIds.length, filters: filterCount, person: seleccion?.nombre})});
    return true;
  };
  const nombreSugeridoVista = useCallback(() => {
    const en = locale === 'en';
    const base = seleccion?.nombre || (dinastias[0] ? (en ? `House of ${dinastias[0]}` : `Casa ${dinastias[0]}`) : territorios[0] || (en ? 'Atlas view' : 'Vista del Atlas'));
    return Number.isFinite(anioGlobal) ? `${base} · ${anioGlobal}` : base;
  }, [locale, seleccion, dinastias, territorios, anioGlobal]);

  const copyByHand = link => window.prompt(tr('Copia este enlace:', 'Copy this link:'), link);
  // 6.5.1 · One «Compartir» for the whole view: with a person it names them, without one it shares the Atlas as it is.
  const compartirPersona = async () => {
    const link = linkOfView(), copied = () => showStatus(tr('Enlace copiado', 'Link copied'));
    if (mode !== 'foco') window.history.replaceState({}, '', link);
    const name = seleccion ? (nombrePrincipal(seleccion) || seleccion.nombre) : null;
    const message = name ? {title: t('share.personTitle', {name}), text: t('share.personText', {name})} : {title: tr('El Árbol de Europa · Atlas', 'The Tree of Europe · Atlas')};
    try {
      if (navigator.share) { await navigator.share({...message, url: link}); showStatus(tr('Enlace compartido', 'Link shared')); }
      else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(link); copied(); }
      else { copyByHand(link); showStatus(tr('Enlace preparado', 'Link ready')); }
    } catch (error) {
      if (error?.name === 'AbortError') return;
      try { await navigator.clipboard?.writeText?.(link); copied(); } catch { copyByHand(link); }
    }
  };
  const copiarEnlaceVista = href => {
    if (!href) return undefined;
    const link = new URL(href, window.location.origin).href;
    // «Copiar enlace» copia siempre; el panel del sistema queda para «Compartir».
    if (!navigator.clipboard?.writeText) { copyByHand(link); return undefined; }
    return navigator.clipboard.writeText(link).then(() => showStatus(tr('Enlace copiado', 'Link copied')))
      .catch(() => showStatus(tr('No se pudo copiar el enlace', 'The link could not be copied')));
  };

  const getExportSelection = part => {
    let ids, edges, title;
    if (part === 'branch') {
      ids = seleccion ? familyIds(scope.familyData, seleccion.id) : [];
      title = seleccion ? `${tr('Familia de', 'Family of')} ${seleccion.nombre}` : tr('Familia', 'Family');
    } else if (part === 'visible') {
      const node = tree.scrollRef.current, {zoom, positions} = tree;
      ids = node ? visibleIds.filter(id => {
        const p = positions[id];
        return p && p.x + p.w >= node.scrollLeft / zoom && p.x <= (node.scrollLeft + node.clientWidth) / zoom && p.y + p.h >= node.scrollTop / zoom && p.y <= (node.scrollTop + node.clientHeight) / zoom;
      }) : [];
      title = tr('Encuadre visible del Atlas', 'Visible Atlas frame');
    } else if (connectionSet) {
      ({ids, edges} = connectionResult);
      title = tr('Conexión entre personas', 'Connection between people');
    } else {
      ids = atlasIds ?? visibleIds;
      title = seleccion ? `${tr('Selección de', 'Selection for')} ${seleccion.nombre}` : tr('Selección del Atlas', 'Atlas selection');
    }
    return {
      papalColumn: mode !== 'conexion', gen: tree.gen, title,
      people: ids.filter(id => BY_ID[id]).map(id => ({...BY_ID[id], slug: slugPersonaPorLocale(BY_ID[id], locale)})),
      edges: edges || selectionEdges(graph, ids),
      terminals: mode === 'conexion' ? connectionIds : [seleccion?.id].filter(Boolean),
      url: mode === 'conexion' ? new URL(connectionUrl(connectionIds, connectionCriterion, locale), window.location.origin).href : seleccion ? linkOfView() : window.location.href,
    };
  };
  return {shareStatus, savedViews, guardarVistaActual, nombreSugeridoVista, compartirPersona, copiarEnlaceVista, getExportSelection};
}
