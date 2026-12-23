import {HISTORICAL_EVENTS} from '../../data/historicalEvents.js';
import {eventRouteById} from './rutas.js';

export const source = (titulo,url,localizador,localizadorEn) => ({titulo,url,localizador,localizadorEn});
const philip = source('PARES · Felipe I','https://pares.cultura.gob.es/ParesBusquedas20/catalogo/autoridad/46127',
  'Historia, títulos desde 1482, enlace en Lier y descendencia.', 'History, titles from 1482, marriage in Lier and children.');
const succession = source('Ministerio de Cultura · Juana I de Castilla','https://www.cultura.gob.es/dam/jcr%3Abf3c9279-fdaa-487e-9e84-6b0c7898fe45/folleto-juana-1-de-castilla.pdf#page=2',
  'Sucesión de Juan, Isabel y Miguel. Herencia del 26 de noviembre de 1504.', 'John, Isabella and Miguel in the line of succession. Inheritance on 26 November 1504.');
const john = source('Censo-Guía de Archivos · Juan de Aragón y Castilla','https://censoarchivos.cultura.gob.es/CensoGuia/productordetail.htm?id=47943',
  'Historia, padres de ambos, condición de heredero, boda en Burgos y muerte de la hija.', 'History, both sets of parents, status as heir, wedding in Burgos and death of the daughter.');
const death = source('PARES · Juan de Aragón','https://pares.cultura.gob.es/ParesBusquedas20/catalogo/autoridad/47943',
  'Historia, muerte en Salamanca el 4 de octubre de 1497.', 'History, death in Salamanca on 4 October 1497.');
const spain = source('Château de Versailles · Versailles et l’Espagne','https://www.chateauversailles.fr/decouvrir/histoire/les-grandes-dates/versailles-espagne',
  'Paz de los Pirineos, parentesco, renuncia de María Teresa y dote impagada.', 'Peace of the Pyrenees, kinship, Maria Theresa’s renunciation and unpaid dowry.');
const anjou = source('Château de Versailles · Le duc d’Anjou, roi d’Espagne','https://www.chateauversailles.fr/decouvrir/histoire/grandes-dates/duc-anjou-roi-espagne',
  'Testamento de Carlos II, aceptación del 12 de noviembre y presentación de Felipe V el 16.', 'Charles II’s will, acceptance on 12 November and presentation of Philip V on 16 November.');
const RAH = 'Real Academia de la Historia · Historia Hispánica';
const rahPhilip = source(`${RAH} · Felipe I`,'https://historia-hispanica.rah.es/biografias/15711-felipe-i',
  'Contrato de Malinas del 5 de noviembre de 1495 y encuentro en Lier el 19 de octubre de 1496.', 'Mechelen contract of 5 November 1495 and meeting at Lier on 19 October 1496.');
const rahJoanna = source(`${RAH} · Juana I`,'https://historia-hispanica.rah.es/biografias/24922-juana-i',
  'Embarque en Laredo, escala en Inglaterra y desembarco en Rotterdam el 8 de septiembre de 1496.', 'Departure from Laredo, refuge in England and landing at Rotterdam on 8 September 1496.');
const rahMargaret = source(`${RAH} · Margarita de Austria`,'https://historia-hispanica.rah.es/biografias/28797-margarita-de-austria',
  'Encabezamiento, tratado de Lyon de 1501 y nombramiento del 1 de julio de 1519.', 'Heading, the Treaty of Lyon of 1501 and the appointment of 1 July 1519.');
const rahMariaTheresa = source(`${RAH} · María Teresa de Austria y Borbón`,'https://historia-hispanica.rah.es/biografias/28775-maria-teresa-de-austria-y-borbon',
  'Boda por poderes en Fuenterrabía, encuentro en la isla de los Faisanes, boda en San Juan de Luz y muerte en Versalles.', 'Proxy marriage at Fuenterrabía, meeting on Pheasant Island, wedding at Saint-Jean-de-Luz and death at Versailles.');
const asSource = ({title,url,locator,locatorEn}) => source(title,url,locator,locatorEn);
const dateRecord = id => HISTORICAL_EVENTS.find(r=>r.id===eventRouteById(id).fecha);
const companion = {'lier-1496':'burgos-1497', 'burgos-1497':'lier-1496'};
const alliance = asSource(dateRecord('lier-1496').fuentes[0]);

// Sections and dated phases use the same zero-based source list as the rest of the event catalogue.
export function marriage(id, territorios, references, names, places, summaries, sections, phases) {
  const route=eventRouteById(id), record=dateRecord(id);
  const localize = (locale,k) => ({
    slug:route[locale], nombre:names[k], lugar:places[k], resumen:summaries[k],
    secciones:sections.map(([fuentes,heads,body])=>({fuentes,titulo:heads[k],texto:body[k]})),
  });
  return {id, phases, companion:companion[id], fecha:record.id, tipo:'matrimonio', personas:record.personas, territorios,
    fuentes:[asSource(record.fuentes[0]),...references],es:localize('es',0),en:localize('en',1)};
}

