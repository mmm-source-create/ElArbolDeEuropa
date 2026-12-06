// 7.0.4 · The reign bounds of 1789–1815 that were still known only to their year, each tied to the passage
// that dates it. As in 6.7.0, a record whose year the passage contradicts corrects it and keeps the previous
// one, so its reviews are carried over. `set` changes other fields of the government (its condition, for a
// sovereign who kept only the title); `add` marks a government new to the tree. All dates are Gregorian.
import {datedGovernmentClaimId} from './successionDates619.js';

const source = (title, url, locator, locatorEn = locator) => ({title, url, locator, locatorEn});
const DBI = 'Dizionario Biografico degli Italiani · Treccani';

export const SOURCES_704 = {
  ghdi: source('German History in Documents and Images · Emperor Leopold II (1790)', 'https://germanhistorydocs.org/en/the-holy-roman-empire-1648-1815/ghdi:image-2657',
    'Leopoldo II el 9 de octubre de 1790, «the day he was crowned emperor in Frankfurt am Main».',
    'Leopold II on 9 October 1790, “the day he was crowned emperor in Frankfurt am Main”.'),
  leopold: source('Adam Wandruszka · Leopold II. · Neue Deutsche Biographie 14 (1985)', 'https://www.deutsche-biographie.de/pnd118571877.html',
    'Biografía: la muerte de José II (20.2.1790) llevó a Leopoldo a la sucesión de los Estados hereditarios.',
    'Biography: the death of Joseph II (20.2.1790) brought Leopold to the succession of the hereditary lands.'),
  franz: source('Allgemeine Deutsche Biographie · Franz II., römisch-deutscher Kaiser', 'https://www.deutsche-biographie.de/pnd118534955.html',
    '«am 7. Juli zum römisch-deutschen Kaiser gewählt und am 14. Juli zu Frankfurt gekrönt» (1792).',
    '“am 7. Juli zum römisch-deutschen Kaiser gewählt und am 14. Juli zu Frankfurt gekrönt” (1792).'),
  burgdorf: source('Wolfgang Burgdorf · Die Wahlkapitulationen der römisch-deutschen Könige und Kaiser 1519–1792 (Historische Kommission München, 2015)',
    'https://www.historischekommission-muenchen.de/fileadmin/user_upload/dateien/sonstige/Burgdorf_Wahlkapitulationen_ebook_16.9.2015.pdf',
    'Capitulación electoral de Francisco II, «Frankfurt am Main, 5. Juli 1792».', 'Electoral capitulation of Francis II, “Frankfurt am Main, 5. Juli 1792”.'),
  numisbel: source('«Jetons d’étrennes des gouverneurs généraux de la Belgique Albert de Saxe-Teschen et Marie-Christine» · Revue belge de numismatique 44 (1888), copia en Internet Archive',
    'https://web.archive.org/web/20250126215518/http://numisbel.be/1888_2.pdf',
    '1789: «le 18 novembre, à 4 heures du matin, ils quittèrent Bruxelles»; «le 2 décembre 1790 les troupes autrichiennes revenaient à Bruxelles»; los gobernadores «étaient arrivés à Bruxelles le 15 juin» de 1791; «Le 1er mars 1792, mourut Léopold II»; por letras patentes del 17 de marzo de 1793 Francisco II nombró al archiduque Carlos «à la place de l’archiduchesse Marie-Christine et du duc Albert»; «le 27 juin 1794, vaincue de nouveau à Fleurus, l’Autriche perd définitivement la Belgique».',
    '1789: “le 18 novembre, à 4 heures du matin, ils quittèrent Bruxelles”; “le 2 décembre 1790 les troupes autrichiennes revenaient à Bruxelles”; the governors “étaient arrivés à Bruxelles le 15 juin” 1791; “Le 1er mars 1792, mourut Léopold II”; by letters patent of 17 March 1793 Francis II appointed Archduke Charles “à la place de l’archiduchesse Marie-Christine et du duc Albert”; “le 27 juin 1794, vaincue de nouveau à Fleurus, l’Autriche perd définitivement la Belgique”.'),
  venice: source('David Laven · Venice · Encyclopedia of Modern Europe: Europe 1789–1914 (encyclopedia.com)',
    'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/venice-0',
    '«Austrian troops arrived in Venice in January 1798» y la ciudad siguió austríaca «until January 1806, when, by the Treaty of Pressburg» pasó al reino de Italia.',
    '“Austrian troops arrived in Venice in January 1798” and the city stayed Austrian “until January 1806, when, by the Treaty of Pressburg” it passed to the Kingdom of Italy.'),
  victorAmadeus: source('Enciclopedia Italiana (1937) · Vittorio Amedeo III, re di Sardegna', 'https://www.treccani.it/enciclopedia/vittorio-amedeo-iii-re-di-sardegna_(Enciclopedia-Italiana)/',
    '«Il 21 settembre 1792 gli eserciti francesi invasero la Savoia».'),
  charlesEmmanuel: source(`${DBI} · Carlo Emanuele IV di Savoia, re di Sardegna`,
    'https://www.treccani.it/enciclopedia/carlo-emanuele-iv-di-savoia-re-di-sardegna_(Dizionario-Biografico)/',
    'Víctor Amadeo III «restò sul trono fino alla morte avvenuta il 16 ott. 1796»; Carlos Manuel IV abdicó en Roma «il 4 giugno 1802».',
    'Victor Amadeus III “restò sul trono fino alla morte avvenuta il 16 ott. 1796”; Charles Emmanuel IV abdicated in Rome “il 4 giugno 1802”.'),
  paris1814: source('Treaty of Paris, 30 May 1814 (Napoléon & Empire)', 'https://www.napoleon-empire.org/en/official-texts/treaty-of-paris-1814.php',
    'Tratado firmado en París el 30 de mayo de 1814: Francia conserva una parte de Saboya y devuelve el resto al rey de Cerdeña.',
    'Treaty signed at Paris on 30 May 1814: France keeps part of Savoy and returns the rest to the King of Sardinia.'),
  hanover: source('HIS-Data · Kurfürstentum Hannover', 'https://www.his-data.de/objekt/9/3/7/hannover,kfst.htm',
    'Ocupación francesa desde el 03.06.1803; custodia prusiana desde el 27.01.1806; «01.04.1806 […] Besitznahme des Kurfürstentums Hannover» por Prusia.',
    'French occupation from 03.06.1803; Prussian custody from 27.01.1806; “01.04.1806 […] Besitznahme des Kurfürstentums Hannover” by Prussia.'),
  stanislawB: source('Encyclopaedia Britannica · Stanisław II August Poniatowski', 'https://www.britannica.com/biography/Stanislaw-II-August-Poniatowski',
    '«Stanisław abdicated on November 25, 1795».'),
  stanislawD: source('Dzieje.pl · 220 lat temu abdykował Stanisław August Poniatowski', 'https://dzieje.pl/aktualnosci/220-lat-temu-abdykowal-stanislaw-august-poniatowski',
    '«Król abdykował 25 listopada 1795 r.»'),
  karlsruhe: source('Stadtarchiv Karlsruhe · Stadtchronik', 'https://web1.karlsruhe.de/db/stadtchronik/epoche.php?suchstring=180',
    '«5./16. Mai 1803 Die Stadt feiert die Annahme des Titels eines Kurfürsten durch Markgraf Karl Friedrich»; «13. August 1806 Der Kurfürst Karl Friedrich gibt bekannt, dass er […] den Titel “Großherzog” angenommen habe».'),
  rdh: source('Hauptschluss der außerordentlichen Reichsdeputation, 25 de febrero de 1803 (e-archiv.li)', 'https://e-archiv.li/files/1803_02_25_reichsdeputationshauptschluss.pdf',
    '§ 1: «Dem Erzherzoge Großherzoge für Toscana […]: das Erzbisthum Salzburg, die Probstey Berchtolsgaden»; las indemnizaciones del Palatinado de la orilla derecha se reparten entre Baden, Hesse-Darmstadt y Leiningen.',
    '§ 1: “Dem Erzherzoge Großherzoge für Toscana […]: das Erzbisthum Salzburg, die Probstey Berchtolsgaden”; the Palatinate on the right bank is shared among Baden, Hesse-Darmstadt and Leiningen.'),
  zerbst: source('Niedersächsische Bibliographie · Personendatenbank · Friedrich August, Fürst von Anhalt-Zerbst',
    'https://personen.niedersaechsische-bibliographie.de/person/export/1043071016/',
    '«Sterbedatum: 03. März 1793 […] Sterbeort: Luxemburg».'),
  elisa: source('Marie de Bruchard · Que deviennent les membres de la famille Bonaparte après la première abdication de l’Empereur en 1814 ? (Fondation Napoléon)',
    'https://www.napoleon.org/histoire-des-2-empires/articles/que-deviennent-les-membres-de-la-famille-bonaparte-apres-la-premiere-abdication-de-lempereur-en-1814/',
    '«Élisa dut quitter Lucques le 13 mars en direction de Gênes».'),
  tilsitR: source('Traité de Tilsit avec la Russie, 7 juillet 1807 (Fondation Napoléon)',
    'https://www.napoleon.org/histoire-des-2-empires/articles/traite-de-tilsit-avec-la-russie-7-juillet-1807/',
    'Art. 18: «S.M. l’Empereur de toutes les Russies reconnaît aussi S.A.I. le Prince Jérôme Napoléon comme Roi de Westphalie».'),
  jerome: source('Fondation Napoléon · Bonaparte, Jérôme (1784–1860), roi de Westphalie', 'https://www.napoleon.org/histoire-des-2-empires/biographies/bonaparte-jerome/',
    'Carrera: «roi de Westphalie (8 juillet 1807-26 1813)».'),
  kassel: source('Christian Bruno von Kłobuczyński · Die letzten Monate der westphälischen Herrschaft in Kassel (ibf-kassel.de, 2013)',
    'https://www.ibf-kassel.de/pdf/Die%20letzten%20Monate%20der%20westph%C3%A4lischen%20Herrschaft%20in%20Kassel.pdf',
    'Jerónimo dejó Kassel el 26 de octubre de 1813: «Der König Hieronymus Napoleon reiste am 26. ab».',
    'Jérôme left Kassel on 26 October 1813: “Der König Hieronymus Napoleon reiste am 26. ab”.'),
  doges: source('Archontology · Republic of Venice: Doges 1192–1797', 'https://archontology.org/nations/italy/republic_of_venice/00_1192_1797_d.php',
    'Tras la muerte de Paolo Renier, el cargo quedó vacante «until 9 Mar» de 1789, día de la elección de Lodovico Manin.',
    'After Paolo Renier’s death the office was vacant “until 9 Mar” 1789, the day Lodovico Manin was elected.'),
  manin: source(`Dorit Raines · Manin, Lodovico Giovanni · ${DBI} 69 (2007)`, 'https://www.treccani.it/enciclopedia/lodovico-giovanni-manin_(Dizionario-Biografico)/',
    'Fue elegido dogo y «riuscì ballottato al primo scrutinio, il 9 maggio 1789, con 28 voti».',
    'He was elected doge and “riuscì ballottato al primo scrutinio, il 9 maggio 1789, con 28 voti”.'),
  erekle: source('Georgian Encyclopedia · Erekle II', 'https://georgianencyclopedia.ge/en/form_eng/768',
    'Murió el «January 11, 1798»; la fuente no indica el calendario, y en ambos cae en enero.',
    'He died on “January 11, 1798”; the source does not state the calendar, and in either it falls in January.'),
  giorgi: source('Georgian Encyclopedia · George XII', 'https://georgianencyclopedia.ge/en/form_eng/557',
    '«ascended the throne in January 1798».'),
};
const S = SOURCES_704;

