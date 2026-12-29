import {gobiernosDe} from '../genealogy/personAccessors.js';
import {gobiernoEfectivo} from './effectiveGovernment.js';
// The succession of a territory (`nombre`, `naturaleza`, `desde`). A page already brings only the governments of the
// territory and of those it includes; with the whole list of people, `partes` names those it includes.
export function sucesionDe(personas, {nombre, naturaleza, desde}, {disputas = false, partes = null} = {}) {
  const propio = naturaleza === 'entidad', inicio = naturaleza === 'compuesta' && Number.isFinite(desde) ? desde : null;
  const pertenece = territorio => territorio === nombre || !propio && (!partes || partes.includes(territorio));
  const filas = personas.flatMap(persona => gobiernosDe(persona).map((gobierno, index) => ({persona, gobierno, key: `${persona.id}:${index}`})))
    .filter(({gobierno:g}) => pertenece(g.territorio) && (disputas || gobiernoEfectivo(g)) && (inicio === null || g.hasta >= inicio))
    .sort((a,b) => a.gobierno.desde-b.gobierno.desde || a.gobierno.hasta-b.gobierno.hasta || a.persona.nombre.localeCompare(b.persona.nombre,'es'));
  return filas.map(f => ({...f, contextoDesde: inicio === null ? null : Math.max(inicio, f.gobierno.desde), solapados: filas.filter(o => o.persona.id !== f.persona.id && o.gobierno.territorio === f.gobierno.territorio && o.gobierno.clase === f.gobierno.clase && Math.max(o.gobierno.desde,f.gobierno.desde)<Math.min(o.gobierno.hasta,f.gobierno.hasta)).map(o=>o.persona.nombre)}));
}
