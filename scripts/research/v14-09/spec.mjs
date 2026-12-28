// Five gaps or errors that Chris (Moving Polygons) found in the export while drawing the house of Bourbon (December 2026):
// Philip of Parma, the lordship of Louis I of Bourbon, and the Low Countries of the War of the Spanish Succession.
//   node scripts/research/aplicar-lote.mjs scripts/research/v14-09/spec.mjs
import {PERSONAS} from '../../../src/data/personas.js';
import {key} from '../v14-03/helpers.mjs';

export const LOTE = {carpeta: 'v14-09-borbon-parma-paises-bajos', titulo: 'Felipe de Parma, el señorío de Borbón y los Países Bajos de 1703–1714', grupoFuentes: 'Casa de Borbón: Parma, Borbón y los Países Bajos', revisado: '2026-12-28'};
const TRECCANI = 'https://www.treccani.it/enciclopedia/';
const S = {
  filippo: ['Dizionario Biografico degli Italiani · Filippo di Borbone, duca di Parma, Piacenza e Guastalla', TRECCANI + 'filippo-di-borbone-duca-di-parma-piacenza-e-guastalla_(Dizionario-Biografico)/', 'Marina Romanello, vol. 47 (1997)'],
  luisa: ['Dizionario Biografico degli Italiani · Luisa Elisabetta di Borbone, duchessa di Parma, Piacenza e Guastalla', TRECCANI + 'luisa-elisabetta-di-borbone-duchessa-di-parma-piacenza-e-guastalla_(Dizionario-Biografico)/', 'Stefano Tabacchi, vol. 66 (2006)'],
  ferdinando: ['Dizionario Biografico degli Italiani · Ferdinando di Borbone, duca di Parma, Piacenza e Guastalla', TRECCANI + 'ferdinando-di-borbone-duca-di-parma-piacenza-e-guastalla_(Dizionario-Biografico)/', 'Marina Romanello, vol. 46 (1996)'],
  fmg: ['Foundation for Medieval Genealogy · MedLands, Bourbon', 'https://fmg.ac/Projects/MedLands/BOURBON.htm', 'MedLands'],
  pirenne: ['Henri Pirenne, Geschiedenis van België, vol. 5', 'https://www.dbnl.org/tekst/pire002gesc05_01/pire002gesc05_01_0006.php', 'Pirenne'],
  ndb: ['Neue Deutsche Biographie · Maximilian II. Emanuel, Kurfürst von Bayern', 'https://www.deutsche-biographie.de/sfz59368.html#ndbcontent', 'Ludwig Hüttl, NDB 16 (1990)'],
};
const quote = (source, text) => ({title: S[source][0], url: S[source][1], locator: `${S[source][2]}: «${text}».`, locatorEn: `${S[source][2]}: “${text}”.`});
const by = new Map(PERSONAS.map(p => [p.id, p]));

const birth = quote('filippo', 'Nacque il 15 marzo 1720, secondogenito di Filippo V re di Spagna e di Elisabetta Farnese, seconda moglie del sovrano');
const death = quote('filippo', 'Il 18 luglio vi moriva e le sue spoglie erano trasportate, per esservi sepolte nella chiesa dei cappuccini, a Parma');
const peace = quote('luisa', 'Con la pace di Aquisgrana (18 ott. 1748) gli fu riconosciuto il possesso del Ducato di Parma, Piacenza e Guastalla');
const arrival = quote('filippo', 'gli furono assegnate Parma, Piacenza e Guastalla');
const wedding = quote('luisa', 'il 25 ott. 1739, fu celebrato il matrimonio con Filippo di Borbone');
const louise = quote('luisa', 'Louise-Élisabeth nacque il 14 ag. 1727 dal re di Francia Luigi XV e dalla regina Maria Leszczynska');
const isabella = quote('luisa', 'già il 31 dic. 1741 nacque la prima figlia, Isabella');
const heir = quote('ferdinando', 'Nacque a Parma il 20 genn. 1751, secondogenito e primo maschio del duca di Parma Filippo di Borbone e di Luisa Elisabetta di Francia');
const youngest = quote('luisa', 'In dicembre la famiglia ducale si accrebbe anche di una figlia femmina, Maria Luisa, che in seguito sposò Carlo IV di Spagna');