// key: territory:from:to:title as the tree had it.
const record = (person, key, dates, sources, note, noteEn, {years = {}, set = {}, add = null} = {}) => {
  const [territorio, desde, hasta, titulo] = key.split(':');
  const previous = {desde: Number(desde), hasta: Number(hasta)};
  return {person, territorio, ...previous, ...years, titulo, calendar: 'gregoriano', dates, sources, note, noteEn, set, add,
    ...(Object.keys(years).length ? {previous} : {})};
};

const NETHERLANDS = ['Brabante', 'Limburgo', 'Flandes', 'Henao', 'Namur', 'Señorío de Malinas', 'Tournai', 'Güeldres'];
const NETHERLANDS_TITLE = {Brabante: 'Duque', Limburgo: 'Duque', Luxemburgo: 'Duque', Flandes: 'Conde', Henao: 'Conde', Namur: 'Conde',
  'Señorío de Malinas': 'Señor', Tournai: 'Señor', 'Güeldres': 'Duque'};
const leopoldNote = ['Sucedió a José II, muerto el 20 de febrero de 1790. Las provincias seguían sublevadas desde la revolución brabanzona; las tropas austríacas volvieron a Bruselas el 2 de diciembre de 1790.',
  'He succeeded Joseph II, who died on 20 February 1790. The provinces were still in revolt after the Brabant Revolution; Austrian troops returned to Brussels on 2 December 1790.'];
