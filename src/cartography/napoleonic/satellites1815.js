// The states that depended on Napoleon without being ruled by him, 1801–1814, for his personal map.
// The cells and their owners come from the map of 1801–1815 (transfers1815.js); this file only says which
// owners depended on him, how, and between which days. Three classes, each with its own tint:
//   familia     a member of his family on the throne;
//   proteccion  a state under his protection, mediation or military tutelage, with a prince or government of its own;
//   imperial    lands his officials administered without annexing them to France.
// A state he ruled himself (France, the Kingdom of Italy, Berg in 1808–1809) is not here: it comes from his governments.

export const SATELLITE_OVERLORD = 'NAPOLEON1';
export const SATELLITE_CLASSES = Object.freeze({
  familia: {color: '#6C97C0', label: 'Reinos y principados de su familia', labelEn: 'Kingdoms and principalities of his family',
    link: 'Estado satélite · gobernado por su familia', linkEn: 'Satellite state · ruled by his family'},
  proteccion: {color: '#A9C3DB', label: 'Estados bajo su protección, mediación o tutela', labelEn: 'States under his protection, mediation or tutelage',
    link: 'Estado dependiente · gobierno propio', linkEn: 'Dependent state · own government'},
  imperial: {color: '#4A7AA8', label: 'Tierras administradas por Francia sin anexionarlas', labelEn: 'Lands administered by France without annexation',
    link: 'Administración francesa sin anexión', linkEn: 'French administration without annexation'},
});

const src = (title, url, locator, locatorEn) => ({title, url, locator, locatorEn});
const NAP = 'https://www.napoleon.org/histoire-des-2-empires';
const europe1812 = src('Fondation Napoléon · Carte de l’Europe en 1812', `${NAP}/cartes/carte-de-leurope-en-1812/`,
  '«Il a placé ses frères et sœurs sur les trônes européens»; «Deux confédérations d’États (du Rhin et helvétique) voient leur politique surveillée par l’Empereur, ainsi que le Grand-Duché de Varsovie»',
  '“Il a placé ses frères et sœurs sur les trônes européens”; “Deux confédérations d’États (du Rhin et helvétique) voient leur politique surveillée par l’Empereur, ainsi que le Grand-Duché de Varsovie”');
const family = src('Fondation Napoléon · Almanach impérial : la famille Bonaparte', `${NAP}/iconographie/almanach-imperial-la-famille-bonaparte/`,
  '«Napoléon installa sur des trônes…»: Elisa, Luis, Murat, José, Jerónimo', '“Napoléon installa sur des trônes…”: Elisa, Louis, Murat, Joseph, Jérôme');
const rhine = src('Irène Delage · La Confédération du Rhin 1806-1813 (Fondation Napoléon)', `${NAP}/chronologies/la-confederation-du-rhin-1806-1813/`,
  'fechas de ingreso y salida de cada Estado', 'dates each state joined and left');
const rhineAct = src('Rheinbunds-Akte, 12 de julio de 1806 (e-archiv.li)', 'https://e-archiv.li/files/1806_07_12_Rheinbundsakte.pdf', 'art. 12', 'art. 12');
const mediation = src('Historisches Lexikon der Schweiz · Médiation', 'https://hls-dhs-dss.ch/fr/articles/009798/2009-10-29/',
  '«dépendance à l’égard de la France», del 10 de marzo de 1803 al 29 de diciembre de 1813', '“dépendance à l’égard de la France”, from 10 March 1803 to 29 December 1813');
const valais = src('Historisches Lexikon der Schweiz · Wallis', 'https://hls-dhs-dss.ch/de/articles/007396/2022-04-04/',
  'república del Valais, del 30 de agosto de 1802 a 1810', 'Republic of the Valais, 30 August 1802 to 1810');
