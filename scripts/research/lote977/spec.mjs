// Lote 977 · The house of Savoy: the counts before 1189, the lords of Piedmont who used the title of Achaia,
// Francis Hyacinth, Victor Emmanuel II and the wives and parents missing in the main line.
// Sources: MedLands and the Dizionario Biografico degli Italiani (Treccani).
//   node scripts/research/aplicar-lote.mjs scripts/research/lote977/spec.mjs
import {casa, medlands} from '../casas/lib.mjs';
export const LOTE = {carpeta: '977-casa-saboya', titulo: 'Casa de Saboya: los condes desde Humberto Blancamano', grupoFuentes: 'Casa de Saboya: condes, señores del Piamonte y esposas', revisado: '2026-12-22'};
const trec = (slug, title) => ({title: `Dizionario Biografico degli Italiani — «${title}»`, titleEn: `Dizionario Biografico degli Italiani — “${title}”`, url: `https://www.treccani.it/enciclopedia/${slug}_(Dizionario-Biografico)/`});
export const PAGES = {SAVOY: medlands('SAVOY', 'Savoy'), PORTUGAL: medlands('PORTUGAL', 'Portugal'), 'tr-amedeo-i': trec('amedeo-i-conte-di-savoia', 'Amedeo I, conte di Savoia'), 'tr-amedeo-ii': trec('amedeo-ii-conte-di-savoia', 'Amedeo II, conte di Savoia'),
  'tr-amedeo-iii': trec('amedeo-iii-conte-di-savoia', 'Amedeo III, conte di Savoia'), 'tr-nemours': trec('maria-giovanna-battista-di-savoia-nemours-duchessa-di-savoia', 'Maria Giovanna Battista di Savoia Nemours'),
  'tr-ve2': trec('vittorio-emanuele-ii-di-savoia-re-d-italia', 'Vittorio Emanuele II di Savoia')};
const V = 'SAVOY';
export const Q = {
  H1: [V, 'HUMBERT, son of --- ([970/75]-1 Jul [1047/51], bur Saint-Jean de Maurienne).'], H1G: [V, 'Humbert [I] Comte de Maurienne served Emperor Konrad II, after the emperor inherited the kingdom of Burgundy following the death in 1032 of King Rudolf III, and was rewarded with the grant of Chablais'],
  A1: ['tr-amedeo-i', 'Quasi sicuramente primogenito di Umberto Biancamano', 'la morte non può essere collocata molto dopo il 1051'], A1G: [V, 'He succeeded his father in [1047/51] as AMEDEE I "la Queue" Comte de Maurienne et de Chablais.'],
  O: [V, 'ODDON de Maurienne, son of HUMBERT Comte de Maurienne & his wife Auxilia --- ([1017]-1 Mar 1060, bur Turin, cathedral of San Giovanni).'], OG: [V, 'He succeeded his brother in [1051] as ODDON Comte de Maurienne et de Chablais.'],
  AD: [V, 'm ([1046]) as her third husband, ADELAIDA di Susa, Marchesa di Susa', '(Turin 1020-Canischio in Canavese 27 Dec 1091, bur Turin, cathedral of San Giovanni)'], ADG: [V, 'She was regent for her son in 1060 after the death of her husband, playing a significant role in support of Heinrich IV King of Germany'],
  P1: [V, '1. PIERRE de Savoie ([1047/49]-killed 9 Aug 1078).', 'He succeeded his father in 1060 as PIERRE I Comte de Savoie, Aosta, Maurienne et Chablais, Marchese di Susa, under the regency of his mother until 1064.'],
  A2: ['tr-amedeo-ii', 'Figlio secondogenito di Oddone, conte di Savoia e di Adelaide, contessa di Torino, nacque probabilmente intorno al 1050', 'A. sarebbe morto in Torino il 26 genn. 1080'], A2G: ['tr-amedeo-ii', 'Morto Pietro il 9 ag. 1078, A. raccolse l\'eredità comitale'], A2J: ['tr-amedeo-ii', 'Pare che avesse sposato una certa Giovanna, figlia di Geroldo, conte di Ginevra, da cui avrebbe avuto vari figli'],
  H2: [V, 'HUMBERT de Savoie, son of AMEDEE II Comte de Savoie & his wife Jeanne [de Genève] ([1072]-Moûtiers 19 Oct 1103, bur Moûtiers).', 'He succeeded his father in 1080 as HUMBERT II "le Renforcé" Comte de Maurienne et de Savoie, under the regency of his paternal grandmother.'],
  GI: [V, 'm ([1090]) as her first husband, GISELE de Bourgogne, daughter of GUILLAUME I Comte Palatin de Bourgogne, Comte de Vienne et de Mâcon & his wife Etiennette --- ([1075]-after 1133).'],
  ALM: [V, 'Comte Humbert II & his wife had [seven] children:', '1. ADELAIDE de Maurienne ([1092]-Montmartre 18 Nov 1154, bur Montmartre, église abbatiale de Saint-Pierre).'],
  A3: ['tr-amedeo-iii', 'Figlio primogenito di Umberto II conte di Savoia e di Gisela di Borgogna, figlia di Guglielmo II conte di Franca Contea, successe al padre morto il 19 ott. 1103.', 'si può pensare che sia nato verso il 1094'], A3D: ['tr-amedeo-iii', 'morì a Nicosia il 1 apr. 1148'],
  MA: ['tr-amedeo-iii', 'dalla seconda, Matilde d\'Albon, ebbe un figlio, Umberto, che gli successe, e varie figlie'], MAD: [V, 'm secondly ([Jul 1134/1135]) MATHILDE d\'Albon, daughter of GUIGUES [V] Comte d\'Albon [Viennois] & his wife Regina [Matilda] --- ([1112/16]-after 30 Mar 1148).'],
  MP: [V, '-Coimbra 4 Nov 1157, bur Coimbra, Church of the Cross).', '“Rex Donnus Alfonsus” and “Donnam Matildam, Comitis Amadæi de Moriana filiam”'], MPF: ['tr-amedeo-iii', 'Matilde, andò sposa ad Alfonso di Portogallo con cui iniziò la dinastia reale di quel nuovo regno'],
  MPN: [V, '2. MATHILDE de Savoie ([1125]'], MPS: ['PORTUGAL', 'King Afonso I & his wife had seven children:', '5. Infante dom SANCHO Martino de Portugal (Coimbra 11 Nov 1154-Coimbra 26 Mar 1212, bur Coimbra, Church of the Cross).'],
  H3: [V, 'HUMBERT de Savoie, son of AMEDEE III Comte de Maurienne et de Savoie & his second wife Mathilde d\'Albon [Viennois] (Avigliana 4 Aug 1136-Chambéry 4 Mar 1189, bur Abbaye de Hautecombe).'], H3G: [V, 'He succeeded in 1150 as HUMBERT III Comte de Maurienne et de Savoie.'],
  BV: [V, 'm fourthly ([1175]) BEATRIX de Vienne, daughter of GERARD Comte de Mâcon et de Vienne [Bourgogne-Comté] & his wife Maurette de Salins (-8 Apr 1230).'], T1: [V, 'THOMAS de Maurienne, son of HUMBERT III Comte de Maurienne et de Savoie & his fourth wife Béatrix de Vienne [Bourgogne-Comté]'],
  T3: [V, 'THOMAS [III] de Savoie, son of THOMAS [II] Conte [Marchese] del Piemonte & his second wife Beatrice Fieschi ([1252]-San Ginesio 16 May 1282).', 'He succeeded his father in 1259 as Comte de Maurienne, Conte [Marchese] del Piemonte.'],
  GU: [V, 'm (May 1274) GUYE de Bourgogne, daughter of HUGUES de Chalon Comte Palatin de Bourgogne, Seigneur de Salins & his wife Alix Ctss Palatine de Bourgogne [Andechs-Merano] (-24 Jun 1316).'],
  FA: [V, 'PHILIPPE de Savoie, son of THOMAS [III] de Savoie Conte [Marchese] del Piemonte & his wife Guye de Chalon [Bourgogne-Comté] (Susa 1278-23 Sep 1334).', 'He succeeded in 1294 as Signore [Sovereign Lord] del Piemonte.'], FAA: [V, 'Prince of Achaia 23 Feb 1301, by right of his first wife', 'She and Comte Philippe were forced to renounce the Principality of Achaia 11 May 1307'],
  CV: [V, 'm secondly (7 May 1312) CATHERINE de Viennois, daughter of HUMBERT [I] Dauphin de Viennois [de la Tour du Pin et de Coligny] & his wife Anne Dauphine de Viennois [Bourgogne-Capet] (-9 Dec 1337).'],
  JA: [V, 'JACQUES de Savoie, son of PHILIPPE de Savoie Signore del Piemonte, Prince of Achaia & his second wife Catherine de Viennois ([6/16] Jan 1315-Pinerolo 14 May 1367).', 'He succeeded his father in 1334 as titular Prince of Achaia, Signore [Sovereign Lord] del Piemonte.'],
  MB: [V, 'MARGUERITE de Beaujeu dame de Berzay, daughter of EDOUARD [I] Seigneur de Beaujeu [Forez] & his wife Marie du Thil (20 Dec 1346-Jan 1402).'], AAM: [V, '"Margarita di Beaujeu Vedova di Giacomo di Savoia Principe d\'Accaja"', '"Amedeo Principe d\'Accaja suo figlio primogenito…Lodovico secundo Genito"'],
  AA: [V, '3. AMEDEE de Savoie (1363-7 May 1402).', 'his father in 1367 as titular Prince of Achaia, Signore [Sovereign Lord] del Piemonte'], LA: [V, '4. LOUIS de Savoie (1364-Pinerolo 11 Dec 1418, bur Pinerolo).', 'He succeeded his brother in 1402 as titular Prince of Achaia, Signore [Sovereign Lord] del Piemonte.'],
  IF: [V, 'm (Betrothed Feb 1234, after 25 Jun 1236) AGNES de Faucigny, daughter and heiress of AYMON [II] Seigneur de Faucigny & his first wife Béatrix de Bourgogne[-Comté] (-11 Aug 1268, bur Faucigny, Abbaye de Contamine).'],
  AM: [V, 'm (11 Jun 1267) as her second husband, ALIX [Adelheid] Ctss Palatine de Bourgogne, widow of HUGUES de Chalon Seigneur de Salins [Bourgogne-Comté], daughter of OTTO I von Andechs Comte Palatin de Bourgogne Duca di Merano & his first wife Beatrix von Hohenstaufen Ctss Palatine de Bourgogne (-Evian 8 Mar 1279).'],
  BB: [V, 'BLANCHE de Bourgogne, daughter of ROBERT II Duke of Burgundy [Capet] & his wife Agnès de France ([1288]-Dijon 27 or 28 Jul 1348, bur Dijon, église des Cordeliers).'],
  FJ: [V, '3. FRANÇOIS HYACINTHE de Savoie (Turin 14 Sep 1632-Castello del Valentino, Turin 4 Oct 1638, bur Turin Cathedral). He succeeded his father in 1637 as FRANÇOIS HYACINTHE Duke of Savoy.'], FJP: [V, 'm (contract Palais du Louvre, Paris 11 Jan 1619, Palais du Louvre 10 Feb 1619) CHRISTINE de France'],
  NE: ['tr-nemours', 'M. era la figlia primogenita di Carlo Amedeo di Savoia, duca del Genevese e di Nemours, e di Elisabetta di Vendôme figlia di César, duc de Vendôme, figlio legittimato del re di Francia Enrico IV.'], NED: ['tr-nemours', 'Il 30 luglio 1652 il padre e lo zio, Francesco di Vendôme duca di Beaufort, si sfidarono a duello.', 'Il duca di Nemours restò ucciso'],
  LU: [V, 'Mistress (1): JEANNE BAPTISTE GENEVIÈVE d\'Albert, daughter of LOUIS CHARLES d\'Albert Duc de Luynes & his wife --- (18 Jan 1670-18 Nov 1736).'], LUH: [V, 'legitimated daughter of VICTOR AMEDEE II Duke of Savoy [later VITTORIO AMEDEO I King of Sardinia] & his mistress Jeanne Baptiste Geneviève d’Albert (9 Feb 1690-8 Jul 1766)'],
  ME: [V, 'm (Turin 25 Apr 1789) MARIA THERESIA Archduchess of Austria, daughter of FERDINAND Archduke of Austria [later FERDINANDO Duke of Modena] & his wife Maria Beatrice d’Este Pss of Modena (Milan 1 Nov 1773-Genoa 29 Mar 1832, bur Basilica La Superga Turin).'],
  MC: [V, 'm (by proxy Palermo 7 Mar 1807, in person Turin 6 Apr 1807) MARIA CRISTINA di Borbone Pss of Naples and Sicily, daughter of FERDINANDO II ex-King of Naples', 'his first wife Maria Carolina Archduchess of Austria (Caserta 17 Jan 1779-Savona 11 Mar 1849'],
  MT: [V, 'm (Florence 30 Sep 1817) MARIA TERESA Archduchess of Austria, Pss of Tuscany, daughter of FERDINANDO III Grand Duke of Tuscany & his wife donna Luisa di Borbone Pss of Naples and Sicily (Vienna 21 Mar 1801-Turin 12 Jan 1855).'],
  VE: ['tr-ve2', 'nacque a Torino il 14 marzo 1820 da Carlo Alberto di Savoia Carignano e Maria Teresa d’Asburgo Toscana.'], VEG: [V, 'VITTORIO EMANUELE di Savoia, son of CARLO ALBERTO King of Sardinia & his wife Maria Teresa Archduchess of Austria, Pss of Tuscany (Turin 14 Mar 1820-Rome 9 Jan 1878). He succeeded in 1849 as VITTORIO EMANUELE II King of Sardinia. King of Italy 17 Mar 1861.'],
  AH: [V, 'm firstly (Stupinigi 12 Apr 1842) ADELHEID Archduchess of Austria, daughter of RAINER Archduke of Austria & his wife Elisabetta Pss of Savoie-Carignano (Milan 3 Jun 1822-Turin 20 Jan 1855).'],
};
const {gov, person, change, result} = casa({PAGES, Q});
const SB = 'Saboya', PM = 'Piamonte';
const conde = (desde, hasta, es, en, extra) => gov(SB, desde, hasta, 'Conde', 'condado', es, en, extra);
const senor = (desde, hasta, es, en, extra) => gov(PM, desde, hasta, 'Señor', 'gobierno', es, en, extra);

