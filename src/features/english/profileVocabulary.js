import {PRE_V10_NOTES} from './preV10Notes.js';
import DATE_NOTES_830 from '../../content/v830/dateNotes.json' with {type:'json'};
import DATE_NOTES_860 from '../../content/v860/dateNotes.json' with {type:'json'};
import {LOTE_NOTAS_FECHAS} from '../../lotes/index.js';
import {LABELS_651,NOTES_651} from './vocabulary651.js';
import {LABELS_652,NOTES_652} from './vocabulary652.js';
import {LABELS_653,NOTES_653} from './vocabulary653.js';
import {LABELS_654,NOTES_654} from './vocabulary654.js';
import {LABELS_655,NOTES_655} from './vocabulary655.js';
import {NOTES_660} from './vocabulary660.js';
import {NOTES_680} from '../../evidence/governments680.js';
import {NOTES_870} from '../../evidence/governments870.js';
import {NOTES_873} from '../../evidence/governments873.js';
import {LABELS_680} from './vocabulary680.js';
import {NOTES_690} from '../../evidence/governments690.js';
import {NOTES_701} from '../../evidence/governments701.js';
import {NOTES_702} from '../../evidence/governments702.js';
import DATE_NOTES_702 from '../../content/v702/dateNotes.json' with {type: 'json'};
import {NOTES_703} from '../../evidence/governments703.js';
import {NOTES_704} from '../../evidence/governmentDates704.js';
import DATE_NOTES_703 from '../../content/v703/dateNotes.json' with {type: 'json'};
import DATE_NOTES_720 from '../../content/v720/dateNotes.json' with {type: 'json'};
import DATE_NOTES_7140 from '../../content/v7140/dateNotes.json' with {type: 'json'};
import DATE_NOTES_730 from '../../content/v730/dateNotes.json' with {type: 'json'};
import DATE_NOTES_731 from '../../content/v731/dateNotes.json' with {type: 'json'};
import DATE_NOTES_752 from '../../content/v752/dateNotes.json' with {type: 'json'};
import DATE_NOTES_760 from '../../content/v760/dateNotes.json' with {type: 'json'};
import DATE_NOTES_770 from '../../content/v770/dateNotes.json' with {type: 'json'};
import DATE_NOTES_780 from '../../content/v780/dateNotes.json' with {type: 'json'};
import DATE_NOTES_7100 from '../../content/v7100/dateNotes.json' with {type:'json'};
import DATE_NOTES_790 from '../../content/v790/dateNotes.json' with {type: 'json'};
import DATE_NOTES_791 from '../../content/v791/dateNotes.json' with {type: 'json'};
import DATE_NOTES_7170 from '../../content/v7170/dateNotes.json' with {type: 'json'};
import DATE_NOTES_7180 from '../../content/v7180/dateNotes.json' with {type: 'json'};
import {LABELS_690,DATE_NOTES_690} from './vocabulary690.js';
import {LABELS_644,NOTES_644} from './vocabulary644.js';
import {MAP_LABELS_642,MAP_NOTES_642} from './mapVocabulary642.js';
import {LABELS_642,NOTES_642} from './vocabulary642.js';
import {LABELS_645,NOTES_645} from './vocabulary645.js';
import {LABELS_646,NOTES_646} from './vocabulary646.js';
import {LABELS_6311,NOTES_6311} from './vocabulary6311.js';
import {LABELS_6100,NOTES_6100} from './vocabulary6100.js';
import {LABELS_641,NOTES_641} from './vocabulary641.js';
import {NOTES_ARCHDUCAL_638} from './vocabularyArchducal638.js';
import {LABELS_638,NOTES_638} from './vocabulary638.js';
import {NOTES_637} from './notes637.js';
import {LABELS_636,NOTES_636} from './vocabulary636.js';
import {LABELS_622,NOTES_622} from './vocabulary622.js';
import {LABELS_630,NOTES_630} from './vocabulary630.js';
import {LABELS_634,NOTES_634} from './vocabulary634.js';
import {V605_EVIDENCE_TEXT} from './v605Vocabulary.js';
import {INTERFACE_LABELS} from './interfaceLabels.js';
import {FOURTH_200_NAMES,FOURTH_200_LABELS,FOURTH_200_NOTES} from './reviewedFourth200Vocabulary.js';
import {THIRD_100_NAMES,THIRD_100_LABELS,THIRD_100_NOTES} from './reviewedThird100Vocabulary.js';
import {ROSES_NAMES,ROSES_LABELS,ROSES_NOTES} from './rosesVocabulary.js';
import {REVIEWED_NEXT_100_NAMES,REVIEWED_NEXT_100_LABELS,REVIEWED_NEXT_100_NOTES} from './reviewedNext100Vocabulary.js';
import {REVIEWED_100_NAMES,REVIEWED_100_LABELS,REVIEWED_100_NOTES} from './reviewed100Vocabulary.js';
import {IBERIAN_NAMES,IBERIAN_LABELS,IBERIAN_NOTES} from './iberianVocabulary.js';
import {EXPANDED_NOTES} from './expandedNotes.js';
import {EXPANDED_NAMES,EXPANDED_LABELS} from './expandedVocabulary.js';
import {V535_NAMES,V535_LABELS,V535_NOTES} from './v535Vocabulary.js';
import {V536_NAMES,V536_LABELS,V536_NOTES} from './v536Vocabulary.js';
import {V607_LABELS,V607_NOTES} from './v607Vocabulary.js';
import {ENTITY_LABELS_607} from './entityNameReview607.js';
import {LABELS_610} from './labelReview610.js';
// 6.0.10: the reviewed English names of every house and territory replace the
// machine translations of the same keys in the batch vocabularies. Resolved at
// generation (generate-english-v6-runtime.mjs) to keep this module small.
const REVIEWED_ENTITY_LABELS=runtime.entityLabels||{};
import runtime from '../../generated/englishVocabularyRuntime.json' with {type:'json'};
import {CLAIM_TEXTS_621} from './claimTexts621.js';
// Display translations only: canonical dynasty and territory keys stay intact.
export const PROFILE_LABELS = {
  "Gran dragomán": "Grand Dragoman",
  "Dragomán de la Flota": "Dragoman of the Fleet",
  "Diplomático": "Diplomat",
  "General": "General",
  "Comerciante": "Merchant",
  "Delfín": "Dauphin",
  "Cardenal": "Cardinal",
  "Gran prior": "Grand prior",
  "Delfín / Duque": "Dauphin / Duke",
  "Conde / Arzobispo": "Count / Archbishop",
  "Volinia": "Volhynia",
  "Kan de la Horda de Oro": "Khan of the Golden Horde",
  "Vizconde de Limoges": "Viscount of Limoges",
  "Vizconde de Turena": "Viscount of Turenne",
  "Conde de Beaufort y vizconde de Turena": "Count of Beaufort and Viscount of Turenne",
  "Vizconde de Turena, duque de Bouillon y mariscal de Francia": "Viscount of Turenne, Duke of Bouillon and Marshal of France",
  "Vizconde de Ventadour": "Viscount of Ventadour",
  "Vizconde y conde de Ventadour": "Viscount and Count of Ventadour",
  "Conde de Auvernia y de Rodez": "Count of Auvergne and Rodez",
  "Conde de Auvernia y de Boulogne": "Count of Auvergne and Boulogne",
  "Conde de Clermont y trovador": "Count of Clermont and troubadour",
  "Delfín de Auvernia y conde de Clermont": "Dauphin of Auvergne and Count of Clermont",
  "Conde de Blois y de Chartres": "Count of Blois and Chartres",
  "Condesa de Chartres": "Countess of Chartres",
  "Condesa de Blois y de Chartres": "Countess of Blois and Chartres",
  "Vizconde de Narbona": "Viscount of Narbonne",
  "Vizconde de Narbona y juez de Arborea": "Viscount of Narbonne and Judge of Arborea",
  "Príncipe de Gales": "Prince of Wales",
  "Conde de Angulema": "Count of Angoulême",
  "Conde de Périgord": "Count of Périgord",
  "Conde de Dreux": "Count of Dreux",
  "Señor de Coucy y de Marle": "Lord of Coucy and Marle",
  "Señor de Coucy y conde de Soissons": "Lord of Coucy and Count of Soissons",
  "Delfín de Viennois y conde de Albon": "Dauphin of Viennois and Count of Albon",
  "Delfín de Viennois": "Dauphin of Viennois",
  "Conde de Forez": "Count of Forez",
  "Condesa de Nevers, Auxerre y Tonnerre": "Countess of Nevers, Auxerre and Tonnerre",
  "Conde de Joigny": "Count of Joigny",
  "Conde del Perche": "Count of Perche",
  "Conde del Perche y obispo de Châlons": "Count of Perche and Bishop of Châlons",
  "Vizconde de Thouars": "Viscount of Thouars",
  "Vizcondesa de Thouars y condesa de Dreux": "Viscountess of Thouars and Countess of Dreux",
  "Conde de Montbéliard": "Count of Montbéliard",
  "Stuttgart": "Stuttgart",
  "Duque del Archipiélago": "Duke of the Archipelago",
  "Señor de Lesbos": "Lord of Lesbos",
  "Almirante genovés y señor de Quíos": "Genoese admiral and Lord of Chios",
  "Señor de Quíos": "Lord of Chios",
  "Señor de Tinos y Mykonos": "Lord of Tinos and Mykonos",
  "Señor de Míkonos y gran condestable de Acaya": "Lord of Mykonos and Grand Constable of Achaea",
  "Marqués de Bodonitsa": "Marquess of Bodonitsa",
  "Marquesa de Bodonitsa": "Marchioness of Bodonitsa",
  "Señor de Bassano y de Treviso": "Lord of Bassano and Treviso",
  "Señor de Rímini y de Cesena": "Lord of Rimini and Cesena",
  "Señor de Rímini": "Lord of Rimini",
  "Señor de Cesena": "Lord of Cesena",
  "Señor de Pesaro": "Lord of Pesaro",
  "Conde de Looz y de Chiny": "Count of Loon and Chiny",
  "Conde de Sarrebruck": "Count of Saarbrücken",
  "Conde de Leiningen": "Count of Leiningen",
  "Conde de Leiningen-Dagsburg": "Count of Leiningen-Dagsburg",
  "Landgrave de Leiningen": "Landgrave of Leiningen",
  "Conde de Sponheim": "Count of Sponheim",
  "Conde de Sponheim-Kreuznach": "Count of Sponheim-Kreuznach",
  "Conde de Sponheim-Starkenburg": "Count of Sponheim-Starkenburg",
  "Conde de Veldenz": "Count of Veldenz",
  "Conde de Deux-Ponts": "Count of Zweibrücken",
  "Conde de Deux-Ponts-Bitche": "Count of Zweibrücken-Bitsch",
  "Conde de Habsburgo": "Count of Habsburg",
  "Conde de Kyburg": "Count of Kyburg",
  "Conde de Kyburg-Burgdorf": "Count of Kyburg-Burgdorf",
  "Conde de Toggenburgo": "Count of Toggenburg",
  "Conde de Schwerin": "Count of Schwerin",
  "Señor de Werle": "Lord of Werle",
  "Señor de Werle-Güstrow": "Lord of Werle-Güstrow",
  "Príncipe de Wenden y señor de Werle": "Prince of Wenden and Lord of Werle",
  "Duque de Mecklemburgo-Stargard": "Duke of Mecklenburg-Stargard",
  "Duque de Mecklemburgo-Güstrow": "Duke of Mecklenburg-Güstrow",
  "Conde de Katzenelnbogen": "Count of Katzenelnbogen",
  "Príncipe de Rügen": "Prince of Rügen",
  "Gwynedd": "Gwynedd", "La Tour del Pin": "La Tour du Pin", "Noyers": "Noyers", "Sanudo": "Sanudo", "Crispo": "Crispo", "Gattilusio": "Gattilusio", "Ghisi": "Ghisi", "Pallavicini": "Pallavicini", "Commercy": "Commercy", "Sponheim": "Sponheim", "Zweibrücken": "Zweibrücken", "Toggenburgo": "Toggenburg",
 'Brabante de los Estados':'States’ Brabant','Administración de Nueva Planta':'Nueva Planta administration','Austria y Corona de San Wenceslao':'Austria and the Bohemian Crown','Gran Principado de Transilvania':'Grand Principality of Transylvania',
 "Margravina consorte":"Margravine consort",
 "Conde / Maestre de campo":"Count / Maestre de campo",
 "Condesa palatina consorte":"Countess Palatine consort",
 "Condesa palatina consorte / Regente":"Countess Palatine consort / Regent",
 "Señor de Charolais":"Lord of Charolais",
 "Señora de Dargies y Catheux":"Lady of Dargies and Catheux",
 "Señora de Charolais / Condesa consorte":"Lady of Charolais / Countess consort",
 "Infanta / Condesa consorte":"Infanta / Countess consort",
 "Princesa / Condesa consorte":"Princess / Countess consort",
 "Conde de Northampton":"Earl of Northampton",
 "FitzAlan":"FitzAlan",
 "Duquesa consorte de Gloucester":"Duchess of Gloucester",
 "Duque de Gloucester":"Duke of Gloucester",
 "Dama de corte":"Court lady",
 "Abadesa":"Abbess",
 "Priora":"Prioress",
 "Religioso":"Clergyman",
 "Condesa / Regente":"Countess / Regent",
 "Príncipe / Regente":"Prince / Regent",
 "Sacerdote":"Priest",
 "Monja":"Nun",
 "Monje":"Monk",
 "Abad":"Abbot",
 "Príncipe / Rey titular":"Prince / Titular king",
 "Preboste":"Provost",
 "Canonesa":"Canoness",
 "Barón":"Baron",
 "Caballero":"Knight",
 "Marquesa":"Marchioness",
 "Vizconde":"Viscount",
 "Princesa consorte":"Princess consort",
 "Príncipe de Pietraperzia":"Prince of Pietraperzia",
 "Princesa de Pietraperzia":"Princess of Pietraperzia",
 "Señor / Obispo":"Lord / Bishop",
 "Conde / Ban":"Count / Ban",
 'Condesa consorte':'Countess consort',
 'Duque / Conde consorte':'Duke / Count consort',
 'Nassau-Weilburg':'Nassau-Weilburg',
 'Nassau-Weilburg; Saarbrücken desde 1602 e Idstein desde 1605':'Nassau-Weilburg; Saarbrücken from 1602 and Idstein from 1605',
 'Nassau-Wiesbaden-Idstein':'Nassau-Wiesbaden-Idstein',
 'Nassau-Idstein':'Nassau-Idstein',
 'Nassau-Wiesbaden; desde 1509 también Idstein':'Nassau-Wiesbaden; from 1509 also Idstein',
 'Nassau-Saarbrücken':'Nassau-Saarbrücken',
 'Nassau-Saarbrücken, con sus hermanos':'Nassau-Saarbrücken, with his brothers',
 'Nassau-Saarbrücken y Saarwerden':'Nassau-Saarbrücken and Saarwerden',
 'Nassau-Saarbrücken; al principio Ottweiler y Homburg':'Nassau-Saarbrücken; at first Ottweiler and Homburg',
 'Nassau-Ottweiler':'Nassau-Ottweiler',
 'Nassau-Ottweiler; Idstein desde 1721 y Saarbrücken desde 1723':'Nassau-Ottweiler; Idstein from 1721 and Saarbrücken from 1723',
 'Nassau-Usingen':'Nassau-Usingen',
 'Nassau-Usingen; desde 1728 también Idstein y Wiesbaden, y Saarbrücken hasta 1735':'Nassau-Usingen; from 1728 also Idstein and Wiesbaden, and Saarbrücken until 1735',
 'Nassau-Beilstein':'Nassau-Beilstein',
 'Nassau-Weilburg, con su hermano Alberto':'Nassau-Weilburg, with his brother Albert',
 'Ducado de Nassau, con Federico Guillermo de Nassau-Weilburg':'Duchy of Nassau, with Frederick William of Nassau-Weilburg',
 'Zhuz Menor':'Junior Zhuz', 'Zhuz Medio':'Middle Zhuz', 'Zhuz Mayor':'Senior Zhuz', 'Horda de Bukéi':'Bukey Horde',
 ...LABELS_6311,
 ...LABELS_6100,
 ...LABELS_641,
 ...LABELS_642, ...MAP_LABELS_642, ...LABELS_645, ...LABELS_646, ...LABELS_651, ...LABELS_652, ...LABELS_653, ...LABELS_654, ...LABELS_655, ...LABELS_680, ...LABELS_690,
 'Tirol y Austria Anterior':'Tyrol and the Austrian Forelands',
 // 7.0.2
 'Gran duque de Berg':'Grand Duke of Berg',
 // 7.14.0
 'Abadesa / Compositora':'Abbess / Composer','Pintora':'Painter','Actriz':'Actress','Humanista / Poeta':'Humanist / Poet',
 // 7.2.0
 'Filósofo / Médico':'Philosopher / Physician',
 // 7.18.0
 'Conde / Príncipe':'Count / Prince', 'Condesa consorte / Regente':'Countess Consort / Regent', 'Princesa consorte / Regente':'Princess Consort / Regent',
 // 7.17.0
 'Príncipe primado / Gran duque':'Prince-Primate / Grand Duke', 'Príncipe primado':'Prince-Primate', 'Mariscal / Príncipe':'Marshal / Prince',
 'Estadista / Príncipe':'Statesman / Prince', 'Príncipe soberano':'Sovereign Prince',
 // 7.9.1
 'Duquesa de Massa':'Duchess of Massa', 'Duquesa consorte / Regente':'Duchess Consort / Regent',
 // 7.9.2
 'Conde / Virrey':'Count / Viceroy',
 // 7.11.0
 'Arzobispo-elector':'Archbishop-Elector',
 // 8.8.0
 'Margravesa consorte':'Margravine consort', 'Príncipe-obispo':'Prince-Bishop', 'Electo de Utrecht':'Bishop-elect of Utrecht',
 // 7.5.2
 'Martinengo':'Martinengo', 'Príncipe de Asturias':'Prince of Asturias', 'Príncipe / Duque':'Prince / Duke', 'Duque / Gran duque':'Duke / Grand Duke', 'Administrador / Duque':'Administrator / Duke', 'Administrador':'Administrator',
 // 7.3.1
 'Filósofo / Jurista':'Philosopher / Jurist','Humanista / Filósofo':'Humanist / Philosopher','Jurista / Filósofo':'Jurist / Philosopher','Filósofo / Historiador':'Philosopher / Historian','Filósofo / Economista':'Philosopher / Economist','Político / Filósofo':'Statesman / Philosopher','Jefe supremo':'Supreme Leader','Gran duque':'Grand Duke',
 'Horda de Oro':'Golden Horde','Condado de Charolais':'County of Charolais',
 ...LABELS_622,
 ...LABELS_636,...LABELS_638,
 ...LABELS_630,
 ...LABELS_634,
  // 6.1.3: titles of the new people of culture, science, Salamanca, revolutions and exploration.
  "Astrónomo / Canónigo":"Astronomer and canon","Astrónomo / Físico":"Astronomer and physicist","Astrónomo / Matemático":"Astronomer and mathematician","Físico / Matemático":"Physicist and mathematician","Matemático":"Mathematician","Filósofo / Matemático":"Philosopher and mathematician","Matemático / Filósofo":"Mathematician and philosopher","Filósofo":"Philosopher","Dramaturgo / Poeta":"Playwright and poet","Poeta / Religiosa":"Poet and nun","Escritor / Filósofo":"Writer and philosopher","Escritor / Ministro":"Writer and minister","Escultor / Pintor / Arquitecto":"Sculptor, painter and architect","Filósofo / Escritor":"Philosopher and writer","Compositor / Organista":"Composer and organist","Compositor":"Composer","Compositor / Sacerdote":"Composer and priest","Compositor / Pianista":"Composer and pianist","Teólogo / Jurista":"Theologian and jurist","Canonista / Economista":"Canon lawyer and economist","Teólogo / Filósofo":"Theologian and philosopher","Historiador / Teólogo":"Historian and theologian","Poeta / Teólogo":"Poet and theologian","Jurista / Obispo":"Jurist and bishop","Líder rebelde":"Rebel leader","Predicador / Líder rebelde":"Preacher and rebel leader","Abogado / Diputado":"Lawyer and deputy","Médico / Periodista / Diputado":"Physician, journalist and deputy","Militar / Marqués":"Soldier and marquis","Primer cónsul / Emperador de los franceses":"First Consul, Emperor of the French","Mercader / Viajero":"Merchant and traveller","Navegante / Almirante":"Navigator and admiral","Navegante":"Navigator","Explorador / Gobernador":"Explorer and governor","Explorador":"Explorer","Naturalista / Explorador":"Naturalist and explorer","Conquistador / Gobernador":"Conquistador and governor","Conquistador / Adelantado":"Conquistador and adelantado",
'Pisa':'Pisa','Calderón':'Calderón','Duque / Valido':'Duke / Royal favourite',
"Berlichingen":"Berlichingen","Caballero imperial":"Imperial knight","Landgravina consorte":"Landgravine consort",
  ...INTERFACE_LABELS,
  ...runtime.labels,
  ...FOURTH_200_LABELS,
  ...THIRD_100_LABELS,
  ...ROSES_LABELS,
  ...REVIEWED_NEXT_100_LABELS,
  ...REVIEWED_100_LABELS,
  'Jagellón':'Jagiellon','Kotromanić':'Kotromanić',Piast:'Piast',Ban:'Ban','Ban / Rey':'Ban / King',
  ...EXPANDED_LABELS,
  ...V535_LABELS,
  ...V536_LABELS,
  ...IBERIAN_LABELS,
  'Anjou-Hungría':'Anjou-Hungary', 'Anjou-Durazzo':'Anjou-Durazzo', 'Capeto':'Capet', 'Plantagenet':'Plantagenet', 'Poitiers':'Poitiers', 'Tudor':'Tudor', 'Osmanlí':'Ottoman',
  'Dominios de los Tocco':'Tocco domains',
  'Voivodato de Transilvania':'Voivodeship of Transylvania',
  'Ducados de Bremen-Verden':'Duchies of Bremen-Verden',
  'Nápoles':'Naples', 'Hungría':'Hungary', 'Croacia':'Croatia', 'Acaya':'Achaea', 'Jerusalén':'Jerusalem', 'Comuna de Arezzo':'Commune of Arezzo', 'Polonia':'Poland', 'Inglaterra':'England', 'Irlanda':'Ireland', 'Francia':'France', 'Aquitania':'Aquitaine', 'Normandía':'Normandy', 'Anjou':'Anjou', 'Maine':'Maine', 'Imperio otomano':'Ottoman Empire', 'Corona de San Esteban':'Crown of Saint Stephen',
  'Rey':'King', 'Reina':'Queen', 'Duque':'Duke', 'Duquesa':'Duchess', 'Conde':'Count', 'Príncipe':'Prince', 'Señor':'Lord', 'Sultán':'Sultan', 'Kan':'Khan', 'Emperador':'Emperor', 'Consorte':'Consort', 'Noble':'Noble', 'Duque / Rey titular':'Duke / Titular king', 'Consorte / Regente':'Consort / Regent', 'Consorte titular':'Titular consort', 'Príncipe consorte':'Prince consort', 'Consorte / Condesa':'Consort / Countess', 'Conde / Regente':'Earl / Regent', 'Conde / Rey':'Count / King', 'Duque consorte':'Duke consort', 'Rey / Conde':'King / Earl', 'Rey de Romanos':'King of the Romans',
  'Conde de Anjou y Maine · Duque de Normandía':'Count of Anjou and Maine · Duke of Normandy', 'Emperatriz · Señora de los ingleses':'Empress · Lady of the English', 'Duquesa de Aquitania · Reina consorte de Francia e Inglaterra':'Duchess of Aquitaine · Queen consort of France and England', 'Rey asociado de Inglaterra':'Junior king of England', 'Rey · Duque de Normandía y Aquitania · Conde de Anjou':'King · Duke of Normandy and Aquitaine · Count of Anjou', 'Duque de Bretaña':'Duke of Brittany', 'Reina consorte de Sicilia · Condesa consorte de Tolosa':'Queen consort of Sicily · Countess consort of Toulouse', 'Reina consorte de Inglaterra':'Queen consort of England', 'Gran almirante otomano':'Ottoman grand admiral', 'Almirante / Gobernador de Argel':'Admiral / Governor of Algiers',
  'reinado':'Kingship', 'ducado':'Duchy', 'condado':'County', 'gobierno':'Government', 'principado':'Principality', 'sultanato':'Sultanate', 'efectivo':'Effective rule', 'gobierno delegado':'Delegated government', 'titular':'Titular', 'ocupación':'Occupation', 'jure uxoris':'Jure uxoris', 'corregente':'Co-ruler', 'Gobiernos':'Governments', 'Gobierno':'Government',
  'Principado':'Principality', 'Ducado':'Duchy', 'Condado':'County', 'Sultanato':'Sultanate', 'Regencia':'Regency', 'Gobierno delegado':'Delegated government', 'Reinado':'Reign', 'Título nominal':'Nominal title', 'Pretensión':'Claim', 'Control disputado':'Disputed control',
  ...runtime.timelineLabels,
'Papado':'Papacy','Dignidad imperial':'Imperial dignity','Realeza soberana':'Sovereign ruler','Gobierno principesco':'Princely government','Militar':'Military','Arte':'Art','Religión':'Religion','Humanismo':'Humanism','Nobleza':'Nobility',
'Gran maestre':'Grand Master','Lord Protector':'Lord Protector','Primer cónsul':'First Consul','Archiduque / Gran maestre':'Archduke / Grand Master','Duque / Gran maestre':'Duke / Grand Master',
  'Perche':'Perche', 'Las dos Borgoñas':'The two Burgundies', 'Borgoña y Países Bajos':'Burgundy and the Low Countries',
  ...V607_LABELS,
  ...REVIEWED_ENTITY_LABELS,
  ...ENTITY_LABELS_607,
  ...LABELS_610,
  ...LABELS_644,
};

