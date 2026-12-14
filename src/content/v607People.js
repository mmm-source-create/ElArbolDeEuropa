import {V830_RECORDS} from './v830/index.js';
import {V852_RECORDS} from './v852/index.js';
import {V860_RECORDS} from './v860/index.js';
import {V880_RECORDS} from './v880/index.js';
import {V651_RECORDS} from './v651/index.js';
import {V652_RECORDS} from './v652/index.js';
import {V653_RECORDS} from './v653/index.js';
import {V654_RECORDS} from './v654/index.js';
import {V655_RECORDS} from './v655/index.js';
import {V690_RECORDS} from './v690/index.js';
import {V702_RECORDS} from './v702/index.js';
import {V703_RECORDS} from './v703/index.js';
import {V720_RECORDS} from './v720/index.js';
import {V731_RECORDS} from './v731/index.js';
import {V752_RECORDS} from './v752/index.js';
import {V760_RECORDS} from './v760/index.js';
import {V770_RECORDS} from './v770/index.js';
import {V780_RECORDS} from './v780/index.js';
import {V7100_RECORDS} from './v7100/index.js';
import {V7110_RECORDS} from './v7110/index.js';
import {V7111_RECORDS} from './v7111/index.js';
import {V7120_RECORDS} from './v7120/index.js';
import {V7130_RECORDS} from './v7130/index.js';
import {V7140_RECORDS,V7140_NEW_IDS} from './v7140/index.js';
import {V7170_RECORDS} from './v7170/index.js';
import {V7180_RECORDS} from './v7180/index.js';
import {V790_RECORDS} from './v790/index.js';
import {V791_RECORDS} from './v791/index.js';
import {V792_RECORDS} from './v792/index.js';
import {V646_RECORDS} from './v646/index.js';
import {V645_RECORDS} from './v645/index.js';
import {V642_RECORDS} from './v642/people.js';
import {V641_RECORDS} from './v641/index.js';
import {V6311_RECORDS} from './v6311/index.js';
import {V637_RECORDS} from './v637/index.js';
// 6.0.7: new people, complete in Spanish and English in the same delivery.
import {GOVERNOR_RECORDS} from './v607Governors.js';
import {V608_RECORDS} from './v608People.js';
import {V615_RECORDS} from './v615People.js';
// 6.1.2: the ten reserve biographies of 6.0.15 replace one-line summaries.
import V612_RECORDS from './v612People.json' with {type:'json'};
// 6.1.3: new people of culture, science, Salamanca, revolutions and exploration.
import {V622_RECORDS} from './v622/index.js';
import {V636_RECORDS} from './v636/index.js';
import {V613_RECORDS} from './v613/index.js';
import {reliableReferences} from './reliableReferences616.js';
import {authorityReferences} from '../evidence/authorityReviews.js';
const WIKI_ES_ESTEBAN = {titulo:'Hrvatska enciklopedija · Stephen Zápolya',url:'https://www.enciklopedija.hr/clanak/66877'};
const WIKI_EN_STEPHEN = {titulo:'Hrvatska enciklopedija · Stephen Zápolya',url:'https://www.enciklopedija.hr/clanak/66877'};
const MACARTNEY = {titulo:'C. A. Macartney · Hungary: A Short History · MEK',url:'https://mek.oszk.hu/02000/02086/02086.htm'};
const WIKI_ES_EDUVIGES = {titulo:'Deutsche Biographie · Hedwig of Cieszyn',url:'https://www.deutsche-biographie.de/131966952.html'};
const WIKI_PL_JADWIGA = {titulo:'Deutsche Biographie · Hedwig of Cieszyn',url:'https://www.deutsche-biographie.de/131966952.html'};
const WIKI_EN_HEDWIG = {titulo:'Deutsche Biographie · Hedwig of Cieszyn',url:'https://www.deutsche-biographie.de/131966952.html'};