person('HUMBERTO1SAB', {nombre: 'Humberto I de Saboya', sobrenombre: 'Blancamano', dinastia: SB, reinos: [SB], titulo: 'Conde', nac: 972, nacAprox: true, muer: 1048, muerAprox: true, aliases: ['Humberto Blancamano', 'Umberto Biancamano', 'Humbert aux Blanches Mains'],
  gobiernos: [conde(1032, 1048, 'Conde en Maurienne y Chablais; el nombre «conde de Saboya» se generalizó más tarde. Año final aproximado.', 'Count in Maurienne and Chablais; the name “Count of Savoy” became usual later. The final year is approximate.')]},
  ['Humbert I of Savoy', 'Count in Maurienne and Chablais', 'Whitehand'], {'birth death': 'H1', gov: 'H1G'},
  'Primer antepasado seguro de la casa de Saboya. Conde en los Alpes al servicio del último rey de Borgoña y después del emperador Conrado II, reunió tierras a ambos lados de los pasos alpinos.',
  'The first certain ancestor of the house of Savoy. A count in the Alps in the service of the last king of Burgundy and then of Emperor Conrad II, he gathered lands on both sides of the Alpine passes.',
  [['Un conde del reino de Borgoña', 'A count of the kingdom of Burgundy',
   'Su origen no está probado; los autores antiguos lo hicieron sajón, y los modernos lo relacionan con familias condales de Belley o de Troyes. Fue hombre de confianza de la reina Ermengarda, viuda de Rodolfo III de Borgoña. Cuando el reino pasó en 1032 al emperador Conrado II, lo apoyó y recibió el Chablais.',
   'His origin is unproven; older authors made him a Saxon, and modern ones link him to the comital families of Belley or Troyes. He was a trusted man of Queen Ermengarde, widow of Rudolf III of Burgundy. When the kingdom passed to Emperor Conrad II in 1032 he supported him and received the Chablais.'],
  ['El comienzo de la dinastía', 'The start of the dynasty',
   'Con su esposa Ausilia tuvo cuatro hijos: Amadeo I de Saboya, el arzobispo Burcardo, el obispo Aimón de Sion y Oddone de Saboya. Los dos laicos le sucedieron uno tras otro. Murió un 1 de julio, entre 1047 y 1051, y fue enterrado en Saint-Jean-de-Maurienne.',
   'With his wife Auxilia he had four sons: Amadeus I of Savoy, Archbishop Burchard, Bishop Aymon of Sion and Otto of Savoy. The two laymen succeeded him one after the other. He died on a 1 July, between 1047 and 1051, and was buried at Saint-Jean-de-Maurienne.']]);

person('AMEDEO1SAB', {nombre: 'Amadeo I de Saboya', dinastia: SB, reinos: [SB], titulo: 'Conde', muer: 1051, muerAprox: true, padre: 'HUMBERTO1SAB', aliases: ['Amadeo la Cola', 'Amedeo I di Savoia', 'Amédée la Queue'],
  gobiernos: [conde(1048, 1051, 'Años aproximados: compartió actos con su padre desde 1022 y su última mención es de diciembre de 1051.', 'Approximate years: he shared acts with his father from 1022, and he is last mentioned in December 1051.')]},
  ['Amadeus I of Savoy', 'Count of Savoy'], {'death father': 'A1', gov: 'A1G'},
  'Hijo mayor de Humberto Blancamano. Las crónicas lo llamaron «la Cola» por el largo séquito con el que se presentó ante el emperador en Verona.',
  'The eldest son of Humbert Whitehand. Chroniclers called him “the Tail” because of the long retinue with which he came before the emperor in Verona.',
  [['Un séquito que dio nombre', 'A retinue that gave a name',
   'Aparece junto a Humberto I de Saboya desde 1022 y con el título de conde desde 1030, cuando dio con su esposa Adelaida la iglesia de Matassine al monasterio de Cluny. Su hijo Humberto murió antes que él. La última noticia segura es del 10 de diciembre de 1051; el condado pasó a su hermano Oddone de Saboya.',
   'He appears beside Humbert I of Savoy from 1022 and with the title of count from 1030, when he and his wife Adelaide gave the church of Matassine to the monastery of Cluny. His son Humbert died before him. The last certain record is of 10 December 1051; the county passed to his brother Otto of Savoy.']]);

person('ODDONESAB', {nombre: 'Oddone de Saboya', dinastia: SB, reinos: [SB], titulo: 'Conde', nac: 1017, nacAprox: true, muer: 1060, padre: 'HUMBERTO1SAB', conyuges: ['ADELAIDASUSA'], aliases: ['Otón de Saboya', 'Odón de Saboya', 'Oddon de Maurienne'],
  gobiernos: [conde(1051, 1060, 'Fue también marqués de Susa y de Turín por su matrimonio con Adelaida.', 'He was also marquis of Susa and Turin through his marriage to Adelaide.')]},
  ['Otto of Savoy', 'Count of Savoy'], {'birth death father': 'O', gov: 'OG', 'spouse:ADELAIDASUSA': 'AD'},
  'Hijo menor de Humberto Blancamano. Su matrimonio con Adelaida de Susa, hacia 1046, llevó a la casa de Saboya a Turín y al Piamonte.',
  'The youngest son of Humbert Whitehand. His marriage to Adelaide of Susa, about 1046, brought the house of Savoy to Turin and Piedmont.',
  [['Los pasos de los Alpes', 'The Alpine passes',
   'Se casó con Adelaida de Susa, heredera de la marca de Turín. Las tierras de la pareja iban de los Alpes al Po y dominaban los pasos del Mont-Cenis y del Gran San Bernardo. Hacia 1051 heredó también el condado de su hermano Amadeo I de Saboya. Su hija Berta se casó con el futuro emperador Enrique IV. Murió en 1060; le sucedió Pedro I de Saboya.',
   'He married Adelaide of Susa, heiress of the march of Turin. The couple’s lands ran from the Alps to the Po and controlled the passes of Mont Cenis and the Great St Bernard. About 1051 he also inherited the county of his brother Amadeus I of Savoy. His daughter Bertha married the future Emperor Henry IV. He died in 1060; Peter I of Savoy succeeded him.']]);

