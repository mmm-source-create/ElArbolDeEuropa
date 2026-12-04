// 6.6.0 · Births and deaths to the day from the heading of NDB articles the tree already cites.
// The NDB does not name the calendar. A date is taken only when a single calendar was in force:
// before the 1582 reform (Julian) or, for the German lands listed here, after their switch to the
// Gregorian calendar (Catholic lands 1583–1584, Protestant lands 1700). Ambiguous dates are left out.
import fs from 'node:fs';
import {SOURCES} from '../../../src/content/sources.js';

const JULIAN = 'Día documentado en la fuente citada.';
const GREGORIAN = 'Día documentado en la fuente citada; en ese lugar y año regía ya el calendario gregoriano.';
// [person, field, ISO date, calendar, NDB URL, heading excerpt]
export const NDB_VITAL_660 = [
  ['JOSE2HRE', 'nac', '1741-03-13', 'gregoriano', 'https://www.deutsche-biographie.de/pnd118558404.html', '* 13.3.1741 Wien'],
  ['JOSE2HRE', 'muer', '1790-02-20', 'gregoriano', 'https://www.deutsche-biographie.de/pnd118558404.html', '† 20.2.1790 Wien'],
  ['LEOP2HRE', 'nac', '1747-05-05', 'gregoriano', 'https://www.deutsche-biographie.de/pnd118571877.html', '* 5.5.1747 Schönbrunn bei Wien'],
  ['LEOP2HRE', 'muer', '1792-03-01', 'gregoriano', 'https://www.deutsche-biographie.de/pnd118571877.html', '† 1.3.1792 Wien'],
  ['FRAN2HRE', 'nac', '1768-02-12', 'gregoriano', 'https://www.deutsche-biographie.de/pnd118534955.html', '* 12.2.1768 Florenz'],
  ['FRAN2HRE', 'muer', '1835-03-02', 'gregoriano', 'https://www.deutsche-biographie.de/pnd118534955.html', '† 2.3.1835 Wien'],
  ['FREDWIL2PRU', 'nac', '1744-09-25', 'gregoriano', 'https://www.deutsche-biographie.de/pnd11869362X.html', '* 25.9.1744 Berlin'],
  ['FREDWIL2PRU', 'muer', '1797-11-16', 'gregoriano', 'https://www.deutsche-biographie.de/pnd11869362X.html', '† 16.11.1797 Potsdam'],
  ['ERNSTLUDWIGHESSEDARM', 'muer', '1739-09-12', 'gregoriano', 'https://www.deutsche-biographie.de/pnd100455840.html#ndbcontent', '† 12.9.1739 Schloß Jägersburg bei Groß-Rohrheim'],
  ['LUDWIG9HESSEDARM', 'nac', '1719-12-15', 'gregoriano', 'https://www.deutsche-biographie.de/sfz54750.html#ndbcontent', '* 15.12.1719 Darmstadt'],
  ['LUDWIG9HESSEDARM', 'muer', '1790-04-06', 'gregoriano', 'https://www.deutsche-biographie.de/sfz54750.html#ndbcontent', '† 6.4.1790 Pirmasens'],
  ['CHARLESLEOPOLDMECK', 'muer', '1747-11-28', 'gregoriano', 'https://www.deutsche-biographie.de/pnd101509758.html#ndbcontent', '† 28.11.1747 Dömitz'],
  ['CHRISTIANLUDWIG2MECK', 'muer', '1756-05-30', 'gregoriano', 'https://www.deutsche-biographie.de/pnd102111847.html#ndbcontent', '† 30.5.1756'],
  ['PETER3RUS', 'nac', '1728-02-21', 'gregoriano', 'https://www.deutsche-biographie.de/pnd118740180.html#ndbcontent', '* 21.2.1728 Kiel'],
  ['LUIS2BAV', 'nac', '1229-04-13', 'juliano', 'https://www.deutsche-biographie.de/sfz70569.html#ndbcontent', '* 13.4.1229 Heidelberg'],
  ['ESTEBAN1BAV', 'nac', '1271-03-14', 'juliano', 'https://www.deutsche-biographie.de/sfz74894.html#ndbcontent', '* 14.3.1271 Landshut'],
  ['ESTEBAN1BAV', 'muer', '1310-12-22', 'juliano', 'https://www.deutsche-biographie.de/sfz74894.html#ndbcontent', '† 22.12.1310 Landshut'],
  ['ALB2BRAND', 'muer', '1220-02-25', 'juliano', 'https://www.deutsche-biographie.de/gnd138733422.html', '† 25.2.1220'],
  ['WALDEMARBRAND', 'muer', '1319-08-14', 'juliano', 'https://www.deutsche-biographie.de/gnd118907425.html', '† 14.8.1319'],
  ['LUIS5BAV', 'muer', '1361-09-18', 'juliano', 'https://www.deutsche-biographie.de/gnd118574876.html', '† 18.9.1361 Zorneding bei München'],
  ['SEGIS1', 'nac', '1368-02-15', 'juliano', 'https://www.deutsche-biographie.de/gnd118614185.html', '* 15.2.1368 Nürnberg'],
  ['SEGIS1', 'muer', '1437-12-09', 'juliano', 'https://www.deutsche-biographie.de/gnd118614185.html', '† 9.12.1437 Znaim'],
  ['SIMON2LORENA', 'muer', '1206-04-01', 'juliano', 'https://www.deutsche-biographie.de/gnd136860885.html', '† 1.4.1206'],
];

if (process.argv.includes('--apply')) {
  const file = new URL('../../../src/data/personas.js', import.meta.url);
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  for (const [id, field, valor, calendario, url, excerpt] of NDB_VITAL_660) {
    const idx = lines.findIndex(l => l.startsWith(`  {"id":"${id}",`));
    const trail = lines[idx].endsWith(',') ? ',' : '', p = JSON.parse(lines[idx].trim().replace(/,$/, ''));
    if (Number(valor.slice(0, 4)) !== p[field]) throw new Error(`year mismatch ${id} ${field}`);
    const source = SOURCES.find(s => s.url === url);
    if (!source) throw new Error('uncited source ' + url);
    p.documentacion = {...(p.documentacion || {}), fechas: {...(p.documentacion?.fechas || {}), [field]: {tipo: 'precisa', valor, calendario, precision: 'dia', certeza: 'documentada',
      nota: calendario === 'juliano' ? JULIAN : GREGORIAN,
      fuentes: [{title: source.titulo, url, locator: `Encabezamiento del artículo: «${excerpt}».`, locatorEn: `Article heading: “${excerpt}”.`}]}}};
    lines[idx] = '  ' + JSON.stringify(p) + trail;
  }
  fs.writeFileSync(file, lines.join('\n'));
  console.log('applied', NDB_VITAL_660.length);
}
