// 7.0.1 · Alexander I was Grand Prince of Finland from 1809; the map of 1809–1815 had the Grand Duchy without its ruler.
// Frederick VI also ruled the duchies of Schleswig and Holstein, as his father did. Without these
// governments the map of 1808–1815 left their cells without a ruler. Dates in the Gregorian calendar of the sources.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn) => ({title, url, locator, locatorEn});
const christian7 = source('Dansk Biografisk Leksikon · Christian 7.', 'https://biografiskleksikon.lex.dk/Christian_7.',
  'Encabezamiento: «Christian 7., 29.1.1749-13.3.1808, konge».', 'Heading: “Christian 7., 29.1.1749-13.3.1808, konge”.');
const frederik6 = source('Dansk Biografisk Leksikon · Frederik 6.', 'https://biografiskleksikon.lex.dk/Frederik_6.',
  'Encabezamiento: «Frederik 6., 28.1.1768-3.12.1839, konge». Al disolverse el Imperio en 1806 impulsó la incorporación de Holstein («at indkorporere Holsten»).',
  'Heading: “Frederik 6., 28.1.1768-3.12.1839, konge”. On the dissolution of the Empire in 1806 he pressed for the incorporation of Holstein (“at indkorporere Holsten”).');
const finland = source('Archontology · Finland: Grand Princes 1809–1917', 'https://archontology.org/nations/finland/00_1809_1917_s.php',
  'Alejandro I, «Storfurste till Finland»: «25 Dec 1808/6 Jan 1809 - 19 Nov/1 Dec 1825» (fechas juliana y gregoriana); murió en Taganrog.',
  'Alexander I, “Storfurste till Finland”: “25 Dec 1808/6 Jan 1809 - 19 Nov/1 Dec 1825” (Julian and Gregorian dates); he died at Taganrog.');

const add = (person, territorio, titulo, clase, desde, hasta, dates, sources, note, noteEn) =>
  ({person, territorio, titulo, clase, desde, hasta, condicion: 'efectivo', calendar: 'gregoriano', dates, sources, note, noteEn});

export const GOVERNMENTS_701 = [
  add('ALEXANDER1RUS', 'Gran Ducado de Finlandia', 'Gran duque', 'gran_ducado', 1809, 1825, {desdeFecha: '1809-01-06', hastaFecha: '1825-12-01'}, [finland],
    'Gran duque («storfurste», gran príncipe) de Finlandia hasta su muerte. La fuente da las fechas en los calendarios juliano y gregoriano; aquí, en el gregoriano.',
    'Grand Duke (“storfurste”, Grand Prince) of Finland until his death. The source gives the dates in the Julian and Gregorian calendars; here, in the Gregorian.'),
  add('FRED6DEN', 'Schleswig', 'Duque', 'ducado', 1808, 1839, {desdeFecha: '1808-03-13', hastaFecha: '1839-12-03'}, [christian7, frederik6],
    'Gobierno de la Corona sobre el ducado reunido jurídicamente en 1721. Conserva leyes e instituciones ducales; no se retrotrae a las partes de Gottorp anteriores a la incorporación.',
    'Rule of the Crown over the duchy legally reunited in 1721. It keeps ducal laws and institutions; it is not projected back onto the Gottorp parts before the incorporation.'),
  add('FRED6DEN', 'Holstein', 'Duque', 'ducado', 1808, 1839, {desdeFecha: '1808-03-13', hastaFecha: '1839-12-03'}, [christian7, frederik6],
    'Sucede a su padre como duque de todo Holstein. El ducado se incorporó a la monarquía danesa en 1806, al disolverse el Sacro Imperio, y entró en la Confederación Germánica en 1815.',
    'He succeeded his father as duke of all Holstein. The duchy was incorporated into the Danish monarchy in 1806, on the dissolution of the Holy Roman Empire, and joined the German Confederation in 1815.'),
];