const parmaNota = 'La paz de Aquisgrán, del 18 de octubre de 1748, le reconoció Parma, Piacenza y Guastalla. Entró en Parma el 8 de marzo de 1749 y murió el 18 de julio de 1765.';
const parma = {territorio: 'Parma', desde: 1748, hasta: 1765, titulo: 'Duque', clase: 'ducado', condicion: 'efectivo', nota: parmaNota, desdeFecha: '1748-10-18', hastaFecha: '1765-07-18', calendarioFechas: 'gregoriano'};

export const PEOPLE = [
  {id: 'FELIPEPARMA',
    persona: {nombre: 'Felipe de Borbón, duque de Parma', dinastia: 'Borbón-Parma', reinos: ['Parma', 'España'], titulo: 'Duque', nac: 1720, muer: 1765, nacFecha: '1720-03-15', muerFecha: '1765-07-18', calendario: 'gregoriano',
      padre: 'FEL5ESP', madre: 'ISABELFARNESIO', conyuges: ['LUISAISABELPARMA'], aliases: ['Felipe I de Parma', 'Filippo di Borbone', 'Philip, Duke of Parma', 'Philip of Bourbon, Duke of Parma'], gobiernos: [parma]},
    en: {name: 'Philip of Bourbon, Duke of Parma', role: 'Duke of Parma, Piacenza and Guastalla'},
    notesEn: {[parmaNota]: 'The Peace of Aix-la-Chapelle, of 18 October 1748, recognised him in Parma, Piacenza and Guastalla. He entered Parma on 8 March 1749 and died on 18 July 1765.'},
    resumen: 'Infante de España, hijo menor de Felipe V y de Isabel Farnesio. Recibió Parma en 1748 y fundó la rama de los Borbón-Parma.',
    summary: 'An infante of Spain, younger son of Philip V and Elisabeth Farnese. He received Parma in 1748 and founded the Bourbon-Parma line.',
    part: ['Un ducado para el hijo menor', 'A duchy for the younger son',
      'Felipe nació el 15 de marzo de 1720, hijo de Felipe V de España y de su segunda mujer, Isabel Farnesio. Su madre quería para él un Estado en Italia, como el que ya había conseguido para su hermano Carlos III de España. En 1739 se casó con Luisa Isabel de Francia, duquesa de Parma, la hija mayor de Luis XV de Francia. En 1742 dejó Madrid para mandar las tropas españolas en la guerra de Sucesión austríaca y no volvió a ver a sus padres. La paz de Aquisgrán, del 18 de octubre de 1748, le dio Parma, Piacenza y Guastalla, que había heredado María Teresa de Austria. Entró en Parma el 8 de marzo de 1749. Su ministro, el francés Guillaume du Tillot, reorganizó el ducado y atrajo a la corte a artistas y hombres de letras. En 1765 acompañó hasta Génova a su hija María Luisa de Parma, que iba a casarse con el futuro Carlos IV de España. En el viaje de vuelta enfermó de viruela y murió en Alessandria el 18 de julio. Le sucedió su único hijo varón, Fernando de Borbón, duque de Parma.',
      'Philip was born on 15 March 1720, the son of Philip V of Spain and his second wife, Elisabeth Farnese. His mother wanted a state in Italy for him, like the one she had already obtained for his brother Charles III of Spain. In 1739 he married Louise Élisabeth of France, Duchess of Parma, the eldest daughter of Louis XV of France. In 1742 he left Madrid to command the Spanish troops in the War of the Austrian Succession, and he never saw his parents again. The Peace of Aix-la-Chapelle, of 18 October 1748, gave him Parma, Piacenza and Guastalla, which Maria Theresa of Austria had inherited. He entered Parma on 8 March 1749. His minister, the Frenchman Guillaume du Tillot, reorganised the duchy and drew artists and men of letters to the court. In 1765 he travelled as far as Genoa with his daughter Maria Luisa of Parma, who was on her way to marry the future Charles IV of Spain. On the way back he caught smallpox and died at Alessandria on 18 July. His only son, Ferdinand of Bourbon, Duke of Parma, succeeded him.'],
    reviews: {[key(parma)]: [peace, arrival, quote('filippo', 'raggiungere la sua definitiva destinazione l\'8 marzo 1749'), death], birth: [birth], death: [death], father: [birth], mother: [birth], 'spouse:LUISAISABELPARMA': [wedding]}},
  {id: 'LUISAISABELPARMA',
    persona: {nombre: 'Luisa Isabel de Francia, duquesa de Parma', dinastia: 'Borbón', reinos: ['Parma', 'Francia'], titulo: 'Consorte', nac: 1727, muer: 1759, nacFecha: '1727-08-14', muerFecha: '1759-12-06', calendario: 'gregoriano',
      padre: 'LUIS15FRA', madre: 'MARIALESZCZ', conyuges: ['FELIPEPARMA'], aliases: ['Louise-Élisabeth de France', 'Madame Infante', 'Luisa Elisabetta di Borbone', 'Louise Élisabeth of France, Duchess of Parma']},
    en: {name: 'Louise Élisabeth of France, Duchess of Parma', role: 'Duchess consort of Parma'},
    resumen: 'Hija mayor de Luis XV de Francia. Se casó a los doce años con el infante Felipe y fue duquesa de Parma desde 1748.',
    summary: 'The eldest daughter of Louis XV of France. She married the infante Philip at the age of twelve and was Duchess of Parma from 1748.',
    part: ['Entre Versalles y Parma', 'Between Versailles and Parma',
      'Luisa Isabel nació el 14 de agosto de 1727, hija de Luis XV de Francia y de María Leszczyńska, junto con su hermana gemela Enriqueta. A los doce años la casaron con el infante Felipe de Borbón, duque de Parma, y se trasladó a Madrid, donde vivió bajo la autoridad de su suegra, Isabel Farnesio. La guerra la separó de su marido durante siete años. Cuando la paz de 1748 dio a Felipe el ducado de Parma, pasó antes por Versalles y consiguió ayuda de su padre para la nueva corte. Volvió a Francia en otras dos ocasiones, y desde allí negoció la boda de su hija Isabel de Parma con el futuro José II del Sacro Imperio. Murió de viruela el 6 de diciembre de 1759, durante la última de esas estancias. Sus otros hijos fueron Fernando de Borbón, duque de Parma, y María Luisa de Parma, reina de España.',
      'Louise Élisabeth was born on 14 August 1727, the daughter of Louis XV of France and Marie Leszczyńska, together with her twin sister Henriette. At twelve she was married to the infante Philip of Bourbon, Duke of Parma, and moved to Madrid, where she lived under the authority of her mother-in-law, Elisabeth Farnese. The war kept her apart from her husband for seven years. When the peace of 1748 gave Philip the duchy of Parma, she went first to Versailles and obtained her father’s help for the new court. She returned to France twice more, and from there she negotiated the marriage of her daughter Isabella of Parma to the future Joseph II of the Holy Roman Empire. She died of smallpox on 6 December 1759, during the last of those stays. Her other children were Ferdinand of Bourbon, Duke of Parma, and Maria Luisa of Parma, Queen of Spain.'],
    reviews: {birth: [louise], father: [louise], mother: [louise], death: [quote('luisa', 'L. si ammalò di vaiolo, all\'inizio di dicembre del 1759. Morì il 6 dicembre, dopo una breve agonia')], 'spouse:FELIPEPARMA': [wedding]}},
];

