// 7.16.1 · The map of 1789–1800 by months.
// Up to 1800 the Atlas map is known by years: each year shows its situation on 31 December. A change of
// the map between two years (a cell whose authority, colour or name differs from the year before) is drawn
// from the day its source dates, or from the day of the government bound of the tree that causes it.
// Without either, it stays on 31 December and the months before carry «fecha no precisa», as in 1801–1815.
// A change is identified by its year and by the labels of its cells before and after (as the annual map names
// them); `ids` narrows a rule to some cells. All dates are Gregorian, as the sources give them.
const CG = 'https://www.napoleon.org/histoire-des-2-empires/chronologies';
const S = {
  cg1: {title: 'Fondation Napoléon · Chronologie de la Correspondance générale de Napoléon Bonaparte, tome 1 (1784–1797)',
    url: `${CG}/chronologie-de-la-correspondance-generale-de-napoleon-bonaparte-tome-premier-les-apprentissages-1784-1797/`},
  cg2: {title: 'Fondation Napoléon · Chronologie de la Correspondance générale de Napoléon Bonaparte, tome 2 (1798–1799)',
    url: `${CG}/chronologie-de-la-correspondance-generale-de-napoleon-bonaparte-tome-2-la-campagne-degypte-et-lavenement-1798-1799/`},
  cg3: {title: 'Fondation Napoléon · Chronologie de la Correspondance générale de Napoléon Bonaparte, tome 3 (1800–1802)',
    url: `${CG}/chronologie-de-la-correspondance-generale-de-napoleon-bonaparte-tome-3-pacifications-1800-1802/`},
  ligurian: {title: 'Archontology · Ligurian Republic: Heads of Provisional Government 1797–1798',
    url: 'https://archontology.org/nations/italy/ligurian_republic/00_1797_98_pg.php'},
  partition3: {title: 'Zintegrowana Platforma Edukacyjna · III rozbiór Polski',
    url: 'https://zpe.gov.pl/a/rzeczypospolitej-obojga-narodow-przestaje-istniec-iii-rozbior-polski/D12njALt9'},
  fleurus: {title: 'History of War · Battle of Fleurus, 26 June 1794', url: 'https://www.historyofwar.org/articles/battles_fleurus_1794.html'},
};

export const REVOLUTIONARY_EVENTS = Object.freeze({
  anexion: ['anexión', 'annexation'],
  ocupacion: ['ocupación', 'occupation'],
  entrada: ['entrada de las tropas', 'entry of the troops'],
  capitulacion: ['capitulación', 'surrender'],
  proclamacion: ['proclamación', 'proclamation'],
  creacion: ['creación del nuevo Estado', 'creation of the new state'],
  firma: ['firma del tratado', 'signature of the treaty'],
  abdicacion: ['abdicación o renuncia del gobierno anterior', 'abdication or renunciation of the previous government'],
  golpe: ['golpe de Estado', 'coup'],
  batalla: ['batalla que abre la ocupación', 'battle that opens the occupation'],
  reparto: ['acuerdo de reparto', 'partition agreement'],
});

const d = (on, event, source, locator, locatorEn = locator) => ({on, event, source: {...source, locator, locatorEn}});
// A government bound of the tree: the date and its sources are those of the profile.
const g = (persona, territorio, lado) => ({gobierno: {persona, territorio, lado}});

const REPUBLIC = d('1792-09-22', 'proclamacion', S.cg1, '«22 SEPTEMBRE Proclamation de la république, décrétée « une et indivisible » le 25»');
const CAMPOFORMIO = d('1797-10-18', 'firma', S.cg1, '«18 OCTOBRE (27 VENDÉMIAIRE) Traité de Campoformio»');
const VENICE_FALLS = d('1797-05-12', 'abdicacion', S.cg1, '«12 MAI (23 FLORÉAL) Abdication du Grand Conseil de Venise»');
const CISALPINE = d('1797-07-09', 'creacion', S.cg1, '«9 JUILLET (21 MESSIDOR) Création de la République cisalpine»');
const HELVETIC = d('1798-04-21', 'creacion', S.cg2, '«21 AVRIL (2 FLORÉAL) Création de la République helvétique»');
const BATAVIAN = d('1795-01-20', 'entrada', S.cg1, '«20 JANVIER (1er PLUVIÔSE) Le général Charles Pichegru (1761-1804) s’empare d’Amsterdam»');
const BATAVIAN_1798 = d('1798-01-22', 'golpe', S.cg2, '«22 JANVIER (3 PLUVIÔSE) À La Haye, coup d’État pro-français»');
const PARTITION_3 = d('1795-10-24', 'reparto', S.partition3, 'cronología: firma del tratado de reparto el 24 de octubre de 1795',
  'the chronology dates the partition treaty’s signature to 24 October 1795');