// 6.0.10: short terms (names, nicknames, titles) translated differently in the
// label and note batches take the reviewed label, so prose and lists agree.
const ALIGNED_NOTES=Object.fromEntries(Object.keys(runtime.notes).filter(key=>key.length<=45&&Object.hasOwn(PROFILE_LABELS,key)&&PROFILE_LABELS[key]!==runtime.notes[key]&&Object.hasOwn(runtime.labels,key)).map(key=>[key,PROFILE_LABELS[key]]));

export const ENGLISH_NAMES = {
"JOSEFERNANDOBAV":"Joseph Ferdinand of Bavaria","ISABELHUNSANTA":"Elizabeth of Hungary","LUDWIG4THUR":"Louis IV of Thuringia","GOTZBERLICHINGEN":"G\u00f6tz von Berlichingen","GUIDOBALDOMONTE":"Guidobaldo da Montefeltro","ISABELGONZAGAURBINO":"Elisabetta Gonzaga","LEONORGONZAGAURBINO":"Eleonora Gonzaga","GUIDOBALDO2ROVERE":"Guidobaldo II della Rovere","FRANCESCO2ROVERE":"Francesco Maria II della Rovere",
  ...runtime.names,
  ...FOURTH_200_NAMES,
  ...THIRD_100_NAMES,
  ...ROSES_NAMES,
  ...REVIEWED_NEXT_100_NAMES,
  ...REVIEWED_100_NAMES,
  STEPHEN2BOS:'Stephen II of Bosnia',CASI4:'Casimir IV of Poland',EDUVIGJAGBAV:'Hedwig Jagiellon',JUAN1ALBERTO:'John I Albert of Poland',
  VLADISLAVBOS:'Vladislav of Bosnia',DABISABOS:'Stephen Dabiša of Bosnia',TVRTKO1BOS:'Tvrtko I of Bosnia',OSTOJABOS:'Stephen Ostoja of Bosnia',
  ENRIQ6LUX:'Henry VI of Luxembourg',PHILIPPALUXAVES:'Philippa of Luxembourg',JUAN1B:'John of Bohemia',
  BOLESL:'Bolesław the Pious',PREM2:'Przemysł II of Poland',EDUVK:'Hedwig of Kalisz',ISABRP:'Elizabeth Richeza of Poland',BEATSIL:'Beatrice of Silesia',
  FED1BARBARROJA: "Frederick I",
  ...EXPANDED_NAMES,
  ...V535_NAMES,
  ...V536_NAMES,
  ...IBERIAN_NAMES,
  FELIPE2TAR:'Philip II of Taranto', ROBERTO2TAR:'Robert of Taranto', JAMES1CYPRUS:'James I of Cyprus', LUISDURAZZO:'Louis of Durazzo', MARGSANSEVERINO:'Margaret Sanseverino', MARGDUR:'Margaret of Durazzo', LADISLAONAP:'Ladislaus of Naples', INESDUR:'Agnes of Durazzo', CARLODURAZZO:'Charles, Duke of Durazzo', JUANA2NAP:'Joanna II of Naples', JUANDURAZZO:'John of Durazzo', SEGIS1:'Sigismund of Luxembourg', LUIS1:'Louis I of Hungary', MARIA1H:'Mary, Queen of Hungary', LUIS2ANJOU:'Louis II of Anjou', LUIS1ANJOU:'Louis I of Anjou', JUANA1NAP:'Joanna I of Naples', CARLOS1:'Charles I of Hungary', ISABPI:'Elizabeth of Poland', MARGLUX:'Margaret of Bohemia', ISABBOS:'Elizabeth of Bosnia', EDUV1:'Jadwiga of Poland', ANDRES1ANJOU:'Andrew, Duke of Calabria', CATANJ:'Catherine of Anjou', ISABESLAV:'Elizabeth of Slavonia', CLEMHUNGRIA:'Clementia of Hungary', CARLOSM:'Charles Martel of Anjou', CARLOS3NAP:'Charles of Durazzo', LADI2:'Władysław II Jagiełło', LADI1:'Władysław I of Poland', CASI3:'Casimir III of Poland', JELENASUBICBOS:'Jelena Šubić', BARBCEL:'Barbara of Cilli', CARLOS4:'Charles IV of Luxembourg', JUAN2ARAG:'John II of Aragon', FERN1ARAG:'Ferdinand I of Aragon', ENRIQ2CAST:'Henry II of Castile', PEDRO4ARAG:'Peter IV of Aragon',
  GODOFREDO5ANJ:'Geoffrey V of Anjou', MATILDEEMPERATRIZ:'Empress Matilda', ELEANORAQUIT:'Eleanor of Aquitaine', LEONORINGCAST:'Eleanor of England', ENRIQUEJOVEN:'Henry the Young King', RICARDO1ING:'Richard I of England', GODOFREDO2BRET:'Geoffrey II of Brittany', JUANAINGSIC:'Joan of England', JUANSINTIERRA:'John, King of England', MATILDAING:'Matilda of England', ARTURO1BRET:'Arthur I of Brittany', JOANENGLANDSCOT:'Joan of England', ISABELINGHOH:'Isabella of England', ENRIQ3ING:'Henry III of England', RICARDOCORNUALLES:'Richard of Cornwall', MARGARETENGLANDSCOT:'Margaret of England', FULK5JER:'Fulk V of Anjou', BERENGUELANAV:'Berengaria of Navarre', WILLIAMMARSHAL:'William Marshal', RAYMONDPOITIERS:'Raymond of Poitiers', ISABELANG:'Isabella of Angoulême', GILBERTCLARE1180:'Gilbert de Clare, Earl of Gloucester', LUIS7FRA:'Louis VII of France', HENRY2ING:'Henry II of England', LUIS8FRA:'Louis VIII of France', LUIS6FRA:'Louis VI of France', FEL2FRA:'Philip II of France', PIERRE1BRET:'Peter of Dreux',
  ENRIQ8ING:'Henry VIII of England', ANABOLENA:'Anne Boleyn', EDUARDO6ING:'Edward VI of England', MARIA1ING:'Mary I of England', MARGARETTUDOR:'Margaret Tudor', MARIATUDOR:'Mary Tudor', ARTUROGALES:'Arthur, Prince of Wales', ENRIQ7ING:'Henry VII of England', CARLOS1ING:'Charles I of England', JACOBO1ING:'James VI and I', FEL2ESP:'Philip II of Spain', MURROUGH1THOM:'Murrough O’Brien, Earl of Thomond',
  BLANCACAST:'Blanche of Castile', MARGPROV:'Margaret of Provence', FEL3FRA:'Philip III of France', ISABFRA:'Isabella of France', INESFRA:'Agnes of France', ROB1CLER:'Robert, Count of Clermont', MARGFRAN:'Margaret of France', ALPHONSEPOITIERS:'Alphonse of Poitiers', FEL4FRA:'Philip IV of France', MARGARITAFRA:'Margaret of France', LUIS10FRA:'Louis X of France', FEL5FRA:'Philip V of France', CARLOSVAL:'Charles of Valois', ROBERT2DREUX:'Robert II of Dreux', ODONBORG:'Odo of Burgundy',
  SELIM1OSM:'Selim I', SELIM2OSM:'Selim II', MURAD3OSM:'Murad III', BAYEZID2OSM:'Bayezid II', MEHMED3OSM:'Mehmed III', MEHMED2OSM:'Mehmed II', AHMED1OSM:'Ahmed I', IBRAHIM1OSM:'Ibrahim', ALIPASHALEPANTO:'Müezzinzade Ali Pasha', ULUCALI:'Uluç Ali Pasha', CARLOS5:'Charles V',
};