const parents = (id, passage) => ({id, set: {padre: 'FELIPEPARMA', madre: 'LUISAISABELPARMA'}, reviews: {father: [passage], mother: [passage]}});
/** Replaces some governments of a person and keeps the rest: edit = {territorio: [desde of the record, changes, English note, passages]}. */
const revise = (id, edits, added = []) => {
  const reviews = {}, notesEn = {};
  const gobiernos = by.get(id).gobiernos.map(old => {
    const edit = edits[old.territorio];
    if (!edit || ![edit.was, edit.desde ?? edit.was].includes(old.desde)) return old;
    const {was, en, passages, ...changes} = edit, next = {...old, ...changes};
    if (next.desdeFecha || next.hastaFecha) next.calendarioFechas ||= 'gregoriano';
    if (en) notesEn[next.nota] = en;
    reviews[key(next)] = passages;
    return next;
  });
  for (const {en, passages, antes, ...g} of added) {
    if (!gobiernos.some(old => key(old) === key(g))) gobiernos.splice(antes ? 0 : gobiernos.length, 0, g);
    notesEn[g.nota] = en; reviews[key(g)] = passages;
  }
  return {id, set: {gobiernos}, notesEn, reviews};
};

// The Low Countries: the estates recognised Charles III (later Charles VI) province by province as the Allies advanced.
const estates = quote('pirenne', 'Den 5n Juni verklaarden de Staten van Brabant zich ‘goede en trouwe onderdanen’ van Karel III, en die van Vlaanderen deden ’s anderen daags hetzelfde');
const conference = quote('pirenne', 'het bestuur der zaken voorloopig zou toevertrouwd worden aan een ‘conferentie’ der Engelsche en Hollandsche ministers');
const limburg = quote('pirenne', 'de bezetting van Gelderland en Limburg in 1703 […] de burgerlijke regeering in de handen van Karel III, en de militaire regeering bij ‘Hun Hoogmogenden’ zou berusten');
const mechelen = quote('pirenne', 'Een verordening van 21 Juli 1706 belastte hem met de regeering in naam des Konings en benoemde, benevens den aartsbisschop van Mechelen, de grootste heeren des lands');
const hainaut = quote('pirenne', 'Na den slag van Ramillies had Maximiliaan-Emanuel naar Bergen de wijk genomen, en, vóór 1709, hadden de mogendheden […] er hem niet ernstig ontrust');
const monsFall = quote('pirenne', 'De bloedige slag van Malplaquet (11 September) belet den val niet van de stad, die zich den 20n October overgeeft');
const mons = quote('ndb', 'Als der Großteil der Span. Niederlande infolge der Schlacht bei Malplaquet vom 11.9.1709 an die Alliierten verlorenging');
const cession = quote('ndb', 'Im Juni 1711 ernannte ihn Philipp V. auf Vermittlung Ludwigs XIV. zum Souverän der Span. Niederlande');
const court = quote('pirenne', 'Hij hield zijn blijde inkomst in Luxemburg en vervolgens in Namen, waar hij zijn hof inrichtte, een Raad van State en een Financieraad schiep en munt liet slaan');
const treaties = quote('ndb', 'die Friedensverträge von Rastatt (7.3.1714) und Baden i. d. Schweiz (17.9.1714)');