person('ADELAIDASUSA', {nombre: 'Adelaida de Susa', reinos: [SB], titulo: 'Condesa consorte', nac: 1020, muer: 1091, muerFecha: '1091-12-27', conyuges: ['ODDONESAB'], aliases: ['Adelaida de Turín', 'Adelaide di Torino', 'Adelaide di Susa'],
  gobiernos: [gov(SB, 1060, 1064, 'Regente', 'regencia', 'Regencia por su hijo Pedro I; conservó el gobierno de la marca de Turín, que era herencia suya, hasta su muerte.', 'Regency for her son Peter I; she kept the government of the march of Turin, which was her own inheritance, until her death.', {condicion: 'regencia'})]},
  ['Adelaide of Susa', 'Marchioness of Turin and Susa, countess consort and regent of Savoy'], {'birth death spouse:ODDONESAB': 'AD', gov: 'ADG'},
  'Marquesa de Turín y Susa. Gobernó sus tierras durante medio siglo, por encima de tres maridos y dos hijos, y acompañó a su yerno Enrique IV a Canosa en 1077.',
  'Marchioness of Turin and Susa. She ruled her lands for half a century, outlasting three husbands and two sons, and accompanied her son-in-law Henry IV to Canossa in 1077.',
  [['La heredera de Turín', 'The heiress of Turin',
   'Hija del marqués Manfredo Udalrico y de Berta, se casó primero con el duque Germán IV de Suabia y después con Enrique de Monferrato. Hacia 1046 se casó con Oddone de Saboya, padre de sus cinco hijos. Viuda en 1060, fue regente por Pedro I de Saboya y siguió firmando los actos de la familia cuando él y Amadeo II de Saboya fueron mayores.',
   'A daughter of Marquis Manfred Udalric and Bertha, she married first Duke Hermann IV of Swabia and then Henry of Montferrat. About 1046 she married Otto of Savoy, the father of her five children. Widowed in 1060, she was regent for Peter I of Savoy and went on signing the family’s acts when he and Amadeus II of Savoy came of age.'],
  ['Canosa', 'Canossa',
   'Su hija Berta era esposa de Enrique IV. A principios de 1077 Adelaida escoltó a la pareja hasta Canosa, tomó parte en las conversaciones con Gregorio VII y se hizo garante de la buena voluntad del rey. Fue también tutora de su nieto Humberto II de Saboya. Cuando murió, en diciembre de 1091, la marca de Turín se deshizo entre varios herederos y ciudades.',
   'Her daughter Bertha was the wife of Henry IV. Early in 1077 Adelaide escorted the couple to Canossa, took part in the talks with Gregory VII and stood surety for the king’s good faith. She was also guardian of her grandson Humbert II of Savoy. When she died in December 1091 the march of Turin broke up among several heirs and cities.']]);

person('PEDRO1SAB', {nombre: 'Pedro I de Saboya', dinastia: SB, reinos: [SB], titulo: 'Conde', nac: 1048, nacAprox: true, muer: 1078, muerFecha: '1078-08-09', padre: 'ODDONESAB', madre: 'ADELAIDASUSA', aliases: ['Pietro I di Savoia', 'Pierre I de Savoie'],
  gobiernos: [conde(1060, 1078, 'Bajo la regencia de su madre hasta 1064; fue también marqués de Susa.', 'Under his mother’s regency until 1064; he was also marquis of Susa.')]},
  ['Peter I of Savoy', 'Count of Savoy'], {'birth death father mother gov': 'P1'},
  'Hijo mayor de Oddone de Saboya y de Adelaida de Susa. Fue conde y marqués a la sombra de su madre, y murió de forma violenta sin hijos varones.',
  'The eldest son of Otto of Savoy and Adelaide of Susa. He was count and marquis in his mother’s shadow, and died violently without sons.',
  [['El hijo de Adelaida', 'Adelaide’s son',
   'Heredó en 1060, todavía niño, y Adelaida de Susa gobernó por él hasta 1064. Ese año se casó con Inés de Aquitania, con la que tuvo a Inés, casada con Federico de Montbéliard. Participó con su madre y con su hermano en la acogida a Enrique IV de camino a Canosa. Lo mataron el 9 de agosto de 1078. Le sucedió Amadeo II de Saboya.',
   'He inherited in 1060, while still a child, and Adelaide of Susa ruled for him until 1064. That year he married Agnes of Aquitaine, with whom he had Agnes, who married Frederick of Montbéliard. With his mother and brother he received Henry IV on the way to Canossa. He was killed on 9 August 1078. Amadeus II of Savoy succeeded him.']]);

person('AMEDEO2SAB', {nombre: 'Amadeo II de Saboya', dinastia: SB, reinos: [SB], titulo: 'Conde', nac: 1050, nacAprox: true, muer: 1080, muerFecha: '1080-01-26', padre: 'ODDONESAB', madre: 'ADELAIDASUSA', conyuges: ['JUANAGINEBRASAB'], aliases: ['Amedeo II di Savoia', 'Amédée II de Savoie'],
  gobiernos: [conde(1078, 1080, 'Heredó el condado de su hermano; la marca de Turín siguió en manos de su madre.', 'He inherited the county from his brother; the march of Turin stayed in his mother’s hands.')]},
  ['Amadeus II of Savoy', 'Count of Savoy'], {'birth death father mother': 'A2', gov: 'A2G', 'spouse:JUANAGINEBRASAB': 'A2J'},
  'Segundo hijo de Oddone de Saboya y de Adelaida de Susa. Escoltó a su cuñado Enrique IV hasta Canosa y fue conde menos de dos años.',
  'The second son of Otto of Savoy and Adelaide of Susa. He escorted his brother-in-law Henry IV to Canossa and was count for less than two years.',
  [['Con el papa y con el emperador', 'With the pope and with the emperor',
   'Hacia 1070 juró en Roma, con otros nobles borgoñones, proteger a la Santa Sede, y en 1074 Gregorio VII se lo recordó al invitarlo a socorrer Bizancio. En 1077 acompañó con Adelaida de Susa a Enrique IV hasta Canosa y salió garante de él ante el papa. Sucedió a Pedro I de Saboya en agosto de 1078 y murió en Turín el 26 de enero de 1080. Le heredó Humberto II de Saboya.',
   'About 1070 he swore in Rome, with other Burgundian nobles, to protect the Holy See, and in 1074 Gregory VII reminded him of it when he invited him to help Byzantium. In 1077, with Adelaide of Susa, he accompanied Henry IV to Canossa and stood surety for him before the pope. He succeeded Peter I of Savoy in August 1078 and died in Turin on 26 January 1080. Humbert II of Savoy inherited.']]);

person('JUANAGINEBRASAB', {nombre: 'Juana de Ginebra', reinos: [SB], titulo: 'Condesa consorte', conyuges: ['AMEDEO2SAB'], aliases: ['Giovanna di Ginevra', 'Jeanne de Genève']},
  ['Joan of Geneva', 'Countess consort of Savoy'], {'spouse:AMEDEO2SAB': 'A2J'},
  'Esposa de Amadeo II de Saboya y madre de Humberto II. De ella apenas se conoce el nombre y su probable origen en la casa condal de Ginebra.',
  'The wife of Amadeus II of Savoy and the mother of Humbert II. Little more is known of her than her name and her probable origin in the comital house of Geneva.',
  [['Una condesa casi desconocida', 'An almost unknown countess',
   'El Dizionario Biografico degli Italiani la presenta con cautela: «parece» que Amadeo II de Saboya se casó con una Juana, hija del conde Geroldo de Ginebra. Se le atribuyen como hijos Humberto II de Saboya, Adelaida, esposa de Manasés de Coligny, Ausilia, esposa de Humberto de Beaujeu, y Oddone.',
   'The Dizionario Biografico degli Italiani presents her with caution: it “seems” that Amadeus II of Savoy married a Joan, daughter of Count Gerold of Geneva. The children attributed to her are Humbert II of Savoy, Adelaide, wife of Manasses of Coligny, Auxilia, wife of Humbert of Beaujeu, and Oddone.']]);

person('HUMBERTO2SAB', {nombre: 'Humberto II de Saboya', sobrenombre: 'el Reforzado', dinastia: SB, reinos: [SB], titulo: 'Conde', nac: 1072, nacAprox: true, muer: 1103, muerFecha: '1103-10-19', padre: 'AMEDEO2SAB', madre: 'JUANAGINEBRASAB', conyuges: ['GISELABORGSAB'], aliases: ['Umberto il Rinforzato', 'Humbert le Renforcé'],
  gobiernos: [conde(1080, 1103, 'Menor de edad, bajo la tutela de su abuela Adelaida de Susa.', 'A minor, under the guardianship of his grandmother Adelaide of Susa.')]},
  ['Humbert II of Savoy', 'Count of Savoy', 'the Fat'], {'birth death father mother gov': 'H2', 'spouse:GISELABORGSAB': 'GI'},
  'Conde de Saboya desde niño. Al morir su abuela Adelaida perdió casi todo el Piamonte y volvió la política de su casa hacia Francia.',
  'Count of Savoy from childhood. When his grandmother Adelaide died he lost almost all of Piedmont, and he turned the policy of his house towards France.',
  [['La herencia perdida', 'The lost inheritance',
   'Hijo de Amadeo II de Saboya, heredó en 1080 bajo la tutela de Adelaida de Susa. Cuando ella murió, en 1091, otros pretendientes y las ciudades ocuparon la marca de Turín, y Humberto solo conservó el valle de Susa. Hacia 1090 se casó con Gisela de Borgoña, hermana del futuro papa Calixto II.',
   'A son of Amadeus II of Savoy, he inherited in 1080 under the guardianship of Adelaide of Susa. When she died in 1091 other claimants and the cities took the march of Turin, and Humbert kept only the valley of Susa. About 1090 he married Gisela of Burgundy, a sister of the future Pope Callixtus II.'],
  ['Hacia Francia', 'Towards France',
   'Murió en Moûtiers el 19 de octubre de 1103. Su hijo Amadeo III de Saboya era menor de edad. Su hija Adelaida de Maurienne se casó en 1115 con Luis VI de Francia, y los reyes de Francia posteriores descienden de ella.',
   'He died at Moûtiers on 19 October 1103. His son Amadeus III of Savoy was a minor. His daughter Adelaide of Maurienne married Louis VI of France in 1115, and the later kings of France descend from her.']]);