export const PROFILE_NOTES = {
 ...PRE_V10_NOTES,
 ...NOTES_6311,
 ...NOTES_641, ...NOTES_642, ...MAP_NOTES_642, ...NOTES_645, ...NOTES_646, ...NOTES_651, ...NOTES_652, ...NOTES_653, ...NOTES_654, ...NOTES_655, ...NOTES_660, ...NOTES_680, ...NOTES_870, ...NOTES_873, ...NOTES_690, ...DATE_NOTES_690, ...NOTES_701, ...NOTES_702, ...DATE_NOTES_702, ...NOTES_704, ...NOTES_703, ...DATE_NOTES_703, ...DATE_NOTES_720, ...DATE_NOTES_730, ...DATE_NOTES_731, ...DATE_NOTES_752, ...DATE_NOTES_760, ...DATE_NOTES_770, ...DATE_NOTES_780, ...DATE_NOTES_790, ...DATE_NOTES_7100, ...DATE_NOTES_830, ...DATE_NOTES_860, ...LOTE_NOTAS_FECHAS, ...DATE_NOTES_791, ...DATE_NOTES_7170, ...DATE_NOTES_7180, ...DATE_NOTES_7140, ...NOTES_6100,
 ...NOTES_622,
 ...NOTES_636,
 ...NOTES_637,...NOTES_638,...NOTES_ARCHDUCAL_638,
 ...NOTES_630,
 ...NOTES_634,
  ...runtime.notes,
  ...V607_NOTES,
  ...FOURTH_200_NOTES,
  ...THIRD_100_NOTES,
  ...ROSES_NOTES,
  ...REVIEWED_NEXT_100_NOTES,
  ...REVIEWED_100_NOTES,
  ...EXPANDED_NOTES,
  ...V535_NOTES,
  ...V536_NOTES,
  ...IBERIAN_NOTES,
  'Coronado en 1381, entró en Nápoles el 16 de julio; la resistencia de Juana I y Luis de Anjou impide interpretar ese año como doce meses de control exclusivo.':'Crowned in 1381, he entered Naples on 16 July. Resistance by Joanna I and Louis of Anjou means that the year cannot be treated as twelve months of exclusive control.',
  'Coronación el 31 de diciembre de 1385; atentado en Buda el 7 de febrero de 1386. El intervalo anual no acredita dos años completos de reinado.':'Coronation on 31 December 1385; assassination attempt in Buda on 7 February 1386. The annual interval does not represent two complete years of rule.',
  'Rey croata-húngaro desde su coronación de 1385, con oposición de los partidarios de María.':'King of Croatia and Hungary from his coronation in 1385, opposed by Mary’s supporters.',
  'Gobernó Croacia y Dalmacia como delegado de Luis I, no como soberano independiente.':'He governed Croatia and Dalmatia as Louis I’s delegate, rather than as an independent sovereign.',
  'Título nominal tras Jacques de Baux. La Compañía Navarra ejercía el poder local; no se colorea Acaya como dominio efectivo de Carlos.':'A nominal title after James of Baux. The Navarrese Company exercised local power; Achaea is not filled as territory under Charles’s effective rule.',
  'Título jerosolimitano asociado a la titulatura napolitana; sin posesión de Jerusalén.':'The title to Jerusalem accompanied the Neapolitan royal style; it did not confer possession of Jerusalem.',
  'Autoridad militar sobre Arezzo desde 1380, terminada por la conquista y adquisición florentina en 1384; no anexa toda Toscana a Nápoles.':'Military authority over Arezzo from 1380 ended with its conquest and acquisition by Florence in 1384. This did not annex all Tuscany to Naples.',
  'Gobierno delegado de Croacia y Dalmacia; Zara fue su residencia ducal. No fue rey durante esta etapa.':'Delegated government of Croatia and Dalmatia; Zadar was his ducal residence. He was not king during this period.',
  'Título nominal tras la muerte de Jacques de Baux; el gobierno efectivo permaneció en manos de la Compañía Navarra.':'A nominal title after the death of James of Baux; effective government remained in the hands of the Navarrese Company.',
  'Título de la monarquía napolitana, sin dominio efectivo en Tierra Santa.':'A title of the Neapolitan monarchy, without effective rule in the Holy Land.',
  'Autoridad militar y gobierno de su vicario; la ciudad pasó a Florencia en noviembre de 1384.':'Military authority and government by his vicar; the city passed to Florence in November 1384.',
  'Nápoles comienza en 1381 por coronación y conquista; 1382 es la muerte de Juana I. Corfú y Butrinto se consultan como dominios napolitanos desde 1382. Acaya y Jerusalén son títulos nominales. Ragusa conservó sus instituciones y se opuso a Carlos: la dependencia de la Corona húngara no acredita un tributo personal a este rey. No se trasladan a Carlos los vasallos de Luis I sin evidencia propia.':'Rule in Naples begins in 1381 with coronation and conquest; 1382 is the year of Joanna I’s death. Corfu and Butrint appear as Neapolitan domains from 1382. Achaea and Jerusalem are nominal titles. Ragusa retained its institutions and opposed Charles: dependence on the Hungarian crown does not establish personal tribute to this king. Louis I’s vassals are not transferred to Charles without specific evidence.',
  'Reinos de la Corona húngara y, antes de la separación oriental, su voivodato de Transilvania. Cada título conserva su identidad; un príncipe transilvano independiente o un tributario otomano no se integra por compartir soberano o vecindad.':'The kingdoms of the Hungarian crown and, before its eastern separation, the voivodeship of Transylvania. Each title retains its identity; an independent Transylvanian prince or an Ottoman tributary is not included merely because of a shared ruler or proximity.',
  'MedLands da 1371.':'MedLands gives 1371.',
  'Coronación papal, entrada del 16 de julio de 1381 y nueva coronación napolitana del 25 de noviembre de 1381.':'Papal coronation, entry on 16 July 1381 and second coronation in Naples on 25 November 1381.',
  'Últimos párrafos: coronación húngara de 1385 y atentado de 1386.':'Final paragraphs: Hungarian coronation in 1385 and assassination attempt in 1386.',
  'Biografía: coronación de 1385 como rey croata-húngaro.':'Biography: coronation as king of Croatia and Hungary in 1385.',
  'Gobierno de Croacia y Dalmacia, 1369–1376.':'Government of Croatia and Dalmatia, 1369–1376.',
  'Investidura por Luis I, residencia en Zara y partida de mayo de 1376.':'Investiture by Louis I, residence in Zadar and departure in May 1376.',
  'Capítulo sobre la Compañía Navarra: representación nominal de Carlos y gobierno local de los capitanes.':'Chapter on the Navarrese Company: nominal representation of Charles and local government by the captains.',
  'Lista de príncipes de Acaya: Jacques de Baux 1381–1383 y Carlos 1381–1386; solapamiento de reclamaciones.':'List of princes of Achaea: James of Baux, 1381–1383, and Charles, 1381–1386; overlapping claims.',
  '«Leggende, imprese, notizie», pp. 15–16, titulatura monetaria de Carlos III.':'“Leggende, imprese, notizie”, pp. 15–16: Charles III’s royal style on his coins.',
  'Entrega a Carlos en 1380; toma de posesión florentina del 17 de noviembre de 1384.':'Submission to Charles in 1380; Florence took possession on 17 November 1384.',
  'Entrada «MÁRIA of Hungary (1371-Buda 1395)»':'Entry “MÁRIA of Hungary (1371-Buda 1395)”',
  ...runtime.timelineNotes,
  ...V605_EVIDENCE_TEXT,
  ...ALIGNED_NOTES,
  ...REVIEWED_ENTITY_LABELS,
  ...ENTITY_LABELS_607,
  ...LABELS_610,
  ...NOTES_644,
};

