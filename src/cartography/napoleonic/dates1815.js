// 6.11.0 · The day (or month) from which each transfer of 1801–1815 is drawn.
// All dates are Gregorian, as the sources give them. A date names the event the
// source records (signature, annexation decree, surrender, uprising…), never a
// guessed handover. A transfer without a date here is known only to its year,
// for the reason stated in TRANSFER_UNDATED; the monthly map draws it on
// 31 December, as the annual map does, and reports the months before as imprecise.
const NAPOLEON_ORG = 'https://www.napoleon.org/histoire-des-2-empires';
const S = {
  amiens: {title: 'Fondation Napoléon · La paix d’Amiens (de janvier 1801 à juin 1802)',
    url: `${NAPOLEON_ORG}/chronologies/la-paix-damiens-de-janvier-1801-a-juin-1802/`},
  departements: {title: 'Thierry Lentz · Les départements réunis et les gouverneurs généraux sous le Consulat et l’Empire (Fondation Napoléon)',
    url: `${NAPOLEON_ORG}/articles/institutions-les-departements-reunis-et-les-gouverneurs-generaux-sous-le-consulat-et-lempire/`},
  rdh: {title: 'Hauptschluss der außerordentlichen Reichsdeputation, 25 de febrero de 1803 (e-archiv.li)',
    url: 'https://e-archiv.li/files/1803_02_25_reichsdeputationshauptschluss.pdf'},
  rheinbund: {title: 'Rheinbunds-Akte, 12 de julio de 1806 (e-archiv.li)', url: 'https://e-archiv.li/files/1806_07_12_Rheinbundsakte.pdf'},
  tilsitP: {title: 'Traité de Tilsit avec la Prusse, 9 juillet 1807 (Fondation Napoléon)',
    url: `${NAPOLEON_ORG}/articles/traite-de-tilsit-avec-la-prusse-9-juillet-1807/`},
  tilsitR: {title: 'Traité de Tilsit avec la Russie, 7 juillet 1807 (Fondation Napoléon)',
    url: `${NAPOLEON_ORG}/articles/traite-de-tilsit-avec-la-russie-7-juillet-1807/`},
  vienne1809: {title: 'Traité de paix de Vienne, 14 octobre 1809 (Fondation Napoléon)',
    url: `${NAPOLEON_ORG}/articles/document-traite-de-paix-de-vienne-14-octobre-1809/`},
  paris1814: {title: 'Treaty of Paris, 30 May 1814 (Napoléon & Empire)', url: 'https://www.napoleon-empire.org/en/official-texts/treaty-of-paris-1814.php'},
  wien1815: {title: 'Wiener Congreß-Acte, 9 de junio de 1815 (e-archiv.li)', url: 'https://e-archiv.li/files/1815_06_09_Wiener_Kongress_Akte.pdf'},
  georgia: {title: 'Keith Hitchins · Encyclopaedia Iranica, Georgia II. History of Iranian-Georgian relations',
    url: 'https://www.iranicaonline.org/articles/georgia-ii-history/'},
  golestan: {title: 'Elton L. Daniel · Encyclopaedia Iranica, Golestān Treaty', url: 'https://www.iranicaonline.org/articles/golestan-treaty/'},
  finland: {title: 'Store norske leksikon · Finlands historie', url: 'https://snl.no/Finlands_historie'},
  kiel: {title: 'Store norske leksikon · Kielfreden', url: 'https://snl.no/Kielfreden'},
  george3: {title: 'Archontology · George III', url: 'https://archontology.org/nations/uk/king_grbritain/george3.php'},
  norwaySweden: {title: 'Archontology · Norway: Heads of State 1814–1905', url: 'https://archontology.org/nations/norway/00_1814_1905_s.php'},
  dubrovnik: {title: 'Hrvatska enciklopedija · Dubrovačka Republika', url: 'https://enciklopedija.hr/clanak/dubrovacka-republika'},
  sued1808: {title: 'IEG-Maps · Karte 410, «Südeuropa 1808»', url: 'https://www.ieg-maps.uni-mainz.de/mapsp/mappEu808_Sued.htm'},
};