person('GISELABORGSAB', {nombre: 'Gisela de Borgoña', reinos: [SB], titulo: 'Condesa consorte', nac: 1075, nacAprox: true, muer: 1133, muerAprox: true, conyuges: ['HUMBERTO2SAB'], aliases: ['Gisela de Borgoña-Condado', 'Gisèle de Bourgogne']},
  ['Gisela of Burgundy', 'Countess consort of Savoy and marchioness of Montferrat'], {'birth death spouse:HUMBERTO2SAB': 'GI'},
  'Hija del conde palatino Guillermo I de Borgoña y hermana del papa Calixto II. Fue condesa de Saboya y después marquesa de Monferrato.',
  'A daughter of Count Palatine William I of Burgundy and a sister of Pope Callixtus II. She was Countess of Savoy and later Marchioness of Montferrat.',
  [['Entre Saboya y Monferrato', 'Between Savoy and Montferrat',
   'Se casó hacia 1090 con Humberto II de Saboya. Al enviudar, en 1103, gobernó por su hijo Amadeo III de Saboya con un consejo de vasallos fieles, pero pronto dejó la corte para casarse con el marqués Rainiero de Monferrato. De su primer matrimonio nació también Adelaida de Maurienne, reina de Francia. Vivía aún en 1133.',
   'She married Humbert II of Savoy about 1090. Widowed in 1103, she governed for her son Amadeus III of Savoy with a council of loyal vassals, but soon left the court to marry Marquis Rainier of Montferrat. Adelaide of Maurienne, Queen of France, was also a child of her first marriage. She was still alive in 1133.']]);
// Adelaide belongs to batch 984, which holds her parents; this batch only adds their reviews.
change('ADELAIDAMAURIENNE', {}, {father: 'ALM', mother: 'GI ALM'});

person('AMEDEO3SAB', {nombre: 'Amadeo III de Saboya', dinastia: SB, reinos: [SB], titulo: 'Conde', nac: 1094, nacAprox: true, muer: 1148, padre: 'HUMBERTO2SAB', madre: 'GISELABORGSAB', conyuges: ['MATILDEALBON'], aliases: ['Amedeo III di Savoia', 'Amédée III de Savoie'],
  gobiernos: [conde(1103, 1148, 'Menor de edad hasta 1109, con la tutela de su madre y del conde Aimón de Ginebra.', 'A minor until 1109, under the guardianship of his mother and of Count Aymon of Geneva.')]},
  ['Amadeus III of Savoy', 'Count of Savoy'], {'birth father mother gov': 'A3', death: 'A3 A3D', 'spouse:MATILDEALBON': 'MA'},
  'Conde de Saboya, cuñado de Luis VI de Francia y fundador de la abadía de Hautecombe. Murió en Chipre durante la Segunda Cruzada.',
  'Count of Savoy, brother-in-law of Louis VI of France and founder of the abbey of Hautecombe. He died in Cyprus during the Second Crusade.',
  [['Turín, ida y vuelta', 'Turin, there and back',
   'Hijo de Humberto II de Saboya y de Gisela de Borgoña, llegó a la mayoría de edad en 1109. Tomó el título de conde de Turín en 1131, pero el emperador Lotario III lo expulsó de la ciudad en 1136. Fundó o apoyó las casas de Saint-Sulpice, Hautecombe y Chézery. Hautecombe fue desde el siglo XII panteón de su familia.',
   'A son of Humbert II of Savoy and Gisela of Burgundy, he came of age in 1109. He took the title of Count of Turin in 1131, but Emperor Lothair III drove him out of the city in 1136. He founded or supported the houses of Saint-Sulpice, Hautecombe and Chézery. From the twelfth century Hautecombe was his family’s burial place.'],
  ['La cruzada', 'The crusade',
   'En marzo de 1147 recibió en Susa al papa Eugenio III y tomó la cruz. Viajó con su hermanastro Guillermo de Monferrato y con su sobrino Luis VII de Francia. Murió en Nicosia; el Dizionario Biografico degli Italiani da el 1 de abril de 1148 y Medieval Lands el 30 de agosto. Le sucedió Humberto III de Saboya. Su hija Mafalda de Saboya fue la primera reina de Portugal.',
   'In March 1147 he received Pope Eugene III at Susa and took the cross. He travelled with his half-brother William of Montferrat and his nephew Louis VII of France. He died in Nicosia; the Dizionario Biografico degli Italiani gives 1 April 1148 and Medieval Lands 30 August. Humbert III of Savoy succeeded him. His daughter Mafalda of Savoy was the first queen of Portugal.']]);

person('MATILDEALBON', {nombre: 'Matilde de Albon', reinos: [SB], titulo: 'Condesa consorte', nac: 1114, nacAprox: true, muer: 1148, muerAprox: true, conyuges: ['AMEDEO3SAB'], aliases: ['Mahaut d’Albon', 'Mathilde d’Albon', 'Matilde de Viennois']},
  ['Matilda of Albon', 'Countess consort of Savoy'], {'birth death': 'MAD', 'spouse:AMEDEO3SAB': 'MA MAD'},
  'Hija del conde Guigo de Albon y segunda esposa de Amadeo III de Saboya. Fue la madre de Humberto III el Beato.',
  'A daughter of Count Guigues of Albon and the second wife of Amadeus III of Savoy. She was the mother of Humbert III the Blessed.',
  [['Entre dos casas rivales', 'Between two rival houses',
   'Venía de la familia de los condes de Albon, señores del Delfinado, con los que los Saboya tuvieron guerras de frontera. Medieval Lands fecha su boda con Amadeo III de Saboya en 1134 o 1135, después de un primer matrimonio de él; otras genealogías la adelantan a 1123. Aparece en documentos con su marido y con su hijo Humberto III de Saboya hasta marzo de 1148. El Dizionario Biografico degli Italiani la da también como madre de Mafalda de Saboya; Medieval Lands lo ve improbable por las fechas.',
   'She came from the family of the counts of Albon, lords of the Dauphiné, with whom the Savoys fought border wars. Medieval Lands dates her marriage to Amadeus III of Savoy to 1134 or 1135, after a first marriage of his; other genealogies put it back to 1123. She appears in charters with her husband and her son Humbert III of Savoy until March 1148. The Dizionario Biografico degli Italiani also makes her the mother of Mafalda of Savoy; Medieval Lands finds this unlikely because of the dates.']]);

person('MATILDESABPORT', {nombre: 'Mafalda de Saboya', dinastia: SB, reinos: ['Portugal'], titulo: 'Reina consorte', nac: 1125, nacAprox: true, muer: 1157, padre: 'AMEDEO3SAB', aliases: ['Matilde de Saboya', 'Mafalda de Saboia', 'Mafalda de Maurienne']},
  ['Mafalda of Savoy', 'Queen consort of Portugal'], {birth: 'MPN', death: 'MP', father: 'MP MPF'},
  'Primera reina de Portugal, por su matrimonio con Alfonso Enríquez. Fue la madre de Sancho I.',
  'The first queen of Portugal, through her marriage to Afonso Henriques. She was the mother of Sancho I.',
  [['La primera reina', 'The first queen',
   'Hija de Amadeo III de Saboya, se casó con Alfonso Enríquez, primer rey de Portugal; los documentos del rey sitúan la boda en 1146 y una crónica un año antes. Tuvieron tres hijos y tres hijas, entre ellos Sancho I de Portugal. Medieval Lands da su muerte en Coímbra el 4 de noviembre de 1157; está enterrada en el monasterio de Santa Cruz.',
   'A daughter of Amadeus III of Savoy, she married Afonso Henriques, the first king of Portugal; the king’s charters place the marriage in 1146 and a chronicle a year earlier. They had three sons and three daughters, among them Sancho I of Portugal. Medieval Lands gives her death in Coimbra on 4 November 1157; she is buried in the monastery of Santa Cruz.']],
  {como: 'madre', hijos: {SANCHO1PORT: 'MPS'}});

person('HUMBERTO3SAB', {nombre: 'Humberto III de Saboya', sobrenombre: 'el Beato', dinastia: SB, reinos: [SB], titulo: 'Conde', nac: 1136, nacFecha: '1136-08-04', muer: 1189, muerFecha: '1189-03-04', padre: 'AMEDEO3SAB', madre: 'MATILDEALBON', conyuges: ['BEATRIZVIENNE'], aliases: ['Umberto il Beato', 'Humbert le Bienheureux'],
  gobiernos: [conde(1148, 1189, 'Menor de edad al morir su padre en la cruzada; Medieval Lands fecha su sucesión en 1150.', 'A minor when his father died on crusade; Medieval Lands dates his succession to 1150.')]},
  ['Humbert III of Savoy', 'Count of Savoy', 'the Blessed'], {'birth death father mother': 'H3', gov: 'H3G A3D', 'spouse:BEATRIZVIENNE': 'BV'},
  'Conde de Saboya durante cuarenta años, enemigo de Federico Barbarroja en Italia y beatificado en 1836. Se casó cuatro veces antes de tener un hijo varón.',
  'Count of Savoy for forty years, an enemy of Frederick Barbarossa in Italy, and beatified in 1836. He married four times before he had a son.',
  [['Contra Barbarroja', 'Against Barbarossa',
   'Hijo de Amadeo III de Saboya y de Matilde de Albon, quiso recuperar Turín y chocó con el emperador Federico Barbarroja. En 1174 el emperador quemó Susa y puso los obispados de Turín, Belley y Tarentaise bajo su autoridad directa. Humberto no acudió al tribunal imperial y fue condenado en ausencia al destierro y a la pérdida de sus tierras. La sentencia se estaba ejecutando cuando murió.',
   'A son of Amadeus III of Savoy and Matilda of Albon, he tried to recover Turin and clashed with Emperor Frederick Barbarossa. In 1174 the emperor burned Susa and put the bishoprics of Turin, Belley and Tarentaise under his direct authority. Humbert did not appear before the imperial court and was condemned in his absence to banishment and the loss of his lands. The sentence was being enforced when he died.'],
  ['Cuatro matrimonios', 'Four marriages',
   'Se casó con Faydiva, con Gertrudis de Flandes, con Clemencia de Zähringen, divorciada de Enrique el León, y hacia 1175 con Beatriz de Vienne, madre de su único hijo varón, Tomás I de Saboya. Murió en Chambéry el 4 de marzo de 1189 y fue enterrado en Hautecombe.',
   'He married Faydiva, Gertrude of Flanders, Clementia of Zähringen, who was divorced from Henry the Lion, and, about 1175, Beatrice of Vienne, the mother of his only son, Thomas I of Savoy. He died in Chambéry on 4 March 1189 and was buried at Hautecombe.']],
  {como: 'padre', hijos: {TOMAS1SAB: 'T1'}});