// These are labels attached to a precise authority record, rather than new
// historical assertions. Fail closed if editorial prose has no translation.
export function translatedProfileText(text, names = ENGLISH_NAMES, claim) {
  if (!text) return text;
  if (PROFILE_NOTES[text]) return PROFILE_NOTES[text];
  // 6.0.21: hand translations of frequent evidence notes and locators.
  if (CLAIM_TEXTS_621[text]) return CLAIM_TEXTS_621[text];
  if(/^\d{3,4}(?:[–-]\d{2,4})? \([A-Z][A-Z0-9 .-]*\)$/.test(text))return text;
  if(/^Vol\. \d+ \(\d{4}\)\. «.+»$/.test(text))return text;
  if(/^NDB \d+ \(\d{4}\): «.+»$/.test(text))return text;
  const fixed={'Cabecera biográfica':'Biographical heading','Biografía, párrafo 1':'Biography, paragraph 1','Historia → Fechas de reinado':'History → Reign dates','Filiación paterna confirmada en la fuente.':'Paternal relationship confirmed by the source.','Filiación materna confirmada en la fuente.':'Maternal relationship confirmed by the source.','Fuente citada en la explicación de la sucesión':'Source cited in the succession explanation','Sucesión contrastada con la fuente.':'Succession checked against the source.'};
  if(fixed[text])return fixed[text];
  const biographicalHeading=text.match(/^Cabecera biográfica y acceso al poder: (.+); el mandato no determina sus fronteras\.$/);
  if(biographicalHeading)return `Biographical heading and accession to power: ${biographicalHeading[1]}; the office does not determine its borders.`;
  const headingAndParagraph=text.match(/^Cabecera: gobernante (.+); párrafo sobre el retorno a la rama principal$/);
  if(headingAndParagraph)return `Heading: ruler ${headingAndParagraph[1]}; paragraph on the return to the main branch`;
  const marriage=text.match(/^Historia → matrimonio de (\d+)$/);if(marriage)return `History → Marriage in ${marriage[1]}`;
  const office=text.match(/^La ficha de autoridad fecha este cargo en (.+)\.$/);if(office)return `The authority record dates this office to ${office[1]}.`;
  if(text==='Conde de Condado de Barcelona, 1516–1556, contrastado con la fuente.')return 'Count of Barcelona, 1516–1556, checked against the source.';
  if(text==='Córdoba 1482 – Lisboa 1517; hija de los Reyes Católicos; casada con Manuel I de Portugal.')return 'Córdoba 1482 – Lisbon 1517; daughter of the Catholic Monarchs; married to Manuel I of Portugal.';
  if(text==='Entrada Abel: año de muerte 1252. Se usa el texto biográfico, no se equipara su título a propiedad exclusiva de todas las tierras.')return 'Abel entry: year of death 1252. The biographical text is used; his title is not treated as exclusive ownership of all the lands.';
  const medlandsEstimate=text.match(/^MedLands estima (.+); se conserva como fecha aproximada\.$/);
  if(medlandsEstimate)return `MedLands estimates ${medlandsEstimate[1]}; it is retained as an approximate date.`;
  const territorialEntry=text.match(/^Entrada (.+): reinado (.+)\. Se usa el texto biográfico, no se equipara su título a propiedad exclusiva de todas las tierras\.$/);
  if(territorialEntry)return `${territorialEntry[1]} entry: reign ${territorialEntry[2]}. The biographical text is used; the title is not treated as exclusive ownership of all the lands.`;
  const quotedEntry=text.match(/^Entrada («.+»)$/);
  if(quotedEntry)return `Entry ${quotedEntry[1]}`;
  if(text==='Último almojarife y sucesor de Said, conquistado en 1287; extremo de 1282 según la cronología insular.')return 'Last almojarife and successor of Said, conquered in 1287; the island chronology gives an outer limit of 1282.';
  if(text==='Valí de las Baleares, con gobierno delegado insular. La derrota no le concede los emiratos independientes de resistencia posteriores. El ámbito del gobernador sigue insular durante los cambios de superior; los cortes de cada califa se expresan a escala anual.')return 'Governor of the Balearic Islands, with delegated island government. Defeat does not give him the later independent resistance emirates. The governor’s scope remains insular through changes of overlord; each caliph’s dates are expressed at annual resolution.';
  if(text==='Gobierno de Abu Yahya desde 1208 y caída de Palma en 1229.')return 'Abu Yahya’s government from 1208 and the fall of Palma in 1229.';
  if(text==='Sucesión califal de 1199–1232; los cortes de cambio de superior se expresan a escala anual.')return 'Caliphal succession, 1199–1232; changes of overlord are expressed at annual resolution.';
  const correctedYear=text.match(/^El DBI y la ficha GND dan (\d{3,4}); se corrige el año\.$/);
  if(correctedYear)return `The DBI and GND authority record give ${correctedYear[1]}; the year is corrected.`;
  const medlandsCorrectedYear=text.match(/^MedLands y la ficha GND dan (\d{3,4}); se corrige el año\.$/);
  if(medlandsCorrectedYear)return `MedLands and the GND authority record give ${medlandsCorrectedYear[1]}; the year is corrected.`;
  const correctedBirth=text.match(/^El DBI y la ficha GND fechan el nacimiento el (.+); se corrige el año\.$/);
  if(correctedBirth)return `The DBI and GND authority record date the birth to ${correctedBirth[1]}; the year is corrected.`;
  const ndbBirth=text.match(/^La NDB fecha el nacimiento el (.+)\.$/);
  if(ndbBirth)return `The NDB dates the birth to ${ndbBirth[1]}.`;
  const priorAtlasYear=text.match(/^(\d{3,4}) \(valor anterior del Atlas, sin fuente específica localizada\)$/);
  if(priorAtlasYear)return `${priorAtlasYear[1]} (previous Atlas value, without a located specific source)`;
  if(text==='Sucesión de Mariano de 1218–1232, asesinato de Barisone en 1236 y elección de Adelasia; fin de la jurisdicción judicial en 1259.')return 'Mariano’s succession, 1218–1232; Barisone’s murder in 1236 and Adelasia’s election; end of the giudicato’s jurisdiction in 1259.';
  if(text==='Cargo electivo de la República, no patrimonio territorial personal.')return 'Elective office of the Republic, not a personal territorial patrimony.';
  if(text==='Juan sucedió a su hermano Carlos, sin que el condado se reuniera por ello con los territorios de Carlos el Temerario.')return 'John succeeded his brother Charles, without thereby joining the county to the territories of Charles the Bold.';
  if(text==='La revisión regional conserva las dotes y ámbitos personales separados durante el reparto fraterno.')return 'The regional review keeps dowries and personal scopes separate during the brothers’ partition.';
  if(text==='Dominios insulares y continentales reunidos bajo un mismo gobernante. El condado palatino y el despotado conservan títulos y superficies fechadas propios.')return 'Island and mainland domains united under one ruler. The county palatine and the despotate retain their own titles and dated areas.';
  if(text==='Tabla de ramas y gobiernos ernestinos, pp. 18–19: Weimar, Coburgo, Eisenach y Gotha; gobierno compartido y particiones.')return 'Table of Ernestine branches and governments, pp. 18–19: Weimar, Coburg, Eisenach and Gotha; shared government and partitions.';
  const electionAndDeath=text.match(/^Elección de (\d{3,4}) y muerte en (\d{3,4})$/);
  if(electionAndDeath)return `Election in ${electionAndDeath[1]} and death in ${electionAndDeath[2]}`;
  const maleLineEnded=text.match(/^Su muerte en (\d{3,4}) extinguió la línea masculina tirolesa\.$/);
  if(maleLineEnded)return `His death in ${maleLineEnded[1]} ended the Tyrolean male line.`;
  const checked=text.match(/^(.+) de (.+), (\d+–\d+), contrastado con la fuente\.$/);
  if(checked&&PROFILE_LABELS[checked[1]]&&PROFILE_LABELS[checked[2]])return `${PROFILE_LABELS[checked[1]]} of ${PROFILE_LABELS[checked[2]]}, ${checked[3]}, checked against the source.`;
  if(text==='Datos biográficos: «Königin v. Kastilien u. León v. 1474-1504 u. v. 1479-1504 als Gattin Ferdinands II. auch Königin v. Aragón, auch genannt Isabella die Katholische»')return 'Biographical data: Queen of Castile and León, 1474–1504, and Queen of Aragon as Ferdinand II’s consort, 1479–1504; also called Isabella the Catholic.';
  if(text==='Datos biográficos: «Röm.-dt. Kaiser 1508-1519»')return 'Biographical data: Holy Roman Emperor, 1508–1519.';
  if(/^Datos biográficos: «.+»$/.test(text))return text.replace(/^Datos biográficos:/,'Biographical data:');
  const gndShortDate=text.match(/^(\d{1,2}) jul\. (\d{4}) \(GND\)$/);
  if(gndShortDate)return `${gndShortDate[1]} July ${gndShortDate[2]} (GND)`;
  const vital=text.match(/^La ficha de autoridad registra el (nacimiento|fallecimiento) en (.+)\.$/);
  if(vital)return `The authority record gives the ${vital[1]==='nacimiento'?'birth':'death'} as ${vital[2]}.`;
  const relation=text.match(/^La ficha de autoridad enlaza a .+ \(GND ([0-9X]+)\) como (cónyuge|padre|madre)\.$/);
  if(relation)return `The authority record identifies ${names[claim?.value] || 'the linked person'} (GND ${relation[1]}) as ${relation[2]==='cónyuge'?'spouse':relation[2]==='padre'?'father':'mother'}.`;
  if(text.startsWith('Datos vitales: fecha de nacimiento'))return text.replace('Datos vitales: fecha de nacimiento','Vital data: birth date');
  if(text==='Datos vitales: fecha de fallecimiento')return 'Vital data: death date';
  const locator=text.match(/^Relaciones con personas: (cónyuge|padre|madre) → GND ([0-9X]+)$/);
  if(locator)return `Relationships: ${locator[1]==='cónyuge'?'spouse':locator[1]==='padre'?'father':'mother'} → GND ${locator[2]}`;
  if(claim)return `Source passage supporting the recorded ${PROFILE_LABELS[claim.field]?.toLowerCase()||'claim'}.`;
  throw new Error(`Missing complete-profile translation: ${text}`);
}