export const MATRIMONIOS = [
  marriage('lier-1496',['Castilla','Aragón','Flandes','Borgoña'],[philip,john,succession,rahPhilip,rahJoanna],
    ['Juana de Castilla y Felipe el Hermoso','Joanna of Castile and Philip the Handsome'],
    ['San Gumaro de Lier, Brabante','St Gummarus, Lier, Brabant'],
    ['En Lier se celebró la primera de dos bodas entre los hijos de los Reyes Católicos y los de Maximiliano y María de Borgoña. El heredero de Castilla y Aragón era entonces Juan, hermano de Juana.',
     'Lier hosted the first of two weddings between the children of the Catholic Monarchs and those of Maximilian and Mary of Burgundy. Joanna’s brother John was then heir to Castile and Aragon.'],
    [
      [[4,5],['De Laredo a Lier','From Laredo to Lier'],
       ['Felipe y su hermana Margarita habían firmado en Malinas, el 5 de noviembre de 1495, el contrato de la doble boda. En agosto de 1496 Juana, que aún no había cumplido diecisiete años, embarcó en Laredo con un nutrido séquito. Las tormentas obligaron a la flota a refugiarse unos días en Inglaterra, y Juana desembarcó en Rotterdam el 8 de septiembre. El encuentro con Felipe tuvo lugar en Lier el 19 de octubre.',
        'Philip and his sister Margaret had signed the contract for the double marriage at Mechelen on 5 November 1495. In August 1496 Joanna, not yet seventeen, sailed from Laredo with a large retinue. Storms forced the fleet to shelter for a few days in England, and Joanna landed at Rotterdam on 8 September. She met Philip at Lier on 19 October.']],
      [[0,1,2],['Las tierras de Felipe','Philip’s lands'],
       ['Felipe había heredado de su madre María los dominios borgoñones de los Países Bajos. En 1496 ya era duque de Brabante y conde de Flandes. Su hermana Margarita se preparaba para partir a Castilla y casarse con Juan.',
        'Philip had inherited the Burgundian Netherlands from his mother Mary. In 1496 he was already Duke of Brabant and Count of Flanders. His sister Margaret was preparing to travel to Castile to marry John.']],
      [[1,3],['El turno de Juana','Joanna becomes heir'],
       ['Entre la boda y el nacimiento de Carlos murieron Juan e Isabel, los hermanos mayores de Juana. Aún quedaba por delante Miguel, hijo de Isabel y del rey de Portugal. Cuando murió el pequeño en 1500, Juana pasó a encabezar la sucesión. Cuatro años después heredó Castilla de su madre.',
        'Between the wedding and the birth of Charles, Joanna lost her elder siblings John and Isabella. Isabella’s son Miguel, whose father was king of Portugal, still stood ahead of her. His death in 1500 made Joanna heir. Four years later she inherited Castile from her mother.']],
    ],
    [['wedding',0,['Boda en Lier','Wedding in Lier']],['key721-birth-carlos5',1,['Nace Carlos, futuro Carlos V','Birth of the future Charles V'],'CARLOS5'],['key721-death-isab1cast',3,['Juana hereda Castilla','Joanna inherits Castile'],'JUANA1CAST']]),
  marriage('burgos-1497',['Castilla','Aragón','Borgoña'],[john,alliance,death,succession,rahMargaret],
    ['El príncipe Juan y Margarita de Austria','Prince John and Margaret of Austria'],
    ['Catedral de Burgos, Castilla','Burgos Cathedral, Castile'],
    ['Juan, heredero de Castilla y Aragón, y Margarita, hermana de Felipe el Hermoso, completaron en Burgos la doble alianza entre los Trastámara y los Habsburgo.',
     'John, heir to Castile and Aragon, and Margaret, sister of Philip the Handsome, completed the double alliance between the Trastámara and Habsburg families in Burgos.'],
    [
      [[0,1,2],['Dos ceremonias','Two ceremonies'],
       ['Mientras Juana vivía en los Países Bajos con Felipe, su hermano Juan recibió a Margarita en la Península. Zurita sitúa los desposorios el Domingo de Ramos y las velaciones el lunes de Quasimodo. Ese día, 3 de abril, la pareja recibió la bendición nupcial en Burgos.',
        'While Joanna lived in the Low Countries with Philip, her brother John welcomed Margaret to the Iberian Peninsula. Zurita dates the betrothal to Palm Sunday. Two weeks later, on 3 April, the couple received the nuptial blessing in Burgos.']],
      [[1,3,4],['La sucesión de los Reyes Católicos','The succession to the Catholic Monarchs'],
       ['Juan murió en Salamanca en octubre. Margarita esperaba una hija, que murió en el parto. La sucesión pasó a Isabel, hermana mayor de Juan, y después a su hijo Miguel. Al morir Miguel, la heredera era Juana, la otra novia de la doble alianza.',
        'John died in Salamanca in October. Margaret was expecting a daughter, who died at birth. John’s elder sister Isabella became heir, followed by her son Miguel. When Miguel died, the succession passed to Joanna, the other bride of the double alliance.']],
      [[5],['La viuda del príncipe','The prince’s widow'],
       ['Margarita no volvió a tener hijos. El tratado de Lyon de 1501 concertó su boda con Filiberto II de Saboya. Tras la muerte de Felipe el Hermoso en 1506 fue regente de los Países Bajos durante la minoría de su sobrino Carlos. En 1519, recién elegido rey de romanos, Carlos la nombró regente y gobernadora de aquellas tierras. Murió en Malinas en 1530.',
        'Margaret had no more children. The Treaty of Lyon of 1501 arranged her marriage to Philibert II of Savoy. After the death of Philip the Handsome in 1506 she was regent of the Netherlands during the minority of her nephew Charles. In 1519, newly elected King of the Romans, Charles appointed her regent and governor of those lands. She died at Mechelen in 1530.']],
    ],
    [['betrothal',0,['Desposorios','Betrothal']],['wedding',0,['Velaciones en Burgos','Nuptial blessing in Burgos']],['johnDeath',3,['Muere Juan en Salamanca','John dies in Salamanca']],['key721-death-isab1cast',4,['Su hermana Juana sucede a Isabel I','His sister Joanna succeeds Isabella I'],'JUANA1CAST']]),
  marriage('san-juan-luz-1660',['Francia','España'],[spain,anjou,rahMariaTheresa],
    ['Luis XIV y María Teresa de Austria','Louis XIV and Maria Theresa of Spain'],
    ['San Juan de Luz, Francia','Saint-Jean-de-Luz, France'],
    ['El matrimonio de Luis XIV con la hija de Felipe IV selló la paz de los Pirineos. Cuarenta años después, un nieto de la pareja recibió la Corona española.',
     'Louis XIV’s marriage to Philip IV’s daughter sealed the Peace of the Pyrenees. Forty years later a grandson of the couple inherited the Spanish crown.'],
    [
      [[0,1],['La dote y la renuncia','The dowry and the renunciation'],
       ['Luis XIV reinaba en Francia y Felipe IV en España. Los novios eran primos hermanos por ambas ramas. María Teresa renunció a sus derechos sucesorios a cambio de una dote de 500 000 escudos. La dote quedó impagada y la corte francesa cuestionó la validez de la renuncia.',
        'Louis XIV ruled France and Philip IV ruled Spain. The couple were first cousins on both sides. Maria Theresa renounced her succession rights in exchange for a dowry of 500,000 écus. The dowry went unpaid and the French court challenged the validity of the renunciation.']],
      [[3],['Fuenterrabía y San Juan de Luz','Fuenterrabía and Saint-Jean-de-Luz'],
       ['La boda por poderes se celebró en Fuenterrabía el 3 de junio de 1660, con Luis de Haro en representación de Luis XIV. La boda solemne tuvo lugar en San Juan de Luz el 9 de junio, en presencia de Ana de Austria. Los novios se habían conocido tres días antes en la isla de los Faisanes, en el Bidasoa. María Teresa murió en Versalles el 30 de julio de 1683.',
        'The proxy marriage took place at Fuenterrabía on 3 June 1660, with Luis de Haro standing in for Louis XIV. The solemn wedding was held at Saint-Jean-de-Luz on 9 June, in the presence of Anne of Austria. The couple had first met three days earlier on Pheasant Island, in the Bidasoa. Maria Theresa died at Versailles on 30 July 1683.']],
      [[1,2],['El nieto de María Teresa','Maria Theresa’s grandson'],
       ['Carlos II, hermanastro de María Teresa, designó sucesor en su testamento a Felipe de Anjou, segundo hijo del Gran Delfín. Luis XIV aceptó el testamento el 12 de noviembre de 1700 y cuatro días después presentó a su nieto como Felipe V de España en la Galería de los Espejos.',
        'Charles II, Maria Theresa’s half-brother, named Philip of Anjou, the Grand Dauphin’s second son, as his heir. Louis XIV accepted the will on 12 November 1700. Four days later he presented his grandson as Philip V of Spain in the Hall of Mirrors.']],
    ],
    [['wedding',0,['Boda en San Juan de Luz','Wedding in Saint-Jean-de-Luz']],['key645-death-carlos2esp',2,['Muere Carlos II','Charles II dies'],'CARLOS2ESP'],['acceptance',2,['Luis XIV acepta el testamento','Louis XIV accepts the will']],['presentation',2,['Presentación de Felipe V','Presentation of Philip V'],'FEL5ESP']]),
];