person('BEATRIZVIENNE', {nombre: 'Beatriz de Vienne', reinos: [SB], titulo: 'Condesa consorte', muer: 1230, muerFecha: '1230-04-08', conyuges: ['HUMBERTO3SAB'], aliases: ['Beatriz de Mâcon', 'Béatrix de Vienne']},
  ['Beatrice of Vienne', 'Countess consort of Savoy'], {'death spouse:HUMBERTO3SAB': 'BV'},
  'Cuarta esposa de Humberto III de Saboya y madre de Tomás I. Ayudó a gobernar durante la minoría de su hijo.',
  'The fourth wife of Humbert III of Savoy and the mother of Thomas I. She helped to govern during her son’s minority.',
  [['La madre del heredero', 'The mother of the heir',
   'Hija del conde Gerardo de Mâcon y Vienne, de la familia de los condes de Borgoña, se casó con Humberto III de Saboya hacia 1175. En junio de 1189 Tomás I de Saboya confirmó las donaciones de su padre con el consejo de Beatriz y de su tutor, el marqués Bonifacio de Monferrato. Murió el 8 de abril de 1230, fecha que recuerda el necrologio de Hautecombe.',
   'A daughter of Count Gerard of Mâcon and Vienne, from the family of the counts of Burgundy, she married Humbert III of Savoy about 1175. In June 1189 Thomas I of Savoy confirmed his father’s donations with the advice of Beatrice and of his guardian, Marquis Boniface of Montferrat. She died on 8 April 1230, a date recorded in the necrology of Hautecombe.']],
  {como: 'madre', hijos: {TOMAS1SAB: 'T1'}});

person('INESFAUCIGNY', {nombre: 'Inés de Faucigny', reinos: [SB], titulo: 'Condesa consorte', muer: 1268, muerFecha: '1268-08-11', aliases: ['Agnès de Faucigny', 'Señora de Faucigny']},
  ['Agnes of Faucigny', 'Lady of Faucigny and countess consort of Savoy'], {death: 'IF'},
  'Heredera de Faucigny y esposa de Pedro II de Saboya. Su única hija llevó el señorío a los delfines de Viennois.',
  'The heiress of Faucigny and the wife of Peter II of Savoy. Her only daughter took the lordship to the dauphins of Viennois.',
  [['Una herencia disputada', 'A disputed inheritance',
   'Hija y heredera de Aimón II de Faucigny, se casó hacia 1236 con Pedro de Saboya, que era entonces un hijo menor sin tierras y acabó siendo Pedro II de Saboya. Heredó Faucigny en 1253. En sus testamentos de 1262 dejó como herederos a su marido y a su hija Beatriz, casada con el delfín Guigo. Faucigny pasó así a los delfines, rivales de los Saboya. Murió el 11 de agosto de 1268.',
   'The daughter and heiress of Aymon II of Faucigny, she married Peter of Savoy about 1236; he was then a younger son without land and ended as Peter II of Savoy. She inherited Faucigny in 1253. In her wills of 1262 she named as heirs her husband and her daughter Beatrice, wife of the dauphin Guigues. Faucigny thus passed to the dauphins, rivals of the Savoys. She died on 11 August 1268.']],
  {esposos: {PEDRO2SAB: 'IF'}});

person('ALIXMERANIA', {nombre: 'Adelaida de Merania', reinos: ['Condado de Borgoña', SB], titulo: 'Condesa', muer: 1279, muerFecha: '1279-03-08', aliases: ['Alix de Merania', 'Alix de Borgoña', 'Adelaida de Borgoña, condesa palatina']},
  ['Adelaide of Merania', 'Countess palatine of Burgundy and countess consort of Savoy'], {death: 'AM'},
  'Condesa palatina de Borgoña. Viuda de Hugo de Chalon, se casó en 1267 con el futuro Felipe I de Saboya, que había dejado la carrera eclesiástica.',
  'Countess palatine of Burgundy. The widow of Hugh of Chalon, in 1267 she married the future Philip I of Savoy, who had left his career in the Church.',
  [['Condesa palatina de Borgoña', 'Countess palatine of Burgundy',
   'Hija de Otón de Andechs, duque de Merania, y de Beatriz de Hohenstaufen, fue condesa palatina de Borgoña. De su primer marido, Hugo de Chalon, tuvo a Guía de Borgoña, casada con Tomás III de Saboya. El 11 de junio de 1267 se casó con Felipe I de Saboya, que había sido arzobispo electo de Lyon. Murió en Évian el 8 de marzo de 1279.',
   'A daughter of Otto of Andechs, Duke of Merania, and Beatrice of Hohenstaufen, she was countess palatine of Burgundy. By her first husband, Hugh of Chalon, she had Guia of Burgundy, who married Thomas III of Savoy. On 11 June 1267 she married Philip I of Savoy, who had been archbishop-elect of Lyon. She died at Évian on 8 March 1279.']],
  {esposos: {FELIPE1SAB: 'AM'}});

person('BLANCABORGSAB', {nombre: 'Blanca de Borgoña, condesa de Saboya', dinastia: 'Borgoña', reinos: [SB], titulo: 'Condesa consorte', nac: 1288, nacAprox: true, muer: 1348, padre: 'ROB2BORG', madre: 'INESFRA', aliases: ['Blanca de Borgoña y Francia', 'Blanche de Bourgogne']},
  ['Blanche of Burgundy, Countess of Savoy', 'Countess consort of Savoy'], {'birth death father mother': 'BB'},
  'Hija del duque Roberto II de Borgoña y nieta de san Luis. Fue esposa de Eduardo de Saboya, a quien no sobrevivió ningún hijo varón.',
  'A daughter of Duke Robert II of Burgundy and a granddaughter of Saint Louis. She was the wife of Edward of Savoy, who left no son.',
  [['Nieta de san Luis', 'A granddaughter of Saint Louis',
   'Hija de Roberto II de Borgoña y de Inés de Francia, se casó en Montbard el 18 de octubre de 1307 con el futuro Eduardo de Saboya, conde desde 1323. Cuando él murió cerca de París, en 1329, el condado pasó a su hermano Aimón de Saboya. Blanca murió en Dijon a finales de julio de 1348.',
   'A daughter of Robert II of Burgundy and Agnes of France, she married the future Edward of Savoy, count from 1323, at Montbard on 18 October 1307. When he died near Paris in 1329 the county passed to his brother Aymon of Savoy. Blanche died in Dijon at the end of July 1348.']],
  {esposos: {EDUARDOSAB: 'BB'}});

person('TOMAS3SAB', {nombre: 'Tomás III de Saboya', dinastia: SB, reinos: [PM], titulo: 'Señor', nac: 1252, nacAprox: true, muer: 1282, muerFecha: '1282-05-16', padre: 'TOMAS2SAB', madre: 'BEATRICEFIESCHI', conyuges: ['GUIABORGSAB'], aliases: ['Tomás III de Piamonte', 'Tommaso III di Savoia'],
  gobiernos: [senor(1259, 1282, 'Conde de Maurienne y señor de las tierras de su padre en el Piamonte; adquirió Pinerolo y Turín.', 'Count of Maurienne and lord of his father’s lands in Piedmont; he acquired Pinerolo and Turin.')]},
  ['Thomas III of Savoy', 'Lord of Piedmont'], {'birth death father mother gov': 'T3', 'spouse:GUIABORGSAB': 'GU'},
  'Hijo mayor de Tomás II de Saboya. Gobernó el Piamonte y murió antes que su tío, de modo que el condado de Saboya pasó a su hermano Amadeo V.',
  'The eldest son of Thomas II of Savoy. He ruled Piedmont and died before his uncle, so the county of Savoy passed to his brother Amadeus V.',
  [['La rama del Piamonte', 'The Piedmont branch',
   'Heredó en 1259 las tierras italianas de Tomás II de Saboya, que estaban en gran parte perdidas, y adquirió Pinerolo y Turín. Se casó en 1274 con Guía de Borgoña. Murió el 16 de mayo de 1282, dos días después de hacer testamento. Su hijo mayor, Felipe de Saboya-Acaya, era un niño, y la sucesión de Saboya fue en 1285 para Amadeo V de Saboya.',
   'In 1259 he inherited the Italian lands of Thomas II of Savoy, which were largely lost, and he acquired Pinerolo and Turin. In 1274 he married Guia of Burgundy. He died on 16 May 1282, two days after making his will. His eldest son, Philip of Savoy-Achaea, was a child, and in 1285 the succession to Savoy went to Amadeus V of Savoy.']]);

person('GUIABORGSAB', {nombre: 'Guía de Borgoña', reinos: [PM], titulo: 'Señora consorte', muer: 1316, muerFecha: '1316-06-24', madre: 'ALIXMERANIA', conyuges: ['TOMAS3SAB'], aliases: ['Guía de Chalon', 'Guye de Bourgogne', 'Guida di Borgogna']},
  ['Guia of Burgundy', 'Lady consort of Piedmont'], {'death mother spouse:TOMAS3SAB': 'GU'},
  'Hija de Hugo de Chalon y de Adelaida de Merania, y esposa de Tomás III de Saboya. Defendió los derechos de sus hijos al enviudar.',
  'A daughter of Hugh of Chalon and Adelaide of Merania, and the wife of Thomas III of Savoy. As a widow she defended her sons’ rights.',
  [['Viuda con cinco hijos', 'A widow with five sons',
   'Se casó en mayo de 1274 con Tomás III de Saboya, cuando su madre, Adelaida de Merania, era esposa del conde Felipe. Viuda en 1282, un documento de 1286 sobre el Piamonte la nombra con sus cinco hijos: Felipe de Saboya-Acaya, Pedro, Tomás, Amadeo y Guillermo. Murió el 24 de junio de 1316.',
   'She married Thomas III of Savoy in May 1274, when her mother, Adelaide of Merania, was the wife of Count Philip. Widowed in 1282, she is named in a document of 1286 on Piedmont with her five sons: Philip of Savoy-Achaea, Peter, Thomas, Amadeus and William. She died on 24 June 1316.']]);

