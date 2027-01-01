// 6.5.2 · Progress towards V7: every government bound between 1789 and 1815 needs at least a month.
// 6.7.0 · The audit is strict: a bound known only to the year must be listed below with the reason why no
// day can be given yet. An unlisted year-only bound fails the build, and so does a listed one that is no
// longer pending, so the list cannot go stale.
import {pathToFileURL} from 'node:url';
import {PERSONAS} from '../../src/data/personas.js';

export const NAPOLEONIC_WINDOW = {from: 1789, through: 1815};

const pending = (people, territories, motivo, reason) => ({people, territories, motivo, reason});

// Bounds that stay year-only on purpose: the reason says what is missing.
export const NAPOLEONIC_PENDING = [
  pending(['CONSTYPSI'], ['Moldavia', 'Valaquia'],
    'Iorga sitúa en el verano de 1801 el relevo de Moldavia, y la Enciclopedia Italiana y la Columbia Encyclopedia solo dan los años del gobierno de Valaquia (1802–1806) y de la reposición por los rusos (1807).',
    'Iorga places the change in Moldavia in the summer of 1801, and the Enciclopedia Italiana and the Columbia Encyclopedia give only the years of the rule of Wallachia (1802–1806) and of the restoration by the Russians (1807).'),
  pending(['SCARLATCALLIMACHI'], ['Moldavia'],
    'La Enciclopedia Italiana y Iorga solo dan el año en que recibió Moldavia, 1812, tras la paz con Rusia.',
    'The Enciclopedia Italiana and Iorga give only the year in which he received Moldavia, 1812, after the peace with Russia.'),
  pending(['ALEJMOUROUZIS'], ['Moldavia', 'Valaquia'],
    'Marinescu da el mes de casi todos los relevos, pero no el del regreso a Valaquia en 1799 ni el de la última reposición en Moldavia, a finales de 1806.',
    'Marinescu gives the month of almost every change, but not that of the return to Wallachia in 1799 nor of the last restoration in Moldavia, at the end of 1806.'),
  pending(['CLEMENTEWENCESLAO'], ['Electorado de Tréveris'],
    'La NDB da solo el año (1794) de la ocupación francesa del electorado y de la huida del arzobispo.',
    'The NDB gives only the year (1794) of the French occupation of the electorate and of the archbishop’s flight.'),
  pending(['MARIABEATRIZESTE'], ['Massa y Carrara'],
    'La Enciclopedia Italiana solo da los años: la muerte de su madre (1790), la invasión francesa y la restitución por el tratado de Viena (1815).',
    'The Enciclopedia Italiana gives only the years: her mother’s death (1790), the French invasion and the restitution by the Treaty of Vienna (1815).'),
  pending(['ERNSTFRIEDSCS', 'FRANZSCS'], ['Sajonia-Coburgo'],
    'Las dos voces de la ADB no concuerdan en la muerte de Ernesto Federico: 26 de agosto o 8 de septiembre de 1800.',
    'The two ADB entries disagree on the death of Ernest Frederick: 26 August or 8 September 1800.'),
  pending(['PETERFRLOLD'], ['Oldemburgo'],
    'La NDB y la ADB solo dan el año de la anexión francesa de Oldemburgo (1811), no el día en que el regente dejó el gobierno.',
    'The NDB and ADB give only the year of the French annexation of Oldenburg (1811), not the day the regent left office.'),
  pending(['FREDWIL2PRU'], ['Cléveris'],
    'Cléveris se perdió por partes (ocupación de 1794, cesiones de 1795 y 1805); las fuentes que fechan la ocupación no se han podido consultar.',
    'Cleves was lost in stages (occupation in 1794, cessions in 1795 and 1805); the sources that date the occupation could not be consulted.'),
  pending(['PETERBIRON'], ['Curlandia'],
    'La abdicación del 28 de marzo de 1795 no consta con su calendario: en juliano sería el 8 de abril gregoriano.',
    'The abdication of 28 March 1795 is not given with its calendar: if Julian, it would be 8 April Gregorian.'),
  pending(['GIORGI12GEO'], ['Kartli-Kajetia'],
    'Murió el 28 de diciembre de 1800 según la Georgian Encyclopedia, que no indica el calendario; en juliano sería el 9 de enero de 1801.',
    'He died on 28 December 1800 according to the Georgian Encyclopedia, which does not state the calendar; if Julian, it would be 9 January 1801.'),
  pending(['DAVID2IMER', 'SOLOMON2IMER'], ['Imericia'],
    'Imericia: ninguna fuente leída fecha las alternancias de 1789–1791, y la deposición de Salomón II (20 de febrero de 1810) no consta con su calendario.',
    'Imereti: no source read dates the alternations of 1789–1791, and the deposition of Solomon II (20 February 1810) is not given with its calendar.'),
  pending(['KZBOKEI'], ['Kanato kazajo'],
    'e-history.kz solo da el año en que Bokéi pasó a ser kan (1812) y fecha su muerte el 21 de mayo de 1815 sin indicar el calendario; en juliano sería el 2 de junio gregoriano.',
    'e-history.kz gives only the year Bokei became khan (1812) and dates his death to 21 May 1815 without stating the calendar; if Julian, it would be 2 June Gregorian.'),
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