export const TERRITORIES_701 = {
  'Gran Ducado de Finlandia': {clase: 'gran_ducado', naturaleza: 'entidad', desde: 1809, hasta: 1917, componentes: [],
    nota: 'Gran ducado unido al Imperio ruso desde 1809, con el emperador como gran príncipe.',
    en: 'Grand Duchy of Finland', slug: 'grand-duchy-of-finland', notaEn: 'Grand duchy joined to the Russian Empire from 1809, with the emperor as grand prince.'},
  // 7.6.1: two Westphalian lordships that the map no longer folds into the later bishopric of Münster.
  'Señorío de Horstmar': {clase: 'señorío', naturaleza: 'entidad', hasta: 1269, componentes: [],
    nota: 'Señorío westfaliano de los señores de Horstmar y de sus herederos, bajo el feudo del obispo de Münster, que lo compró en 1269.',
    en: 'Lordship of Horstmar', slug: 'lordship-of-horstmar', notaEn: 'Westphalian lordship of the lords of Horstmar and their heirs, held in fief from the bishop of Münster, who bought it in 1269.'},
  'Señorío de Ahaus': {clase: 'señorío', naturaleza: 'entidad', hasta: 1400, componentes: [],
    nota: 'Señorío westfaliano de los señores de Ahaus, empeñado al obispado de Münster el 13 de noviembre de 1400.',
    en: 'Lordship of Ahaus', slug: 'lordship-of-ahaus', notaEn: 'Westphalian lordship of the lords of Ahaus, pledged to the bishopric of Münster on 13 November 1400.'},
  // 7.17.0: the Napoleonic states of Dalberg and Talleyrand.
  'Estados del príncipe primado': {clase: 'principado', naturaleza: 'entidad', desde: 1803, hasta: 1810, componentes: [],
    nota: 'Estado secular que el Hauptschluss de 1803 dio al archicanciller Dalberg (Aschaffenburg, Ratisbona y Wetzlar); con Fráncfort desde 1806, cuando Dalberg fue príncipe primado de la Confederación del Rin. En 1810 se convirtió en el Gran Ducado de Fráncfort.',
    en: 'States of the Prince-Primate', slug: 'states-of-the-prince-primate', notaEn: 'Secular state that the Hauptschluss of 1803 gave to Arch-Chancellor Dalberg (Aschaffenburg, Regensburg and Wetzlar); with Frankfurt from 1806, when Dalberg became Prince-Primate of the Confederation of the Rhine. In 1810 it became the Grand Duchy of Frankfurt.'},
  'Gran Ducado de Fráncfort': {clase: 'gran_ducado', naturaleza: 'entidad', desde: 1810, hasta: 1813, componentes: [],
    nota: 'Gran ducado formado en 1810 con los Estados de Dalberg, sin Ratisbona, y con Fulda y Hanau; los aliados lo pusieron bajo su administración en diciembre de 1813.',
    en: 'Grand Duchy of Frankfurt', slug: 'grand-duchy-of-frankfurt', notaEn: 'Grand duchy formed in 1810 from Dalberg’s states, without Regensburg, and with Fulda and Hanau; the Allies placed it under their administration in December 1813.'},
  'Principado de Benevento': {clase: 'principado', naturaleza: 'entidad', desde: 1806, hasta: 1815, componentes: [],
    nota: 'Enclave pontificio en el reino de Nápoles que Napoleón erigió en principado soberano para Talleyrand en 1806; el congreso de Viena lo devolvió a la Santa Sede en 1815.',
    en: 'Principality of Benevento', slug: 'principality-of-benevento', notaEn: 'Papal enclave in the Kingdom of Naples that Napoleon made a sovereign principality for Talleyrand in 1806; the Congress of Vienna returned it to the Holy See in 1815.'},
};
export const ENGLISH_TERRITORY_NOTES_701 = Object.fromEntries(Object.values(TERRITORIES_701).map(t => [t.nota, t.notaEn]));

export const GOVERNMENT_SOURCES_701 = (() => {
  const byUrl = new Map();
  for (const item of GOVERNMENTS_701) for (const reference of item.sources) {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const entry = byUrl.get(reference.url);
    if (!entry.personas.includes(item.person)) entry.personas.push(item.person);
    if (!entry.territorios.includes(item.territorio)) entry.territorios.push(item.territorio);
  }
  return [...byUrl.values()];
})();

export const NOTES_701 = Object.fromEntries(GOVERNMENTS_701.map(item => [item.note, item.noteEn]));

export function withGovernments701(reviews) {
  const result = {...reviews};
  for (const item of GOVERNMENTS_701) {
    const id = datedGovernmentClaimId(item);
    const previous = result[id] || {};
    result[id] = {...previous, certainty: 'documented', sources: item.sources, note: item.note, noteEn: item.noteEn,
      dateSources: Object.fromEntries(Object.keys(item.dates).map(field => [field, item.sources])),
      reviewedAt: '2026-12-05', editor: 'El Árbol de Europa'};
  }
  return result;
}