const RHINE_1794 = d('1794-10-26', 'ocupacion', S.cg1, '«26 OCTOBRE (5 BRUMAIRE) Les troupes françaises occupent la quasi-totalité de la rive gauche du Rhin»');
const ALESSANDRIA = d('1800-06-15', 'firma', S.cg3, '«15 juin (26 prairial) En signant la convention d’Alexandrie (Alessandria), Mélas cède à Napoléon l’Italie jusqu’au Mincio»');

// [year, label before, label after, date | government | undated reason key, optional cell ids]. A date of an
// earlier year means that the annual map records the change late: it holds from 1 January of `year`.
export const REVOLUTIONARY_RULES = Object.freeze([
  // 1790 · Leopold II succeeds Joseph II on 20 February 1790 and still rules Tuscany: the union of the two.
  [1790, 'Monarquía de los Habsburgo austríacos', 'Monarquía de los Habsburgo austríacos y Toscana', g('LEOP2HRE', 'Austria', 'desde')],
  [1790, 'Imperio otomano / Monarquía de los Habsburgo austríacos', 'Imperio otomano / Monarquía de los Habsburgo austríacos y Toscana', g('LEOP2HRE', 'Austria', 'desde')],
  [1790, 'Principado episcopal de Coira / Monarquía de los Habsburgo austríacos', 'Principado episcopal de Coira / Monarquía de los Habsburgo austríacos y Toscana', g('LEOP2HRE', 'Austria', 'desde')],
  [1790, 'Arzobispado de Salzburgo / Monarquía de los Habsburgo austríacos', 'Arzobispado de Salzburgo / Monarquía de los Habsburgo austríacos y Toscana', g('LEOP2HRE', 'Austria', 'desde')],
  [1790, 'Venecia / Monarquía de los Habsburgo austríacos', 'Venecia / Monarquía de los Habsburgo austríacos y Toscana', g('LEOP2HRE', 'Austria', 'desde')],
  [1790, 'Toscana', 'Toscana', g('LEOP2HRE', 'Austria', 'desde')],
  [1790, 'Monarquía de Nápoles y Sicilia / Toscana', 'Monarquía de Nápoles y Sicilia / Toscana', g('LEOP2HRE', 'Austria', 'desde')],
  [1790, 'Monarquía de Nápoles y Sicilia / Piombino / Toscana', 'Monarquía de Nápoles y Sicilia / Piombino / Toscana', g('LEOP2HRE', 'Austria', 'desde')],
  // 1791 · The union ended when Leopold left Tuscany (21 July 1790); the annual map keeps it until December 1790,
  // so from 1 January 1791 the change is certain.
  [1791, 'Monarquía de los Habsburgo austríacos y Toscana', 'Monarquía de los Habsburgo austríacos', g('LEOP2HRE', 'Toscana', 'hasta')],
  [1791, 'Toscana', 'Toscana', g('LEOP2HRE', 'Toscana', 'hasta')],
  [1791, 'Imperio otomano / Monarquía de los Habsburgo austríacos y Toscana', 'Imperio otomano / Monarquía de los Habsburgo austríacos', g('LEOP2HRE', 'Toscana', 'hasta')],
  [1791, 'Principado episcopal de Coira / Monarquía de los Habsburgo austríacos y Toscana', 'Principado episcopal de Coira / Monarquía de los Habsburgo austríacos', g('LEOP2HRE', 'Toscana', 'hasta')],
  [1791, 'Arzobispado de Salzburgo / Monarquía de los Habsburgo austríacos y Toscana', 'Arzobispado de Salzburgo / Monarquía de los Habsburgo austríacos', g('LEOP2HRE', 'Toscana', 'hasta')],
  [1791, 'Venecia / Monarquía de los Habsburgo austríacos y Toscana', 'Venecia / Monarquía de los Habsburgo austríacos', g('LEOP2HRE', 'Toscana', 'hasta')],
  [1791, 'Monarquía de Nápoles y Sicilia / Toscana', 'Monarquía de Nápoles y Sicilia / Toscana', g('LEOP2HRE', 'Toscana', 'hasta')],
  [1791, 'Monarquía de Nápoles y Sicilia / Piombino / Toscana', 'Monarquía de Nápoles y Sicilia / Piombino / Toscana', g('LEOP2HRE', 'Toscana', 'hasta')],
  [1791, 'Estados Pontificios', 'Francia', d('1791-09-14', 'anexion', S.cg1, '«14 SEPTEMBRE Réunion d’Avignon et du Comtat venaissin à la France»')],
  // 1792
  [1792, 'Estados saboyanos', 'Francia', d('1792-11', 'anexion', S.cg1, '«25-27 NOVEMBRE Le comté de Nice et la Savoie sont réunis à la France»')],
  [1792, 'Bayreuth-Kulmbach', 'Monarquía prusiana', g('KARLALEXANSB', 'Bayreuth-Kulmbach', 'hasta')],
  [1792, 'Ansbach', 'Monarquía prusiana', g('KARLALEXANSB', 'Ansbach', 'hasta')],
  [1792, 'Electorado de Maguncia', 'Maguncia · transición revolucionaria', d('1792-10-21', 'entrada', S.cg1, '«21 OCTOBRE Adam-Philippe de Custine (1740-1793) prend Mayence»')],
  [1792, 'Monarquía de los Habsburgo austríacos', 'Flandes / Francia', d('1792-10-27', 'entrada', S.cg1, '«27 OCTOBRE Dumouriez entre en Belgique»')],
  [1792, 'Monarquía de los Habsburgo austríacos', 'Brabante / Francia', d('1792-10-27', 'entrada', S.cg1, '«27 OCTOBRE Dumouriez entre en Belgique»')],
  [1792, 'Monarquía de los Habsburgo austríacos', 'Francia / Henao', d('1792-10-27', 'entrada', S.cg1, '«27 OCTOBRE Dumouriez entre en Belgique»')],
  [1792, 'Monarquía de los Habsburgo austríacos', 'Francia / Namur', d('1792-10-27', 'entrada', S.cg1, '«27 OCTOBRE Dumouriez entre en Belgique»')],
  [1792, 'Monarquía de los Habsburgo austríacos', 'Francia / Limburgo', d('1792-10-27', 'entrada', S.cg1, '«27 OCTOBRE Dumouriez entre en Belgique»')],
  [1792, 'Monarquía de los Habsburgo austríacos', 'Francia / Señorío de Malinas', d('1792-10-27', 'entrada', S.cg1, '«27 OCTOBRE Dumouriez entre en Belgique»')],
  // 1793 · The republic was proclaimed on 22 September 1792; the annual map names it from 1793 (from 1 January).
  [1793, 'Francia', 'República francesa', REPUBLIC],
  [1793, 'Flandes / Francia', 'Flandes / República francesa', REPUBLIC],
  [1793, 'Brabante / Francia', 'Brabante / República francesa', REPUBLIC],
  [1793, 'Francia / Henao', 'República francesa / Henao', REPUBLIC],
  [1793, 'Francia / Namur', 'República francesa / Namur', REPUBLIC],
  [1793, 'Francia / Limburgo', 'República francesa / Limburgo', REPUBLIC],
  [1793, 'Francia / Señorío de Malinas', 'República francesa / Señorío de Malinas', REPUBLIC],
  // 1794
  [1794, 'República francesa', 'Reino de Córcega', d('1794-08-21', 'capitulacion', S.cg1, '«21 AOÛT (4 FRUCTIDOR) En s’emparant de Calvi, les Anglais deviennent maîtres de la Corse»')],
  [1794, 'Flandes / República francesa', 'República francesa', d('1794-06-26', 'batalla', S.fleurus, 'título: «Battle of Fleurus, 26 June 1794»', 'title: “Battle of Fleurus, 26 June 1794”')],
  [1794, 'Brabante / República francesa', 'República francesa', d('1794-06-26', 'batalla', S.fleurus, 'título: «Battle of Fleurus, 26 June 1794»', 'title: “Battle of Fleurus, 26 June 1794”')],
  [1794, 'República francesa / Henao', 'República francesa', d('1794-06-26', 'batalla', S.fleurus, 'título: «Battle of Fleurus, 26 June 1794»', 'title: “Battle of Fleurus, 26 June 1794”')],
  [1794, 'República francesa / Namur', 'República francesa', d('1794-06-26', 'batalla', S.fleurus, 'título: «Battle of Fleurus, 26 June 1794»', 'title: “Battle of Fleurus, 26 June 1794”')],
  [1794, 'República francesa / Limburgo', 'República francesa', d('1794-06-26', 'batalla', S.fleurus, 'título: «Battle of Fleurus, 26 June 1794»', 'title: “Battle of Fleurus, 26 June 1794”')],
  [1794, 'República francesa / Señorío de Malinas', 'República francesa', d('1794-06-26', 'batalla', S.fleurus, 'título: «Battle of Fleurus, 26 June 1794»', 'title: “Battle of Fleurus, 26 June 1794”')],
  [1794, 'Electorado de Tréveris', 'República francesa', RHINE_1794],
  [1794, 'Palatinado-Zweibrücken', 'República francesa', RHINE_1794],
  [1794, 'Palatinado y Baviera', 'República francesa', RHINE_1794],
  [1794, 'Jülich', 'República francesa', RHINE_1794],
  [1794, 'Electorado de Colonia', 'República francesa', RHINE_1794],
  [1794, 'Monarquía prusiana', 'República francesa', RHINE_1794],
  [1794, 'Condominios de Sponheim', 'República francesa', RHINE_1794],
  [1794, 'Espira y Worms · transición revolucionaria', 'República francesa', RHINE_1794],
  [1794, 'Ciudad libre de Aquisgrán', 'República francesa', RHINE_1794],
  [1794, 'Ciudad libre de Colonia', 'República francesa', RHINE_1794],
  [1794, 'Condado de Leiningen', 'República francesa', RHINE_1794],
  [1794, 'Abadía de Prüm', 'República francesa', RHINE_1794],
  [1794, 'Schleiden', 'República francesa', RHINE_1794],
  // 1795
  [1795, 'Mancomunidad de Polonia-Lituania', 'Rusia', PARTITION_3],
  [1795, 'Mancomunidad de Polonia-Lituania', 'Monarquía de los Habsburgo austríacos', PARTITION_3],
  [1795, 'Mancomunidad de Polonia-Lituania', 'Monarquía prusiana', PARTITION_3],
  [1795, 'Mancomunidad de Polonia-Lituania', 'Rusia / Monarquía prusiana', PARTITION_3],
  [1795, 'Brabante de los Estados', 'República Bátava', BATAVIAN],
  [1795, 'Flandes de los Estados', 'República Bátava', BATAVIAN],
  [1795, 'Güeldres de los Estados', 'República francesa', d('1795-05-16', 'firma', S.cg1, '«16 MAI (27 FLORÉAL) Traité de La Haye entre les Républiques française et batave»')],
  // 1796
  [1796, 'Milán', 'Milán', d('1796-05-15', 'entrada', S.cg1, '«15 MAI (26 FLORÉAL) Napoléon entre à Milan»')],
  [1796, 'Estados Pontificios', 'República Cispadana', d('1796-06', 'ocupacion', S.cg1, '«19-20 JUIN (1er-2 MESSIDOR) Bologne et Ferrare tombent aux mains d’Augereau»')],
  [1796, 'Módena', 'República Cispadana', g('HERCULES3ESTE', 'Módena', 'hasta')],
  [1796, 'Reino de Córcega', 'República francesa / Reino de Córcega', d('1796-10-19', 'ocupacion', S.cg1, '«19 OCTOBRE (28 VENDÉMIAIRE) Reprise de la Corse aux Anglais»')],
  // 1797
  [1797, 'Venecia', 'Venecia', VENICE_FALLS],
  [1797, 'República francesa / Reino de Córcega', 'República francesa', d('1796-10-19', 'ocupacion', S.cg1, '«19 OCTOBRE (28 VENDÉMIAIRE) Reprise de la Corse aux Anglais»')],
  [1797, 'República Cispadana', 'República Cisalpina', CISALPINE],
  [1797, 'Milán', 'República Cisalpina', CISALPINE],
  [1797, 'Venecia', 'República Cisalpina', CISALPINE],
  [1797, 'Venecia', 'Monarquía de los Habsburgo austríacos', CAMPOFORMIO],
  [1797, 'Venecia', 'Dalmacia austríaca', CAMPOFORMIO],
  [1797, 'Imperio otomano / Venecia', 'Imperio otomano / Monarquía de los Habsburgo austríacos', CAMPOFORMIO],
  [1797, 'Venecia / Monarquía de los Habsburgo austríacos', 'Monarquía de los Habsburgo austríacos / Venecia', CAMPOFORMIO],
  [1797, 'Monarquía de los Habsburgo austríacos', 'República Cisalpina', CAMPOFORMIO],
  [1797, 'Venecia', 'República francesa', d('1797-06-28', 'ocupacion', S.cg1, '«28 JUIN (10 MESSIDOR) Débarquement français à Corfou»')],
  [1797, 'Génova', 'República Ligur', d('1797-06-14', 'creacion', S.ligurian, '«The proclamations and decrees of the Provisional Government established on 14 Jun 1797»')],
  [1797, 'Estados saboyanos / Génova', 'Estados saboyanos / República Ligur', d('1797-06-14', 'creacion', S.ligurian, '«The proclamations and decrees of the Provisional Government established on 14 Jun 1797»')],
  [1797, 'Tres Ligas', 'República Cisalpina', d('1797-10-22', 'anexion', S.cg1, '«22 OCTOBRE (1er BRUMAIRE) Rattachement à la République cisalpine de Bormio, Chiavenna et de la Valteline»')],
  [1797, 'Electorado de Maguncia', 'República francesa', d('1797-12-30', 'ocupacion', S.cg2, '«Les Français occupent Mayence depuis le 30 décembre 1797»')],
  // 1798
  [1798, 'Venecia', 'Monarquía de los Habsburgo austríacos', d('1798-01-18', 'ocupacion', S.cg2, '«18 JANVIER (29 NIVÔSE) Occupation de Venise par les Autrichiens, en application du traité de Campoformio»')],
  [1798, 'Monarquía de los Habsburgo austríacos / Venecia', 'Monarquía de los Habsburgo austríacos', d('1798-01-18', 'ocupacion', S.cg2, '«18 JANVIER (29 NIVÔSE) Occupation de Venise par les Autrichiens, en application du traité de Campoformio»')],
  [1798, 'Imperio otomano', 'Ocupación francesa de Egipto', d('1798-07-02', 'ocupacion', S.cg2, '«2 JUILLET (14 MESSIDOR) Napoléon prend Alexandrie»')],
  [1798, 'Estados saboyanos', 'Piamonte', g('CARLOSEMANUEL4SAB', 'Piamonte', 'hasta')],
  [1798, 'Estados saboyanos', 'Monferrato', g('CARLOSEMANUEL4SAB', 'Piamonte', 'hasta')],
  [1798, 'Estados saboyanos', 'Monarquía de los Habsburgo austríacos', g('CARLOSEMANUEL4SAB', 'Piamonte', 'hasta')],
  [1798, 'Estados Pontificios', 'República Romana', d('1798-02-15', 'proclamacion', S.cg2, '«15 FÉVRIER (27 PLUVIÔSE) Proclamation de la République romaine»')],
  [1798, 'Confederación Suiza', 'República Helvética', HELVETIC],
  [1798, 'Confederación Suiza / Tres Ligas / Valais', 'República Helvética / Tres Ligas', HELVETIC],
  [1798, 'San Galo · ciudad y abadía', 'República Helvética', HELVETIC],
  [1798, 'Condado de Toggenburgo', 'República Helvética', HELVETIC],
  [1798, 'Valais', 'República Helvética', d('1798-05-17', 'ocupacion', S.cg2, '«17 MAI (28 FLORÉAL) Le Valais tombe aux mains des troupes françaises»')],
  [1798, 'Holanda', 'República Bátava', BATAVIAN_1798],
  [1798, 'Güeldres', 'República Bátava', BATAVIAN_1798],
  [1798, 'Frisia', 'República Bátava', BATAVIAN_1798],
  [1798, 'Overijssel', 'República Bátava', BATAVIAN_1798],
  [1798, 'Groninga', 'República Bátava', BATAVIAN_1798],
  [1798, 'Drente', 'República Bátava', BATAVIAN_1798],
  [1798, 'Utrecht', 'República Bátava', BATAVIAN_1798],
  [1798, 'Zelanda', 'República Bátava', BATAVIAN_1798],
  [1798, 'Ginebra', 'República francesa', d('1798-04-26', 'anexion', S.cg2, '«26 AVRIL (7 FLORÉAL) Rattachement de Genève à la France»')],
  [1798, 'República de Mulhouse', 'República francesa', d('1798-01-28', 'anexion', S.cg2, '«28 JANVIER (9 PLUVIÔSE) Rattachement de Mulhouse à la France»')],
  [1798, 'Orden de San Juan', 'Malta', d('1798-06-12', 'capitulacion', S.cg2, '«12 JUIN (24 PRAIRIAL) Capitulation de Malte»')],
  [1798, 'Monarquía Hispánica', 'Gran Bretaña, Escocia, Irlanda y Hannover', d('1798-11-09', 'ocupacion', S.cg2, '«9 NOVEMBRE (19 BRUMAIRE) Les Anglais prennent Minorque aux Espagnols»')],
  // 1799
  [1799, 'Monarquía de Nápoles y Sicilia', 'Monarquía de Nápoles y Sicilia / República Partenopea', d('1799-01-23', 'entrada', S.cg2, '«23 JANVIER (4 PLUVIÔSE) Championnet entre à Naples et proclame la République parthénopéenne le lendemain»')],
  [1799, 'Palatinado y Baviera', 'Baviera y Palatinado', g('CARLOSTEODOROPAL', 'Baviera', 'hasta')],
  [1799, 'Berg', 'Berg', g('CARLOSTEODOROPAL', 'Baviera', 'hasta')],
  [1799, 'Toscana', 'Toscana', g('FERN3TOSC', 'Toscana', 'hasta')],
  [1799, 'República francesa', 'Protectorado ruso-otomano de las Islas Jónicas', d('1799-03-03', 'capitulacion', S.cg2, '«3 MARS (13 VENTÔSE) […] Capitulation de Corfou»')],
  // 1800
  [1800, 'Monarquía de Nápoles y Sicilia / República Partenopea', 'Monarquía de Nápoles y Sicilia', d('1799-06-15', 'capitulacion', S.cg2, '«15 JUIN (27 PRAIRIAL) Reddition des Français à Naples»')],
  [1800, 'Monarquía de los Habsburgo austríacos', 'República Cisalpina', ALESSANDRIA],
  [1800, 'Monarquía de los Habsburgo austríacos', 'Piamonte', ALESSANDRIA],
  [1800, 'Milán', 'República Cisalpina', d('1800-06-03', 'proclamacion', S.cg3, '«3 juin (14 prairial) Napoléon rétablit la République cisalpine»')],
  [1800, 'Módena', 'República Cisalpina', ALESSANDRIA],
  [1800, 'Malta', 'Gran Bretaña, Escocia, Irlanda y Hannover', d('1800-09-03', 'capitulacion', S.cg3, '«3 septembre (16 fructidor) Après deux ans de siège, le général Henri Belgrand de Vaubois (1748-1839) cède Malte aux Anglais»')],
]);

// Why a change of 1790–1800 has only its year.
export const REVOLUTIONARY_UNDATED_REASONS = Object.freeze({
  'solo-ano': ['Las fuentes leídas solo dan el año.', 'The sources read give only the year.'],
});