person('FELIPEACAYA', {nombre: 'Felipe de Saboya-Acaya', dinastia: SB, reinos: [PM, 'Acaya'], titulo: 'Señor', nac: 1278, muer: 1334, muerFecha: '1334-09-23', padre: 'TOMAS3SAB', madre: 'GUIABORGSAB', conyuges: ['CATALINAVIENNOIS'], aliases: ['Felipe I de Piamonte', 'Filippo di Savoia-Acaia', 'Felipe de Acaya'],
  gobiernos: [senor(1294, 1334, 'Señor del Piamonte, con Turín y Pinerolo, por acuerdo con su tío Amadeo V.', 'Lord of Piedmont, with Turin and Pinerolo, by agreement with his uncle Amadeus V.'), gov('Acaya', 1301, 1307, 'Príncipe', 'principado', 'Por su matrimonio con Isabel de Villehardouin; renunciaron en mayo de 1307, pero él siguió usando el título.', 'Through his marriage to Isabella of Villehardouin; they renounced in May 1307, but he went on using the title.', {condicion: 'jure uxoris'})]},
  ['Philip of Savoy-Achaea', 'Lord of Piedmont and Prince of Achaea'], {'birth death father mother': 'FA', 'gov:0': 'FA', 'gov:1': 'FAA', 'spouse:CATALINAVIENNOIS': 'CV'},
  'Señor del Piamonte y, durante seis años, príncipe de Acaya en Grecia. Sus descendientes conservaron el título griego y gobernaron desde Pinerolo hasta 1418.',
  'Lord of Piedmont and, for six years, Prince of Achaea in Greece. His descendants kept the Greek title and ruled from Pinerolo until 1418.',
  [['El sobrino relegado', 'The nephew passed over',
   'Era el varón mayor de la familia cuando murió Felipe I de Saboya, en 1285, pero tenía siete años y el condado fue para su tío Amadeo V de Saboya. A cambio recibió Turín y Pinerolo, y tomó posesión del Piamonte en 1295.',
   'He was the senior male of the family when Philip I of Savoy died in 1285, but he was seven years old and the county went to his uncle Amadeus V of Savoy. In exchange he received Turin and Pinerolo, and he took possession of Piedmont in 1295.'],
  ['Príncipe en Grecia', 'A prince in Greece',
   'En febrero de 1301 se casó en Roma con Isabel de Villehardouin, princesa de Acaya. En 1307 los dos tuvieron que renunciar al principado en favor de Felipe I de Tarento, y se separaron. En 1312 se casó con Catalina de Viennois, madre de su heredero, Jacobo de Saboya-Acaya. Murió el 23 de septiembre de 1334.',
   'In February 1301 he married Isabella of Villehardouin, Princess of Achaea, in Rome. In 1307 the two had to renounce the principality in favour of Philip I of Taranto, and they separated. In 1312 he married Catherine of Viennois, the mother of his heir, James of Savoy-Achaea. He died on 23 September 1334.']]);

person('CATALINAVIENNOIS', {nombre: 'Catalina de Viennois', reinos: [PM], titulo: 'Señora consorte', muer: 1337, muerFecha: '1337-12-09', conyuges: ['FELIPEACAYA'], aliases: ['Catalina de La Tour du Pin', 'Catherine de Viennois']},
  ['Catherine of Viennois', 'Lady consort of Piedmont'], {'death spouse:FELIPEACAYA': 'CV'},
  'Hija del delfín Humberto I y segunda esposa de Felipe de Saboya-Acaya. Fue tutora de sus hijos y rigió por ellos el Piamonte.',
  'A daughter of the dauphin Humbert I and the second wife of Philip of Savoy-Achaea. She was guardian of her sons and governed Piedmont for them.',
  [['Tutora de cuatro hijos', 'Guardian of four sons',
   'Hija de Humberto de La Tour du Pin, delfín de Viennois, y de Ana, se casó el 7 de mayo de 1312 con Felipe de Saboya-Acaya. Él la nombró tutora en su testamento de 1330, y el conde Aimón de Saboya lo confirmó en octubre de 1334. En 1337 negoció una boda para Jacobo de Saboya-Acaya con una hija del marqués de Saluzzo. Murió el 9 de diciembre de ese año.',
   'A daughter of Humbert of La Tour du Pin, Dauphin of Viennois, and Anne, she married Philip of Savoy-Achaea on 7 May 1312. He named her guardian in his will of 1330, and Count Aymon of Savoy confirmed it in October 1334. In 1337 she negotiated a marriage for James of Savoy-Achaea with a daughter of the Marquis of Saluzzo. She died on 9 December of that year.']]);

person('JACOBOACAYA', {nombre: 'Jacobo de Saboya-Acaya', dinastia: SB, reinos: [PM], titulo: 'Señor', nac: 1315, muer: 1367, muerFecha: '1367-05-14', padre: 'FELIPEACAYA', madre: 'CATALINAVIENNOIS', conyuges: ['MARGARITABEAUJEU'], aliases: ['Jacobo de Piamonte', 'Giacomo di Savoia-Acaia'],
  gobiernos: [senor(1334, 1367, 'Príncipe titular de Acaya. Amadeo VI le confiscó el Piamonte y se lo devolvió por el tratado de julio de 1362.', 'Titular Prince of Achaea. Amadeus VI confiscated Piedmont from him and returned it by the treaty of July 1362.')]},
  ['James of Savoy-Achaea', 'Lord of Piedmont'], {'birth death father mother gov': 'JA', 'spouse:MARGARITABEAUJEU': 'MB'},
  'Señor del Piamonte que se enfrentó a su primo el Conde Verde. Amadeo VI lo capturó en Pinerolo y le devolvió sus tierras en 1362.',
  'The Lord of Piedmont who defied his cousin the Green Count. Amadeus VI captured him at Pinerolo and returned his lands in 1362.',
  [['Contra el Conde Verde', 'Against the Green Count',
   'Heredó en 1334 a Felipe de Saboya-Acaya bajo la tutela de Catalina de Viennois. Disputó sin éxito Acaya a los Anjou y la autoridad a Amadeo VI de Saboya, que lo hizo prisionero en Pinerolo y ocupó todo el Piamonte. Lo recuperó por un tratado firmado el 2 de julio de 1362.',
   'He inherited from Philip of Savoy-Achaea in 1334 under the guardianship of Catherine of Viennois. He unsuccessfully disputed Achaea with the Angevins, and authority with Amadeus VI of Savoy, who took him prisoner at Pinerolo and occupied all Piedmont. He recovered it by a treaty signed on 2 July 1362.'],
  ['Un hijo desheredado', 'A disinherited son',
   'Se casó tres veces. Excluyó de la herencia a su primogénito, Felipe, hijo de Sibila de Baux, a favor de los hijos de Margarita de Beaujeu. Felipe se rebeló, fue encerrado en Avigliana en 1368 y murió poco después. Jacobo había muerto en Pinerolo el 14 de mayo de 1367. Le sucedió Amadeo de Saboya-Acaya.',
   'He married three times. He excluded his first-born, Philip, a son of Sibylla of Baux, from the inheritance in favour of the sons of Margaret of Beaujeu. Philip rebelled, was shut up at Avigliana in 1368 and died soon afterwards. James had died at Pinerolo on 14 May 1367. Amadeus of Savoy-Achaea succeeded him.']]);

person('MARGARITABEAUJEU', {nombre: 'Margarita de Beaujeu', reinos: [PM], titulo: 'Señora consorte', nac: 1346, nacFecha: '1346-12-20', muer: 1402, conyuges: ['JACOBOACAYA'], aliases: ['Marguerite de Beaujeu', 'Señora de Berzé']},
  ['Margaret of Beaujeu', 'Lady consort of Piedmont'], {'birth death spouse:JACOBOACAYA': 'MB'},
  'Tercera esposa de Jacobo de Saboya-Acaya. Consiguió que heredaran sus hijos, Amadeo y Luis, en lugar del primogénito de su marido.',
  'The third wife of James of Savoy-Achaea. She secured the inheritance for her sons, Amadeus and Louis, instead of her husband’s first-born.',
  [['La herencia de sus hijos', 'Her sons’ inheritance',
   'Hija de Eduardo I de Beaujeu, tenía quince años cuando se casó, en julio de 1362, con Jacobo de Saboya-Acaya. Tras enviudar denunció a su hijastro Felipe ante la corte de Saboya. Amadeo VI de Saboya la obligó a ceder la tutela de sus hijos, que se criaron en Chambéry. En 1388 los nombró herederos: Amadeo de Saboya-Acaya y Luis de Saboya-Acaya.',
   'A daughter of Edward I of Beaujeu, she was fifteen when she married James of Savoy-Achaea in July 1362. After his death she accused her stepson Philip before the court of Savoy. Amadeus VI of Savoy forced her to give up the guardianship of her sons, who were brought up in Chambéry. In 1388 she named them her heirs: Amadeus of Savoy-Achaea and Louis of Savoy-Achaea.']]);