const philipEnd = (hasta, es, en, passages, hastaFecha) => ({was: 1700, desde: 1700, hasta, ...(hastaFecha ? {hastaFecha} : {}), passages,
  nota: `Reconocido desde finales de 1700. ${es}`, en: `Recognised from the end of 1700. ${en}`});
const BRABANT = philipEnd(1706, 'Tras la derrota de Ramillies, los Estados de Brabante reconocieron a su rival, el archiduque Carlos, el 5 de junio de 1706.', 'After the defeat at Ramillies, the Estates of Brabant recognised his rival, the Archduke Charles, on 5 June 1706.', [estates], '1706-06-05');
const FLANDERS = philipEnd(1706, 'Tras la derrota de Ramillies, los Estados de Flandes reconocieron a su rival, el archiduque Carlos, el 6 de junio de 1706.', 'After the defeat at Ramillies, the Estates of Flanders recognised his rival, the Archduke Charles, on 6 June 1706.', [estates], '1706-06-06');
const EAST = philipEnd(1703, 'Los aliados ocuparon la provincia en 1703 y sus habitantes juraron fidelidad al archiduque Carlos.', 'The Allies occupied the province in 1703 and its people swore loyalty to the Archduke Charles.', [limburg]);
const SOUTH = philipEnd(1711, 'La provincia siguió en manos borbónicas hasta que en junio de 1711 cedió la soberanía a Maximiliano II Emanuel de Baviera.', 'The province stayed in Bourbon hands until June 1711, when he ceded sovereignty to Maximilian II Emanuel of Bavaria.', [cession]);

