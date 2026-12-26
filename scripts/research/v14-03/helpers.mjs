// Compact records for the batch: each person carries one passage for the dates and one for the government.
const DB = 'https://www.deutsche-biographie.de/';
const EB = n => [`Encyclopædia Britannica, 11.ª ed. (1911), vol. ${n}`, `https://archive.org/details/encyclopaediabri${n}chisrich`];
export const S = {
  fmg: ['Foundation for Medieval Genealogy · MedLands, Nassau', 'https://fmg.ac/Projects/MedLands/NASSAU.htm', 'MedLands'],
  johannL: ['Allgemeine Deutsche Biographie · Johann Ludwig von Nassau-Saarbrücken', DB + 'sfz67974.html#adbcontent', 'ADB'],
  johann2: ['Allgemeine Deutsche Biographie · Johann II. von Nassau-Saarbrücken', DB + 'sfz67971.html#adbcontent', 'ADB'],
  walrad: ['Allgemeine Deutsche Biographie · Walrad, Fürst zu Nassau-Usingen', DB + 'sfz84394.html#adbcontent', 'ADB'],
  georgA: ['Allgemeine Deutsche Biographie · Georg August Samuel, Fürst von Nassau-Idstein', DB + 'sfz20422.html#adbcontent', 'ADB'],
  karlW: ['Allgemeine Deutsche Biographie · Karl Wilhelm von Nassau-Usingen', DB + 'sfz39944.html#adbcontent', 'ADB'],
  friedrichA: ['Allgemeine Deutsche Biographie · Friedrich August, Herzog von Nassau', DB + 'sfz17410.html#adbcontent', 'ADB'],
  wilhelm: ['Allgemeine Deutsche Biographie · Wilhelm, Herzog von Nassau', DB + 'sfz18990.html#adbcontent', 'ADB'],
  adolf: ['Neue Deutsche Biographie · Adolf, Herzog von Nassau', DB + 'sfz56518.html#ndbcontent', 'NDB'],
  franzJ: ['Neue Deutsche Biographie · Franz Joseph, Kaiser von Österreich', DB + 'sfz56938.html#ndbcontent', 'NDB'],
  karl: ['Neue Deutsche Biographie · Karl, Kaiser von Österreich', DB + 'sfz57320.html#ndbcontent', 'NDB'],
  eb28: [...EB(28), 'Britannica 1911'], eb17: [...EB(17), 'Britannica 1911'], eb10: [...EB(10), 'Britannica 1911'],
  dnb61: ['Dictionary of National Biography, vol. 61 (1900): William III', 'https://archive.org/details/dictionaryofnati61stepuoft', 'DNB'],
  arnaud: ['E. Arnaud, Histoire des protestants de Provence, du Comtat Venaissin et de la principauté d’Orange, vol. 2 (1884)', 'https://archive.org/details/histoiredespro02arna', 'Arnaud'],
  leiden: ['Universiteit Leiden · De Nederlandse Opstand: Filips Willem', 'https://dutchrevolt.library.universiteitleiden.nl/nederlands/personen/f/dutch_personen_f_filipswillem/', 'Universiteit Leiden'],
};
/** One reviewed passage; the quotation is the same in both languages, with the quotation marks of each. */
export const quote = (source, text, es = '', en = '') => ({title: S[source][0], url: S[source][1],
  locator: `${S[source][2]}: «${text}»${es ? '; ' + es : ''}.`, locatorEn: `${S[source][2]}: “${text}”${en ? '; ' + en : ''}.`});
export const key = g => `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`;
export const line = (ambito, desde, hasta, nota, noteEn, extra = {}) => [{territorio: 'Nassau', desde, hasta, titulo: 'Conde', clase: 'condado', condicion: 'rama', ambito, nota, ...extra}, noteEn];
export const PRINCE = {titulo: 'Príncipe', clase: 'principado'};
export const LORD = {titulo: 'Señor', clase: 'señorío'};
const list = value => value === undefined ? [] : Array.isArray(value) ? value : [value];

/**
 * life: passage(s) with the dates; father and mother: passage(s) of the filiation; rule: passage(s) of the government, or one list for each government.
 * `text` = [resumen, summary, tituloParte, partTitle, texto, textEn].
 */
export function person(id, [nombre, name, aliases, role], fields, govs, {life, rule, father = life, mother = father}, text) {
  const gobiernos = govs.map(([g]) => g), {padre, madre, nac, muer} = fields;
  const {titulo, reinos = [...new Set(gobiernos.map(g => g.territorio))], dinastia = 'Nassau', ...rest} = fields;
  const perGovernment = rule.every?.(Array.isArray) ? rule : gobiernos.map(() => list(rule));
  return {
    id, persona: {nombre, dinastia, reinos, titulo: titulo || gobiernos.at(-1).titulo, aliases: [...list(aliases), name], ...rest, gobiernos},
    en: {name, role}, notesEn: Object.fromEntries(govs.map(([g, en]) => [g.nota, en])),
    resumen: text[0], summary: text[1], part: [text[2], text[3], text[4], text[5]],
    reviews: {
      ...Object.fromEntries(gobiernos.map((g, i) => [key(g), perGovernment[i]])),
      ...(padre ? {father: list(father)} : {}), ...(madre ? {mother: list(mother)} : {}), ...(nac ? {birth: list(life)} : {}), ...(muer ? {death: list(life)} : {}),
    },
  };
}
