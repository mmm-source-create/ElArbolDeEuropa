// 6.5.2 · Progress towards V7: every government bound between 1789 and 1815 needs at least a month.
// 6.7.0 · The audit is strict: a bound known only to the year must be listed below with the reason why no
// day can be given yet. An unlisted year-only bound fails the build, and so does a listed one that is no
// longer pending, so the list cannot go stale.
import {pathToFileURL} from 'node:url';
import {PERSONAS} from '../../src/data/personas.js';

export const NAPOLEONIC_WINDOW = {from: 1789, through: 1815};

const NETHERLANDS = ['Brabante', 'Limburgo', 'Luxemburgo', 'Flandes', 'Henao', 'Namur', 'Señorío de Malinas', 'Tournai', 'Güeldres'];
const pending = (people, territories, motivo, reason) => ({people, territories, motivo, reason});

// Bounds that stay year-only on purpose: the reason says what is missing.
export const NAPOLEONIC_PENDING = [
  pending(['LEOP2HRE', 'FRAN2HRE'], ['Alemania', 'Sacro Imperio'],
    'Elección imperial: ninguna fuente leída da el día de la de Leopoldo II; para Francisco II la ADB da el 7 de julio de 1792 y falta una segunda fuente que lo confirme.',
    'Imperial election: no source read gives the day for Leopold II; for Francis II the ADB gives 7 July 1792 and a second source is needed to confirm it.'),
  pending(['LEOP2HRE', 'FRAN2HRE'], NETHERLANDS,
    'Países Bajos austríacos: ni la revuelta de 1789–1790 ni la conquista francesa de 1794 tienen un acto único que fije el día.',
    'Austrian Netherlands: neither the revolt of 1789–1790 nor the French conquest of 1794 has a single act that fixes the day.'),
  pending(['MARIACRISTINATESCHEN', 'ALBERTTESCHEN', 'CARLOSTESCHEN'], ['Países Bajos'],
    'Gobierno delegado interrumpido por la revolución brabanzona y las campañas francesas; las fuentes leídas no fechan cada salida y regreso.',
    'Delegated government interrupted by the Brabant Revolution and the French campaigns; the sources read do not date each departure and return.'),
  pending(['FRAN2HRE'], ['Venecia'],
    'Falta una fuente que feche la toma de posesión austríaca de 1798 y la entrega posterior a la paz de Presburgo.',
    'A source is needed for the Austrian takeover of 1798 and the handover after the Peace of Pressburg.'),
  pending(['VICTORAMADEO3SAB', 'CARLOSEMANUEL4SAB', 'VICTOREMANUEL1SAB'], ['Saboya'],
    'Francia se anexionó Saboya en 1792; la condición de estos tramos se revisará con el Atlas de 1815 antes de fecharlos.',
    'France annexed Savoy in 1792; the condition of these spans will be reviewed with the 1815 Atlas before they are dated.'),
  pending(['GEORGE3GB'], ['Hannover'],
    'Archontology mantiene a Jorge III como elector hasta el 12 de octubre de 1814; el fin de 1806 del árbol se revisará con el Atlas de 1815.',
    'Archontology keeps George III as elector until 12 October 1814; the tree’s end in 1806 will be reviewed with the 1815 Atlas.'),
  pending(['MAX4JOSEBAV'], ['Palatinado'],
    'Las fuentes leídas fechan los tratados, no la entrega del Palatinado.',
    'The sources read date the treaties, not the handover of the Palatinate.'),
  pending(['JOAQUINMURAT'], ['Berg'],
    'Berg pasó a Napoleón cuando Murat fue a Nápoles en 1808; las fuentes leídas no dan el día de la cesión.',
    'Berg passed to Napoleon when Murat went to Naples in 1808; the sources read do not give the day of the cession.'),
  pending(['FREDWIL2PRU'], ['Cléveris'],
    'Cléveris se perdió por partes (ocupación de 1794, cesiones de 1795 y 1805); falta una fuente que fije este límite.',
    'Cleves was lost in stages (occupation in 1794, cessions in 1795 and 1805); a source is needed to fix this bound.'),
  pending(['KARLFRIEDRICHBADEN'], ['Baden'],
    'Las fuentes leídas solo dan los años en que Baden pasó a electorado (1803) y a gran ducado (1806).',
    'The sources read only give the years in which Baden became an electorate (1803) and a grand duchy (1806).'),
  pending(['JERONIMOBONAPARTE'], ['Reino de Westfalia'],
    'La Neue Deutsche Biographie solo da los años 1807–1813; falta una fuente con el día en que empezó y terminó su reinado.',
    'The Neue Deutsche Biographie gives only the years 1807–1813; a source with the day his reign began and ended is needed.'),
  pending(['ELISABONAPARTE'], ['Lucca'],
    'El Dizionario Biografico no da el día en que Elisa dejó Lucca en 1814.',
    'The Dizionario Biografico does not give the day Elisa left Lucca in 1814.'),
  pending(['FERN3TOSC'], ['Electorado de Salzburgo'],
    'La Neue Deutsche Biographie solo da el año en que Fernando recibió el electorado (1803); falta una fuente con el día de la toma de posesión.',
    'The Neue Deutsche Biographie gives only the year Ferdinand received the electorate (1803); a source with the day he took possession is needed.'),
  pending(['PETERBIRON'], ['Curlandia'],
    'La abdicación del 28 de marzo de 1795 no consta con su calendario, juliano o gregoriano.',
    'The abdication of 28 March 1795 is not given with its calendar, Julian or Gregorian.'),
  pending(['STAN2PONIAT'], ['Polonia', 'Lituania'],
    'Falta una fuente leída que feche la abdicación de 1795.', 'No source read yet dates the abdication of 1795.'),
  pending(['FRIEDRICHAUGUSTANHALT'], ['Anhalt-Zerbst'],
    'Falta una fuente leída que feche su muerte en 1793.', 'No source read yet dates his death in 1793.'),
  pending(['EREKLE2GEO', 'GIORGI12GEO', 'DAVID2IMER', 'SOLOMON2IMER'], ['Kartli-Kajetia', 'Imericia'],
    'Las fechas georgianas siguen el calendario juliano; faltan fuentes que den el día con su calendario.',
    'Georgian dates follow the Julian calendar; sources giving the day with its calendar are needed.'),
  pending(['LODOVICO_MANIN_DOGE'], ['Venecia'],
    'Fecha discutida: Archontology da el 9 de marzo de 1789 y el Dizionario Biografico, el 9 de mayo.',
    'Disputed date: Archontology gives 9 March 1789 and the Dizionario Biografico 9 May.'),
];