const AUSTRIA = ['Desde 1714, soberanía territorial austríaca de la provincia, distinta del cargo imperial.', 'From 1714, Austrian territorial sovereignty over the province, separate from the imperial office.'];
const charlesFrom = (desde, es, en, passages, desdeFecha) => ({was: 1714, desde, ...(desdeFecha ? {desdeFecha} : {}), passages, nota: `${es} ${AUSTRIA[0]}`, en: `${en} ${AUSTRIA[1]}`});
const CONF = ['Hasta la paz, ingleses y holandeses gobernaron en su nombre mediante una Conferencia de ministros.', 'Until the peace, the English and the Dutch governed in his name through a Conference of ministers.'];
const C_BRABANT = charlesFrom(1706, `Los Estados de Brabante lo reconocieron como Carlos III de España el 5 de junio de 1706, tras la batalla de Ramillies. ${CONF[0]}`, `The Estates of Brabant recognised him as Charles III of Spain on 5 June 1706, after the battle of Ramillies. ${CONF[1]}`, [estates, conference], '1706-06-05');
const C_FLANDERS = charlesFrom(1706, `Los Estados de Flandes lo reconocieron como Carlos III de España el 6 de junio de 1706, tras la batalla de Ramillies. ${CONF[0]}`, `The Estates of Flanders recognised him as Charles III of Spain on 6 June 1706, after the battle of Ramillies. ${CONF[1]}`, [estates, conference], '1706-06-06');
const C_MECHELEN = charlesFrom(1706, `Reconocido como Carlos III de España en 1706, tras la batalla de Ramillies. ${CONF[0]}`, `Recognised as Charles III of Spain in 1706, after the battle of Ramillies. ${CONF[1]}`, [mechelen, conference]);
const C_EAST = charlesFrom(1703, 'Los aliados ocuparon la provincia en 1703: el gobierno civil quedó en sus manos, como Carlos III de España, y el militar en las de los holandeses.', 'The Allies occupied the province in 1703: civil government was in his hands, as Charles III of Spain, and military government in those of the Dutch.', [limburg]);
const C_HAINAUT = charlesFrom(1709, 'Mons, la capital, se rindió a los aliados el 20 de octubre de 1709.', 'Mons, the capital, surrendered to the Allies on 20 October 1709.', [mons, monsFall], '1709-10-20');

const bavarian = territory => ({territorio: territory, desde: 1711, hasta: 1714, clase: territory === 'Namur' ? 'condado' : 'ducado', titulo: territory === 'Namur' ? 'Conde' : 'Duque', condicion: 'efectivo',
  nota: territory === 'Namur' ? 'Felipe V le cedió en junio de 1711 la soberanía de los Países Bajos españoles, de los que solo conservaba Namur, Luxemburgo y algunas plazas. Puso su corte en Namur, creó un Consejo de Estado y acuñó moneda. Los tratados de 1714 devolvieron la provincia a la casa de Austria.'
    : 'Felipe V le cedió en junio de 1711 la soberanía de los Países Bajos españoles, de los que solo conservaba Namur, Luxemburgo y algunas plazas. Hizo su entrada solemne en Luxemburgo antes de instalarse en Namur. Los tratados de 1714 devolvieron la provincia a la casa de Austria.',
  en: territory === 'Namur' ? 'In June 1711 Philip V ceded to him the sovereignty of the Spanish Netherlands, of which he held only Namur, Luxembourg and a few fortresses. He set up his court at Namur, created a Council of State and struck coins. The treaties of 1714 returned the province to the House of Austria.'
    : 'In June 1711 Philip V ceded to him the sovereignty of the Spanish Netherlands, of which he held only Namur, Luxembourg and a few fortresses. He made his solemn entry into Luxembourg before settling at Namur. The treaties of 1714 returned the province to the House of Austria.',
  passages: [cession, court, treaties]});