const fleurusNote = ['Austria perdió los Países Bajos tras la derrota de Fleurus, en junio de 1794. La fuente la fecha el 27; la batalla suele fecharse el 26. Se registra el mes.',
  'Austria lost the Netherlands after the defeat at Fleurus, in June 1794. The source dates it 27 June; the battle is usually dated 26 June. The month is recorded.'];
const savoyNote = ['Francia invadió Saboya el 21 de septiembre de 1792 y se la anexionó. Desde entonces el rey conservó solo el título de duque.',
  'France invaded Savoy on 21 September 1792 and annexed it. From then on the king kept only the title of duke.'];

export const GOVERNMENT_DATES_704 = [
  ...['Alemania:1790:1792:Rey de Romanos', 'Sacro Imperio:1790:1792:Emperador'].map(key => record('LEOP2HRE', key, {desdeFecha: '1790-10-09'}, [S.ghdi],
    'Coronado en Fráncfort el 9 de octubre de 1790, después de su elección.', 'Crowned at Frankfurt on 9 October 1790, after his election.')),
  ...NETHERLANDS.map(t => record('LEOP2HRE', `${t}:1790:1792:${NETHERLANDS_TITLE[t]}`, {desdeFecha: '1790-02-20'}, [S.leopold, S.numisbel], ...leopoldNote)),
  ...['Alemania:1792:1806:Rey de Romanos', 'Sacro Imperio:1792:1806:Emperador'].map(key => record('FRAN2HRE', key, {desdeFecha: '1792-07-14'}, [S.franz, S.burgdorf],
    'Coronado en Fráncfort el 14 de julio de 1792. La elección es del 5 de julio según la capitulación electoral publicada por Burgdorf, y del 7 según la Allgemeine Deutsche Biographie.',
    'Crowned at Frankfurt on 14 July 1792. The election is dated 5 July by the electoral capitulation published by Burgdorf, and 7 July by the Allgemeine Deutsche Biographie.')),
  ...[...NETHERLANDS, 'Luxemburgo'].map(t => record('FRAN2HRE', `${t}:1792:1794:${NETHERLANDS_TITLE[t]}`, {hastaFecha: '1794-06'}, [S.numisbel], ...fleurusNote)),
  record('FRAN2HRE', 'Venecia:1798:1805:Soberano', {desdeFecha: '1798-01', hastaFecha: '1806-01'}, [S.venice],
    'Las tropas austríacas llegaron a Venecia en enero de 1798. La paz de Presburgo la cedió al reino de Italia en enero de 1806; la unión se hizo efectiva el 1 de mayo.',
    'Austrian troops arrived in Venice in January 1798. The Peace of Pressburg ceded it to the Kingdom of Italy in January 1806; the union took effect on 1 May.',
    {years: {hasta: 1806}}),
  ...[['MARIACRISTINATESCHEN', 'Gobernadora'], ['ALBERTTESCHEN', 'Gobernador']].flatMap(([person, title]) => [
    record(person, `Países Bajos:1781:1789:${title}`, {hastaFecha: '1789-11-18'}, [S.numisbel],
      'Los gobernadores salieron de Bruselas el 18 de noviembre de 1789, durante la revolución brabanzona.',
      'The governors left Brussels on 18 November 1789, during the Brabant Revolution.'),
    record(person, `Países Bajos:1790:1791:${title}`, {desdeFecha: '1791-06-15', hastaFecha: '1792-03-01'}, [S.numisbel],
      'Las tropas austríacas volvieron a Bruselas el 2 de diciembre de 1790 y los gobernadores llegaron el 15 de junio de 1791. El tramo termina con la muerte de Leopoldo II, el 1 de marzo de 1792.',
      'Austrian troops returned to Brussels on 2 December 1790 and the governors arrived on 15 June 1791. The span ends with the death of Leopold II on 1 March 1792.',
      {years: {desde: 1791, hasta: 1792}}),
    record(person, `Países Bajos:1792:1793:${title}`, {desdeFecha: '1792-03-01', hastaFecha: '1793-03-17'}, [S.numisbel],
      'Gobierno en nombre de Francisco II desde la muerte de Leopoldo II, interrumpido por la ocupación francesa tras Jemappes (6 de noviembre de 1792). Las letras patentes del 17 de marzo de 1793 nombraron al archiduque Carlos en su lugar.',
      'Government in the name of Francis II from the death of Leopold II, interrupted by the French occupation after Jemappes (6 November 1792). The letters patent of 17 March 1793 appointed Archduke Charles in their place.'),
  ]),
  record('CARLOSTESCHEN', 'Países Bajos:1793:1794:Gobernador', {desdeFecha: '1793-03-17', hastaFecha: '1794-06'}, [S.numisbel],
    'Nombrado por letras patentes del 17 de marzo de 1793; recibido solemnemente en Bruselas el 28 de abril. Austria perdió los Países Bajos tras Fleurus, en junio de 1794.',
    'Appointed by letters patent of 17 March 1793; solemnly received in Brussels on 28 April. Austria lost the Netherlands after Fleurus, in June 1794.'),
  record('VICTORAMADEO3SAB', 'Saboya:1773:1796:Duque', {hastaFecha: '1792-09-21'}, [S.victorAmadeus], ...savoyNote, {years: {hasta: 1792}}),
  record('VICTORAMADEO3SAB', 'Saboya:1792:1796:Duque', {desdeFecha: '1792-09-21', hastaFecha: '1796-10-16'}, [S.victorAmadeus, S.charlesEmmanuel],
    'Título conservado tras la invasión francesa del 21 de septiembre de 1792, hasta su muerte el 16 de octubre de 1796.',
    'Title kept after the French invasion of 21 September 1792, until his death on 16 October 1796.',
    {add: {clase: 'ducado', condicion: 'titular'}}),
  record('CARLOSEMANUEL4SAB', 'Saboya:1796:1798:Duque', {desdeFecha: '1796-10-16', hastaFecha: '1802-06-04'}, [S.charlesEmmanuel],
    'Saboya era francesa desde 1792: heredó solo el título, el 16 de octubre de 1796, y lo conservó hasta su abdicación del 4 de junio de 1802.',
    'Savoy had been French since 1792: he inherited only the title on 16 October 1796 and kept it until his abdication on 4 June 1802.',
    {years: {hasta: 1802}, set: {condicion: 'titular'}}),
  record('VICTOREMANUEL1SAB', 'Saboya:1814:1821:Duque', {desdeFecha: '1814-05-30'}, [S.paris1814],
    'La paz de París del 30 de mayo de 1814 le devolvió Saboya, salvo Chambéry y Annecy, que siguieron francesas hasta el segundo tratado de París (20 de noviembre de 1815).',
    'The Peace of Paris of 30 May 1814 returned Savoy to him, except Chambéry and Annecy, which stayed French until the second Treaty of Paris (20 November 1815).'),
  record('GEORGE3GB', 'Hannover:1760:1806:Elector', {hastaFecha: '1806-04-01'}, [S.hanover],
    'Hannover estaba ocupado por Francia desde el 3 de junio de 1803. Prusia lo custodió desde el 27 de enero de 1806 y tomó posesión el 1 de abril, fecha en que termina este tramo.',
    'Hanover had been occupied by France since 3 June 1803. Prussia held it in custody from 27 January 1806 and took possession on 1 April, the date this span ends.'),
  ...['Polonia:1764:1795:Rey', 'Lituania:1764:1795:Gran duque'].map(key => record('STAN2PONIAT', key, {hastaFecha: '1795-11-25'}, [S.stanislawB, S.stanislawD],
    'Abdicó en Grodno el 25 de noviembre de 1795, tras el tercer reparto.', 'He abdicated at Grodno on 25 November 1795, after the third partition.')),
  record('KARLFRIEDRICHBADEN', 'Baden:1738:1803:Margrave', {hastaFecha: '1803-05'}, [S.karlsruhe],
    'Tomó el título de elector en mayo de 1803; Karlsruhe lo celebró el 5 de mayo y la iluminación se aplazó al 16. Se registra el mes.',
    'He took the title of elector in May 1803; Karlsruhe celebrated it on 5 May and the illumination was postponed to the 16th. The month is recorded.'),
  record('KARLFRIEDRICHBADEN', 'Baden:1803:1806:Elector', {desdeFecha: '1803-05', hastaFecha: '1806-08-13'}, [S.karlsruhe],
    'Elector desde mayo de 1803. El 13 de agosto de 1806 anunció que había tomado el título de gran duque.',
    'Elector from May 1803. On 13 August 1806 he announced that he had taken the title of grand duke.'),
  record('KARLFRIEDRICHBADEN', 'Baden:1806:1811:Gran duque', {desdeFecha: '1806-08-13'}, [S.karlsruhe],
    'Gran duque desde el 13 de agosto de 1806, cuando anunció el nuevo título.', 'Grand Duke from 13 August 1806, when he announced the new title.'),
  record('MAX4JOSEBAV', 'Palatinado:1799:1803:Elector', {hastaFecha: '1803-02-25'}, [S.rdh],
    'El Hauptschluss del 25 de febrero de 1803 repartió el Palatinado de la orilla derecha entre Baden, Hesse-Darmstadt y Leiningen, como el mapa.',
    'The Hauptschluss of 25 February 1803 shared out the Palatinate on the right bank among Baden, Hesse-Darmstadt and Leiningen, as the map does.'),
  record('FERN3TOSC', 'Electorado de Salzburgo:1803:1805:Elector', {desdeFecha: '1803-02-25'}, [S.rdh],
    'El Hauptschluss del 25 de febrero de 1803 le dio el arzobispado de Salzburgo y Berchtesgaden, como el mapa.',
    'The Hauptschluss of 25 February 1803 gave him the archbishopric of Salzburg and Berchtesgaden, as the map does.'),
  record('FRIEDRICHAUGUSTANHALT', 'Anhalt-Zerbst:1747:1793:Príncipe', {hastaFecha: '1793-03-03'}, [S.zerbst],
    'Murió en Luxemburgo el 3 de marzo de 1793.', 'He died in Luxembourg on 3 March 1793.'),
  record('ELISABONAPARTE', 'Lucca:1805:1814:Princesa', {hastaFecha: '1814-03-13'}, [S.elisa],
    'Dejó Lucca el 13 de marzo de 1814, camino de Génova.', 'She left Lucca on 13 March 1814 for Genoa.'),
  record('JERONIMOBONAPARTE', 'Reino de Westfalia:1807:1813:Rey', {desdeFecha: '1807-07-07', hastaFecha: '1813-10-26'}, [S.tilsitR, S.jerome, S.kassel],
    'Reconocido rey de Westfalia por el tratado de Tilsit del 7 de julio de 1807 (la Fundación Napoleón da el 8). Dejó Kassel el 26 de octubre de 1813.',
    'Recognised as King of Westphalia by the Treaty of Tilsit of 7 July 1807 (the Fondation Napoléon gives the 8th). He left Kassel on 26 October 1813.'),
  record('LODOVICO_MANIN_DOGE', 'Venecia:1789:1797:Dogo', {desdeFecha: '1789-03-09'}, [S.doges, S.manin],
    'Elegido el 9 de marzo de 1789 según Archontology; el Dizionario Biografico da el 9 de mayo.',
    'Elected on 9 March 1789 according to Archontology; the Dizionario Biografico gives 9 May.'),
  record('EREKLE2GEO', 'Kartli-Kajetia:1762:1798:Rey', {hastaFecha: '1798-01'}, [S.erekle],
    'Murió el 11 de enero de 1798; la fuente no indica el calendario, y en ambos cae en enero.',
    'He died on 11 January 1798; the source does not state the calendar, and in either it falls in January.'),
  record('GIORGI12GEO', 'Kartli-Kajetia:1798:1800:Rey', {desdeFecha: '1798-01'}, [S.giorgi, S.erekle],
    'Subió al trono en enero de 1798, a la muerte de su padre.', 'He ascended the throne in January 1798, on his father’s death.'),
];

