// 8.7.2 · Philip V carried the title of Duke of Anjou from birth until he became King of Spain in 1700. His
// biography said so, but his titles did not. After 1480 the Anjou title was purely honorary for royal cadets,
// so the government is 'titular': it is listed among his titles and on the map's claims, without painting Anjou.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn = locator) => ({title, url, locator, locatorEn});

export const SOURCES_872 = {
  philip: source('Nino Cortese · Filippo V re di Spagna · Enciclopedia Italiana (1932)', 'https://www.treccani.it/enciclopedia/filippo-v-re-di-spagna_(Enciclopedia-Italiana)/',
    '«Nato a Versailles il 19 dicembre 1683, dal delfino e da Maria Anna di Baviera, dapprima investito del ducato d’Angiò, salì poi sul trono di Spagna alla morte di Carlo II d’Austria».',
    '“Nato a Versailles il 19 dicembre 1683, dal delfino e da Maria Anna di Baviera, dapprima investito del ducato d’Angiò, salì poi sul trono di Spagna alla morte di Carlo II d’Austria” (born at Versailles, first invested with the duchy of Anjou, then King of Spain).'),
  philipShort: source('Treccani · Enciclopedia on line · Filippo V re di Spagna', 'https://www.treccani.it/enciclopedia/filippo-v-re-di-spagna/',
    '«Figlio (Versailles 1683 - Madrid 1746) del gran delfino Luigi di Borbone e di Maria Anna di Baviera; duca d’Angiò, fu designato da Carlo II morente come suo erede al trono di Spagna».',
    '“Figlio (Versailles 1683 - Madrid 1746) del gran delfino Luigi di Borbone e di Maria Anna di Baviera; duca d’Angiò, fu designato da Carlo II morente come suo erede al trono di Spagna” (Duke of Anjou, named heir by the dying Charles II).'),
  anjou: source('Treccani · Enciclopedia on line · Angiò', 'https://www.treccani.it/enciclopedia/angio/',
    '«nel 1480, alla sua morte, re Luigi XI incamerò il ducato. Successivamente ebbero ancora il titolo di duca d’A. (ma puramente onorifico) alcuni cadetti della famiglia reale».',
    '“nel 1480, alla sua morte, re Luigi XI incamerò il ducato. Successivamente ebbero ancora il titolo di duca d’A. (ma puramente onorifico) alcuni cadetti della famiglia reale” (after 1480 some royal cadets bore the title, purely honorary).'),
};
const S = SOURCES_872;

export const GOVERNMENTS_872 = [
  {person: 'FEL5ESP', territorio: 'Anjou', titulo: 'Duque', clase: 'ducado', desde: 1683, hasta: 1700, condicion: 'titular',
    calendar: 'gregoriano', dates: {desdeFecha: '1683-12-19'}, sources: [S.philip, S.philipShort, S.anjou],
    note: 'Llevó desde su nacimiento, el 19 de diciembre de 1683, el título de duque de Anjou, hasta que el testamento de Carlos II lo hizo rey de España en 1700. Desde 1480 el ducado pertenecía a la Corona francesa y el título era puramente honorífico: no gobernó Anjou.',
    noteEn: 'From his birth on 19 December 1683 he bore the title of Duke of Anjou, until the will of Charles II made him King of Spain in 1700. The duchy had belonged to the French crown since 1480 and the title was purely honorary: he did not rule Anjou.'},
];

export const GOVERNMENT_SOURCES_872 = (() => {
  const byUrl = new Map();
  for (const item of GOVERNMENTS_872) for (const reference of item.sources) {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const entry = byUrl.get(reference.url);
    if (!entry.personas.includes(item.person)) entry.personas.push(item.person);
    if (!entry.territorios.includes(item.territorio)) entry.territorios.push(item.territorio);
  }
  return [...byUrl.values()];
})();

export const NOTES_872 = Object.fromEntries(GOVERNMENTS_872.map(item => [item.note, item.noteEn]));

export function withGovernments872(reviews) {
  const result = {...reviews};
  for (const item of GOVERNMENTS_872) {
    const id = datedGovernmentClaimId(item);
    const previous = result[id] || {};
    const sources = [...(previous.sources || []), ...item.sources];
    result[id] = {...previous, certainty: 'documented',
      sources: sources.filter((s, i) => sources.findIndex(x => x.url === s.url && x.locator === s.locator) === i),
      note: item.note, noteEn: item.noteEn,
      dateSources: {...(previous.dateSources || {}), ...Object.fromEntries(Object.keys(item.dates).map(field => [field, item.sources]))},
      reviewedAt: '2026-12-14', editor: 'El Árbol de Europa'};
  }
  return result;
}
