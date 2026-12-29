import {connectionFromSearch} from '../connections/connectionTree.js';
import {resolveStoryNavigation} from './storyNavigation.js';

// The canvases that a link opens: the tree, the map or both. The Atlas starts with them already in place, because
// starting with both and correcting them later made a link to the tree download the map.
export function viewsFromLocation({pathname, search}, {byId, stories, phone}) {
  const params = new URLSearchParams(search), view = params.get('vista');
  const asked = {arbol: {arbol: true, mapa: false}, mapa: {arbol: false, mapa: true}, ambos: {arbol: true, mapa: true}}[view];
  if (resolveStoryNavigation(pathname, search, stories)) return asked || {arbol: true, mapa: true};
  if (asked) return asked;
  // Choosing whom to connect happens in the tree.
  if (params.has('conectar') && !connectionFromSearch(params, byId).ids.length) return {arbol: true, mapa: false};
  return {arbol: true, mapa: !phone};
}
