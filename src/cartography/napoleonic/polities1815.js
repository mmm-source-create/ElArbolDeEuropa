// 6.10.0 · The authorities that a dated transfer of 1801–1815 can give a cell.
// `base` names a cell of the reviewed map of 1800: the polity is drawn with
// that cell's layers (same name, colour and rulers), so a cell that passes to
// an existing state joins it without a new layer. The others are new layers.
// kind: sovereign | dependency (a state under another's protection or ruled
// by a member of the imperial family; marked with the overlord's colour) |
// disputed (an occupation or provisional government; hatched).
import {SWISS_CONFEDERATION_COLOR} from '../swissConfederation622.js';
import {KAZAKH_KHANATE_COLOR} from '../mapColors.js';

// One ruler, one colour: the lands Napoleon ruled himself take the French blue, the Duchy of Warsaw the
// green of its Saxon duke, and Finland and Poland the green of the Emperor of Russia. The biographical
// map keeps a colour for each territory.
const FR = '#295D8E';
const RU = '#60784A';
const SAXONY = '#6B7A47';

export const NAPOLEONIC_POLITIES = Object.freeze({
  // States that already existed in 1800.
  prusia: {base: 'Berlin', labelEn: 'Prussian monarchy', color: '#303C59'},
  austria: {base: 'Vienna', labelEn: 'Austrian Habsburg monarchy', color: '#8E293C'},
  rusia: {base: 'Moscow', labelEn: 'Russia', color: RU},
  otomano: {base: 'Constantinople', labelEn: 'Ottoman Empire', color: '#397C70'},
  'monarquia-hispanica': {base: 'Madrid', labelEn: 'Spanish Monarchy', color: '#C5A62B'},
  'napoles-borbon': {base: 'Naples', labelEn: 'Monarchy of Naples and Sicily', color: '#56298E'},
  'estados-pontificios': {base: 'Rome', labelEn: 'Papal States', color: '#C9C6AE'},
  cerdena: {base: 'Cagliari', labelEn: 'Sardinia', color: '#577C62'},
  // 7.0.2: the 1800 cell of Tuscany has no ruler (French occupation); the grand duchy of 1814 is Ferdinand III's.
  toscana: {base: 'Florence', labelEn: 'Tuscany', color: '#9E5863', territories: ['Toscana']},
  parma: {base: 'Parma', labelEn: 'Parma', color: '#4db359'},
  lucca: {base: 'Lucca', labelEn: 'Lucca', color: '#4db34d'},
  'republica-cisalpina': {base: 'Milano', labelEn: 'Cisalpine Republic', color: 'hsl(171.7 48.0% 44.0%)'},
  // 7.0.1: most cells of the Republic carry no territory in 1800; they are governed as the Republic.
  'republica-francesa': {base: 'Mainz', labelEn: 'French Republic', color: FR, territories: ['República francesa']},
  'hesse-kassel': {base: 'Kassel', labelEn: 'Hesse-Kassel', color: '#6C7854'},
  brunswick: {base: 'Brunswick', labelEn: 'Brunswick-Wolfenbüttel', color: 'hsl(147.3 48.0% 52.0%)', territories: ['Brunswick', 'Principado de Brunswick-Wolfenbüttel']},
  oldenburg: {base: 'Oldenburg', labelEn: 'Oldenburg', color: 'hsl(279.39 48% 50%)'},
  bremen: {base: 'Bremen', labelEn: 'City of Bremen', color: '#c0504d'},
  lubeck: {label: 'Ciudad libre de Lübeck', labelEn: 'Free city of Lübeck', color: '#EA2A8A', kind: 'sovereign'},
  hamburgo: {base: 'Hamburg', labelEn: 'City of Hamburg', color: '#c0504d'},
  francfort: {label: 'Ciudad libre de Fráncfort', labelEn: 'Free city of Frankfurt', color: '#E543A7', kind: 'sovereign'},
  'hannover-1800': {base: 'Hanover', labelEn: 'Great Britain, Scotland, Ireland and Hanover', color: '#7A4F3B'},
  baviera: {base: 'Munich', labelEn: 'Bavaria and the Palatinate', color: '#69c4c4'},
  wurttemberg: {base: 'Stuttgart', labelEn: 'Württemberg', color: '#8A684C'},
  baden: {base: 'Durlach', labelEn: 'Baden', color: '#7B5968'},
  'hesse-darmstadt': {base: 'Darmstadt', labelEn: 'Hesse-Darmstadt', color: '#80634D'},
  sajonia: {base: 'Dresden', labelEn: 'Saxony', color: SAXONY},
  'mecklenburgo-schwerin': {base: 'Schwerin', labelEn: 'Mecklenburg-Schwerin', color: '#6D7151'},
  nassau: {label: 'Ducado de Nassau', labelEn: 'Duchy of Nassau', color: '#70c2ad', kind: 'sovereign'},

  // 7.0.1: the union of Great Britain and Ireland in force on 1 January 1801; Hanover stays apart.
  'reino-unido': {label: 'Reino Unido de Gran Bretaña e Irlanda', labelEn: 'United Kingdom of Great Britain and Ireland',
    color: '#745B3D', kind: 'sovereign', territories: ['Reino Unido']},

  // France and the states under its protection.
  'imperio-frances': {label: 'Imperio francés', labelEn: 'French Empire', color: FR, kind: 'sovereign',
    territories: ['Francia', 'República francesa'], outsideEmpire: true},
  'reino-francia': {label: 'Reino de Francia', labelEn: 'Kingdom of France', color: FR, kind: 'sovereign',
    territories: ['Francia']},
  // 7.0.2: the Illyrian Provinces were governed from Paris as part of the Empire: their ruler is the Emperor.
  'provincias-ilirias': {label: 'Provincias Ilirias', labelEn: 'Illyrian Provinces', color: FR,
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Francia'], outsideEmpire: true},
  'republica-italiana': {label: 'República Italiana', labelEn: 'Italian Republic', color: FR,
    kind: 'dependency', overlord: 'imperio-frances', territories: ['República Cisalpina'], outsideEmpire: true},
  'reino-italia': {label: 'Reino de Italia', labelEn: 'Kingdom of Italy', color: FR,
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Reino de Italia'], outsideEmpire: true},
  'reino-etruria': {label: 'Reino de Etruria', labelEn: 'Kingdom of Etruria', color: '#9E5863',
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Reino de Etruria'], outsideEmpire: true},
  'parma-francesa': {label: 'Parma y Guastalla bajo administración francesa', labelEn: 'Parma and Guastalla under French administration',
    color: FR, kind: 'dependency', overlord: 'imperio-frances', outsideEmpire: true},
  'lucca-piombino': {label: 'Principado de Lucca y Piombino', labelEn: 'Principality of Lucca and Piombino', color: '#4db34d',
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Lucca'], outsideEmpire: true},
  'napoles-bonaparte': {label: 'Reino de Nápoles', labelEn: 'Kingdom of Naples', color: '#56298E',
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Nápoles'], outsideEmpire: true},
  benevento: {label: 'Principado de Benevento', labelEn: 'Principality of Benevento', color: '#a98cc4',
    kind: 'dependency', overlord: 'imperio-frances', outsideEmpire: true, territories: ['Principado de Benevento']}, // 7.17.0: Talleyrand
  'reino-holanda': {label: 'Reino de Holanda', labelEn: 'Kingdom of Holland', color: '#C08A38',
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Reino de Holanda'], outsideEmpire: true},
  'confederacion-suiza': {label: 'Confederación Suiza', labelEn: 'Swiss Confederation', color: SWISS_CONFEDERATION_COLOR,
    kind: 'dependency', overlord: 'imperio-frances', outsideEmpire: true},
  // The Act of Mediation lapsed on 29 December 1813: from then on the Confederation has no French tutelage.
  'suiza-restaurada': {label: 'Confederación Suiza', labelEn: 'Swiss Confederation', color: SWISS_CONFEDERATION_COLOR,
    kind: 'sovereign', outsideEmpire: true},
  'republica-valais': {label: 'República del Valais', labelEn: 'Republic of the Valais', color: '#9c6b4e',
    kind: 'dependency', overlord: 'imperio-frances', outsideEmpire: true},
  'principado-neuchatel': {label: 'Principado de Neuchâtel', labelEn: 'Principality of Neuchâtel', color: '#7a8fb5',
    kind: 'dependency', overlord: 'imperio-frances', outsideEmpire: true, territories: ['Neuchâtel']}, // 7.17.0: Berthier
  'gran-ducado-berg': {label: 'Gran Ducado de Berg', labelEn: 'Grand Duchy of Berg', color: '#c07a3a',
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Berg']},
  // Between Murat and Napoleon Louis, from 1 August 1808 to 3 March 1809, the grand duke was Napoleon himself.
  'berg-napoleon': {label: 'Gran Ducado de Berg', labelEn: 'Grand Duchy of Berg', color: FR,
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Berg']},
  'reino-westfalia': {label: 'Reino de Westfalia', labelEn: 'Kingdom of Westphalia', color: '#d9a441',
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Reino de Westfalia']},
  'dominios-imperiales': {label: 'Territorios reservados al Emperador', labelEn: 'Territories reserved to the Emperor',
    color: FR, kind: 'dependency', overlord: 'imperio-frances'},
  'ducado-varsovia': {label: 'Ducado de Varsovia', labelEn: 'Duchy of Warsaw', color: SAXONY,
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Ducado de Varsovia'], outsideEmpire: true},
  danzig: {label: 'Ciudad libre de Danzig', labelEn: 'Free City of Danzig', color: '#8fb3c9',
    kind: 'dependency', overlord: 'imperio-frances', outsideEmpire: true},
  'cataluna-francesa': {label: 'Cataluña bajo administración francesa', labelEn: 'Catalonia under French administration',
    color: FR, kind: 'dependency', overlord: 'imperio-frances', outsideEmpire: true},

  // German states of 1803–1815.
  'reino-baviera': {label: 'Reino de Baviera', labelEn: 'Kingdom of Bavaria', color: '#69c4c4', kind: 'sovereign',
    territories: ['Baviera', 'Tirol']},
  'reino-wurttemberg': {label: 'Reino de Württemberg', labelEn: 'Kingdom of Württemberg', color: '#8A684C',
    kind: 'sovereign', territories: ['Württemberg']},
  'gran-ducado-baden': {label: 'Gran Ducado de Baden', labelEn: 'Grand Duchy of Baden', color: '#7B5968',
    kind: 'sovereign', territories: ['Baden']},
  'gran-ducado-hesse': {label: 'Gran Ducado de Hesse', labelEn: 'Grand Duchy of Hesse', color: '#80634D',
    kind: 'sovereign', territories: ['Hesse-Darmstadt']},
  'reino-sajonia': {label: 'Reino de Sajonia', labelEn: 'Kingdom of Saxony', color: SAXONY, kind: 'sovereign',
    territories: ['Sajonia']},
  'electorado-salzburgo': {label: 'Electorado de Salzburgo', labelEn: 'Electorate of Salzburg', color: '#d6b656',
    kind: 'sovereign', territories: ['Electorado de Salzburgo']},
  'gran-ducado-wurzburg': {label: 'Gran Ducado de Würzburg', labelEn: 'Grand Duchy of Würzburg', color: '#8a5a9a',
    kind: 'sovereign', territories: ['Gran Ducado de Würzburg']},
  dalberg: {label: 'Estados del príncipe primado Dalberg', labelEn: 'States of the Prince-Primate Dalberg',
    color: '#a0a05a', kind: 'sovereign', territories: ['Estados del príncipe primado']}, // 7.17.0: Dalberg
  'gran-ducado-francfort': {label: 'Gran Ducado de Fráncfort', labelEn: 'Grand Duchy of Frankfurt', color: '#a0a05a',
    kind: 'dependency', overlord: 'imperio-frances', territories: ['Gran Ducado de Fráncfort']},
  arenberg: {label: 'Ducado de Arenberg', labelEn: 'Duchy of Arenberg', color: '#9b7fb0', kind: 'sovereign'},
  salm: {label: 'Principados de Salm', labelEn: 'Principalities of Salm', color: '#b07f9b', kind: 'sovereign'},
  croy: {label: 'Ducado de Croÿ (Dülmen)', labelEn: 'Duchy of Croÿ (Dülmen)', color: '#7fb0a2', kind: 'sovereign'},
  looz: {label: 'Principado de Rheina-Wolbeck', labelEn: 'Principality of Rheina-Wolbeck', color: '#b0a27f',
    kind: 'sovereign'},
  leiningen: {label: 'Principado de Leiningen', labelEn: 'Principality of Leiningen', color: '#b5a06a',
    kind: 'sovereign'},
  'nassau-orange-fulda': {label: 'Principado de Nassau-Orange-Fulda', labelEn: 'Principality of Nassau-Orange-Fulda',
    color: '#e08a2e', kind: 'sovereign'},
  'ocupacion-hannover': {label: 'Hannover bajo ocupación', labelEn: 'Hanover under occupation', color: '#7A4F3B',
    kind: 'disputed', territories: ['Hannover']},
  // 7.0.3: Hanover shares its king with the United Kingdom, as the electorate did: one unit, one colour.
  'reino-hannover': {label: 'Reino de Hannover', labelEn: 'Kingdom of Hanover', color: '#745B3D', kind: 'sovereign',
    territories: ['Hannover']},
  'administracion-aliada': {label: 'Gobierno general aliado', labelEn: 'Allied general government', color: '#9a9a9a',
    kind: 'disputed'},
  'administracion-austrobavara': {label: 'Administración austro-bávara de la orilla izquierda del Rin',
    labelEn: 'Austro-Bavarian administration of the left bank of the Rhine', color: '#8fb0a6', kind: 'disputed'},
  'gobierno-belgica': {label: 'Gobierno general de Bélgica', labelEn: 'General Government of Belgium',
    color: '#c9a25f', kind: 'disputed'},
  'principado-paises-bajos': {label: 'Principado soberano de los Países Bajos',
    labelEn: 'Sovereign Principality of the Netherlands', color: '#C08A38', kind: 'sovereign',
    territories: ['Países Bajos']},
  'reino-paises-bajos': {label: 'Reino Unido de los Países Bajos', labelEn: 'United Kingdom of the Netherlands',
    color: '#C08A38', kind: 'sovereign', territories: ['Países Bajos']},
  modena: {label: 'Ducado de Módena', labelEn: 'Duchy of Modena', color: '#7da0c9', kind: 'sovereign',
    territories: ['Módena']},
  massa: {label: 'Ducado de Massa y Carrara', labelEn: 'Duchy of Massa and Carrara', color: '#c9b37d',
    kind: 'sovereign', territories: ['Massa y Carrara']}, // 7.9.1: María Beatriz de Este, restored in 1815
  'principado-elba': {label: 'Principado de Elba', labelEn: 'Principality of Elba', color: '#3f9b4f',
    kind: 'sovereign', territories: ['Principado de Elba']},

  // The north and the east.
  'gran-ducado-finlandia': {label: 'Gran Ducado de Finlandia', labelEn: 'Grand Duchy of Finland', color: RU,
    kind: 'dependency', overlord: 'rusia',
    territories: ['Gran Ducado de Finlandia']},
  'ocupacion-rusa-finlandia': {label: 'Finlandia bajo ocupación rusa', labelEn: 'Finland under Russian occupation',
    color: RU, kind: 'disputed'},
  'reino-noruega': {label: 'Reino de Noruega', labelEn: 'Kingdom of Norway', color: '#a35d58', kind: 'sovereign',
    territories: ['Noruega']},
  // 7.0.1: after Kiel, Iceland and the Faroes stay with the Danish crown: drawn as the Danish
  // monarchy of 1800 but governed as Denmark, no longer as Norway.
  'corona-danesa': {base: 'Aarhus', labelEn: 'Danish monarchy', color: '#9B514C', territories: ['Dinamarca']},
  // 7.0.1: from 4 November 1814 Sweden and Norway share a king. Like the Danish monarchy
  // before 1814, both kingdoms take one colour and one name; each keeps its own territory.
  'union-suecia': {label: 'Reinos unidos de Suecia y Noruega', labelEn: 'United Kingdoms of Sweden and Norway',
    color: '#4D7192', kind: 'sovereign', territories: ['Suecia']},
  'union-noruega': {label: 'Reinos unidos de Suecia y Noruega', labelEn: 'United Kingdoms of Sweden and Norway',
    color: '#4D7192', kind: 'sovereign', territories: ['Noruega']},
  // 7.0.2: Portugal occupied by Junot (1807–1808) and the Serbian uprisings (1804–1813, 1815).
  'ocupacion-portugal': {label: 'Portugal bajo ocupación francesa', labelEn: 'Portugal under French occupation',
    color: '#6f9e7c', kind: 'disputed'},
  portugal: {base: 'Lisbon', labelEn: 'Kingdom of Portugal', color: '#298e47', territories: ['Portugal']},
  'serbia-insurgente': {label: 'Serbia insurgente', labelEn: 'Insurgent Serbia', color: '#a8574f', kind: 'disputed',
    territories: ['Serbia']},
  'ocupacion-rusa-principados': {label: 'Moldavia y Valaquia bajo ocupación rusa',
    labelEn: 'Moldavia and Wallachia under Russian occupation', color: '#8dbfa9', kind: 'disputed'},
  'ocupacion-rusa-varsovia': {label: 'Ducado de Varsovia bajo ocupación rusa', labelEn: 'Duchy of Warsaw under Russian occupation',
    color: SAXONY, kind: 'disputed', territories: ['Ducado de Varsovia']},
  'reino-polonia': {label: 'Reino de Polonia', labelEn: 'Kingdom of Poland', color: RU, kind: 'dependency',
    overlord: 'rusia', territories: ['Polonia']},
  'ciudad-libre-cracovia': {label: 'Ciudad libre de Cracovia', labelEn: 'Free City of Kraków', color: '#d98c8c',
    kind: 'sovereign'},
  'daguestan-ruso': {label: 'Daguestán bajo soberanía rusa', labelEn: 'Dagestan under Russian sovereignty',
    color: '#8a9a6a', kind: 'dependency', overlord: 'rusia'},
  'abjasia-rusa': {label: 'Principado de Abjasia bajo soberanía rusa', labelEn: 'Principality of Abkhazia under Russian sovereignty',
    color: '#9aa86f', kind: 'dependency', overlord: 'rusia'},

  'horda-bukei': {label: 'Horda de Bukéi', labelEn: 'Bukey Horde', color: KAZAKH_KHANATE_COLOR, kind: 'dependency',
    overlord: 'rusia', outsideEmpire: true, territories: ['Kanato kazajo']},

  'kanato-kokand': {label: 'Kanato de Kokand', labelEn: 'Khanate of Kokand', color: '#3E7C8A', kind: 'sovereign', outsideEmpire: true},

  // The Mediterranean.
  'ocupacion-espana': {label: 'España en guerra: José I y las Juntas', labelEn: 'Spain at war: Joseph I and the Juntas',
    color: '#C5A62B', kind: 'disputed', territories: ['Castilla', 'Aragón', 'León', 'Navarra', 'Valencia', 'Condado de Barcelona']},
  'ocupacion-ragusa': {label: 'Ragusa bajo ocupación francesa', labelEn: 'Ragusa under French occupation',
    color: '#86BBAE', kind: 'disputed'},
  'ocupacion-rusa-kotor': {label: 'Bocas de Kotor bajo ocupación rusa', labelEn: 'Bay of Kotor under Russian occupation',
    color: RU, kind: 'disputed'},
  'ocupacion-britanica-jonicas': {label: 'Islas Jónicas bajo ocupación británica',
    labelEn: 'Ionian Islands under British occupation', color: '#7A4F3B', kind: 'disputed'},
  'estados-jonicos': {label: 'Estados Unidos de las Islas Jónicas', labelEn: 'United States of the Ionian Islands',
    color: '#9A7F5C', kind: 'dependency', overlord: 'reino-unido'},
});
