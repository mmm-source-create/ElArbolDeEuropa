// 7.5.2 · The Colleoni of Bergamo and the Martinengo of Brescia, joined by the marriages of Bartolomeo’s daughters.
const DBI = 'https://www.treccani.it/enciclopedia/bartolomeo-colleoni_(Dizionario-Biografico)';
const BRITANNICA = 'https://www.britannica.com/biography/Bartolomeo-Colleoni-Italian-condottiere';
const ASBG = 'https://asbergamo.cultura.gov.it/fileadmin/risorse/Inventari/Carte_Martinengo_Colleoni_Inventario_1457_-_1807.pdf';
const COVINI = 'https://air.unimi.it/retrieve/95a3aa8d-1947-4f23-9bb3-e390013211fd/CogliaMedeaMostraPannelliCoviniV01.MNC%281%29.pdf';
const CHAPEL = 'https://lombardiabeniculturali.it/architetture/schede-complete/BG020-00517';

export const COLLEONI_ASBG = ASBG;

export const COLLEONI_HISTORY = {
  resumen: 'Familia noble de Bérgamo que alcanzó fama con el condotiero Bartolomeo Colleoni, capitán general vitalicio de Venecia. Sin hijos varones, su nombre pasó a la rama de los Martinengo Colleoni.',
  origen: 'La familia está documentada desde comienzos del siglo XII en el ámbito de Bérgamo. Sus posesiones y redes locales dieron a Bartolomeo una base de recursos y de reclutamiento. En 1404 los Colleoni se adueñaron del castillo de Trezzo, sobre el Adda, un éxito pasajero que no resistió la recuperación de los Visconti.',
  trayectoria: 'Bartolomeo hizo fortuna como condotiero en las guerras entre Milán y Venecia y sirvió en distintos momentos a ambas potencias. En 1454 Venecia lo nombró capitán general vitalicio. En 1456 adquirió la fortaleza de Malpaga, centro de su poder en la llanura bergamasca. Hacia 1439 se había casado con Tisbe Martinengo; sus hijas Isotta, Caterina y Orsina se casaron con tres Martinengo, y Medea, la predilecta, murió en 1470 con catorce años.',
  legado: 'Como no tuvo hijos varones, Bartolomeo impuso a los hijos de Orsina y Gherardo Martinengo que llevaran también el apellido Colleoni: de ahí la rama de los Martinengo Colleoni, cuyo archivo conserva el Archivio di Stato di Bergamo. La capilla Colleoni de Bérgamo, de Giovanni Antonio Amadeo, guarda los sepulcros de Bartolomeo y de Medea, y la estatua ecuestre de Verrocchio recuerda en Venecia al capitán general.',
  territorios: ['Comuna de Bergamo', 'Venecia'],
  protagonistas: ['BARTCOLLEONI', 'TISBEMARTINENGO', 'MEDEACOLLEONI', 'ORSINACOLLEONI', 'GHERARDOMARTINENGO'],
  fuentes: [DBI, BRITANNICA, ASBG, COVINI, CHAPEL],
};

export const COLLEONI_HISTORY_EN = {
  key: 'Colleoni', es: 'colleoni', en: 'colleoni', name: 'Colleoni',
  summary: 'A noble family of Bergamo made famous by the condottiere Bartolomeo Colleoni, captain general of Venice for life. Since he had no sons, his name passed to the Martinengo Colleoni branch.',
  origin: 'The family is documented around Bergamo from the early twelfth century. Its estates and local networks gave Bartolomeo a base of resources and recruits. In 1404 the Colleoni seized the castle of Trezzo, on the Adda, a short-lived success that did not survive the Visconti recovery.',
  history: 'Bartolomeo made his fortune as a condottiere in the wars between Milan and Venice and served each power at different times. In 1454 Venice appointed him captain general for life. In 1456 he acquired the fortress of Malpaga, the centre of his power in the Bergamo plain. Around 1439 he had married Tisbe Martinengo; their daughters Isotta, Caterina and Orsina married three Martinengo, and Medea, his favourite, died in 1470 at the age of fourteen.',
  legacy: 'Having no sons, Bartolomeo required the children of Orsina and Gherardo Martinengo to bear the Colleoni name as well: hence the Martinengo Colleoni branch, whose archive is kept by the Archivio di Stato di Bergamo. The Colleoni Chapel in Bergamo, by Giovanni Antonio Amadeo, holds the tombs of Bartolomeo and Medea, and Verrocchio’s equestrian statue commemorates the captain general in Venice.',
};

export const MARTINENGO_HISTORY = {
  resumen: 'Familia noble de Brescia, ramificada en numerosas líneas. Tres de ellas nacieron de los matrimonios con las hijas de Bartolomeo Colleoni.',
  origen: 'Los Martinengo eran una familia noble de Brescia, ciudad del dominio veneciano, que se dividió en numerosas ramas.',
  trayectoria: 'Hacia 1439 Tisbe Martinengo se casó con el condotiero Bartolomeo Colleoni. Sus hijas Isotta, Caterina y Orsina se casaron después con Giacomo, Gaspare y Gherardo Martinengo.',
  legado: 'De esos tres matrimonios proceden, según el inventario del Archivio di Stato di Bergamo, las ramas de los Martinengo della Motella, dalle Palle y Colleoni. Los hijos de Gherardo y Orsina añadieron el apellido Colleoni por voluntad de su abuelo.',
  territorios: ['Brescia', 'Venecia'],
  protagonistas: ['TISBEMARTINENGO', 'GIACOMOMARTINENGO', 'GASPAREMARTINENGO', 'GHERARDOMARTINENGO'],
  fuentes: [ASBG],
};

export const MARTINENGO_HISTORY_EN = {
  key: 'Martinengo', es: 'martinengo', en: 'martinengo', name: 'Martinengo',
  summary: 'A noble family of Brescia, divided into many lines. Three of them arose from marriages with the daughters of Bartolomeo Colleoni.',
  origin: 'The Martinengo were a noble family of Brescia, a city under Venetian rule, that divided into many branches.',
  history: 'Around 1439 Tisbe Martinengo married the condottiere Bartolomeo Colleoni. Their daughters Isotta, Caterina and Orsina later married Giacomo, Gaspare and Gherardo Martinengo.',
  legacy: 'According to the inventory of the Archivio di Stato di Bergamo, the Martinengo della Motella, dalle Palle and Colleoni branches descend from those three marriages. The children of Gherardo and Orsina added the Colleoni name at their grandfather’s wish.',
};

const CONNECTION_EN = {
  'colleoni-martinengo': {etiqueta: 'Marriage alliance', periodo: 'Fifteenth century', texto: 'Bartolomeo Colleoni married Tisbe Martinengo around 1439, and his daughters Isotta, Caterina and Orsina married Giacomo, Gaspare and Gherardo Martinengo. Having no sons, the condottiere required Orsina’s children to bear the Colleoni name: hence the Martinengo Colleoni branch.'},
};
COLLEONI_HISTORY_EN.connections = CONNECTION_EN;
COLLEONI_HISTORY_EN.houses = {Martinengo: MARTINENGO_HISTORY_EN.summary};
MARTINENGO_HISTORY_EN.connections = CONNECTION_EN;
MARTINENGO_HISTORY_EN.houses = {Colleoni: COLLEONI_HISTORY_EN.summary};
