// V17 · The card to share of two people connected in the Atlas: how they were related, in words, and their simplified
// tree. When they had no close tie, the card tells the steps of the path that the Atlas draws.
import {PERSONAS} from '../../data/personas.js';
import {BY_ID} from '../../domain/genealogy/relations.js';
import {documentaryLife} from '../../domain/time/documentaryDates.js';
import {slugPublico} from '../../domain/people/personLabels.js';
import {personThumbnail} from '../public/personThumbnail.js';
import {kinshipBetween, kinshipWords, sexIndex, joinNames} from '../../domain/genealogy/kinship.js';
import {kinPath, sceneFromPath} from './kinScene.js';

const YEARS = /\b\d{1,2} (?:de )?\p{L}+ (?:de )?(?=\d{3,4})/gu;
// The widest copy of a portrait.
const largest = picture => picture && (picture.srcSet ? picture.srcSet.split(',').map(item => item.trim().split(/\s+/)).sort((a, b) => Number.parseInt(b[1], 10) - Number.parseInt(a[1], 10))[0][0] : picture.src);

export function atlasCard(a, b, {route, locale = 'es'} = {}) {
  const en = locale === 'en', name = id => BY_ID[id].nombre;
  const kin = kinshipBetween(BY_ID, a, b), words = kinshipWords(kin, {name, sex: sexIndex(PERSONAS), locale});
  const path = (kin && kinPath(kin)) || route, links = path.length - 1, scene = sceneFromPath(BY_ID, path);
  const person = id => {
    const portrait = personThumbnail(id);
    return {id, nombre: name(id), fechas: documentaryLife(BY_ID[id], locale).replace(YEARS, '').replace(/ [–-] /, '–'), imagen: largest(portrait), posicion: portrait?.position};
  };
  const title = en ? `How were ${joinNames([name(a), name(b)], locale)} related?` : `¿Qué parentesco tenían ${joinNames([name(a), name(b)], locale)}?`;
  return {
    title,
    answer: words ? words.short : en ? `${links} family links join them` : `Los unen ${links} vínculos familiares`,
    detail: words ? words.text : en ? 'They had no close tie of blood or marriage recorded in the Atlas.' : 'En el Atlas no consta entre ellos un parentesco cercano.',
    archivo: `${slugPublico(name(a))}-${slugPublico(name(b))}`, scene, people: scene.nodes.map(node => person(node.id)), ends: [person(a), person(b)],
  };
}