const ownRecords = {
  ESTEBANZAPOLYA: {
    name:'Stephen Zápolya',
    role:'Palatine of Hungary',
    aliases:['Szapolyai István','Stephen Szapolyai','Esteban Szapolyai','István Zápolya'],
    resumen:'Magnate húngaro de la casa de Zápolya y nádor del reino de Hungría de 1492 a 1499. Sirvió a Matías Corvino en Silesia y en las tierras austríacas ocupadas y apoyó la elección de Vladislao II en 1490. Con Eduviges de Teschen fue padre de Juan I de Zápolya y de Bárbara, reina de Polonia.',
    summary:'A Hungarian magnate of the house of Zápolya and Palatine of Hungary from 1492 to 1499. He served Matthias Corvinus in Silesia and in the occupied Austrian lands and supported the election of Vladislaus II in 1490. With Hedwig of Cieszyn he was the father of John Zápolya and of Barbara, Queen of Poland.',
    refs:[WIKI_EN_STEPHEN,WIKI_ES_ESTEBAN,MACARTNEY],
    parts:[
      ['Una familia en ascenso','A rising family',
       'Esteban era hijo de Ladislao de Zápolya y hermano de Emérico, que fue nádor antes que él. La familia procedía de la nobleza media y alcanzó la primera fila del reino al servicio de Matías Corvino. Esteban gobernó Silesia como capitán del rey entre 1474 y 1481 y, al final del reinado, dirigió el gobierno de las tierras austríacas que Matías había ocupado.',
       'Stephen was the son of Ladislaus Zápolya and the brother of Emeric, who held the office of palatine before him. The family came from the middle nobility and reached the front rank of the kingdom in the service of Matthias Corvinus. Stephen governed Silesia as the king’s captain between 1474 and 1481 and, at the end of the reign, directed the government of the Austrian lands Matthias had occupied.'],
      ['1490: un rey Jagellón para Hungría','1490: a Jagiellonian king for Hungary',
       'Matías murió en 1490 sin hijos legítimos. Esteban apoyó a Vladislao Jagellón, rey de Bohemia, frente a Juan Corvino, hijo natural de Matías, y a otros candidatos. Tras la elección de Vladislao II recibió en 1492 el cargo de nádor, la primera dignidad del reino después del rey, y lo conservó hasta su muerte. También mantuvo un enfrentamiento armado con Juan Corvino por el ducado de Liptó.',
       'Matthias died in 1490 without legitimate sons. Stephen backed Vladislaus Jagiellon, King of Bohemia, against John Corvinus, Matthias’s natural son, and other candidates. After the election of Vladislaus II he received the office of palatine in 1492, the highest dignity in the kingdom after the king, and held it until his death. He also fought a private war with John Corvinus over the duchy of Liptó.'],
      ['Matrimonio y herederos','Marriage and heirs',
       'En segundas nupcias se casó con Eduviges de Teschen, hija del duque Premislao II de Teschen. Tuvieron cuatro hijos: Juan, rey de Hungría desde 1526; Jorge, muerto en Mohács ese mismo año; Bárbara, casada en 1512 con Segismundo I de Polonia; y Magdalena, que murió niña. Esteban murió el 23 de diciembre de 1499 y fue enterrado en la capilla de los Zápolya del capítulo de Szepes.',
       'In his second marriage he wed Hedwig of Cieszyn, daughter of Duke Przemysław II of Cieszyn. They had four children: John, King of Hungary from 1526; George, killed at Mohács that same year; Barbara, married in 1512 to Sigismund I of Poland; and Magdalena, who died in childhood. Stephen died on 23 December 1499 and was buried in the Zápolya chapel of the Szepes chapter.'],
    ],
  },
  EDUVIGESTESCHEN: {
    name:'Hedwig of Cieszyn',
    role:'Princess of Cieszyn',
    aliases:['Eduviges Piast','Eduviges de Cieszyn','Jadwiga cieszyńska','Hedwig of Teschen','Hedvig tescheni hercegnő','Jadwiga Zapolya'],
    resumen:'Princesa de la rama de Teschen de los Piast y esposa del nádor Esteban de Zápolya. Tras enviudar en 1499 administró el patrimonio de la familia en Hungría. Fue madre de Juan I de Zápolya, rey de Hungría, y de Bárbara, primera esposa de Segismundo I de Polonia.',
    summary:'A princess of the Cieszyn branch of the Piasts and wife of Palatine Stephen Zápolya. After she was widowed in 1499 she managed the family’s estates in Hungary. She was the mother of John Zápolya, King of Hungary, and of Barbara, first wife of Sigismund I of Poland.',
    refs:[WIKI_PL_JADWIGA,WIKI_EN_HEDWIG,WIKI_ES_EDUVIGES],
    parts:[
      ['Una princesa Piast de Teschen','A Piast princess of Cieszyn',
       'Eduviges fue la única hija del duque Premislao II de Teschen y de Ana, hija del duque Boleslao IV de Varsovia. Nació entre 1469 y 1472. Su padre murió en 1477 y la tutela de la niña pasó a su primo Casimiro II de Teschen.',
       'Hedwig was the only child of Duke Przemysław II of Cieszyn and of Anna, daughter of Duke Bolesław IV of Warsaw. She was born between 1469 and 1472. Her father died in 1477, and guardianship of the girl passed to her cousin Casimir II of Cieszyn.'],
      ['Un matrimonio con los Zápolya','A marriage into the Zápolya family',
       'Casó con Esteban de Zápolya, uno de los principales magnates de Hungría, que ya había estado casado. La boda se ha fechado tradicionalmente el 11 de agosto de 1483; el estudio de Stanisław Sroka la sitúa en diciembre de 1486. El matrimonio tuvo cuatro hijos: Juan, Jorge, Bárbara y Magdalena. Esteban fue nádor de Hungría de 1492 a 1499.',
       'She married Stephen Zápolya, one of Hungary’s leading magnates, who had been married before. The wedding has traditionally been dated 11 August 1483; Stanisław Sroka’s study places it in December 1486. The couple had four children: John, George, Barbara and Magdalena. Stephen was Palatine of Hungary from 1492 to 1499.'],
      ['Viuda, patrona y madre de reyes','Widow, patron and mother of royalty',
       'Tras la muerte de Esteban en 1499, Eduviges permaneció en Hungría y administró el gran patrimonio familiar. Favoreció la cartuja de Lapis Refugii, en Spiš, donde en 1506 costeó dos celdas y una capilla. En 1512 su hija Bárbara se casó con Segismundo I de Polonia. Eduviges murió en el castillo de Trencsén en abril de 1521 y fue enterrada junto a su marido en Szepes. Cinco años después, su hijo Juan fue coronado rey de Hungría.',
       'After Stephen’s death in 1499 Hedwig remained in Hungary and managed the family’s large estates. She supported the Charterhouse of Lapis Refugii in Spiš, where in 1506 she paid for two cells and a chapel. In 1512 her daughter Barbara married Sigismund I of Poland. Hedwig died at Trencsén Castle in April 1521 and was buried beside her husband at Szepes. Five years later her son John was crowned King of Hungary.'],
    ],
  },
};