// Kinds of event, in both languages.
export const DATE_EVENTS = Object.freeze({
  firma: ['firma del tratado', 'signature of the treaty'],
  anexion: ['decreto o senadoconsulto de anexión', 'annexation decree or sénatus-consulte'],
  senadoconsulto: ['senadoconsulto', 'sénatus-consulte'],
  capitulacion: ['capitulación', 'surrender'],
  entrada: ['entrada de las tropas', 'entry of the troops'],
  abolicion: ['supresión del gobierno propio', 'abolition of self-government'],
  levantamiento: ['comienzo del levantamiento', 'start of the uprising'],
  conquista: ['comienzo de la conquista', 'start of the conquest'],
  proclamacion: ['proclamación', 'proclamation'],
  dieta: ['dieta que reconoce al nuevo soberano', 'diet acknowledging the new sovereign'],
  union: ['entrada en vigor de la unión', 'entry into force of the union'],
  eleccion: ['elección del rey por la asamblea del reino', 'election of the king by the assembly of the kingdom'],
});

const d = (on, event, source, locator, locatorEn = locator) => ({on, event, source: {...source, locator, locatorEn}});
const LUNEVILLE = d('1801-02-09', 'firma', S.amiens, '9 de febrero de 1801, paz de Lunéville', '9 February 1801, Peace of Lunéville');
const RDH = d('1803-02-25', 'firma', S.rdh, 'fecha del Hauptschluss, 25 de febrero de 1803', 'date of the Hauptschluss, 25 February 1803');
const RHEINBUND = d('1806-07-12', 'firma', S.rheinbund, 'fecha del Acta, 12 de julio de 1806', 'date of the Act, 12 July 1806');
const TILSIT_P = d('1807-07-09', 'firma', S.tilsitP, 'firmado en Tilsit el 9 de julio de 1807', 'signed at Tilsit on 9 July 1807');
const SCHONBRUNN = d('1809-10-14', 'firma', S.vienne1809, 'firmado en Viena el 14 de octubre de 1809', 'signed at Vienna on 14 October 1809');
const PARIS = d('1814-05-30', 'firma', S.paris1814, 'firmado en París el 30 de mayo de 1814', 'signed at Paris on 30 May 1814');
const VIENNA = d('1815-06-09', 'firma', S.wien1815, 'fecha del Acta final, 9 de junio de 1815', 'date of the Final Act, 9 June 1815');
const GOLESTAN = d('1813-10-24', 'firma', S.golestan, '29 Šawwāl 1228/24 de octubre de 1813', '29 Šawwāl 1228/24 October 1813');