const lordNota = 'Sucede a su madre, Beatriz de Borgoña, muerta el 1 de octubre de 1310, como señor de Borbón; el señorío pasa a ser ducado el 27 de diciembre de 1327.';
const lord = {territorio: 'Borbón', desde: 1310, hasta: 1327, titulo: 'Señor', clase: 'señorío', condicion: 'efectivo', nota: lordNota, desdeFecha: '1310-10-01', hastaFecha: '1327-12-27', calendarioFechas: 'juliano',
  antes: true, en: 'Succeeds his mother, Beatrice of Burgundy, who died on 1 October 1310, as lord of Bourbon; the lordship becomes a duchy on 27 December 1327.',
  passages: [quote('fmg', 'He succeeded his mother in 1310 as Seigneur de Bourbon'), quote('fmg', 'château de Murat-en-Bourbonnais, near Souvigny 1 Oct 1310'), quote('fmg', 'King of France 27 Dec 1327')]};

const max = revise('MAX2EMANBAV', {}, [bavarian('Namur'), bavarian('Luxemburgo')]);
max.set.reinos = [...new Set([...by.get('MAX2EMANBAV').reinos, 'Namur', 'Luxemburgo'])];

export const LINKS = [
  parents('FERNPARMA', heir), parents('MARIALUISAPARMA', youngest), parents('ISABPARMAAUST', isabella),
  revise('LUIS1BOR', {Borbón: {was: 1327, desdeFecha: '1327-12-27', calendarioFechas: 'juliano', nota: 'Carlos IV de Francia erige el señorío en ducado, con dignidad de par, el 27 de diciembre de 1327.', en: 'Charles IV of France raises the lordship to a duchy, with the rank of a peerage, on 27 December 1327.', passages: [quote('fmg', 'by Charles IV "le Bel" King of France 27 Dec 1327')]}}, [lord]),
  revise('MARIATERESAHAB', {Parma: {was: 1740, hastaFecha: '1748-10-18', passages: [peace]}}),
  revise('FEL5ESP', {Brabante: BRABANT, 'Señorío de Malinas': {...BRABANT, hastaFecha: undefined, nota: 'Reconocido desde finales de 1700. Perdió el señorío en 1706, tras la derrota de Ramillies, junto con Brabante.', en: 'Recognised from the end of 1700. He lost the lordship in 1706, after the defeat at Ramillies, together with Brabant.', passages: [mechelen]},
    Flandes: FLANDERS, Limburgo: EAST, Güeldres: EAST, Henao: philipEnd(1709, 'Maximiliano II Emanuel de Baviera gobernó la provincia en su nombre desde Mons hasta que la ciudad se rindió a los aliados el 20 de octubre de 1709.', 'Maximilian II Emanuel of Bavaria governed the province in his name from Mons until the city surrendered to the Allies on 20 October 1709.', [hainaut, mons, monsFall], '1709-10-20'), Namur: SOUTH, Luxemburgo: SOUTH}),
  revise('CARLOS6HRE', {Brabante: C_BRABANT, 'Señorío de Malinas': C_MECHELEN, Flandes: C_FLANDERS, Limburgo: C_EAST, Güeldres: C_EAST, Henao: C_HAINAUT}),
  max,
];
