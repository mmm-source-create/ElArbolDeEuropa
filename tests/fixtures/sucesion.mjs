import {TERRITORIOS,componentesDe} from '../../src/data/territorios.js';
import {sucesionDe} from '../../src/domain/government/sucesion.js';
// The succession of a territory by its name, from the whole list of people.
export const sucesionDeTerritorio=(personas,nombre,opciones={})=>sucesionDe(personas,{...TERRITORIOS[nombre],nombre},{...opciones,partes:componentesDe(nombre)});
