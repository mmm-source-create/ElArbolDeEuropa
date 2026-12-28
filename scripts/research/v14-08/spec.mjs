// Saarbrücken between the death of William Louis (1640) and the division of 1659: his four surviving sons were
// joint counts. Chris (Moving Polygons) found no count for those years in the export (December 2026).
// MedLands gives the births and deaths in an unstated or double calendar («14/24 Jul»): they keep only the year.
//   node scripts/research/aplicar-lote.mjs scripts/research/v14-08/spec.mjs
import {PERSONAS} from '../../../src/data/personas.js';
import {key, line, person, quote} from '../v14-03/helpers.mjs';

export const LOTE = {carpeta: 'v14-08-condes-saarbruecken-1640', titulo: 'Los condes de Nassau-Saarbrücken entre 1640 y 1659', grupoFuentes: 'Casa de Nassau: Saarbrücken, 1640–1659', revisado: '2026-12-28'};
const NS = 'Nassau-Saarbrücken, con sus hermanos', q = (...args) => quote('fmg', ...args);
const guardian = quote('walrad', 'Die Vormundschaft über die minderjährigen Kinder führte zunächst die Mutter und nach deren am 11. November 1651 erfolgten Tode der zweitälteste Sohn Graf Johann Ludwig, da der älteste Sohn Graf Kraft bereits 1642 im holländischen Dienste bei Stralen gefallen war');
const partition = quote('walrad', 'Erst die weitere Theilung dieser Brüder vom 31. März 1659');

export const PEOPLE = [
  person('KRAFTSAARBR', ['Crato de Nassau-Saarbrücken', 'Crato of Nassau-Saarbrücken', 'Kraft von Nassau-Saarbrücken', 'Count of Nassau-Saarbrücken'],
    {nac: 1621, muer: 1642, padre: 'WILHELMLUDWIGSAARBR', madre: 'ANNAAMALIEBADEN'},
    [line(NS, 1640, 1642, 'Sucede a su padre en 1640 junto con sus hermanos, con la familia exiliada en Metz; muere en 1642 al servicio de los holandeses.', 'Succeeds his father in 1640 together with his brothers, with the family in exile at Metz; dies in 1642 in Dutch service.')],
    {life: [q('(Saarbrücken 7 Apr 1621-Rheinberg 14/24 Jul 1642)'), guardian],
      rule: [q('He succeeded his father in 1640 as KRAFT Joint Graf von Nassau-Saarbrücken, jointly with his brothers'), guardian],
      father: q('Wilhelm Ludwig & his wife had twelve children: 4. KRAFT Erbgraf von Nassau-Saarbrücken')},
    ['Hijo mayor de Guillermo Luis de Nassau-Saarbrücken. Fue conde con sus hermanos desde 1640 y cayó en combate dos años después.',
      'The eldest son of William Louis of Nassau-Saarbrücken. He was count with his brothers from 1640 and fell in battle two years later.',
      'Un conde sin condado', 'A count without a county',
      'Crato nació en Saarbrücken en 1621, hijo de Guillermo Luis de Nassau-Saarbrücken y de Ana Amalia de Baden-Durlach. Un hermano mayor, Mauricio, había muerto a los pocos meses de nacer, y él quedó como heredero. En 1635 la guerra de los Treinta Años echó del Sarre a la familia, que se refugió en Metz. Allí murió su padre en 1640, y Crato fue conde junto con sus hermanos, aunque no podían volver a sus tierras. Entró al servicio de los holandeses y cayó en 1642, a los veintiún años, en el Bajo Rin: unas fuentes dan Straelen y otras Rheinberg. Siguieron como condes Juan Luis de Nassau-Ottweiler, Gustavo Adolfo de Nassau-Saarbrücken y Walrad de Nassau-Usingen, que se repartieron la herencia en 1659.',
      'Crato was born at Saarbrücken in 1621, the son of William Louis of Nassau-Saarbrücken and Anna Amalia of Baden-Durlach. An elder brother, Maurice, had died a few months after his birth, and Crato became the heir. In 1635 the Thirty Years’ War drove the family from the Saar, and it took refuge at Metz. His father died there in 1640, and Crato became count together with his brothers, although they could not return to their lands. He entered Dutch service and fell in 1642, aged twenty-one, on the Lower Rhine: some sources give Straelen and others Rheinberg. John Louis of Nassau-Ottweiler, Gustav Adolf of Nassau-Saarbrücken and Walrad of Nassau-Usingen continued as counts, and divided the inheritance in 1659.']),
];

/** Joint government of 1640–1659, placed before the ones the person already has. */
const joint = (id, passage, nota, noteEn) => {
  const [government, en] = line(NS, 1640, 1659, nota, noteEn);
  const rest = PERSONAS.find(p => p.id === id).gobiernos.filter(g => key(g) !== key(government));
  return {id, set: {gobiernos: [government, ...rest]}, notesEn: {[nota]: en}, reviews: {[key(government)]: [passage, guardian, partition]}};
};
export const LINKS = [
  joint('JOHANNLUDWIGOTTWEILER', q('He succeeded his father in 1640 as JOHANN LUDWIG Joint Graf von Nassau-Saarbrücken, jointly with his brothers'),
    'Sucede a su padre en 1640 junto con sus hermanos, bajo la tutela de la madre; desde 1651 es él el tutor de los menores. Gobiernan juntos hasta el reparto del 31 de marzo de 1659.',
    'Succeeds his father in 1640 together with his brothers, under their mother’s guardianship; from 1651 he is guardian of the younger ones. They rule jointly until the division of 31 March 1659.'),
  joint('GUSTAVADOLFSAARBR', q('He succeeded his father in 1640 as GUSTAV ADOLF Joint Graf von Nassau-Saarbrücken, jointly with his brothers'),
    'Sucede a su padre en 1640, a los ocho años, junto con sus hermanos; tutela de la madre hasta 1651 y después de Juan Luis. Gobiernan juntos hasta el reparto del 31 de marzo de 1659.',
    'Succeeds his father in 1640, aged eight, together with his brothers; under the guardianship of their mother until 1651 and then of John Louis. They rule jointly until the division of 31 March 1659.'),
  joint('WALRADUSINGEN', q('He succeeded his father in 1640 as WALRAD Joint Graf von Nassau-Saarbrücken, jointly with his brothers'),
    'Sucede a su padre en 1640, a los cinco años, junto con sus hermanos; tutela de la madre hasta 1651 y después de Juan Luis. Gobiernan juntos hasta el reparto del 31 de marzo de 1659.',
    'Succeeds his father in 1640, aged five, together with his brothers; under the guardianship of their mother until 1651 and then of John Louis. They rule jointly until the division of 31 March 1659.'),
];