export const TRANSFER_DATES = Object.freeze({
  'reino-unido-1801': d('1801-01-01', 'union', S.george3, 'rey del Reino Unido de Gran Bretaña e Irlanda desde el 1 ene. 1801', 'King of the United Kingdom of Great Britain and Ireland from 1 Jan 1801'),
  'egipto-1801': d('1801-08-31', 'capitulacion', S.amiens, '31 de agosto de 1801: Menou se rinde en Alejandría', '31 August 1801: Menou surrenders at Alexandria'),
  'kartli-kajetia-1801': d('1801-01', 'proclamacion', S.georgia, 'incorporación proclamada en enero de 1801', 'incorporation proclaimed in January 1801'),
  'mantua-1801': LUNEVILLE,
  'piamonte-1802': d('1802-09-11', 'anexion', S.departements, 'Le Piémont est annexé à la France le 11 septembre 1802'),
  'republica-italiana-1802': d('1802-01-26', 'proclamacion', S.amiens, 'República Italiana «à partir du 26 janvier» 1802', 'Italian Republic “à partir du 26 janvier” 1802'),
  'menorca-1802': d('1802-03-25', 'firma', S.amiens, '25 de marzo de 1802, paz de Amiens', '25 March 1802, Peace of Amiens'),
  ...Object.fromEntries(['austria', 'salzburgo', 'baviera', 'prusia', 'hannover', 'baden', 'wurttemberg', 'hesse-darmstadt',
    'oldenburg', 'leiningen', 'dalberg'].map(name => [`rdh-${name}-1803`, RDH])),
  'imperio-1804': d('1804-05-18', 'senadoconsulto', S.departements, 'sénatus-consulte du 28 floréal an XII (18 mai 1804)'),
  'liguria-1805': d('1805-06-06', 'anexion', S.departements, 'Le 6 juin 1805, la France annexe la Ligurie'),
  'ragusa-1806': d('1806-05-27', 'entrada', S.dubrovnik, 'entrada francesa, 27. V. 1806', 'French entry, 27. V. 1806'),
  ...Object.fromEntries(['rheinbund-baviera', 'rheinbund-berg', 'rheinbund-hesse', 'rheinbund-nassau', 'arenberg-dulmen', 'primado']
    .map(name => [`${name}-1806`, RHEINBUND])),
  ...Object.fromEntries(['westfalia', 'dominios', 'cottbus', 'varsovia', 'bialystok', 'danzig'].map(name => [`${name}-1807`, TILSIT_P])),
  'jonicas-1807': d('1807-07-07', 'firma', S.tilsitR, 'artículo secreto del tratado del 7 de julio de 1807', 'secret article of the treaty of 7 July 1807'),
  'ragusa-1808': d('1808-01-31', 'abolicion', S.dubrovnik, 'Marmont suprime la república, 31. I. 1808', 'Marmont abolishes the republic, 31. I. 1808'),
  'finlandia-1808': d('1808-02', 'conquista', S.finland, 'Rusia ataca en febrero de 1808', 'Russia attacks in February 1808'),
  'espana-1808': d('1808-05-02', 'levantamiento', S.sued1808, '«ab 2. Mai 1808 im Aufstand»'),
  'etruria-1808': d('1808-05-24', 'senadoconsulto', S.departements, 'sénatus-consulte du 24 mai 1808'),
  'parma-1808': d('1808-05', 'anexion', S.departements, '«annexés à l’Empire (mai 1808)»'),
  'finlandia-1809': d('1809-03', 'dieta', S.finland, 'dieta de Porvoo, marzo de 1809', 'Diet of Porvoo, March 1809'),
  ...Object.fromEntries(['iliria', 'galitzia-varsovia', 'tarnopol', 'mergentheim'].map(name => [`${name}-1809`, SCHONBRUNN])),
  'holanda-1810': d('1810-07-09', 'anexion', S.departements, 'Le 9 juillet 1810, par le décret de Rambouillet'),
  'valais-1810': d('1810-11-12', 'anexion', S.departements, 'décret de Fontainebleau du 12 novembre 1810'),
  'hanseaticos-1810': d('1810-12-13', 'senadoconsulto', S.departements, 'sénatus-consulte du 13 décembre 1810'),
  'cataluna-1812': d('1812-01-26', 'anexion', S.departements, 'décret du 26 janvier 1812'),
  ...Object.fromEntries(['golestan', 'golestan-abjasia', 'golestan-daguestan'].map(name => [`${name}-1813`, GOLESTAN])),
  'noruega-1814': d('1814-01-14', 'firma', S.kiel, 'paz de Kiel, 14 de enero de 1814', 'Peace of Kiel, 14 January 1814'),
  'islandia-1814': d('1814-01-14', 'firma', S.kiel, 'paz de Kiel, 14 de enero de 1814', 'Peace of Kiel, 14 January 1814'),
  ...Object.fromEntries(['union-noruega', 'union-suecia'].map(name => [`${name}-1814`, d('1814-11-04', 'eleccion', S.norwaySweden,
    'Carlos XIII, elegido rey de Noruega por el Storting el 4 de noviembre de 1814', 'Charles XIII, elected King of Norway by the Storting on 4 November 1814')])),
  ...Object.fromEntries(['francia', 'belgica', 'rin', 'rin-sur', 'cerdena'].map(name => [`${name}-1814`, PARIS])),
  ...Object.fromEntries(['polonia', 'posen', 'cracovia', 'tarnopol', 'sajonia', 'sajonia-prusia', 'rin-prusia', 'hannover', 'nassau',
    'fulda', 'paises-bajos', 'st-vith', 'suiza', 'valtellina', 'genova', 'napoles', 'benevento', 'elba'].map(name => [`${name}-1815`, VIENNA])),
  'saboya-1815': d('1815-11-20', 'firma', S.departements, 'second traité de Paris (20 novembre 1815)', 'second Treaty of Paris (20 November 1815)'),
});

// Why a transfer is known only to its year.
export const UNDATED_REASONS = Object.freeze({
  'solo-ano': ['Las fuentes leídas solo dan el año.', 'The sources read give only the year.'],
  'entrega': ['Se conoce la firma del año anterior, no el día de la entrega efectiva.',
    'The signature of the previous year is known, not the day of the effective handover.'],
  'varias-fechas': ['Reúne celdas que cambiaron en días distintos del año.', 'It groups cells that changed on different days of the year.'],
});

const HANDOVER = ['venecia-1806', 'presburgo-baviera-1806', 'presburgo-wurzburg-1806', 'presburgo-salzburgo-1806',
  'presburgo-wurttemberg-1806', 'presburgo-baden-1806', 'baviera-1810'];
const SEVERAL = ['berg-1806', 'aliados-1813', 'noroeste-1813', 'legaciones-1814', 'frisia-prusia-1814', 'rdh-arenberg-1803'];

export function undatedReason(transferId) {
  if (TRANSFER_DATES[transferId]) return null;
  if (HANDOVER.includes(transferId)) return 'entrega';
  if (SEVERAL.includes(transferId)) return 'varias-fechas';
  return 'solo-ano';
}