const records={...ownRecords,...GOVERNOR_RECORDS,...V608_RECORDS,...V615_RECORDS,...V612_RECORDS,...V613_RECORDS,...V622_RECORDS,...V636_RECORDS,...V637_RECORDS,...V6311_RECORDS,...V641_RECORDS,...V642_RECORDS,...V645_RECORDS,...V646_RECORDS,...V651_RECORDS,...V652_RECORDS,...V653_RECORDS,...V654_RECORDS,...V655_RECORDS,...V690_RECORDS,...V702_RECORDS,...V703_RECORDS,...V720_RECORDS,...V731_RECORDS,...V752_RECORDS,...V760_RECORDS,...V770_RECORDS,...V780_RECORDS,...V790_RECORDS,...V7100_RECORDS,...V791_RECORDS,...V792_RECORDS,...V7110_RECORDS,...V7111_RECORDS,...V7120_RECORDS,...V7130_RECORDS,...V7140_RECORDS,...V7170_RECORDS,...V7180_RECORDS,...V830_RECORDS,...V852_RECORDS,...V860_RECORDS,...V880_RECORDS};
// People whose full biography arrives after their English page: they keep its name.
export const V612_IDS=[...new Set([...Object.keys(V852_RECORDS),...Object.keys(V860_RECORDS),...Object.keys(V880_RECORDS),...Object.keys(V830_RECORDS),...Object.keys(V612_RECORDS),...Object.keys(V613_RECORDS),...Object.keys(V622_RECORDS),...Object.keys(V636_RECORDS),...Object.keys(V637_RECORDS),...Object.keys(V6311_RECORDS),...Object.keys(V641_RECORDS),...Object.keys(V642_RECORDS),...Object.keys(V645_RECORDS),...Object.keys(V646_RECORDS),...Object.keys(V651_RECORDS),...Object.keys(V652_RECORDS),...Object.keys(V653_RECORDS),...Object.keys(V654_RECORDS),...Object.keys(V655_RECORDS),...Object.keys(V690_RECORDS),...Object.keys(V702_RECORDS),...Object.keys(V703_RECORDS),...Object.keys(V720_RECORDS),...Object.keys(V731_RECORDS),...Object.keys(V752_RECORDS),...Object.keys(V760_RECORDS),...Object.keys(V770_RECORDS),...Object.keys(V780_RECORDS),...Object.keys(V790_RECORDS),...Object.keys(V7100_RECORDS),...Object.keys(V791_RECORDS),...Object.keys(V792_RECORDS),...Object.keys(V7110_RECORDS),...Object.keys(V7111_RECORDS),...Object.keys(V7120_RECORDS),...Object.keys(V7130_RECORDS),...Object.keys(V7140_RECORDS).filter(id=>!V7140_NEW_IDS.includes(id))])];
export const V613_IDS=Object.keys(V613_RECORDS);