person('AMEDEOACAYA', {nombre: 'Amadeo de Saboya-Acaya', dinastia: SB, reinos: [PM], titulo: 'Señor', nac: 1363, muer: 1402, muerFecha: '1402-05-07', padre: 'JACOBOACAYA', madre: 'MARGARITABEAUJEU', aliases: ['Amadeo de Piamonte', 'Amedeo di Savoia-Acaia'],
  gobiernos: [senor(1367, 1402, 'Príncipe titular de Acaya. Menor de edad en la corte de Saboya hasta 1378.', 'Titular Prince of Achaea. A minor at the court of Savoy until 1378.')]},
  ['Amadeus of Savoy-Achaea', 'Lord of Piedmont'], {'birth death gov': 'AA', father: 'AA AAM', mother: 'AAM'},
  'Señor del Piamonte desde los cuatro años. En 1391 preparó una expedición a Grecia para recobrar Acaya, que nunca salió.',
  'Lord of Piedmont from the age of four. In 1391 he prepared an expedition to Greece to recover Achaea, which never sailed.',
  [['El plan de Morea', 'The Morea plan',
   'Hijo de Jacobo de Saboya-Acaya y de Margarita de Beaujeu, se crió en Chambéry junto a Amadeo VI de Saboya y volvió al Piamonte en 1378. En 1380 se casó con Catalina de Ginebra. En 1391 se tituló príncipe de Morea y quiso viajar a Grecia, pero la muerte del conde de Saboya obligó a aplazarlo. Solo tuvo hijas y le sucedió su hermano Luis de Saboya-Acaya.',
   'A son of James of Savoy-Achaea and Margaret of Beaujeu, he was brought up in Chambéry beside Amadeus VI of Savoy and returned to Piedmont in 1378. In 1380 he married Catherine of Geneva. In 1391 he styled himself Prince of Morea and meant to travel to Greece, but the death of the Count of Savoy forced a delay. He had only daughters, and his brother Louis of Savoy-Achaea succeeded him.']]);

person('LUISACAYA', {nombre: 'Luis de Saboya-Acaya', dinastia: SB, reinos: [PM], titulo: 'Señor', nac: 1364, muer: 1418, muerFecha: '1418-12-11', padre: 'JACOBOACAYA', madre: 'MARGARITABEAUJEU', aliases: ['Luis de Piamonte', 'Ludovico di Savoia-Acaia'],
  gobiernos: [senor(1402, 1418, 'Último señor de la rama; a su muerte el Piamonte volvió a Amadeo VIII de Saboya.', 'The last lord of the branch; on his death Piedmont returned to Amadeus VIII of Savoy.')]},
  ['Louis of Savoy-Achaea', 'Lord of Piedmont'], {'birth death gov': 'LA', father: 'LA AAM', mother: 'AAM'},
  'Último señor del Piamonte de la rama de Acaya y fundador de la Universidad de Turín.',
  'The last lord of Piedmont from the Achaea branch and the founder of the University of Turin.',
  [['La universidad y el final de la rama', 'The university and the end of the branch',
   'Sucedió en 1402 a su hermano Amadeo de Saboya-Acaya. En 1403 se casó con Bona de Saboya, hija de Amadeo VII de Saboya. Fundó la Universidad de Turín en 1405, según la fecha de Medieval Lands. Murió en Pinerolo el 11 de diciembre de 1418 sin hijos legítimos, y sus tierras se reunieron con las de Amadeo VIII de Saboya.',
   'In 1402 he succeeded his brother Amadeus of Savoy-Achaea. In 1403 he married Bona of Savoy, a daughter of Amadeus VII of Savoy. He founded the University of Turin in 1405, according to the date in Medieval Lands. He died at Pinerolo on 11 December 1418 without legitimate children, and his lands were reunited with those of Amadeus VIII of Savoy.']]);

person('FRANCISCOJACINTOSAB', {nombre: 'Francisco Jacinto de Saboya', dinastia: SB, reinos: [SB, PM], titulo: 'Duque', nac: 1632, nacFecha: '1632-09-14', muer: 1638, muerFecha: '1638-10-04', padre: 'VICTORAMADEO1SAB', madre: 'CRISTINAFRA', aliases: ['Francesco Giacinto di Savoia', 'François-Hyacinthe de Savoie'],
  gobiernos: [gov(SB, 1637, 1638, 'Duque', 'ducado', 'Menor de edad bajo la regencia de su madre, Cristina de Francia.', 'A minor under the regency of his mother, Christine of France.'), gov(PM, 1637, 1638, 'Príncipe', 'principado', 'Con el ducado de Saboya.', 'With the duchy of Savoy.')]},
  ['Francis Hyacinth of Savoy', 'Duke of Savoy'], {'birth death gov': 'FJ', 'father mother': 'FJ FJP'},
  'Duque de Saboya a los cinco años y muerto a los seis. Su breve reinado abrió la regencia de su madre, Cristina de Francia.',
  'Duke of Savoy at five and dead at six. His short reign opened the regency of his mother, Christine of France.',
  [['Un duque de cinco años', 'A duke aged five',
   'Heredó en octubre de 1637 a Víctor Amadeo I de Saboya. Gobernó por él Cristina de Francia, hermana de Luis XIII de Francia, cuya regencia discutieron los tíos del niño. Enfermó de fiebres el día en que cumplía seis años y murió en el castillo del Valentino, en Turín, el 4 de octubre de 1638. Le sucedió su hermano Carlos Manuel II de Saboya.',
   'In October 1637 he inherited from Victor Amadeus I of Savoy. Christine of France, a sister of Louis XIII of France, governed for him, and the boy’s uncles disputed her regency. He fell ill with a fever on his sixth birthday and died in the castle of Valentino in Turin on 4 October 1638. His brother Charles Emmanuel II of Savoy succeeded him.']]);

person('CARLOSAMADEONEMOURS', {nombre: 'Carlos Amadeo de Saboya-Nemours', dinastia: 'Saboya-Nemours', reinos: ['Francia'], titulo: 'Duque', muer: 1652, muerFecha: '1652-07-30', conyuges: ['ISABELVENDOMENEM'], aliases: ['Carlos Amadeo de Nemours', 'Charles-Amédée de Savoie', 'Duque de Nemours']},
  ['Charles Amadeus of Savoy-Nemours', 'Duke of Nemours and Genevois'], {death: 'NED', 'spouse:ISABELVENDOMENEM': 'NE'},
  'Duque de Nemours y del Genevois. Combatió contra Mazarino en la Fronda y murió en un duelo con su cuñado, el duque de Beaufort.',
  'Duke of Nemours and Genevois. He fought against Mazarin in the Fronde and died in a duel with his brother-in-law, the Duke of Beaufort.',
  [['Un duelo entre cuñados', 'A duel between brothers-in-law',
   'Era cabeza de la rama de los Saboya instalada en Francia y se casó con Isabel de Vendôme. En la Fronda mandó tropas del príncipe de Condé. Beaufort, hermano de su esposa, mandaba las del duque de Orleans; los dos eran rivales en la política y en el amor. Se batieron el 30 de julio de 1652 y Nemours murió. Su hija mayor fue María Juana Bautista de Saboya-Nemours.',
   'He was the head of the Savoy branch settled in France and married Elisabeth of Vendôme. In the Fronde he commanded troops of the Prince of Condé. Beaufort, his wife’s brother, commanded those of the Duke of Orléans; the two were rivals in politics and in love. They fought on 30 July 1652 and Nemours was killed. His eldest daughter was Marie Jeanne Baptiste of Savoy-Nemours.']],
  {como: 'padre', hijos: {MARIAJUANANEMOURS: 'NE'}});

person('ISABELVENDOMENEM', {nombre: 'Isabel de Vendôme', dinastia: 'Borbón', reinos: ['Francia'], titulo: 'Duquesa consorte', padre: 'CESARVENDOME', conyuges: ['CARLOSAMADEONEMOURS'], aliases: ['Isabel de Borbón-Vendôme', 'Élisabeth de Bourbon-Vendôme']},
  ['Elisabeth of Vendôme', 'Duchess consort of Nemours'], {'father spouse:CARLOSAMADEONEMOURS': 'NE'},
  'Nieta de Enrique IV de Francia por la rama legitimada de Vendôme y esposa del duque de Nemours, a quien mató en duelo su propio hermano.',
  'A granddaughter of Henry IV of France through the legitimated Vendôme line, and the wife of the Duke of Nemours, who was killed in a duel by her own brother.',
  [['Entre el marido y el hermano', 'Between husband and brother',
   'Hija de César de Borbón-Vendôme, se casó con Carlos Amadeo de Saboya-Nemours. Sus tres hijos varones murieron en la infancia. En 1652 su hermano, el duque de Beaufort, mató en duelo a su marido. Sus dos hijas hicieron grandes bodas: María Juana Bautista de Saboya-Nemours fue duquesa de Saboya, y María Francisca, reina de Portugal.',
   'A daughter of César of Bourbon-Vendôme, she married Charles Amadeus of Savoy-Nemours. Their three sons died in infancy. In 1652 her brother, the Duke of Beaufort, killed her husband in a duel. Her two daughters made great marriages: Marie Jeanne Baptiste of Savoy-Nemours became Duchess of Savoy, and Maria Francisca, Queen of Portugal.']],
  {como: 'madre', hijos: {MARIAJUANANEMOURS: 'NE'}});

person('JUANAVERRUA', {nombre: 'Juana Bautista de Albert de Luynes', reinos: [SB], titulo: 'Condesa', nac: 1670, nacFecha: '1670-01-18', muer: 1736, muerFecha: '1736-11-18', aliases: ['Condesa de Verrua', 'Comtesse de Verrue', 'Jeanne-Baptiste d’Albert de Luynes']},
  ['Jeanne Baptiste d’Albert de Luynes', 'Countess of Verrua'], {'birth death': 'LU'},
  'Condesa de Verrua, hija del duque de Luynes y amante de Víctor Amadeo II de Saboya. Fue la madre de María Victoria Francisca, princesa de Carignano.',
  'Countess of Verrua, a daughter of the Duke of Luynes and the mistress of Victor Amadeus II of Savoy. She was the mother of Maria Vittoria Francesca, Princess of Carignano.',
  [['Una francesa en Turín', 'A Frenchwoman in Turin',
   'Hija de Luis Carlos de Albert, duque de Luynes, fue la amante de Víctor Amadeo II de Saboya. Tuvieron dos hijos que el duque legitimó: María Victoria Francisca de Saboya, nacida en 1690, y Víctor Francisco, marqués de Susa. La hija se casó con Víctor Amadeo I de Saboya-Carignano, y los reyes de Cerdeña desde Carlos Alberto de Saboya descienden de esa unión. Murió el 18 de noviembre de 1736.',
   'A daughter of Louis Charles d’Albert, Duke of Luynes, she was the mistress of Victor Amadeus II of Savoy. They had two children whom the duke legitimated: Maria Vittoria Francesca of Savoy, born in 1690, and Vittorio Francesco, Marquis of Susa. The daughter married Victor Amadeus I of Savoy-Carignano, and the kings of Sardinia from Charles Albert of Savoy descend from that union. She died on 18 November 1736.']],
  {como: 'madre', hijos: {MARIAVITTORIAFRANCESCASAB: 'LUH'}});

