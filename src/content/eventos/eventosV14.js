// V14 · The union of Aragon and Barcelona (1137), with the legend of the Bell of Huesca. Same format as tratados.js.
import {dossier, ref} from './tratados.js';
import {rah} from './fuentesV13.js';

export const EVENTOS_V14 = [
  dossier('union-aragon-barcelona-1137', ['Unión de Aragón y Barcelona', 'Union of Aragon and Barcelona',
    'Ramiro II, un obispo electo convertido en rey, prometió a su hija de un año con el conde de Barcelona y dejó el gobierno. De aquella boda pactada nació la Corona de Aragón.',
    'Ramiro II, a bishop-elect turned king, betrothed his one-year-old daughter to the count of Barcelona and gave up government. The Crown of Aragon grew out of that match.'],
  ['Barbastro, Aragón', 'Barbastro, Aragon'], ['Aragón', 'Condado de Barcelona'],
  {RAMIRO2ARAG: ['Rey de Aragón, entregó a su hija y el gobierno', 'King of Aragon, who gave his daughter and the government'],
    PETRONILAARAG: ['Heredera de Aragón, prometida con un año', 'Heiress of Aragon, betrothed at the age of one'],
    RAMONBERENGUER4BAR: ['Conde de Barcelona, príncipe de Aragón desde 1137', 'Count of Barcelona, prince of Aragon from 1137'],
    INESPOITOUARAG: ['Reina de Aragón, madre de Petronila', 'Queen of Aragon, Petronilla’s mother'],
    ALF2AR: ['Hijo de Petronila, heredó los dos Estados', 'Petronilla’s son, who inherited both states']},
  [rah('Petronila de Aragón', '36725-petronila-de-aragon', 'Capitulaciones del 11 de agosto de 1137, «matrimonio en casa», boda de 1150 en Lérida y cesión a Alfonso II.', 'Marriage agreement of 11 August 1137, the “marriage in the house”, wedding at Lleida in 1150 and cession to Alfonso II.'),
    rah('Ramiro II de Aragón', '37046-ramiro-ii-de-aragon', 'Elección de 1134, nobles desaparecidos desde agosto de 1135, tradición de Huesca, asalto a Uncastillo, boda y retiro.', 'Accession in 1134, nobles missing from August 1135, the Huesca tradition, the attack on Uncastillo, marriage and retirement.'),
    rah('Ramón Berenguer IV', '37064-ramon-berenguer-iv', 'Compromiso de 1137 y título de príncipe de Aragón.', 'Betrothal of 1137 and the title of prince of Aragon.'),
    ref('Gran Enciclopèdia Catalana · Ramir II d’Aragó', 'https://www.enciclopedia.cat/gran-enciclopedia-catalana/ramir-ii-darago', 'Esponsales de Barbastro, traspaso de la soberanía y retiro en San Pedro el Viejo.', 'Betrothal at Barbastro, transfer of sovereignty and retirement to San Pedro el Viejo.')],
  [[1134, [1, 3], 'Un obispo en el trono', 'A bishop on the throne',
    'Alfonso I de Aragón murió sin hijos en septiembre de 1134 y dejó el reino a las órdenes militares de Tierra Santa. Los aragoneses no lo aceptaron. Su hermano Ramiro, monje desde niño y obispo electo de Barbastro, se presentó como rey al día siguiente. Navarra eligió a su propio monarca, García Ramírez, y Alfonso VII de Castilla entró en Zaragoza.',
    'Alfonso I of Aragon died childless in September 1134 and left the kingdom to the military orders of the Holy Land. The Aragonese would not accept it. His brother Ramiro, a monk since childhood and bishop-elect of Barbastro, acted as king the very next day. Navarre chose a king of its own, García Ramírez, and Alfonso VII of Castile entered Zaragoza.'],
  [1135, [1], 'La campana de Huesca', 'The Bell of Huesca',
    'Desde agosto de 1135 varios de los nobles que habían aupado a Ramiro desaparecen de sus documentos. La tradición cuenta que el rey los sorprendió en Huesca y los hizo ejecutar. La leyenda le añadió una campana hecha con sus cabezas. No hay prueba directa de la matanza, pero sí de una revuelta: los rebeldes asaltaron Uncastillo, mataron a cuarenta hombres del rey y quisieron coronar a otro. Ramiro huyó unas semanas a Cataluña y recuperó el control en noviembre.',
    'From August 1135 several of the nobles who had raised Ramiro to the throne vanish from his documents. Tradition says that the king surprised them in Huesca and had them put to death. Legend added a bell made of their heads. There is no direct proof of the killing, but there is of a revolt: the rebels attacked Uncastillo, killed forty of the king’s men and wanted to crown someone else. Ramiro fled to Catalonia for some weeks and was back in control by November.'],
  [1137, [0, 2, 3], 'Una novia de un año', 'A bride one year old',
    'Ramiro se casó con Inés de Poitou para dar un heredero al reino, y Petronila nació el 11 de agosto de 1136. Castilla la quería para su propio heredero. El rey prefirió al conde de Barcelona. El 11 de agosto de 1137 prometió a la niña con Ramón Berenguer IV y le entregó el gobierno. El conde firmó como príncipe de Aragón y nunca se tituló rey. Ramiro conservó ese título y se retiró a San Pedro el Viejo de Huesca, donde vivió veinte años más.',
    'Ramiro married Agnes of Poitou to give the kingdom an heir, and Petronilla was born on 11 August 1136. Castile wanted her for its own heir. The king preferred the count of Barcelona. On 11 August 1137 he betrothed the child to Ramon Berenguer IV and handed him the government. The count styled himself prince of Aragon and never king. Ramiro kept that title and withdrew to San Pedro el Viejo in Huesca, where he lived for another twenty years.'],
  [1162, [0, 2], 'Dos Estados, un heredero', 'Two states, one heir',
    'La boda se celebró en Lérida en 1150, cuando Petronila tenía catorce años. Al morir el conde en 1162, ella cedió sus derechos al hijo de ambos. Alfonso II de Aragón fue el primero en ser a la vez rey de Aragón y conde de Barcelona.',
    'The wedding took place at Lleida in 1150, when Petronilla was fourteen. When the count died in 1162, she ceded her rights to their son. Alfonso II of Aragon was the first to be both king of Aragon and count of Barcelona.']], 'union'),
];
