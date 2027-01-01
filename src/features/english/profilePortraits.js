import {PORTRAITS_V11_EN} from './portraitsV11.js';
import {PORTRAITS_V11B_EN} from './portraitsV11b.js';
import {PORTRAITS_V12_EN} from './portraitsV12.js';
import {PORTRAITS_V13_EN} from './portraitsV13.js';
import {PORTRAITS_V14_EN} from './portraitsV14.js';
import {PORTRAITS_CIEN_EN} from './portraitsCien.js';
import {PORTRAITS_LISTA_EN} from './portraitsLista.js';
import {PORTRAITS_CASAS_EN} from './portraitsCasas.js';
import {PORTRAITS_CAPETIANS_EN} from './portraitsCapetians.js';
import {PORTRAITS_WURTTEMBERG_EN} from './portraitsWurttemberg.js';
import {PORTRAITS_YPSILANTIS_EN} from './portraitsYpsilantis.js';
import {PORTRAITS_PRE_V10_EN} from './portraitsPreV10.js';
import {PORTRAITS_MATEJKO_EN} from './portraitsMatejko.js';
import {PORTRAITS_HABSBURG_POPES_EN} from './portraitsHabsburgPopes.js';
import {PORTRAITS_830_EN} from './portraits830.js';
import {PORTRAITS_852_EN} from './portraits852.js';
import {PORTRAITS_994_EN} from './portraits994.js';
import {PORTRAITS_7100_EN} from './portraits7100.js';
import {PORTRAITS_653_EN} from './portraits653.js';
import {PORTRAITS_655_EN} from './portraits655.js';
import {PORTRAITS_690_EN} from './portraits690.js';
import {PORTRAITS_720_EN} from './portraits720.js';
import {PORTRAITS_7140_EN} from './portraits7140.js';
import {PORTRAITS_7180_EN} from './portraits7180.js';
import {PORTRAITS_741_EN} from './portraits741.js';
import {PORTRAITS_792_EN} from './portraits792.js';
import {PORTRAITS_642_EN} from './portraits642.js';
import {PORTRAITS_641_EN} from './portraits641.js';
import {PORTRAITS_6311_EN} from './portraits6311.js';
import {PORTRAITS_636_EN} from './portraits636.js';
import {PORTRAITS_622_EN} from './portraits622.js';
import {PORTRAITS_605_EN} from './portraits605.js';
import {PORTRAITS_607_EN} from './portraits607.js';
import {PORTRAITS_608_EN} from './portraits608.js';
import {PORTRAITS_609_EN} from './portraits609.js';
import {PORTRAITS_615_EN} from './portraits615.js';
import {PORTRAITS_613_EN} from './portraits613.js';
import {PORTRAITS_604_EN} from './portraits604.js';
import {PORTRAITS_602_EN} from './portraits602.js';
import {PORTRAITS_200_EN} from './portraits200.js';
import {OCTOBER_PORTRAITS_EN} from './octoberPortraits.js';
import {VISCONTI_SFORZA_PORTRAITS} from './viscontiSforzaPortraits.js';
import {THIRD_100_PORTRAITS} from './third100Portraits.js';
import {REVIEWED_NEXT_100_PORTRAITS} from './reviewedNext100Portraits.js';
import {REVIEWED_100_PORTRAITS} from './reviewed100Portraits.js';
import {IBERIAN_PORTRAITS} from './iberianPortraits.js';
import {PORTUGAL_NAVARRE_PORTRAITS} from './portugalPortraits.js';
import runtime from '../../generated/englishVocabularyRuntime.json' with {type:'json'};
// Artwork and licence URLs are inherited unchanged from the original credits.
export const ENGLISH_PROFILE_PORTRAITS = {
 GUSTAV2ADOLFO:{tipo:'Historical portrait',obra:'Gustav II Adolf, King of Sweden',autor:'Attributed to Jacob Hoefnagel',fecha:'1624'},
 LEOP1AUS:{obra:'Leopold I of Habsburg',institucion:'Kulturpool / historical portrait from an Austrian collection'},
 LEONAUST:{obra:'Portrait of Eleanor of Austria, Archduchess of Austria',institucion:'Historical collection reproduced on Wikimedia Commons'},
 LUISDELFIN1661:{obra:'Louis of France, the Grand Dauphin (1661–1711)'},
 ISABARAGINF:{obra:'The Infanta Isabella of Trastámara'},
 ...THIRD_100_PORTRAITS,
 ...REVIEWED_NEXT_100_PORTRAITS,
  ...REVIEWED_100_PORTRAITS,
  ...PORTUGAL_NAVARRE_PORTRAITS,
  ...IBERIAN_PORTRAITS,
  JUANSINTIERRA:{tipo:'Posthumous miniature',obra:'John with Beaulieu Abbey · Historia Anglorum',autor:'Matthew Paris',fecha:'c. 1250–1259',institucion:'British Library · Royal MS 14 C VII, f. 9'},
  FEL6FRA:{tipo:'Posthumous miniature',obra:'Philip VI · Grandes Chroniques de France',autor:'Anonymous illuminator',fecha:'c. 1375–1380',institucion:'Bibliothèque nationale de France · Français 2813'},
  BALDWIN4JER:{tipo:'Posthumous miniature',obra:'Coronation of Baldwin IV · William of Tyre’s History of Outremer',autor:'Anonymous illuminator; text by William of Tyre',fecha:'Fourteenth century',institucion:'Bibliothèque nationale de France · Français 2634, f. 275'},
  BALDASSARECASTIGLIONE:{tipo:'Contemporary portrait',obra:'Portrait of Baldassare Castiglione',autor:'Raphael (Raffaello Sanzio)',fecha:'c. 1514–1515',institucion:'Musée du Louvre · INV 611'},
  JUAN2ARAG:{tipo:'Imaginary portrait',obra:'John II of Aragon',autor:'Manuel Aguirre y Monsalbe',fecha:'1854',institucion:'Provincial Council of Zaragoza · inv. 2040'},
  PEDRO4ARAG:{tipo:'Posthumous portrait',obra:'Peter IV the Ceremonious',autor:'Jaume Mateu',fecha:'1427',institucion:'Museu Nacional d’Art de Catalunya, Barcelona'},
  ENRIQ2CAST:{tipo:'Contemporary representation',obra:'Henry II of Castile · detail from The Virgin of Tobed',autor:'Jaume Serra',fecha:'c. 1360',institucion:'Museo Nacional del Prado, Madrid'},
  LUIS11FRA:{tipo:'Contemporary portrait',obra:'Portrait of Louis XI of France',autor:'Attributed to Jacob de Litemont',fecha:'c. 1469',institucion:'Private collection'},
  PEDRO3AR:{tipo:'Posthumous miniature',obra:'Peter III in Giovanni Villani’s Nuova cronica · MS Chigiano L VIII 296, f. 123r',autor:'Anonymous miniaturist; text by Giovanni Villani',fecha:'Fourteenth century',institucion:'Vatican Apostolic Library'},
  FRAN1FRA:{tipo:'Contemporary portrait',obra:'Francis I',autor:'Jean Clouet',fecha:'c. 1525–1530',institucion:'Musée du Louvre, Paris'},
  CATAMEDICI:{tipo:'Contemporary portrait',obra:'Catherine de’ Medici',autor:'Circle of François Clouet',fecha:'Sixteenth century',institucion:'Wikimedia Commons'},
  MARIAESTUARDO:{tipo:'Historical portrait',obra:'Mary, Queen of Scots',autor:'Unidentified painter',fecha:'Seventeenth century',institucion:'Blairs Museum, Aberdeen'},
  ERASMOROT:{tipo:'Contemporary portrait',obra:'Erasmus',autor:'Hans Holbein the Younger',fecha:'Sixteenth century',institucion:'Wikimedia Commons'},
  LUTERO:{tipo:'Contemporary portrait',obra:'Martin Luther',autor:'Lucas Cranach the Elder',fecha:'1528',institucion:'Veste Coburg / Wikimedia Commons'},
  NICCOLOMACHIAVELLI:{tipo:'Later portrait',obra:'Portrait of Niccolò Machiavelli',autor:'Santi di Tito',fecha:'Sixteenth century',institucion:'Palazzo Vecchio / Wikimedia Commons'},
  CESARBORJA:{tipo:'Historical portrait',obra:'Cesare Borgia, Duke of Valentinois',autor:'Unidentified artist',fecha:'Sixteenth century',institucion:'Wikipedia / Wikimedia'},
  ANABOLENA:{tipo:'Historical portrait',obra:'Portrait of Anne Boleyn',autor:'Unidentified English painter',fecha:'Late sixteenth century'},
  TOMASMORO:{tipo:'Contemporary portrait',obra:'Sir Thomas More',autor:'Hans Holbein the Younger',fecha:'Sixteenth century',institucion:'Google Art Project / Wikimedia'},
  CARLOS3NAP:{tipo:'Posthumous representation',obra:'Charles II of Hungary · Chronica Hungarorum',autor:'Anonymous illustrator of Johannes de Thurocz’s Chronica Hungarorum',fecha:'1488'},
  CARLOS1:{tipo:'Posthumous representation',obra:'Charles I of Hungary · Chronica Hungarorum',autor:'Anonymous illustrator of Johannes de Thurocz’s Chronica Hungarorum',fecha:'1488'},
  JUANA1NAP:{tipo:'Posthumous representation',obra:'Joanna I of Naples · De mulieribus claris',autor:'Robinet Testard',fecha:'1488–1496',institucion:'Bibliothèque nationale de France · Français 599, fol. 93v'},

  ISAB1CAST:{tipo:'Contemporary portrait',obra:'Isabella the Catholic',autor:'Juan de Flandes',fecha:'c. 1500–1504',institucion:'Royal Palace, Madrid'},
  CARLOS5:{tipo:'Contemporary portrait',obra:'Portrait of Charles V',autor:'Attributed to Lambert Sustris; formerly attributed to Titian',fecha:'c. 1548',institucion:'Alte Pinakothek, Munich'},
  LEONARDODAVINCI:{tipo:'Attributed self-portrait',obra:'Presumed self-portrait',autor:'Leonardo da Vinci',fecha:'c. 1512',institucion:'Royal Library, Turin'},
  MARIABORG:{tipo:'Contemporary portrait',obra:'Mary of Burgundy',autor:'Fifteenth-century Netherlandish or South German school; possibly Michael Pacher',fecha:'Late fifteenth century',institucion:'Historical collection reproduced on Wikimedia Commons'},
  MAXIM1:{tipo:'Contemporary portrait',obra:'Portrait of Maximilian I',autor:'Albrecht Dürer',fecha:'1519',institucion:'Kunsthistorisches Museum, Vienna'},
  MATIAS1HUN:{tipo:'Historical portrait',obra:'Portrait of King Matthias',autor:'Unidentified artist',fecha:'Before 1526'},

  LUIS1:{tipo:'Contemporary representation',obra:'Louis I · Chronicon Pictum',autor:'Chronicon Pictum illumination workshop; chronicle by Márk Kálti',fecha:'Fourteenth century, c. 1360',institucion:'National Széchényi Library, Budapest'},
  MARIA1H:{tipo:'Posthumous representation',obra:'Mary of Hungary · Chronica Hungarorum',autor:'Anonymous illustrator of the chronicle by Johannes de Thurocz',fecha:'Fifteenth century, 1488'},
  EDUV1:{tipo:'Posthumous representation',obra:'Jadwiga of Poland',autor:'Marcello Bacciarelli',fecha:'1768–1771',institucion:'Royal Castle, Warsaw'},
  HENRY2ING:{tipo:'Medieval representation',obra:'Henry II in the Topographia Hibernica · Royal MS 13 B VIII',autor:'Anonymous illuminator; text by Gerald of Wales',institucion:'British Library'},
  ELEANORAQUIT:{tipo:'Miniature with a traditional identification',obra:'Eleanor of Aquitaine · miniature reproduced in a modern publication',autor:'Unidentified illuminator; reproduction recorded by Guus Pikkemaat'},
  RICARDO1ING:{tipo:'Posthumous miniature',obra:'Richard I in the Brief Abridgement of the Chronicles of England',autor:'Matthew Paris',fecha:'c. 1255–1259',institucion:'British Library · Cotton MS Claudius D VI'},
  ISABEL1ING:{tipo:'Historical portrait',obra:'The Darnley Portrait of Elizabeth I',autor:'Unidentified painter',fecha:'c. 1575',institucion:'National Portrait Gallery, London'},
  FEL2ESP:{tipo:'Contemporary portrait',obra:'Portrait of Philip II',autor:'Sofonisba Anguissola',fecha:'1565',institucion:'Museo del Prado, Madrid'},
  FERN2ARAG:{tipo:'Contemporary portrait',obra:'Ferdinand the Catholic',autor:'Michel Sittow',fecha:'c. 1500',institucion:'Kunsthistorisches Museum, Vienna'},
  ENRIQ8ING:{tipo:'Historical portrait',obra:'Portrait of Henry VIII',autor:'Hans Holbein the Younger',fecha:'1537',institucion:'Gallerie Nazionali di Arte Antica, Rome'},
  LUIS14FRA:{tipo:'Historical portrait',obra:'Louis XIV in coronation robes',autor:'Hyacinthe Rigaud',fecha:'1701',institucion:'Musée du Louvre, Paris'},
  JUANAARCO:{tipo:'Historical illustration',obra:'Joan of Arc before Orléans · Les vies des femmes célèbres, by Antoine Dufour',autor:'Jean Pichore',fecha:'1504–1506',institucion:'Musée Dobrée, Nantes · MS 17, fol. 76v'},
  LORENZOMEDICI:{tipo:'Later portrait',obra:'Portrait of Lorenzo the Magnificent',autor:'Workshop of Bronzino',fecha:'Sixteenth century',institucion:'Uffizi Gallery, Florence'},
  PETER1RUS:{tipo:'Historical portrait',obra:'Portrait of Peter I',autor:'Attributed to Jean-Marc Nattier',fecha:'1717',institucion:'Hermitage Museum, Saint Petersburg'},
  CATHERINE2RUS:{tipo:'Historical portrait',obra:'Portrait of Catherine II',autor:'After Alexander Roslin',fecha:'1780s',institucion:'Kunsthistorisches Museum, Vienna'},
  FRED2PRUSSIA:{tipo:'Historical portrait',obra:'King Frederick II of Prussia',autor:'Anton Graff',fecha:'1781–1786'},
  SULEIMAN1OSM:{tipo:'Historical portrait',obra:'Sultan Suleiman in profile',autor:'Circle of Titian',fecha:'1530s',institucion:'Kunsthistorisches Museum, Vienna'},
  ...VISCONTI_SFORZA_PORTRAITS,
 ...OCTOBER_PORTRAITS_EN,
 ...PORTRAITS_200_EN,
 ...runtime.portraits,
 ...PORTRAITS_602_EN,
 ...PORTRAITS_604_EN,
 ...PORTRAITS_605_EN,
 ...PORTRAITS_607_EN,
 ...PORTRAITS_608_EN,
 ...PORTRAITS_609_EN,
 ...PORTRAITS_615_EN,
 ...PORTRAITS_613_EN,
 ...PORTRAITS_622_EN,
 ...PORTRAITS_636_EN,
 ...PORTRAITS_6311_EN,
 ...PORTRAITS_641_EN,
 ...PORTRAITS_642_EN,
 ...PORTRAITS_653_EN,
 ...PORTRAITS_655_EN,
 ...PORTRAITS_690_EN,
 ...PORTRAITS_7100_EN,
 ...PORTRAITS_830_EN,
 ...PORTRAITS_720_EN,
 ...PORTRAITS_741_EN,
 ...PORTRAITS_792_EN,
 ...PORTRAITS_7140_EN,
 ...PORTRAITS_7180_EN,
 ...PORTRAITS_852_EN,
 ...PORTRAITS_994_EN,
 ...PORTRAITS_PRE_V10_EN,
 ...PORTRAITS_V11_EN,
 ...PORTRAITS_V11B_EN,
 ...PORTRAITS_V12_EN,
 ...PORTRAITS_V13_EN,
 ...PORTRAITS_V14_EN,
 ...PORTRAITS_CIEN_EN,
 ...PORTRAITS_LISTA_EN,
 ...PORTRAITS_CASAS_EN,
 ...PORTRAITS_CAPETIANS_EN,
 ...PORTRAITS_WURTTEMBERG_EN,
 ...PORTRAITS_YPSILANTIS_EN,
 ...PORTRAITS_MATEJKO_EN,
 ...PORTRAITS_HABSBURG_POPES_EN,
};