person('MARIATERESAESTESAB', {nombre: 'María Teresa de Austria-Este', dinastia: 'Habsburgo-Lorena', reinos: ['Cerdeña'], titulo: 'Reina consorte', nac: 1773, nacFecha: '1773-11-01', muer: 1832, muerFecha: '1832-03-29', padre: 'FERNCARLOSESTE', madre: 'MARIABEATRIZESTE', aliases: ['María Teresa de Austria-Este, reina de Cerdeña', 'Maria Teresa d’Asburgo-Este']},
  ['Maria Theresa of Austria-Este', 'Queen consort of Sardinia'], {'birth death father mother': 'ME'},
  'Archiduquesa nacida en Milán y reina de Cerdeña por su matrimonio con Víctor Manuel I. Compartió con él los años de exilio en la isla.',
  'An archduchess born in Milan and queen of Sardinia through her marriage to Victor Emmanuel I. She shared his years of exile on the island.',
  [['Del exilio al trono', 'From exile to the throne',
   'Hija de Fernando Carlos de Austria-Este y de María Beatriz de Este, se casó en Turín el 25 de abril de 1789 con Víctor Manuel I de Saboya, entonces duque de Aosta. Fue reina desde 1802, cuando Napoleón dominaba el Piamonte, y volvió a Turín tras la restauración. Su marido abdicó en marzo de 1821. Solo tuvieron hijas que llegaran a adultas. Murió en Génova el 29 de marzo de 1832.',
   'A daughter of Ferdinand Karl of Austria-Este and Maria Beatrice d’Este, she married Victor Emmanuel I of Savoy, then Duke of Aosta, in Turin on 25 April 1789. She was queen from 1802, when Napoleon controlled Piedmont, and returned to Turin after the restoration. Her husband abdicated in March 1821. Only daughters of theirs reached adulthood. She died in Genoa on 29 March 1832.']],
  {esposos: {VICTOREMANUEL1SAB: 'ME'}});

person('MARIACRISTINANAPSAB', {nombre: 'María Cristina de Nápoles y Sicilia', dinastia: 'Borbón', reinos: ['Cerdeña'], titulo: 'Reina consorte', nac: 1779, nacFecha: '1779-01-17', muer: 1849, muerFecha: '1849-03-11', padre: 'FERN4NAP', madre: 'MARIACAROLINAAUST', aliases: ['María Cristina de Borbón, reina de Cerdeña', 'Maria Cristina di Borbone-Napoli']},
  ['Maria Cristina of Naples and Sicily', 'Queen consort of Sardinia'], {'birth death father mother': 'MC'},
  'Hija de Fernando IV de Nápoles y reina de Cerdeña como esposa de Carlos Félix. Con ellos terminó la línea principal de los Saboya.',
  'A daughter of Ferdinand IV of Naples and queen of Sardinia as the wife of Charles Felix. The senior line of the Savoys ended with them.',
  [['El final de la línea mayor', 'The end of the senior line',
   'Hija de Fernando IV de Nápoles y de María Carolina de Austria, se casó por poderes en Palermo el 7 de marzo de 1807 con Carlos Félix de Saboya. Fue reina entre 1821 y 1831. No tuvieron hijos, y la corona pasó a Carlos Alberto de Saboya, de la rama de Carignano. Murió en Savona el 11 de marzo de 1849 y está enterrada en Hautecombe junto a su marido.',
   'A daughter of Ferdinand IV of Naples and Archduchess Maria Carolina, she married Charles Felix of Savoy by proxy in Palermo on 7 March 1807. She was queen from 1821 to 1831. They had no children, and the crown passed to Charles Albert of Savoy, of the Carignano branch. She died in Savona on 11 March 1849 and is buried at Hautecombe beside her husband.']],
  {esposos: {CARLOSFELIXSAB: 'MC'}});

person('MARIATERESATOSCSAB', {nombre: 'María Teresa de Toscana', dinastia: 'Habsburgo-Lorena', reinos: ['Cerdeña'], titulo: 'Reina consorte', nac: 1801, nacFecha: '1801-03-21', muer: 1855, muerFecha: '1855-01-12', padre: 'FERN3TOSC', madre: 'LUISANAPTOSC', aliases: ['María Teresa de Austria-Toscana', 'Maria Teresa d’Asburgo-Lorena']},
  ['Maria Theresa of Tuscany', 'Queen consort of Sardinia'], {'birth death father mother': 'MT'},
  'Hija del gran duque Fernando III de Toscana y esposa de Carlos Alberto de Saboya. Fue la madre de Víctor Manuel II, primer rey de Italia.',
  'A daughter of Grand Duke Ferdinand III of Tuscany and the wife of Charles Albert of Savoy. She was the mother of Victor Emmanuel II, the first king of Italy.',
  [['La madre del primer rey de Italia', 'The mother of the first king of Italy',
   'Nació en Viena, donde Fernando III de Toscana vivía exiliado. Se casó en Florencia el 30 de septiembre de 1817 con Carlos Alberto de Saboya, y con él vivió allí cuando Carlos Félix lo alejó de Turín por los sucesos de 1821. Fue reina de 1831 a 1849. Murió en Turín el 12 de enero de 1855, ocho días antes que su nuera, Adelaida de Austria.',
   'She was born in Vienna, where Ferdinand III of Tuscany was living in exile. She married Charles Albert of Savoy in Florence on 30 September 1817, and lived there with him when Charles Felix kept him away from Turin over the events of 1821. She was queen from 1831 to 1849. She died in Turin on 12 January 1855, eight days before her daughter-in-law, Adelaide of Austria.']],
  {esposos: {CARLOSALBERTOSAB: 'MT'}});

person('VICTOREMANUEL2SAB', {nombre: 'Víctor Manuel II de Italia', dinastia: 'Saboya-Carignano', reinos: ['Cerdeña', SB], titulo: 'Rey', nac: 1820, nacFecha: '1820-03-14', muer: 1878, muerFecha: '1878-01-09', padre: 'CARLOSALBERTOSAB', madre: 'MARIATERESATOSCSAB', conyuges: ['ADELAIDAAUSTSAB'], aliases: ['Víctor Manuel II de Cerdeña', 'Víctor Manuel II de Saboya', 'Vittorio Emanuele II'],
  gobiernos: [gov('Cerdeña', 1849, 1861, 'Rey', 'reinado', 'Rey tras la abdicación de su padre en marzo de 1849; el 17 de marzo de 1861 tomó el título de rey de Italia.', 'King after his father’s abdication in March 1849; on 17 March 1861 he took the title of King of Italy.')]},
  ['Victor Emmanuel II of Italy', 'King of Sardinia, first king of Italy'], {'birth father mother': 'VE VEG', 'death gov': 'VEG', 'spouse:ADELAIDAAUSTSAB': 'AH'},
  'Último rey de Cerdeña y primer rey de Italia. Subió al trono el día de una derrota y lo dejó con capital en Roma.',
  'The last king of Sardinia and the first king of Italy. He came to the throne on the day of a defeat and left it with Rome as his capital.',
  [['El heredero de una derrota', 'The heir to a defeat',
   'Hijo de Carlos Alberto de Saboya y de María Teresa de Toscana, prefería la acción al estudio. En marzo de 1849 su padre, vencido por Austria, abdicó en él. En 1842 se había casado con Adelaida de Austria, con la que tuvo siete hijos. Desde 1869 su esposa morganática fue Rosa Vercellana, a quien conoció en 1847.',
   'A son of Charles Albert of Savoy and Maria Theresa of Tuscany, he preferred action to study. In March 1849 his father, defeated by Austria, abdicated in his favour. In 1842 he had married Adelaide of Austria, with whom he had seven children. From 1869 his morganatic wife was Rosa Vercellana, whom he had met in 1847.'],
  ['Rey de Italia', 'King of Italy',
   'El 17 de marzo de 1861 tomó el título de rey de Italia. La guerra de 1866 le dio el Véneto pese a las derrotas militares, y en 1870, cuando cayó Napoleón III, sus tropas entraron en Roma. Mantuvo una diplomacia personal, a menudo a espaldas de sus ministros. Murió en Roma el 9 de enero de 1878.',
   'On 17 March 1861 he took the title of King of Italy. The war of 1866 gave him the Veneto despite military defeats, and in 1870, when Napoleon III fell, his troops entered Rome. He kept up a personal diplomacy, often behind his ministers’ backs. He died in Rome on 9 January 1878.']]);

person('ADELAIDAAUSTSAB', {nombre: 'Adelaida de Austria', dinastia: 'Habsburgo-Lorena', reinos: ['Cerdeña'], titulo: 'Reina consorte', nac: 1822, nacFecha: '1822-06-03', muer: 1855, muerFecha: '1855-01-20', conyuges: ['VICTOREMANUEL2SAB'], aliases: ['María Adelaida de Austria', 'Maria Adelaide d’Asburgo-Lorena']},
  ['Adelaide of Austria', 'Queen consort of Sardinia'], {'birth death spouse:VICTOREMANUEL2SAB': 'AH'},
  'Hija del archiduque Raniero, virrey de Lombardía-Véneto, y esposa de Víctor Manuel II. Murió a los treinta y dos años, tras siete partos en doce años.',
  'A daughter of Archduke Rainer, viceroy of Lombardy-Venetia, and the wife of Victor Emmanuel II. She died at thirty-two, after seven births in twelve years.',
  [['Una reina discreta', 'A quiet queen',
   'Era sobrina de Carlos Alberto de Saboya por su madre, María Isabel. Se casó en Stupinigi el 12 de abril de 1842 con el futuro Víctor Manuel II de Italia. Entre sus hijos estuvieron Humberto, rey de Italia; Amadeo, rey de España; María Clotilde y María Pía, reina de Portugal. Murió en Turín el 20 de enero de 1855, seis años antes de la unidad de Italia.',
   'Through her mother, Maria Elisabeth, she was a niece of Charles Albert of Savoy. She married the future Victor Emmanuel II of Italy at Stupinigi on 12 April 1842. Among her children were Umberto, King of Italy; Amadeo, King of Spain; Maria Clotilde; and Maria Pia, Queen of Portugal. She died in Turin on 20 January 1855, six years before Italy was unified.']]);
export const {PEOPLE, LINKS} = result();
