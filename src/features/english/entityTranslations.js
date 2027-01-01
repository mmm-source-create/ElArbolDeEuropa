import {SAMBORIDE_HISTORY_EN} from '../../content/dinastias/samborides.js';
import {TORE_HISTORY_EN} from '../../content/dinastias/tore.js';
import {KAZAKH_KHANATE_EN} from '../../content/territorios/kanatoKazajo.js';
import SILESIAN_DUCHIES from '../../data/silesianDuchies.json' with {type:'json'};
import {HOUSES_830_EN} from '../../content/dinastias/houses830.js';
import {HOUSES_V13_EN} from '../../content/dinastias/housesV13.js';
import {HOUSES_860_EN} from '../../content/dinastias/houses860.js';
import {CASAS_BREVES_EN} from '../../content/dinastias/casasBreves.js';
import {COLLEONI_HISTORY_EN, MARTINENGO_HISTORY_EN} from '../../content/dinastias/colleoni.js';
import {ALDOBRANDINI_HISTORY_EN} from '../../content/dinastias/aldobrandini.js';
import {AVIGNON_642_EN} from '../../content/territorios/avignon642.js';
import {COSSA_642_EN} from '../../content/dinastias/cossa642.js';
import {HOUSES_6311_EN} from '../../content/dinastias/houses6311.js';
import {HOUSES_645_EN} from '../../content/dinastias/houses645.js';
import {HOUSES_646_EN} from '../../content/dinastias/houses646.js';
import {HOUSES_653_EN} from '../../content/dinastias/houses653.js';
import {HOUSES_655_EN} from './vocabulary655.js';
import {VENETIAN_FAMILIES_641} from './venetianFamilies641.js';
import {ENGLISH_SLUGS_6311} from '../../data/englishSlugs6311.js';
import {GALICIA_VOLHYNIA_EN_6311} from '../../content/territorios/galicia6311.js';
import {BONAPARTE_HISTORY_EN} from '../../content/dinastias/bonaparte622.js';
import {POLISH_HOUSES} from './polishHouseTranslations.js';
import {ROSES_HOUSES} from './rosesHouseTranslations.js';
import {NEXT_HOUSES} from './nextHouseTranslations.js';
import {REVIEWED_HOUSES} from './reviewedHouseTranslations.js';
import {V6_DYNASTIES,V6_TERRITORIES} from './v6/index.js';
import {ENGLISH_SLUGS_618} from '../../data/englishSlugs618.js';
import {reviewDynastyName,reviewTerritoryName} from './entityNameReview607.js';
import {TERRITORIES_680} from '../../evidence/governments680.js';
import {TERRITORIES_690} from '../../evidence/governments690.js';
import {TERRITORIES_701} from '../../evidence/governments701.js';
import {slugPublico} from '../../domain/people/personLabels.js';
export const ENGLISH_DYNASTIES=([SAMBORIDE_HISTORY_EN,TORE_HISTORY_EN,...HOUSES_V13_EN,...HOUSES_860_EN,...HOUSES_830_EN,COLLEONI_HISTORY_EN,MARTINENGO_HISTORY_EN,ALDOBRANDINI_HISTORY_EN,COSSA_642_EN,...HOUSES_6311_EN,...HOUSES_645_EN,...HOUSES_646_EN,...HOUSES_653_EN,...HOUSES_655_EN,...VENETIAN_FAMILIES_641,BONAPARTE_HISTORY_EN,{es:'calderon',en:'calderon',key:'Calderón',name:'Calderón',summary:'The family of Rodrigo Calderón, count of Oliva and marquis of Siete Iglesias, at Philip III’s court.',origin:'Rodrigo Calderón was born at Antwerp in 1576 into a family connected to military service in the Spanish monarchy.',history:'Service to the Duke of Lerma brought offices, titles and a central position in his courtly network. His patron’s fall led to his arrest in 1619.',legacy:'His execution in 1621 entered the literature of royal favour and the fall of the powerful. This profile covers Rodrigo’s documented branch; other families sharing the name require their own documented connections.',houses:{}},{es:'lippe',en:'lippe',key:'Lippe',name:'Lippe',summary:'The house of the lords, counts and, from 1789, princes of Lippe, with its residence at Detmold, and its younger line of Schaumburg-Lippe at Bückeburg.',origin:'The lords of Lippe ruled a small Westphalian territory between the Teutoburg Forest and the Weser; the county of Schaumburg-Lippe was formed from the partition of the Schaumburg inheritance after 1640.',history:'Lippe was raised to a principality of the Empire in 1789. In the Napoleonic years the regent Pauline and George William of Schaumburg-Lippe joined the Confederation of the Rhine in 1807 and so kept both states alive.',legacy:'Both principalities survived as members of the German Confederation and of the German Empire. This profile covers the members documented in the tree.',houses:{}},{es:'berlichingen',en:'berlichingen',key:'Berlichingen',name:'Berlichingen',summary:'A Franconian knightly family known for Götz von Berlichingen and its estates at Jagsthausen and Hornberg.',origin:'The family belonged to the Franconian knightly nobility and held estates in the Jagst and Kocher valleys.',history:'Götz served several princes and took part in noble feuds and the Peasants’ War of 1525. His conflicts reveal tensions between knights, towns and territorial principalities.',legacy:'His autobiography and Goethe’s play spread the family name. Different branches followed their own paths within the German nobility.',houses:{}},...POLISH_HOUSES,...ROSES_HOUSES,...NEXT_HOUSES,...REVIEWED_HOUSES,{es:'anjou-hungria',en:'anjou-hungary',key:'Anjou-Hungría',name:'Anjou-Hungary',
 summary:'A Capetian branch from Naples that ruled Hungary and Croatia and temporarily joined those crowns to Poland.',
 origin:'Charles Martel, son of Charles II of Naples and Mary of Hungary, founded the branch that claimed the Árpád inheritance. His son Charles Robert consolidated the Hungarian monarchy against the magnates. The Neapolitan and Hungarian branches ruled separate kingdoms.',
 history:'Louis I succeeded Charles Robert in 1342 and inherited the Polish crown in 1370. His kingdoms retained their own laws and institutions. His campaigns in Italy and the Balkans extended his influence through conquests, temporary occupations and agreements of vassalage with varying duration and reach.',
 legacy:'After Louis died in 1382, Mary continued in Hungary and Jadwiga was crowned in Poland in 1384. Their marriages to Sigismund of Luxembourg and Władysław Jagiełło led to different successions. Connections through women continued even when the name of the ruling house changed.',
 blazon:'Per pale: barry of eight gules and argent; azure, semy of fleurs-de-lis or, a label gules.',
 armsNote:'Charles Robert’s arms combine Hungary and Anjou. His successors used other combinations.',
 houses:{
  Anjou:'The Capetian house of Anjou, founded by Charles I, Louis IX’s brother, ruled in the Mediterranean and gave rise to the Hungarian, Taranto and Durazzo branches.',
  'Kotromanić':'The house of the Bosnian banate and kingdom, linked to Serbia, Croatia and the Hungarian monarchy.',
  'Jagellón':'Grand dukes of Lithuania who also ruled Poland after the union of 1386 and later held the crowns of Bohemia and Hungary.',
  'Luxemburgo':'A comital house from the Moselle whose rulers held the imperial, Bohemian and Hungarian crowns. Its male line ended with Sigismund in 1437.',
  Piast:'Poland’s first ruling dynasty, from Mieszko I of Poland to Casimir III the Great. Its branches continued to govern duchies in Silesia and Masovia for centuries.',
 },
 armsAuthor:'Carlodangio; elements by Sodacan',
 connections:{
  'anjou-hungria-capeta':{etiqueta:'Cadet branch',periodo:'Thirteenth–fourteenth centuries',texto:'Charles Martel, son of Charles II of Naples, headed the branch from which Charles Robert of Hungary descended.'},
  'kotromanic-anjou-hungria':{etiqueta:'Marriage alliance',periodo:'1353',texto:'Elizabeth of Bosnia, daughter of Stephen II, married Louis I in 1353. Their daughters Mary and Jadwiga inherited the Hungarian and Polish crowns respectively.'},
  'piast-anjou-hungria':{etiqueta:'Marriage alliance',periodo:'Fourteenth century',texto:'Elizabeth of Poland, daughter of Władysław I, married Charles Robert of Hungary. Their son Louis succeeded his maternal uncle Casimir III on the Polish throne in 1370.'},
  'anjou-hungria-jagellon':{etiqueta:'Marriage alliance',periodo:'1386',texto:'Jadwiga, Louis I’s daughter and queen of Poland from 1384, married Jogaila in 1386. His baptism and coronation as Władysław II began the dynastic union of Poland and Lithuania.'},
  'anjou-hungria-luxemburgo':{etiqueta:'Marriage alliance',periodo:'1385',texto:'Mary, Queen of Hungary, married Sigismund of Luxembourg in 1385. After Mary’s imprisonment and her mother’s murder, Sigismund secured her release and was crowned king in 1387.'},
 },
},...V6_DYNASTIES]).filter((entry,index,items)=>items.findIndex(other=>other.es===entry.es)===index).map(reviewDynastyName).map(e=>ENGLISH_SLUGS_618.dynasties[e.es]?{...e,en:ENGLISH_SLUGS_618.dynasties[e.es].en}:e)
 .map(e=>CASAS_BREVES_EN[e.key]?{...e,...CASAS_BREVES_EN[e.key]}:e);