export const pendingReason = bound => NAPOLEONIC_PENDING.find(item => item.people.includes(bound.person) && item.territories.includes(bound.territorio));

export function napoleonicPrecision(people = PERSONAS, {from, through} = NAPOLEONIC_WINDOW) {
  const bounds = [];
  for (const person of people) for (const government of person.gobiernos || []) {
    for (const [field, year] of [['desdeFecha', 'desde'], ['hastaFecha', 'hasta']]) {
      const value = government[year];
      if (!Number.isInteger(value) || value < from || value > through) continue;
      const exact = government[field];
      bounds.push({person: person.id, territorio: government.territorio, condicion: government.condicion || 'efectivo',
        bound: field === 'desdeFecha' ? 'inicio' : 'fin', year: value,
        precision: !exact ? 'ano' : exact.length === 7 ? 'mes' : 'dia'});
    }
  }
  const count = precision => bounds.filter(b => b.precision === precision).length;
  const yearOnly = bounds.filter(b => b.precision === 'ano');
  const unexplained = yearOnly.filter(b => !pendingReason(b));
  const stale = NAPOLEONIC_PENDING.filter(item => !yearOnly.some(b => item.people.includes(b.person) && item.territories.includes(b.territorio)));
  return {total: bounds.length, dia: count('dia'), mes: count('mes'), ano: yearOnly.length, bounds, unexplained, stale};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const report = napoleonicPrecision();
  console.log(`Límites de gobierno ${NAPOLEONIC_WINDOW.from}–${NAPOLEONIC_WINDOW.through}: ${report.total}; con día ${report.dia}, con mes ${report.mes}, solo año ${report.ano} (todos con motivo documentado).`);
  if (process.argv.includes('--pending')) for (const b of report.bounds.filter(b => b.precision === 'ano'))
    console.log(`${b.year} ${b.bound.padEnd(6)} ${b.person.padEnd(22)} ${b.territorio} (${b.condicion}) · ${pendingReason(b)?.motivo || 'SIN MOTIVO'}`);
  for (const b of report.unexplained) console.error(`Límite solo anual sin motivo: ${b.person} ${b.territorio} ${b.bound} ${b.year}`);
  for (const item of report.stale) console.error(`Motivo sin límite pendiente: ${item.people.join(', ')} · ${item.territories.join(', ')}`);
  if (report.unexplained.length || report.stale.length) process.exit(1);
}