export const GOVERNMENT_SOURCES_704 = (() => {
  const byUrl = new Map();
  for (const item of GOVERNMENT_DATES_704) for (const reference of item.sources) {
    if (!byUrl.has(reference.url)) byUrl.set(reference.url, {titulo: reference.title, url: reference.url, grupo: 'Historia cultural y política', territorios: [], personas: []});
    const entry = byUrl.get(reference.url);
    if (!entry.personas.includes(item.person)) entry.personas.push(item.person);
  }
  return [...byUrl.values()];
})();

// Adds each bound's sources to the government claim, as 6.7.0 does.
export function withGovernmentDates704(reviews) {
  const result = {...reviews};
  for (const item of GOVERNMENT_DATES_704) {
    const id = datedGovernmentClaimId(item);
    const previousId = item.previous ? datedGovernmentClaimId({...item, ...item.previous}) : null;
    const previous = result[id] || (previousId && result[previousId]) || {};
    if (previousId) delete result[previousId];
    const sources = [...(previous.sources || []), ...item.sources];
    result[id] = {...previous, certainty: previous.certainty && !['pending', 'inferred'].includes(previous.certainty) ? previous.certainty : 'documented',
      sources: sources.filter((s, i) => sources.findIndex(x => x.url === s.url && x.locator === s.locator) === i),
      note: item.note, noteEn: item.noteEn,
      dateSources: {...(previous.dateSources || {}), ...Object.fromEntries(Object.keys(item.dates).map(field => [field, item.sources]))},
      reviewedAt: '2026-12-06', editor: 'El Árbol de Europa'};
  }
  return result;
}
export const NOTES_704 = Object.fromEntries(GOVERNMENT_DATES_704.filter(item => item.add).map(item => [item.note, item.noteEn]));