const etruria = src('Enciclopedia Italiana · Treccani · Etruria, Regno d’', 'https://www.treccani.it/enciclopedia/regno-d-etruria_(Enciclopedia-Italiana)/');
const rapp = src('Fondation Napoléon · Rapp (1771-1821) Jean, comte', `${NAP}/biographies/rapp-1771-1821-jean-comte-lieutenant-general-francais/`,
  'gobernador general de Danzig desde el 28 de mayo de 1807', 'governor-general of Danzig from 28 May 1807');
const berthier = src('Fondation Napoléon · Berthier, Louis-Alexandre, prince de Neufchâtel',
  `${NAP}/biographies/berthier-louis-alexandre-1753-1815-prince-de-neufchatel-prince-de-wagram-marechal/`,
  '«Prince de Neufchâtel, le 30 mars 1806»', '“Prince de Neufchâtel, le 30 mars 1806”');
const talleyrand = src('Fondation Napoléon · Talleyrand-Périgord, Charles-Maurice de, prince de Bénévent',
  `${NAP}/biographies/talleyrand-perigord-charles-maurice-de-1757-1838-prince-de-benevent-homme-detat/`,
  '«Titré prince de Bénévent le 5 juin 1806»', '“Titré prince de Bénévent le 5 juin 1806”');
const murat1814 = src('Dizionario Biografico degli Italiani · Treccani · Gioacchino Napoleone Murat, re di Napoli',
  'https://www.treccani.it/enciclopedia/gioacchino-napoleone-murat-re-di-napoli_(Dizionario-Biografico)/',
  '«Convenzione di Napoli dell’11 gennaio» de 1814 con Austria', '“Convenzione di Napoli dell’11 gennaio” of 1814 with Austria');
const joseph = src('Archontology · José I Napoleón', 'https://archontology.org/nations/spain/spain_1808_13s/joseph.php',
  'nombrado el 6 de junio de 1808; dejó de ejercer al salir de España el 28 de junio de 1813', 'appointed on 6 June 1808; ceased to act on leaving Spain on 28 June 1813');
const mecklenburg = src('Ludwig Fromm · Friedrich Franz I. · Allgemeine Deutsche Biographie 7 (1878)', 'https://www.deutsche-biographie.de/sfz56970.html',
  '«sagte sich F. F., als der erste deutsche Fürst, am 14. März 1813 vom Rheinbunde los»', '“sagte sich F. F., als der erste deutsche Fürst, am 14. März 1813 vom Rheinbunde los”');
const departments = src('Thierry Lentz · Les départements réunis et les gouverneurs généraux sous le Consulat et l’Empire (Fondation Napoléon)',
  `${NAP}/articles/institutions-les-departements-reunis-et-les-gouverneurs-generaux-sous-le-consulat-et-lempire/`);

// `polities` are ids of polities1815.js; `labels`, states that keep their cell of 1800. A date known to the month starts at its end.
const S = (cls, select, period, note, noteEn, sources, extra = {}) => ({cls, ...select, from: period[0], through: period[1], note, noteEn, sources, ...extra});
const RHINE_END = '1813-11-04';
const RHINE_NOTE = 'Miembro de la Confederación del Rin, cuyo protector era Napoleón. Conservaba su príncipe y su gobierno, pero le debía alianza y tropas.';
const RHINE_NOTE_EN = 'A member of the Confederation of the Rhine, whose protector was Napoleon. It kept its prince and its government, but owed him alliance and troops.';
const rhineMembers = (select, from, through = RHINE_END, sources = []) => S('proteccion', select, [from, through], RHINE_NOTE, RHINE_NOTE_EN, [rhine, rhineAct, ...sources]);