export const ENGLISH_TERRITORIES=([{...KAZAKH_KHANATE_EN,translatedSource:{resumen:KAZAKH_KHANATE_EN.summary}},...SILESIAN_DUCHIES.map(d=>({key:d.name,es:slugPublico(d.name),en:slugPublico(d.en),name:d.en,summary:d.noteEn,people:{},notes:{[d.note]:d.noteEn},translatedSource:{resumen:d.noteEn}})),{es:'alba-de-tormes',en:'alba-de-tormes',key:'Alba de Tormes',name:'Alba de Tormes',summary:'Alba de Tormes, near Salamanca, gives its name to the duchy of Alba: a county from 1439 and a duchy from 1472.',people:{},notes:{},translatedSource:{}},{es:'normandia',en:'normandy',key:'Normandía',name:'Normandy',
 summary:'The recorded Norman governments connect Geoffrey of Anjou with Henry II, Richard I and John of England. This is a selection of the Atlas’s records, rather than a complete list of all Norman dukes. The annual intervals distinguish the Angevin duchy from the French conquest of 1204.',
 people:{
 GODOFREDO5ANJ:'Count of Anjou and Maine from 1129; the previous year he had married Matilda, daughter of Henry I of England. While she contested the English crown against Stephen of Blois, he conquered Normandy in 1144. His broom emblem, planta genista, gave its name to his son Henry II’s Plantagenet dynasty.',
 MATILDEEMPERATRIZ:'The daughter of Henry I of England married Emperor Henry V and, after being widowed, Geoffrey of Anjou. Named heir by her father, she fought Stephen of Blois during the English civil war known as the Anarchy without being crowned, and secured her son Henry II’s succession in 1154.',
 JUANSINTIERRA:'King of England whose reign saw the loss of much of the Plantagenets’ continental dominions and the crisis that led to Magna Carta in 1215.',
 },
 notes:{
 'Conquistó Normandía en nombre de su esposa durante la guerra civil inglesa y la cedió a su hijo Enrique en 1150.':'He conquered Normandy on his wife’s behalf during the English civil war and transferred it to his son Henry in 1150.',
 'Dominio angevino anterior a la conquista francesa de 1204; el corte representa años completos.':'Angevin dominion before the French conquest of 1204; the cut-off represents full years.',
 },
},...V6_TERRITORIES,
 // 6.8.0: the kingdoms of 1801–1815.
 ...Object.entries(TERRITORIES_680).map(([key,t])=>({es:slugPublico(key),en:t.slug,key,name:t.en,summary:t.notaEn,people:{},notes:{}})),
 ...Object.entries(TERRITORIES_690).map(([key,t])=>({es:slugPublico(key),en:t.slug,key,name:t.en,summary:t.notaEn,people:{},notes:{}})),...Object.entries(TERRITORIES_701).map(([key,t])=>({es:slugPublico(key),en:t.slug,key,name:t.en,summary:t.notaEn,people:{},notes:{}}))]).map(e=>e.key==='Consulado de Aviñón'?{...e,summary:AVIGNON_642_EN.summary,translatedSource:{...e.translatedSource,resumen:AVIGNON_642_EN.summary}}:e).map(e=>e.key==='Galicia-Volinia'?{...e,...GALICIA_VOLHYNIA_EN_6311,en:ENGLISH_SLUGS_6311.territories[e.es].en,translatedSource:{...e.translatedSource,resumen:GALICIA_VOLHYNIA_EN_6311.summary}}:e).map(reviewTerritoryName).map(e=>ENGLISH_SLUGS_618.territories[e.es]?{...e,en:ENGLISH_SLUGS_618.territories[e.es].en}:e);