export const V607_BIOGRAPHIES=Object.fromEntries(Object.entries(records).map(([id,r])=>[id,r.parts.map(([titulo,,texto])=>({titulo,texto}))]));
export const V607_PERSON_CONTENT=Object.fromEntries(Object.entries(records).map(([id,r])=>[id,{resumen:r.resumen,biografia:r.parts.map(p=>p[2]).join('\n\n')}]));
// 6.0.16: Wikipedia pages are replaced by the reference work that covers the same subject;
// a record left without references falls back on the person’s authority record.
const EXTRA_REFERENCES={HELENAAUST:[{titulo:'Deutsche Nationalbibliothek · Ficha de autoridad GND · Helene, Österreich, Erzherzogin',url:'https://d-nb.info/gnd/129416339'}]};
export const V607_REFERENCES=Object.fromEntries(Object.entries(records).map(([id,r])=>{const refs=reliableReferences(r.refs,EXTRA_REFERENCES[id]);return [id,refs.length>1?refs:reliableReferences(refs,authorityReferences(id))];}));
export const V607_PROFILES=Object.fromEntries(Object.entries(records).map(([id,r])=>[id,{name:r.name,role:r.role,summary:r.summary,nickname:r.nickname||'',aliases:r.aliases,...(r.slugName?{slugName:r.slugName}:{}),sections:r.parts.map(([,title,,text])=>[title,text])}]));
V607_PROFILES.EDUVIGESTESCHEN.governmentNotes={
 'Nació entre 1469 y 1472; el año exacto no consta.':'She was born between 1469 and 1472; the exact year is not recorded.',
 'Las fuentes polacas e inglesas fechan la muerte el 16 de abril de 1521; la biografía española indica el 6 de abril.':'Polish and English sources date her death to 16 April 1521; the Spanish biography gives 6 April.',
 'La boda se fechaba el 11 de agosto de 1483 (Jasiński); Sroka la sitúa en diciembre de 1486.':'The wedding used to be dated 11 August 1483 (Jasiński); Sroka places it in December 1486.',
};
V607_PROFILES.ESTEBANZAPOLYA.governmentNotes={
 'El año de nacimiento no consta en las referencias consultadas.':'His year of birth is not recorded in the references consulted.',
};