export const NAPOLEONIC_SATELLITES = Object.freeze([
  S('familia', {polities: ['lucca-piombino']}, ['1805-06-30', '1814-03-13'],
    'Principado de su hermana Elisa.', 'Principality of his sister Elisa.', [family], {subject: 'Lucca'}),
  S('familia', {polities: ['napoles-bonaparte']}, ['1806-02-15', '1814-01-10'],
    'Reino de su hermano José y, desde el 1 de agosto de 1808, de su cuñado Joaquín Murat, que pactó con Austria el 11 de enero de 1814 y dejó de depender de él.',
    'Kingdom of his brother Joseph and, from 1 August 1808, of his brother-in-law Joachim Murat, who made terms with Austria on 11 January 1814 and no longer depended on him.',
    [family, europe1812, murat1814], {subject: 'Nápoles'}),
  S('familia', {polities: ['reino-holanda']}, ['1806-06-09', '1810-07-09'],
    'Reino de su hermano Luis, hasta que Francia lo anexionó.', 'Kingdom of his brother Louis, until France annexed it.', [family, europe1812], {subject: 'Reino de Holanda'}),
  S('familia', {polities: ['gran-ducado-berg']}, ['1806-03-15', '1813-11-15'],
    'Gran ducado de su cuñado Joaquín Murat y, desde el 3 de marzo de 1809, de su sobrino Napoleón Luis. Entre ambos lo gobernó el propio Napoleón.',
    'Grand duchy of his brother-in-law Joachim Murat and, from 3 March 1809, of his nephew Napoléon Louis. Between them Napoleon ruled it himself.', [family], {subject: 'Berg'}),
  S('familia', {polities: ['reino-westfalia']}, ['1807-07-07', '1813-10-26'],
    'Reino de su hermano Jerónimo, miembro de la Confederación del Rin.', 'Kingdom of his brother Jérôme, a member of the Confederation of the Rhine.',
    [family, europe1812, rhine], {subject: 'Reino de Westfalia'}),
  S('familia', {polities: ['ocupacion-espana']}, ['1808-06-06', '1813-06-28'],
    'Reino de su hermano José, en guerra: las Juntas y las Cortes, y después la Regencia, no lo reconocieron y parte del país nunca estuvo bajo su control.',
    'Kingdom of his brother Joseph, at war: the Juntas, the Cortes and the Regency did not recognise him, and part of the country was never under his control.',
    [joseph, europe1812], {disputed: true, label: 'España de José I', labelEn: 'Spain of Joseph I'}),

  S('proteccion', {polities: ['reino-etruria']}, ['1801-03-21', '1808-05-23'],
    'Reino creado por Napoleón en la Toscana para los Borbones de Parma, hasta que Francia lo anexionó.', 'Kingdom created by Napoleon in Tuscany for the Bourbons of Parma, until France annexed it.', [etruria], {subject: 'Reino de Etruria'}),
  S('proteccion', {polities: ['republica-valais']}, ['1802-08-30', '1810-11-11'],
    'República separada de la Helvética por decisión de Napoleón y anexionada a Francia en noviembre de 1810.',
    'Republic separated from the Helvetic one by Napoleon’s decision and annexed to France in November 1810.', [valais]),
  S('proteccion', {polities: ['confederacion-suiza']}, ['1803-03-10', '1813-12-28'],
    'Napoleón no la gobernó: dictó su constitución como mediador, y la Confederación dependió de él hasta que diez cantones la dejaron sin vigor el 29 de diciembre de 1813.',
    'Napoleon did not rule it: he dictated its constitution as mediator, and the Confederation depended on him until ten cantons annulled it on 29 December 1813.', [mediation, europe1812]),
  S('proteccion', {polities: ['principado-neuchatel']}, ['1806-03-30', '1814-04-11'],
    'Principado que Napoleón dio al mariscal Berthier.', 'Principality given by Napoleon to Marshal Berthier.', [berthier], {subject: 'Neuchâtel'}),
  S('proteccion', {polities: ['benevento']}, ['1806-06-05', '1814-04-11'],
    'Principado que Napoleón dio a su ministro Talleyrand.', 'Principality given by Napoleon to his minister Talleyrand.', [talleyrand], {subject: 'Principado de Benevento'}),
  S('proteccion', {polities: ['ducado-varsovia']}, ['1807-07-09', '1814-04-11'],
    'Ducado del rey Federico Augusto de Sajonia, creado en Tilsit y vigilado por Napoleón.', 'Duchy of King Frederick Augustus of Saxony, created at Tilsit and supervised by Napoleon.', [europe1812], {subject: 'Ducado de Varsovia'}),
  S('proteccion', {polities: ['danzig']}, ['1807-07-09', '1814-01-01'],
    'Ciudad libre bajo la protección nominal de Prusia y Sajonia, con guarnición y gobernador franceses.',
    'Free city under the nominal protection of Prussia and Saxony, with a French garrison and governor.', [rapp]),

  // The Confederation of the Rhine. The sources differ on the day in September 1806 and in April 1807, so both start at the end of the month.
  rhineMembers({polities: ['reino-wurttemberg', 'gran-ducado-baden', 'gran-ducado-hesse', 'nassau', 'arenberg', 'salm', 'dalberg', 'gran-ducado-francfort'],
    labels: ['Hohenzollern-Sigmaringen', 'Isenburg']}, '1806-07-12'),
  rhineMembers({polities: ['reino-baviera']}, '1806-07-12', '1813-10-07'),
  rhineMembers({polities: ['gran-ducado-wurzburg']}, '1806-09-30', '1813-10-25'),
  rhineMembers({polities: ['reino-sajonia']}, '1806-12-11'),
  rhineMembers({labels: ['Sajonia-Weimar', 'Sajonia-Gotha', 'Sajonia-Meiningen', 'Sajonia-Hildburghausen', 'Sajonia-Coburgo']}, '1806-12-15'),
  rhineMembers({labels: ['Anhalt', 'Anhalt-Dessau', 'Waldeck', 'Lippe', 'Schaumburg-Lippe', 'Schwarzburg-Sondershausen', 'Señoríos de Reuß']}, '1807-04-30'),
  rhineMembers({labels: ['Mecklemburgo-Strelitz', 'Ratzeburgo · principado y ciudad ducal']}, '1808-02-18'),
  rhineMembers({polities: ['mecklenburgo-schwerin'], labels: ['Mecklemburgo']}, '1808-03-22', '1813-03-13', [mecklenburg]),
  rhineMembers({polities: ['oldenburg'], labels: ['Oldemburgo']}, '1808-10-14', '1810-12-12'),

  S('imperial', {polities: ['parma-francesa']}, ['1802-10-31', '1808-05-23'],
    'Administración francesa hasta su anexión.', 'French administration until its annexation.', [departments]),
  S('imperial', {polities: ['dominios-imperiales']}, ['1806-10-31', '1813-11-04'],
    'Tierras alemanas que Napoleón se reservó e hizo administrar sin anexionarlas.', 'German lands Napoleon kept for himself and had administered without annexing them.', [departments]),
  S('imperial', {polities: ['ocupacion-hannover']}, ['1807-07-09', '1810-12-12'],
    'Hannover, bajo administración francesa tras la paz de Tilsit.', 'Hanover, under French administration after the Peace of Tilsit.', [], {disputed: true}),
  S('imperial', {polities: ['ocupacion-ragusa']}, ['1806-05-27', '1809-12-24'],
    'Ragusa, ocupada por las tropas francesas.', 'Ragusa, occupied by French troops.', [], {disputed: true}),
  S('imperial', {polities: ['ocupacion-portugal']}, ['1807-11-30', '1808-08-31'],
    'Portugal, ocupado por el ejército de Junot.', 'Portugal, occupied by Junot’s army.', [], {disputed: true}),
  S('imperial', {polities: ['cataluna-francesa']}, ['1812-01-26', '1814-03-23'],
    'Cataluña, separada de España por decreto y administrada por Francia sin anexión jurídica, en plena guerra.',
    'Catalonia, detached from Spain by decree and administered by France without legal annexation, in the middle of the war.', [departments], {disputed: true}),
]);
