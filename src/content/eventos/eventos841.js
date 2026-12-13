// 8.4.1 · Third batch. Dates remain in the historical-dates model; section references identify the supporting passages.
const BRIT = slug => `https://www.britannica.com/event/${slug}`;
const HOW = name => `https://www.historyofwar.org/articles/battles_${name}.html`;

export const EVENTOS_841 = [
  {
    id: 'aljubarrota-1385',
    fecha: 'key643-aljubarrota',
    tipo: 'batalla',
    anioAtlas: 1385,
    personas: ['JUAN1PORT', 'JUAN1CAST'],
    territorios: ['Portugal', 'Castilla'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · John I, king of Portugal',
        url: 'https://www.britannica.com/biography/John-I-king-of-Portugal',
        localizador: 'Párrafos sobre la crisis de 1383–1385, las Cortes de Coimbra y la victoria del 14 de agosto de 1385.',
        localizadorEn: 'Paragraphs on the 1383–1385 crisis, the Cortes of Coimbra and the victory of 14 August 1385.',
      },
      {
        titulo: 'Cultura Portugal · Mosteiro da Batalha',
        url: 'https://www.culturaportugal.gov.pt/pt/conhecer/local/mmp-locais/mosteiro-da-batalha/',
        localizador: 'Descripción fundacional: el monasterio conmemora la victoria de Juan I.',
        localizadorEn: 'Foundation account: the monastery commemorates John I’s victory.',
      },
    ],
    es: {
      slug: 'batalla-de-aljubarrota',
      nombre: 'Batalla de Aljubarrota',
      lugar: 'Aljubarrota, Portugal',
      resumen: 'Juan I de Portugal derrotó a Juan I de Castilla y aseguró la independencia del reino portugués.',
      secciones: [
        {
          titulo: 'Una sucesión disputada',
          texto: 'A la muerte de Fernando I en 1383, su heredera Beatriz estaba casada con Juan I de Castilla, que reclamó el reino. Juan, maestre de Avis, se apoyó en Lisboa, Oporto y un grupo de partidarios encabezado por Nuno Álvares Pereira. Las Cortes de Coimbra lo eligieron rey en abril de 1385.',
          fuentes: [0],
        },
        {
          titulo: 'La batalla',
          texto: 'Cuando el ejército castellano entró en el centro de Portugal, Juan I y su condestable Nuno Álvares le cerraron el camino de Lisboa. El 14 de agosto de 1385 la caballería castellana fue dispersada y el rey de Castilla escapó a duras penas. Un pequeño contingente de arqueros ingleses combatió en el bando portugués.',
          fuentes: [0],
        },
        {
          titulo: 'Independencia y alianza inglesa',
          texto: 'La victoria afianzó a Juan I en el trono y lo convirtió en un aliado deseable: en 1386 firmó el Tratado de Windsor con Inglaterra. Para conmemorar la batalla se fundó el monasterio de Santa María de la Victoria, en Batalha.',
          fuentes: [0, 1],
        },
      ],
    },
    en: {
      slug: 'battle-of-aljubarrota',
      nombre: 'Battle of Aljubarrota',
      lugar: 'Aljubarrota, Portugal',
      resumen: 'John I of Portugal defeated John I of Castile and secured the independence of the Portuguese kingdom.',
      secciones: [
        {
          titulo: 'A disputed succession',
          texto: 'When Ferdinand I died in 1383, his heiress Beatriz was married to John I of Castile, who claimed the kingdom. John, master of Aviz, relied on Lisbon, Porto and a group of supporters led by Nuno Álvares Pereira. The Cortes of Coimbra elected him king in April 1385.',
          fuentes: [0],
        },
        {
          titulo: 'The battle',
          texto: 'As the Castilian army entered central Portugal, John I and his constable Nuno Álvares barred the road to Lisbon. On 14 August 1385 the Castilian cavalry was scattered and the king of Castile barely escaped. A small party of English archers fought on the Portuguese side.',
          fuentes: [0],
        },
        {
          titulo: 'Independence and the English alliance',
          texto: 'The victory secured John I on the throne and made him a desirable ally: in 1386 he concluded the Treaty of Windsor with England. The monastery of Santa Maria da Vitória at Batalha was founded to commemorate the battle.',
          fuentes: [0, 1],
        },
      ],
    },
  },
  {
    id: 'castillon-1453',
    fecha: 'key643-castillon-1453',
    tipo: 'batalla',
    anioAtlas: 1453,
    personas: ['JUANTALBOT', 'JEANBUREAU', 'CARLOS7FRA'],
    territorios: ['Francia', 'Inglaterra', 'Aquitania'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Battle of Castillon',
        url: BRIT('Battle-of-Castillon'),
        localizador: 'Artículo completo: llegada de Shrewsbury a Burdeos, sitio de Castillon, ataque al campamento y capitulación de Burdeos.',
        localizadorEn: 'Whole article: Shrewsbury’s arrival at Bordeaux, the siege of Castillon, the attack on the camp and the surrender of Bordeaux.',
      },
      {
        titulo: 'History of War · Battle of Castillon',
        url: HOW('castillon'),
        localizador: 'Resumen: la artillería francesa rechaza el ataque y muere Shrewsbury.',
        localizadorEn: 'Summary: French artillery repels the attack and Shrewsbury is killed.',
      },
      {
        titulo: 'BnF · Bataille de Castillon',
        url: 'https://catalogue.bnf.fr/ark:/12148/cb11943274h',
        localizador: 'Nota de autoridad: victoria francesa del 17 de julio de 1453.',
        localizadorEn: 'Authority note: French victory of 17 July 1453.',
      },
    ],
    es: {
      slug: 'batalla-de-castillon',
      nombre: 'Batalla de Castillon',
      lugar: 'Castillon, Guyena',
      resumen: 'La artillería francesa destrozó el ataque inglés de John Talbot y cerró la guerra de los Cien Años.',
      secciones: [
        {
          titulo: 'Guyena, otra vez en disputa',
          texto: 'Francia había recuperado Guyena y Gascuña en 1451, pero parte de la población acogió en Burdeos al ejército inglés de John Talbot, conde de Shrewsbury, en octubre de 1452. Al verano siguiente las tropas francesas, con la artillería de campaña de Jean Bureau, sitiaron Castillon, a orillas del Dordoña.',
          fuentes: [0],
        },
        {
          titulo: 'El asalto al campamento',
          texto: 'Los franceses fortificaron con fuerza su campamento. Shrewsbury se adelantó con unos mil jinetes a su infantería y atacó creyendo que el enemigo se retiraba. Los cañones causaron grandes pérdidas a los ingleses desmontados, que acabaron desbaratados por una salida francesa. Shrewsbury murió en el combate.',
          fuentes: [0, 1],
        },
        {
          titulo: 'El final de la guerra',
          texto: 'La guarnición de Castillon se rindió al día siguiente y Burdeos capituló en octubre. Guyena y Gascuña volvieron a Francia y se dio por terminada la guerra de los Cien Años.',
          fuentes: [0, 1, 2],
        },
      ],
    },
    en: {
      slug: 'battle-of-castillon',
      nombre: 'Battle of Castillon',
      lugar: 'Castillon, Guyenne',
      resumen: 'French artillery broke John Talbot’s English attack and brought the Hundred Years’ War to a close.',
      secciones: [
        {
          titulo: 'Guyenne contested again',
          texto: 'France had recovered Guyenne and Gascony in 1451, but part of the population welcomed John Talbot, earl of Shrewsbury, and his English army at Bordeaux in October 1452. The following summer French forces, armed with Jean Bureau’s field artillery, besieged Castillon on the Dordogne.',
          fuentes: [0],
        },
        {
          titulo: 'The attack on the camp',
          texto: 'The French fortified their camp strongly. Shrewsbury rode ahead of his infantry with about 1,000 horsemen and attacked, believing the enemy was withdrawing. The guns inflicted heavy losses on the dismounted English, who were finally routed by a French sortie. Shrewsbury was killed.',
          fuentes: [0, 1],
        },
        {
          titulo: 'The end of the war',
          texto: 'The Castillon garrison surrendered the next day and Bordeaux capitulated in October. Guyenne and Gascony returned to France, ending the Hundred Years’ War.',
          fuentes: [0, 1, 2],
        },
      ],
    },
  },
  {
    id: 'granada-1492',
    fecha: 'key643-granada-1492',
    tipo: 'conquista',
    anioAtlas: 1492,
    personas: ['ISAB1CAST', 'FERN2ARAG', 'MUHAMMAD12BOABDIL'],
    territorios: ['Granada', 'Castilla', 'Aragón'],
    fuentes: [
      {
        titulo: 'María Jesús Viguera · Abū ʿAbd Allāh (Boabdil), Diccionario Biográfico, RAH',
        url: 'https://dbe.rah.es/biografias/13922/abu-abd-allah',
        localizador: 'Últimos párrafos: pacto de 1487, campaña de 1490, asedio desde abril de 1491, capitulaciones del 25 de noviembre y entrega del 2 de enero de 1492.',
        localizadorEn: 'Closing paragraphs: the 1487 pact, the 1490 campaign, the siege from April 1491, the capitulations of 25 November and the surrender of 2 January 1492.',
      },
      {
        titulo: 'PARES · Guerra de Granada',
        url: 'https://pares.cultura.gob.es/ParesBusquedas20/catalogo/autoridad/101403',
        localizador: 'Historia de la autoridad: entrega y rendición de la Alhambra el 2 de enero de 1492.',
        localizadorEn: 'Authority history: handover and surrender of the Alhambra on 2 January 1492.',
      },
    ],
    es: {
      slug: 'toma-de-granada',
      nombre: 'Toma de Granada',
      lugar: 'Granada',
      resumen: 'Boabdil entregó la Alhambra a los Reyes Católicos y terminó el emirato nazarí de Granada.',
      alias: ['Conquista de Granada', 'Rendición de Granada'],
      secciones: [
        {
          titulo: 'Un pacto incumplido',
          texto: 'En 1487 Boabdil había pactado con los Reyes Católicos entregar Granada a cambio de un señorío en el oriente del emirato. Cuando los reyes, con la guerra casi ganada, no concedieron esos territorios, el emir y la población optaron por resistir. La RAH le da el número XI de los emires Muhammad; la numeración tradicional, la que usa esta ficha, le llama Muhammad XII.',
          fuentes: [0],
        },
        {
          titulo: 'El asedio',
          texto: 'En abril de 1491 los castellanos iniciaron la ofensiva final: cortaron los suministros de la Alpujarra, levantaron Santa Fe como campamento y esperaron a que el hambre agotara la ciudad. Las negociaciones, abiertas en secreto, culminaron el 25 de noviembre de 1491 con unas capitulaciones que permitían a los granadinos quedarse con sus bienes, su religión y su cultura, o emigrar.',
          fuentes: [0],
        },
        {
          titulo: 'La entrega de la Alhambra',
          texto: 'Al amanecer del 2 de enero de 1492 Boabdil entregó las llaves de la Alhambra en el salón del Trono de la torre de Comares. Esa tarde rindió homenaje a los reyes a las puertas de la ciudad, recuperó a su hijo, rehén desde 1483, y partió hacia las Alpujarras. En 1493 se embarcó en Adra rumbo a Fez.',
          fuentes: [0, 1],
        },
      ],
    },
    en: {
      slug: 'fall-of-granada',
      nombre: 'Fall of Granada',
      lugar: 'Granada',
      resumen: 'Boabdil surrendered the Alhambra to the Catholic Monarchs, ending the Nasrid emirate of Granada.',
      alias: ['Conquest of Granada', 'Surrender of Granada'],
      secciones: [
        {
          titulo: 'A broken pact',
          texto: 'In 1487 Boabdil had agreed with the Catholic Monarchs to hand over Granada in exchange for a lordship in the east of the emirate. When the monarchs, with the war nearly won, withheld those lands, the emir and the population chose to resist. The Royal Academy of History numbers him Muhammad XI; the traditional numbering, used on this page, calls him Muhammad XII.',
          fuentes: [0],
        },
        {
          titulo: 'The siege',
          texto: 'In April 1491 the Castilians began the final offensive: they cut supplies from the Alpujarras, built Santa Fe as their camp and waited for hunger to exhaust the city. Negotiations, opened in secret, ended on 25 November 1491 with capitulations that let the people of Granada keep their property, religion and culture, or emigrate.',
          fuentes: [0],
        },
        {
          titulo: 'The surrender of the Alhambra',
          texto: 'At dawn on 2 January 1492 Boabdil handed over the keys of the Alhambra in the throne room of the Comares tower. That afternoon he paid homage to the monarchs at the city gates, recovered his son, a hostage since 1483, and left for the Alpujarras. In 1493 he sailed from Adra for Fez.',
          fuentes: [0, 1],
        },
      ],
    },
  },
  {
    id: 'cerinola-1503',
    fecha: 'key643-cerignola-1503',
    tipo: 'batalla',
    anioAtlas: 1503,
    personas: ['GRANCAPITAN', 'FERN2ARAG', 'LUIS12FRA'],
    territorios: ['Nápoles', 'Aragón', 'Francia'],
    fuentes: [
      {
        titulo: 'Diccionario Biográfico, RAH · Gonzalo Fernández de Córdoba',
        url: 'https://dbe.rah.es/biografias/11225/gonzalo-fernandez-de-cordoba',
        localizador: 'Párrafos sobre Apulia y Calabria (1501–1503): defensa de Barletta y Tarento, despliegue en Ceriñola el 28 de abril de 1503 y muerte de Nemours.',
        localizadorEn: 'Paragraphs on Apulia and Calabria (1501–1503): the defence of Barletta and Taranto, the deployment at Cerignola on 28 April 1503 and Nemours’s death.',
      },
      {
        titulo: 'History of War · Battle of Cerignola',
        url: HOW('cerignola'),
        localizador: 'Artículo: reparto de Nápoles, bloqueo de Barletta, consejo de guerra de Nemours, combate y ocupación de Nápoles el 13 de mayo.',
        localizadorEn: 'Article: the partition of Naples, the Barletta blockade, Nemours’s council of war, the fighting and the occupation of Naples on 13 May.',
      },
      {
        titulo: 'Treccani · Cerignola (Enciclopedia Italiana)',
        url: 'https://www.treccani.it/enciclopedia/cerignola_(Enciclopedia-Italiana)/',
        localizador: 'Historia de la guerra franco-española: batalla del 28 de abril de 1503.',
        localizadorEn: 'Franco-Spanish war passage: battle of 28 April 1503.',
      },
    ],
    es: {
      slug: 'batalla-de-cerinola',
      nombre: 'Batalla de Ceriñola',
      lugar: 'Ceriñola (Cerignola), Apulia',
      resumen: 'El Gran Capitán derrotó al ejército francés del duque de Nemours y abrió el camino a la conquista de Nápoles.',
      secciones: [
        {
          titulo: 'El reparto fallido de Nápoles',
          texto: 'Francia y los Reyes Católicos habían ocupado juntos el reino de Nápoles en 1501, pero el reparto quedó mal definido y en julio de 1502 estalló la guerra. Gonzalo Fernández de Córdoba resistió en Barletta hasta recibir refuerzos, entre ellos lansquenetes enviados por el emperador Maximiliano.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Los arcabuces en la ladera',
          texto: 'Gonzalo ocupó una ladera de viñedos en Ceriñola y la protegió con un foso y una empalizada: en el centro, lansquenetes e infantería española; en las alas, los hombres de armas; detrás, la artillería de Pedro Navarro. Luis de Armagnac, duque de Nemours, ordenó atacar al caer la tarde. Los arcabuceros españoles rechazaron la carga y Nemours murió de un disparo. La RAH y Treccani fechan la batalla el 28 de abril de 1503; History of War, el 26.',
          fuentes: [0, 1, 2],
        },
        {
          titulo: 'Nápoles',
          texto: 'Tras el contraataque español, los franceses se retiraron hacia Gaeta y Gonzalo entró en Nápoles el 13 de mayo de 1503. La victoria del Garellano, en diciembre, terminó con la presencia francesa en el reino.',
          fuentes: [1],
        },
      ],
    },
    en: {
      slug: 'battle-of-cerignola',
      nombre: 'Battle of Cerignola',
      lugar: 'Cerignola, Apulia',
      resumen: 'The Great Captain defeated the duke of Nemours’s French army and opened the way to the conquest of Naples.',
      secciones: [
        {
          titulo: 'A failed partition of Naples',
          texto: 'France and the Catholic Monarchs had jointly occupied the kingdom of Naples in 1501, but the partition was poorly defined and war broke out in July 1502. Gonzalo Fernández de Córdoba held out at Barletta until reinforcements arrived, among them Landsknechts sent by Emperor Maximilian.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Arquebuses on the slope',
          texto: 'Gonzalo took a vine-covered slope at Cerignola and protected it with a ditch and palisade: Landsknechts and Spanish infantry in the centre, men-at-arms on the wings, Pedro Navarro’s artillery behind. Louis d’Armagnac, duke of Nemours, ordered an attack late in the day. The Spanish arquebusiers repulsed the charge and Nemours was shot dead. The Royal Academy of History and Treccani date the battle to 28 April 1503; History of War gives 26 April.',
          fuentes: [0, 1, 2],
        },
        {
          titulo: 'Naples',
          texto: 'After the Spanish counterattack the French withdrew towards Gaeta, and Gonzalo entered Naples on 13 May 1503. The victory on the Garigliano in December ended the French presence in the kingdom.',
          fuentes: [1],
        },
      ],
    },
  },
  {
    id: 'marignano-1515',
    fecha: 'key721-marignano-1515',
    tipo: 'batalla',
    anioAtlas: 1515,
    personas: ['FRAN1FRA', 'MAXIMILIANOSFORZA'],
    territorios: ['Francia', 'Milán', 'Confederación Suiza', 'Venecia'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Battle of Marignano',
        url: BRIT('Battle-of-Marignano'),
        localizador: 'Artículo completo: alianza con Venecia, paso del Argentière, combates del 13 y 14 de septiembre y paz con los suizos.',
        localizadorEn: 'Whole article: the Venetian alliance, the Argentière crossing, the fighting on 13 and 14 September and the peace with the Swiss.',
      },
      {
        titulo: 'History of War · Battle of Marignano or Melegnano',
        url: HOW('marignano'),
        localizador: 'Apartados «The Battle», «14 September» y «Aftermath».',
        localizadorEn: '“The Battle”, “14 September” and “Aftermath” sections.',
      },
    ],
    es: {
      slug: 'batalla-de-marignano',
      nombre: 'Batalla de Marignano',
      lugar: 'Marignano (Melegnano), Lombardía',
      resumen: 'Francisco I venció a los suizos que defendían Milán y recuperó el ducado para Francia.',
      secciones: [
        {
          titulo: 'Milán, objetivo del nuevo rey',
          texto: 'Los suizos dominaban Milán desde 1512 y habían instalado como duque a Maximiliano Sforza. Francisco I, rey desde comienzos de 1515, se alió con Venecia y cruzó los Alpes por el paso del Argentière, poco usado y sin vigilancia.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Dos días de combate',
          texto: 'El 13 de septiembre los suizos atacaron el campamento francés a través del terreno pantanoso. Tras una lucha que se prolongó hasta la noche, el combate se reanudó el día 14 y la artillería francesa causó grandes bajas. La llegada de la caballería veneciana de Alviano obligó a los suizos a una retirada ordenada.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Las consecuencias',
          texto: 'Maximiliano Sforza entregó los castillos de Milán y Cremona y pasó a Francia. El 7 de noviembre de 1515 Francia y la Confederación Suiza firmaron la paz de Ginebra.',
          fuentes: [0, 1],
        },
      ],
    },
    en: {
      slug: 'battle-of-marignano',
      nombre: 'Battle of Marignano',
      lugar: 'Marignano (Melegnano), Lombardy',
      resumen: 'Francis I defeated the Swiss defenders of Milan and recovered the duchy for France.',
      secciones: [
        {
          titulo: 'Milan, the new king’s goal',
          texto: 'The Swiss had dominated Milan since 1512 and installed Massimiliano Sforza as duke. Francis I, king since the start of 1515, allied with Venice and crossed the Alps by the little-used, unguarded Argentière pass.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Two days of fighting',
          texto: 'On 13 September the Swiss attacked the French camp across marshy ground. After fighting that lasted into the night, the battle resumed on the 14th and the French artillery inflicted heavy losses. The arrival of Alviano’s Venetian cavalry forced the Swiss into an orderly retreat.',
          fuentes: [0, 1],
        },
        {
          titulo: 'The consequences',
          texto: 'Massimiliano Sforza surrendered the castles of Milan and Cremona and went to France. On 7 November 1515 France and the Swiss Confederation concluded the peace of Geneva.',
          fuentes: [0, 1],
        },
      ],
    },
  },
  {
    id: 'gravelinas-1588',
    fecha: 'key643-armada-1588',
    tipo: 'batalla',
    anioAtlas: 1588,
    personas: ['FEL2ESP', 'ISABEL1ING'],
    territorios: ['España', 'Inglaterra', 'Flandes'],
    fuentes: [
      {
        titulo: 'Diccionario Biográfico, RAH · Felipe II',
        url: 'https://dbe.rah.es/biografias/10065/felipe-ii',
        localizador: 'Párrafos sobre la empresa de Inglaterra: plan de Álvaro de Bazán, ejecución de María Estuardo, relevo por Medina Sidonia y regreso de la Armada.',
        localizadorEn: 'Paragraphs on the Enterprise of England: Álvaro de Bazán’s plan, the execution of Mary Stuart, the appointment of Medina Sidonia and the Armada’s return.',
      },
      {
        titulo: 'Encyclopaedia Britannica · Charles Howard, 1st Earl of Nottingham',
        url: 'https://www.britannica.com/biography/Charles-Howard-1st-Earl-of-Nottingham',
        localizador: 'Párrafo sobre 1588: la flota inglesa sigue a la Armada por el canal y los brulotes rompen su formación (7–8 de agosto).',
        localizadorEn: 'Paragraph on 1588: the English fleet shepherds the Armada up the Channel and fireships break its formation (7–8 August).',
      },
      {
        titulo: 'Royal Museums Greenwich · Armada charts',
        url: 'https://www.rmg.co.uk/collections/objects/rmgc-object-542822',
        localizador: 'Listado de láminas, PBD8529(12): batalla frente a Gravelinas el 8 de agosto de 1588, estilo nuevo.',
        localizadorEn: 'Print list, PBD8529(12): battle off Gravelines on 8 August 1588, New Style.',
      },
    ],
    es: {
      slug: 'batalla-de-gravelinas',
      nombre: 'Batalla de Gravelinas',
      lugar: 'Frente a Gravelinas, Flandes',
      resumen: 'La flota inglesa dispersó a la Gran Armada de Felipe II, que no pudo enlazar con el ejército de Flandes.',
      alias: ['Gran Armada', 'Armada Invencible'],
      secciones: [
        {
          titulo: 'La empresa de Inglaterra',
          texto: 'Álvaro de Bazán presentó a Felipe II un plan para invadir Inglaterra a principios de 1586. La ejecución de María Estuardo en 1587 decidió al rey. La Armada debía permitir que Alejandro Farnesio desembarcara en Inglaterra con los tercios de Flandes. Tras la muerte de Bazán, el mando pasó al duque de Medina Sidonia, sin experiencia naval.',
          fuentes: [0],
        },
        {
          titulo: 'El canal de la Mancha',
          texto: 'La flota inglesa, mandada por Charles Howard con Drake y Hawkins, hostigó a la Armada a distancia con su artillería de largo alcance mientras subía por el canal. Frente a la costa de Flandes, los brulotes ingleses rompieron su formación cerrada y la batalla de Gravelinas, el 8 de agosto de 1588 (29 de julio en el calendario juliano que usaba Inglaterra), la dejó maltrecha.',
          fuentes: [1, 2],
        },
        {
          titulo: 'El regreso',
          texto: 'La Armada no pudo enlazar con el ejército de Farnesio y emprendió el regreso rodeando Escocia e Irlanda, donde perdió gran número de barcos, marinos y soldados. La RAH ve en el desastre de 1588 el inicio del declive del poder español en Europa.',
          fuentes: [0],
        },
      ],
    },
    en: {
      slug: 'battle-of-gravelines',
      nombre: 'Battle of Gravelines',
      lugar: 'Off Gravelines, Flanders',
      resumen: 'The English fleet scattered Philip II’s Armada, which could not join the army of Flanders.',
      alias: ['Spanish Armada'],
      secciones: [
        {
          titulo: 'The Enterprise of England',
          texto: 'Álvaro de Bazán sent Philip II a plan to invade England early in 1586. The execution of Mary Stuart in 1587 decided the king. The Armada was to let Alexander Farnese land in England with the tercios of Flanders. After Bazán’s death, command passed to the duke of Medina Sidonia, who had no naval experience.',
          fuentes: [0],
        },
        {
          titulo: 'The Channel',
          texto: 'The English fleet under Charles Howard, with Drake and Hawkins, harassed the Armada from a distance with long-range guns as it moved up the Channel. Off the coast of Flanders, English fireships broke its close formation, and the battle of Gravelines on 8 August 1588 (29 July in the Julian calendar then used in England) left it battered.',
          fuentes: [1, 2],
        },
        {
          titulo: 'The voyage home',
          texto: 'The Armada could not join Farnese’s army and sailed home round Scotland and Ireland, losing many ships, sailors and soldiers. The Royal Academy of History sees the disaster of 1588 as the start of the decline of Spanish power in Europe.',
          fuentes: [0],
        },
      ],
    },
  },
  {
    id: 'breitenfeld-1631',
    fecha: 'key721-breitenfeld-1631',
    tipo: 'batalla',
    anioAtlas: 1631,
    personas: ['GUSTAV2ADOLFO', 'FERN2EMP'],
    territorios: ['Suecia', 'Sajonia', 'Sacro Imperio'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Battle of Breitenfeld',
        url: BRIT('Battle-of-Breitenfeld'),
        localizador: 'Artículo completo: fuerzas, duelo artillero, huida sajona, contraataque sueco y pérdidas.',
        localizadorEn: 'Whole article: forces, artillery duel, Saxon flight, Swedish counterattack and losses.',
      },
      {
        titulo: 'History of War · Battle of Breitenfeld',
        url: HOW('breitenfeld'),
        localizador: 'Relato de la batalla: ataque de Pappenheim, ala derecha imperial y retirada de Tilly.',
        localizadorEn: 'Account of the battle: Pappenheim’s attack, the imperial right wing and Tilly’s retreat.',
      },
    ],
    es: {
      slug: 'batalla-de-breitenfeld',
      nombre: 'Batalla de Breitenfeld',
      lugar: 'Breitenfeld, cerca de Leipzig, Sajonia',
      resumen: 'Gustavo II Adolfo derrotó al ejército imperial de Tilly en la primera gran victoria protestante de la guerra de los Treinta Años.',
      secciones: [
        {
          titulo: 'Suecia y Sajonia',
          texto: 'El 15 de septiembre de 1631 los 23.000 soldados de Gustavo II Adolfo se unieron a 16.000 sajones. El conde de Tilly, al frente del ejército del emperador Fernando II y de la Liga Católica, acababa de tomar Leipzig. El 17 de septiembre los dos ejércitos se encontraron en una llanura junto al pueblo de Breitenfeld.',
          fuentes: [0, 1],
        },
        {
          titulo: 'La batalla',
          texto: 'Tras un duelo de artillería, las tropas imperiales cargaron contra los sajones, que huyeron del campo. Los suecos rehicieron su flanco izquierdo y, hacia las cinco de la tarde, el rey contraatacó por el centro y capturó la artillería enemiga. Al anochecer el ejército imperial se deshizo; Tilly, herido, se retiró y la caballería de Pappenheim cubrió la huida.',
          fuentes: [0, 1],
        },
        {
          titulo: 'El León del Norte',
          texto: 'La victoria convirtió a Suecia en gran potencia y consagró la táctica lineal sueca frente a las grandes formaciones de infantería. Los católicos perdieron unos 7.000 muertos y miles de prisioneros, muchos de los cuales se enrolaron con los protestantes. Gustavo Adolfo, llamado desde entonces el León del Norte, atrajo a otros Estados protestantes a su alianza.',
          fuentes: [0],
        },
      ],
    },
    en: {
      slug: 'battle-of-breitenfeld',
      nombre: 'Battle of Breitenfeld',
      lugar: 'Breitenfeld, near Leipzig, Saxony',
      resumen: 'Gustavus II Adolphus defeated Tilly’s imperial army in the first major Protestant victory of the Thirty Years’ War.',
      secciones: [
        {
          titulo: 'Sweden and Saxony',
          texto: 'On 15 September 1631 Gustavus II Adolphus’s 23,000 men joined 16,000 Saxons. Count Tilly, commanding the army of Emperor Ferdinand II and the Catholic League, had just taken Leipzig. On 17 September the two armies met on a plain by the village of Breitenfeld.',
          fuentes: [0, 1],
        },
        {
          titulo: 'The battle',
          texto: 'After an artillery duel, the imperial troops charged the Saxons, who fled the field. The Swedes formed a new left flank and, at about five in the afternoon, the king counterattacked through the centre and captured the enemy guns. At dusk the imperial army broke; the wounded Tilly withdrew, and Pappenheim’s cavalry covered the retreat.',
          fuentes: [0, 1],
        },
        {
          titulo: 'The Lion of the North',
          texto: 'The victory made Sweden a great power and vindicated Swedish linear tactics over massive infantry formations. The Catholics lost some 7,000 dead and thousands of prisoners, many of whom enlisted with the Protestants. Gustavus Adolphus, hailed thereafter as the Lion of the North, drew other Protestant states into his alliance.',
          fuentes: [0],
        },
      ],
    },
  },
  {
    id: 'lutzen-1632',
    fecha: 'key721-lutzen-1632',
    tipo: 'batalla',
    anioAtlas: 1632,
    personas: ['GUSTAV2ADOLFO', 'FERN2EMP'],
    territorios: ['Suecia', 'Sajonia', 'Sacro Imperio'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Battle of Lützen',
        url: BRIT('Battle-of-Lutzen'),
        localizador: 'Artículo completo: fecha en ambos estilos, niebla, muerte del rey y mando de Bernardo de Sajonia-Weimar.',
        localizadorEn: 'Whole article: the date in both styles, the fog, the king’s death and Bernhard of Saxe-Weimar’s command.',
      },
      {
        titulo: 'History of War · Battle of Lutzen, 16 November 1632',
        url: HOW('lutzen'),
        localizador: 'Relato de la campaña de 1632 y de la batalla: camino hundido, incendio de Lützen, regreso de Pappenheim y pérdidas.',
        localizadorEn: 'Account of the 1632 campaign and battle: the sunken road, the burning of Lützen, Pappenheim’s return and losses.',
      },
    ],
    es: {
      slug: 'batalla-de-lutzen-1632',
      nombre: 'Batalla de Lützen (1632)',
      lugar: 'Lützen, Sajonia',
      resumen: 'Los suecos vencieron a Wallenstein, pero Gustavo II Adolfo murió en la batalla.',
      secciones: [
        {
          titulo: 'Wallenstein en Sajonia',
          texto: 'En septiembre de 1632 Wallenstein, general del emperador Fernando II, invadió Sajonia y amenazó las comunicaciones de Gustavo II Adolfo. Al saber que Wallenstein había separado a Pappenheim con parte del ejército, el rey de Suecia se apresuró a presentarle batalla junto a Lützen.',
          fuentes: [0, 1],
        },
        {
          titulo: 'La muerte del rey',
          texto: 'La niebla retrasó el ataque sueco del 16 de noviembre (6 de noviembre en el calendario juliano) hasta media mañana. Los imperiales defendían un camino con zanjas y Wallenstein incendió Lützen. En una carga de caballería murió Gustavo Adolfo. Bernardo de Sajonia-Weimar tomó el mando y Pappenheim, que había vuelto con su caballería, cayó herido de muerte.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Una victoria cara',
          texto: 'Bernardo recuperó la línea y capturó toda la artillería imperial. La llegada de la infantería de Pappenheim permitió a Wallenstein retirarse en orden. History of War calcula unas 12.000 bajas imperiales y 10.000 suecas; la muerte del rey empañó la victoria protestante.',
          fuentes: [0, 1],
        },
      ],
    },
    en: {
      slug: 'battle-of-lutzen-1632',
      nombre: 'Battle of Lützen (1632)',
      lugar: 'Lützen, Saxony',
      resumen: 'The Swedes defeated Wallenstein, but Gustavus II Adolphus was killed in the battle.',
      secciones: [
        {
          titulo: 'Wallenstein in Saxony',
          texto: 'In September 1632 Wallenstein, Emperor Ferdinand II’s general, invaded Saxony and threatened Gustavus II Adolphus’s communications. Learning that Wallenstein had detached Pappenheim with part of the army, the Swedish king hurried to offer battle outside Lützen.',
          fuentes: [0, 1],
        },
        {
          titulo: 'The death of the king',
          texto: 'Fog delayed the Swedish attack of 16 November (6 November, Old Style) until mid-morning. The imperial troops held a ditched road and Wallenstein set Lützen on fire. Gustavus Adolphus was killed in a cavalry fight. Bernhard of Saxe-Weimar took command, and Pappenheim, who had returned with his cavalry, was mortally wounded.',
          fuentes: [0, 1],
        },
        {
          titulo: 'A costly victory',
          texto: 'Bernhard restored the line and captured the whole imperial artillery. The arrival of Pappenheim’s infantry allowed Wallenstein to retreat in good order. History of War estimates some 12,000 imperial and 10,000 Swedish losses; the king’s death took the gloss off the Protestant victory.',
          fuentes: [0, 1],
        },
      ],
    },
  },
  {
    id: 'narva-1700',
    fecha: 'key721-narva-1700',
    tipo: 'batalla',
    anioAtlas: 1700,
    personas: ['CARLOS12SUE', 'PETER1RUS'],
    territorios: ['Suecia', 'Rusia'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Battle of Narva',
        url: BRIT('Battle-of-Narva'),
        localizador: 'Artículo completo: coalición contra Suecia, sitio ruso, tormenta de nieve, rendición de Croy y consecuencias.',
        localizadorEn: 'Whole article: the coalition against Sweden, the Russian siege, the snowstorm, Croy’s surrender and the consequences.',
      },
      {
        titulo: 'History of War · Battle of Narva',
        url: HOW('narva'),
        localizador: 'Artículo: paz de Travendal, ejército sueco de 8.000 hombres, ruptura de las líneas y pérdidas.',
        localizadorEn: 'Article: the treaty of Travendal, the 8,000-strong Swedish army, the breakthrough and losses.',
      },
    ],
    es: {
      slug: 'batalla-de-narva',
      nombre: 'Batalla de Narva',
      lugar: 'Narva, actual Estonia',
      resumen: 'Carlos XII de Suecia derrotó al ejército ruso que sitiaba Narva en el primer gran choque de la Gran Guerra del Norte.',
      alias: ['Batalla de Narva de 1700'],
      secciones: [
        {
          titulo: 'Una coalición contra Suecia',
          texto: 'En 1700 Pedro I de Rusia, Dinamarca y Sajonia-Polonia-Lituania se aliaron para romper el dominio sueco del Báltico. Carlos XII sacó primero a Dinamarca de la guerra y luego llevó su ejército a Estonia, donde los rusos sitiaban Narva desde septiembre. Poco antes de la llegada sueca, Pedro dejó el mando al general Carlos Eugenio de Croy.',
          fuentes: [0, 1],
        },
        {
          titulo: 'El ataque bajo la nieve',
          texto: 'El 30 de noviembre una tormenta de nieve soplaba de cara a los rusos. Con un ejército muy inferior en número, los suecos atacaron en dos columnas antes de que los rusos pudieran usar su artillería y rompieron sus líneas. La caballería rusa huyó, muchos soldados se ahogaron al cruzar el río y el resto se rindió con Croy y toda la artillería.',
          fuentes: [0, 1],
        },
        {
          titulo: 'De Narva a Poltava',
          texto: 'Narva alejó la amenaza rusa sobre las provincias bálticas, pero Carlos XII no la aprovechó para golpear Rusia: dedicó los años siguientes a Polonia y Sajonia. Pedro rehízo su ejército, que en 1709 venció a los suecos en Poltava.',
          fuentes: [0, 1],
        },
      ],
    },
    en: {
      slug: 'battle-of-narva',
      nombre: 'Battle of Narva',
      lugar: 'Narva, present-day Estonia',
      resumen: 'Charles XII of Sweden defeated the Russian army besieging Narva in the first major clash of the Great Northern War.',
      alias: ['Battle of Narva of 1700'],
      secciones: [
        {
          titulo: 'A coalition against Sweden',
          texto: 'In 1700 Peter I of Russia, Denmark and Saxony-Poland-Lithuania allied to break Swedish dominance of the Baltic. Charles XII first forced Denmark out of the war, then took his army to Estonia, where the Russians had been besieging Narva since September. Shortly before the Swedes arrived, Peter left command to General Charles Eugène de Croy.',
          fuentes: [0, 1],
        },
        {
          titulo: 'The attack in the snow',
          texto: 'On 30 November a snowstorm blew into the faces of the Russians. With a far smaller army, the Swedes attacked in two columns before the Russians could deploy their guns and broke through their lines. The Russian cavalry fled, many soldiers drowned crossing the river, and the rest surrendered with Croy and the whole artillery train.',
          fuentes: [0, 1],
        },
        {
          titulo: 'From Narva to Poltava',
          texto: 'Narva removed the immediate Russian threat to Sweden’s Baltic lands, but Charles XII did not follow it with a blow into Russia: he spent the next years in Poland and Saxony. Peter rebuilt his army, which defeated the Swedes at Poltava in 1709.',
          fuentes: [0, 1],
        },
      ],
    },
  },
  {
    id: 'almansa-1707',
    fecha: 'key645-almansa-1707',
    tipo: 'batalla',
    anioAtlas: 1707,
    personas: ['FEL5ESP', 'CARLOS6HRE'],
    territorios: ['España', 'Valencia', 'Corona de Aragón'],
    fuentes: [
      {
        titulo: 'Diccionario Biográfico, RAH · Jacobo Fitz-James Stuart y Churchill, duque de Berwick',
        url: 'https://dbe.rah.es/biografias/13038/jacobo-fitz-james-stuart-y-churchill',
        localizador: 'Párrafos sobre 1706–1707: campaña de Portugal, salida de Madrid el 15 de febrero de 1707, Almansa y conquista del reino de Valencia.',
        localizadorEn: 'Paragraphs on 1706–1707: the Portuguese front, departure from Madrid on 15 February 1707, Almansa and the conquest of the kingdom of Valencia.',
      },
      {
        titulo: 'Encyclopaedia Britannica · War of the Spanish Succession',
        url: BRIT('War-of-the-Spanish-Succession'),
        localizador: 'Párrafo sobre 1707: Galway, separado del archiduque, derrotado en Almansa el 25 de abril; pérdida de Aragón, Valencia y Murcia.',
        localizadorEn: 'Paragraph on 1707: Galway, separated from the archduke, defeated at Almansa on 25 April; loss of Aragon, Valencia and Murcia.',
      },
    ],
    es: {
      slug: 'batalla-de-almansa',
      nombre: 'Batalla de Almansa',
      lugar: 'Almansa, Castilla',
      resumen: 'El ejército franco-español del duque de Berwick derrotó a los aliados del archiduque Carlos y decidió la guerra en España.',
      secciones: [
        {
          titulo: 'La campaña de 1707',
          texto: 'En 1706 los aliados del archiduque Carlos habían llegado hasta Madrid, pero tuvieron que retirarse hacia Valencia. El duque de Berwick, mariscal de Francia al servicio de Felipe V, salió de Madrid el 15 de febrero de 1707 y maniobró dos meses entre Valencia y Murcia. El archiduque y el conde de Galway se habían separado, y Galway quedó con unos 15.000 hombres.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Una victoria completa',
          texto: 'Berwick no era partidario de las batallas campales, pero el avance aliado le obligó a aceptarla el 25 de abril. Las fuerzas franco-españolas derrotaron por completo al ejército de Galway y del marqués das Minas.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Valencia y Aragón',
          texto: 'Berwick dirigió después la conquista del reino de Valencia, y los aliados perdieron Aragón, Valencia y Murcia; en Cataluña quedaron a la defensiva. La victoria le valió a Berwick la grandeza de España y el ducado de Liria.',
          fuentes: [0, 1],
        },
      ],
    },
    en: {
      slug: 'battle-of-almansa',
      nombre: 'Battle of Almansa',
      lugar: 'Almansa, Castile',
      resumen: 'The duke of Berwick’s Franco-Spanish army defeated Archduke Charles’s allies and decided the war in Spain.',
      secciones: [
        {
          titulo: 'The 1707 campaign',
          texto: 'In 1706 Archduke Charles’s allies had reached Madrid but were forced to withdraw towards Valencia. The duke of Berwick, a marshal of France serving Philip V, left Madrid on 15 February 1707 and manoeuvred for two months between Valencia and Murcia. The archduke and the earl of Galway had separated, leaving Galway with some 15,000 men.',
          fuentes: [0, 1],
        },
        {
          titulo: 'A complete victory',
          texto: 'Berwick disliked pitched battles, but the allied advance forced one on him on 25 April. The Franco-Spanish forces completely defeated the army of Galway and the marquis das Minas.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Valencia and Aragon',
          texto: 'Berwick then led the conquest of the kingdom of Valencia, and the allies lost Aragon, Valencia and Murcia; in Catalonia they were left on the defensive. The victory earned Berwick a Spanish grandeeship and the dukedom of Liria.',
          fuentes: [0, 1],
        },
      ],
    },
  },
  {
    id: 'rossbach-1757',
    fecha: 'key721-rossbach-1757',
    tipo: 'batalla',
    anioAtlas: 1757,
    personas: ['FRED2PRUSSIA'],
    territorios: ['Prusia', 'Francia', 'Sacro Imperio'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Seven Years’ War: the course of the war',
        url: BRIT('Seven-Years-War/The-course-of-the-Seven-Years-War'),
        localizador: 'Párrafo sobre el otoño de 1757: marchas de Federico, fuerzas en Rossbach, Seydlitz, bajas y efecto en Londres.',
        localizadorEn: 'Paragraph on autumn 1757: Frederick’s marches, the forces at Rossbach, Seydlitz, casualties and the effect in London.',
      },
      {
        titulo: 'History of War · Battle of Rossbach, 5 November 1757',
        url: HOW('rossbach'),
        localizador: 'Relato: retirada fingida, carga de caballería y ataque general prusiano.',
        localizadorEn: 'Account: the feigned retreat, the cavalry charge and the general Prussian attack.',
      },
    ],
    es: {
      slug: 'batalla-de-rossbach',
      nombre: 'Batalla de Rossbach',
      lugar: 'Rossbach, Sajonia',
      resumen: 'Federico II de Prusia derrotó en menos de dos horas a un ejército francés e imperial que lo doblaba en número.',
      secciones: [
        {
          titulo: 'Prusia, rodeada',
          texto: 'En la guerra de los Siete Años Federico II hacía frente a Austria, Francia y Rusia. En el otoño de 1757 marchó contra el ejército francés de Soubise y el ejército del Imperio de Sajonia-Hildburghausen, que habían entrado en Turingia.',
          fuentes: [0],
        },
        {
          titulo: 'La caballería de Seydlitz',
          texto: 'El 5 de noviembre al menos 41.000 franceses e imperiales se enfrentaron a 21.000 prusianos, pero sus dos jefes no se ponían de acuerdo. Federico fingió una retirada y los aliados lo persiguieron, desordenados. La caballería de Friedrich Wilhelm von Seydlitz cargó y la infantería prusiana completó la derrota.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Las consecuencias',
          texto: 'En menos de dos horas los prusianos causaron 7.000 bajas al enemigo y perdieron unos 550 hombres. Animado por Rossbach, el gobierno británico rechazó la convención de Klosterzeven y reforzó su ejército de Hannover. Un mes después, Federico venció a los austriacos en Leuthen.',
          fuentes: [0],
        },
      ],
    },
    en: {
      slug: 'battle-of-rossbach',
      nombre: 'Battle of Rossbach',
      lugar: 'Rossbach, Saxony',
      resumen: 'Frederick II of Prussia defeated a French and imperial army twice his size in less than two hours.',
      secciones: [
        {
          titulo: 'Prussia surrounded',
          texto: 'In the Seven Years’ War Frederick II faced Austria, France and Russia. In autumn 1757 he marched against Soubise’s French army and Saxe-Hildburghausen’s Army of the Reich, which had entered Thuringia.',
          fuentes: [0],
        },
        {
          titulo: 'Seydlitz’s cavalry',
          texto: 'On 5 November at least 41,000 French and imperial troops faced 21,000 Prussians, but their two commanders were at odds. Frederick feigned a retreat and the allies pursued in disorder. Friedrich Wilhelm von Seydlitz’s cavalry charged and the Prussian infantry completed the rout.',
          fuentes: [0, 1],
        },
        {
          titulo: 'The consequences',
          texto: 'In less than two hours the Prussians inflicted 7,000 casualties for the loss of about 550 men. Encouraged by Rossbach, the British government repudiated the Convention of Klosterzeven and reinforced its Hanoverian army. A month later Frederick defeated the Austrians at Leuthen.',
          fuentes: [0],
        },
      ],
    },
  },
  {
    id: 'valmy-1792',
    fecha: 'key706-valmy-1792',
    tipo: 'batalla',
    anioAtlas: 1792,
    personas: ['FREDWIL2PRU', 'KARLWILHFERDBRUNSWICK', 'LUIS16FRA'],
    territorios: ['Francia', 'Prusia'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Battle of Valmy',
        url: BRIT('Battle-of-Valmy'),
        localizador: 'Artículo completo: Declaración de Pillnitz, invasión prusiana, Dumouriez y Kellermann, cañoneo del 20 de septiembre, Goethe y pérdidas.',
        localizadorEn: 'Whole article: the Declaration of Pillnitz, the Prussian invasion, Dumouriez and Kellermann, the cannonade of 20 September, Goethe and losses.',
      },
      {
        titulo: 'History of War · Battle of Valmy',
        url: HOW('valmy'),
        localizador: 'Artículo: avance de Brunswick tras Longwy y Verdún, posiciones en Valmy y retirada prusiana.',
        localizadorEn: 'Article: Brunswick’s advance after Longwy and Verdun, the positions at Valmy and the Prussian withdrawal.',
      },
    ],
    es: {
      slug: 'batalla-de-valmy',
      nombre: 'Batalla de Valmy',
      lugar: 'Valmy, Champaña',
      resumen: 'Los ejércitos de la Francia revolucionaria detuvieron la marcha prusiana sobre París.',
      secciones: [
        {
          titulo: 'La marcha sobre París',
          texto: 'Tras la declaración de guerra francesa de abril de 1792, un ejército prusiano mandado por el duque de Brunswick invadió el este de Francia en agosto y tomó Longwy y Verdún. Su objetivo era llegar a París y restaurar la monarquía de Luis XVI.',
          fuentes: [0, 1],
        },
        {
          titulo: 'El cañoneo',
          texto: 'Dumouriez se situó en la ruta prusiana y Kellermann ocupó las alturas de Valmy, junto a un molino. El 20 de septiembre, tras disiparse la niebla, la artillería de ambos bandos intercambió fuego. Brunswick lanzó a su infantería dos veces; la línea francesa resistió al grito de «¡Viva la nación!» y los prusianos se retiraron.',
          fuentes: [0],
        },
        {
          titulo: 'Una nueva era',
          texto: 'Las bajas fueron escasas en ambos bandos, pero los prusianos abandonaron poco después el territorio francés y la Revolución se salvó. Goethe, testigo de la batalla, escribió que aquel día empezaba una nueva época de la historia del mundo.',
          fuentes: [0, 1],
        },
      ],
    },
    en: {
      slug: 'battle-of-valmy',
      nombre: 'Battle of Valmy',
      lugar: 'Valmy, Champagne',
      resumen: 'The armies of revolutionary France halted the Prussian march on Paris.',
      secciones: [
        {
          titulo: 'The march on Paris',
          texto: 'After France declared war in April 1792, a Prussian army under the duke of Brunswick invaded eastern France in August and took Longwy and Verdun. Its aim was to reach Paris and restore Louis XVI’s monarchy.',
          fuentes: [0, 1],
        },
        {
          titulo: 'The cannonade',
          texto: 'Dumouriez placed his troops across the Prussian line of march and Kellermann took the high ground at Valmy, by a windmill. On 20 September, once the mist cleared, the two artilleries exchanged fire. Brunswick twice sent his infantry forward; the French line held, crying “Vive la nation!”, and the Prussians fell back.',
          fuentes: [0],
        },
        {
          titulo: 'A new era',
          texto: 'Casualties were light on both sides, but the Prussians soon left French territory and the Revolution was saved. Goethe, who witnessed the battle, wrote that a new era in the history of the world began that day.',
          fuentes: [0, 1],
        },
      ],
    },
  },
  {
    id: 'marengo-1800',
    fecha: 'key706-marengo-1800',
    tipo: 'batalla',
    anioAtlas: 1800,
    personas: ['NAPOLEON1', 'FRAN2HRE'],
    territorios: ['Francia', 'Austria', 'Milán'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Battle of Marengo',
        url: BRIT('Battle-of-Marengo'),
        localizador: 'Artículo completo: paso de los Alpes, dispersión francesa, avance de Melas, contraataque de Desaix y Kellermann, armisticio y pérdidas.',
        localizadorEn: 'Whole article: the Alpine crossing, French dispersal, Melas’s advance, Desaix’s and Kellermann’s counterattack, the armistice and losses.',
      },
      {
        titulo: 'History of War · Battle of Marengo',
        url: HOW('marengo'),
        localizador: 'Artículo: campaña de 1800 y desarrollo de la batalla.',
        localizadorEn: 'Article: the 1800 campaign and the course of the battle.',
      },
    ],
    es: {
      slug: 'batalla-de-marengo',
      nombre: 'Batalla de Marengo',
      lugar: 'Marengo, cerca de Alessandria, Piamonte',
      resumen: 'Bonaparte, primer cónsul, arrancó una victoria ajustada a los austriacos de Melas y aseguró su poder en París.',
      secciones: [
        {
          titulo: 'Tras los Alpes',
          texto: 'En mayo de 1800 Napoleón Bonaparte cruzó los Alpes y cortó las comunicaciones del general austriaco Melas con Austria. Creyendo que Melas estaba en Turín, dispersó destacamentos para buscarlo; pero el ejército austriaco seguía en Alessandria y la mañana del 14 de junio salió a la llanura de Marengo.',
          fuentes: [0, 1],
        },
        {
          titulo: 'De la retirada al contraataque',
          texto: 'Los franceses, dispersos, solo pudieron oponer una resistencia fragmentaria y se retiraron por la llanura. Hacia las cinco de la tarde llegó la división de Desaix, que murió casi al instante; su ataque frenó a los austriacos, y la carga de la caballería de Kellermann contra el flanco de la columna de Zach provocó el pánico. Al anochecer los austriacos se retiraban.',
          fuentes: [0, 1],
        },
        {
          titulo: 'El fin de la Segunda Coalición',
          texto: 'Al día siguiente Melas aceptó un armisticio y cedió el norte de Italia al oeste del Mincio. La derrota fue el principio del fin de la Segunda Coalición: Austria firmó la paz de Lunéville en 1801 y Gran Bretaña la de Amiens en 1802.',
          fuentes: [0],
        },
      ],
    },
    en: {
      slug: 'battle-of-marengo',
      nombre: 'Battle of Marengo',
      lugar: 'Marengo, near Alessandria, Piedmont',
      resumen: 'First Consul Bonaparte snatched a narrow victory over Melas’s Austrians and secured his power in Paris.',
      secciones: [
        {
          titulo: 'Across the Alps',
          texto: 'In May 1800 Napoleon Bonaparte crossed the Alps and cut the Austrian general Melas off from Austria. Believing Melas to be at Turin, he sent detachments out to find him; but the Austrian army was still at Alessandria, and on the morning of 14 June it marched out onto the plain of Marengo.',
          fuentes: [0, 1],
        },
        {
          titulo: 'From retreat to counterattack',
          texto: 'The dispersed French could offer only fragmentary resistance and fell back across the plain. At about five in the afternoon Desaix’s division arrived; Desaix fell almost at once, but his attack checked the Austrians, and Kellermann’s cavalry charge into the flank of Zach’s column turned surprise into panic. By nightfall the Austrians were in retreat.',
          fuentes: [0, 1],
        },
        {
          titulo: 'The end of the Second Coalition',
          texto: 'The next day Melas accepted an armistice ceding northern Italy west of the Mincio. The defeat was the beginning of the end of the Second Coalition: Austria made peace at Lunéville in 1801 and Britain at Amiens in 1802.',
          fuentes: [0],
        },
      ],
    },
  },
  {
    id: 'jena-1806',
    fecha: 'key706-jena-1806',
    tipo: 'batalla',
    anioAtlas: 1806,
    personas: ['NAPOLEON1', 'FREDWIL3PRU', 'KARLWILHFERDBRUNSWICK'],
    territorios: ['Francia', 'Prusia', 'Sajonia'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Battle of Jena',
        url: BRIT('Battle-of-Jena'),
        localizador: 'Artículo completo: alianza prusiano-rusa, maniobra francesa, combates de Jena y Auerstedt, bajas y paz de Tilsit.',
        localizadorEn: 'Whole article: the Prussian-Russian alliance, the French manoeuvre, the fighting at Jena and Auerstedt, losses and the Treaty of Tilsit.',
      },
      {
        titulo: 'History of War · Battle of Jena',
        url: HOW('jena'),
        localizador: 'Artículo: campaña de octubre de 1806 y desarrollo de la batalla.',
        localizadorEn: 'Article: the October 1806 campaign and the course of the battle.',
      },
    ],
    es: {
      slug: 'batallas-de-jena-y-auerstedt',
      nombre: 'Batallas de Jena y Auerstedt',
      lugar: 'Jena y Auerstedt, Turingia',
      resumen: 'Napoleón y Davout destrozaron el mismo día los dos ejércitos de Prusia.',
      alias: ['Batalla de Jena'],
      secciones: [
        {
          titulo: 'Prusia entra en guerra',
          texto: 'Federico Guillermo III se preparó para la guerra tras aliarse en secreto con Rusia en julio de 1806. En octubre, mientras el ejército prusiano-sajón del duque de Brunswick avanzaba despacio por Sajonia, Napoleón marchó rápidamente hacia el norte para cortarle el paso hacia el Elba antes de que llegaran los rusos.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Dos batallas en un día',
          texto: 'El 14 de octubre Napoleón atacó en Jena al cuerpo del príncipe de Hohenlohe y a las tres de la tarde lo había barrido del campo. Unos 21 kilómetros al norte, en Auerstedt, el mariscal Davout, con 26.000 hombres, resistió los ataques del grueso prusiano. Brunswick cayó herido de muerte y, a las cuatro, el ejército prusiano se había desintegrado.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Prusia, reducida a la mitad',
          texto: 'Además de unas 24.000 bajas, los prusianos y sajones perdieron unos 20.000 prisioneros. Napoleón completó la conquista de Prusia en seis semanas, y en la paz de Tilsit de julio de 1807 el reino quedó reducido a la mitad.',
          fuentes: [0],
        },
      ],
    },
    en: {
      slug: 'battles-of-jena-and-auerstedt',
      nombre: 'Battles of Jena and Auerstedt',
      lugar: 'Jena and Auerstedt, Thuringia',
      resumen: 'On a single day Napoleon and Davout shattered both of Prussia’s armies.',
      alias: ['Battle of Jena'],
      secciones: [
        {
          titulo: 'Prussia goes to war',
          texto: 'Frederick William III prepared for war after a secret alliance with Russia in July 1806. In October, as the duke of Brunswick’s Prussian-Saxon army moved slowly through Saxony, Napoleon marched rapidly north to cut it off from the Elbe before the Russians could arrive.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Two battles in one day',
          texto: 'On 14 October Napoleon attacked Prince Hohenlohe’s corps at Jena and by three in the afternoon had swept it from the field. Some 21 km to the north, at Auerstedt, Marshal Davout with 26,000 men held off the main Prussian army. Brunswick was mortally wounded and by four o’clock the Prussian army had disintegrated.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Prussia halved',
          texto: 'Besides some 24,000 casualties, the Prussians and Saxons lost about 20,000 prisoners. Napoleon completed the conquest of Prussia within six weeks, and the Treaty of Tilsit in July 1807 cut the kingdom to half its size.',
          fuentes: [0],
        },
      ],
    },
  },
  {
    id: 'wagram-1809',
    fecha: 'key706-wagram-1809',
    tipo: 'batalla',
    anioAtlas: 1809,
    personas: ['NAPOLEON1', 'FRAN2HRE', 'CARLOSTESCHEN'],
    territorios: ['Francia', 'Austria'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Battle of Wagram',
        url: BRIT('Battle-of-Wagram'),
        localizador: 'Artículo completo: Aspern-Essling, despliegue en el Marchfeld, ataques del 5 y 6 de julio, bajas y armisticio.',
        localizadorEn: 'Whole article: Aspern-Essling, the deployment on the Marchfeld, the attacks of 5 and 6 July, losses and the armistice.',
      },
      {
        titulo: 'History of War · Battle of Wagram',
        url: HOW('wagram'),
        localizador: 'Artículo: campaña de 1809 y desarrollo de los dos días de batalla.',
        localizadorEn: 'Article: the 1809 campaign and the course of the two days of battle.',
      },
    ],
    es: {
      slug: 'batalla-de-wagram',
      nombre: 'Batalla de Wagram',
      lugar: 'Wagram, en el Marchfeld, al nordeste de Viena',
      resumen: 'Napoleón venció al archiduque Carlos y obligó a Austria a pedir el armisticio.',
      secciones: [
        {
          titulo: 'Después de Aspern-Essling',
          texto: 'Derrotado en Aspern-Essling en mayo de 1809, Napoleón necesitaba una victoria para impedir una nueva coalición. El archiduque Carlos, hermano del emperador Francisco, desplegó a unos 158.000 austriacos en un frente de 23 kilómetros con Wagram en el centro, a la espera de los refuerzos de su hermano Juan.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Dos días en el Marchfeld',
          texto: 'La tarde del 5 de julio, tras cruzar el Danubio, Napoleón atacó las posiciones austriacas y fue rechazado. El 6 el archiduque intentó envolver el flanco sur francés, pero Napoleón lo reforzó, triunfó en el norte y lanzó el asalto final contra el centro, que se partió. Cuando llegó el archiduque Juan, el ejército de Carlos ya se retiraba.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Schönbrunn',
          texto: 'La mayor concentración de artillería empleada hasta entonces causó más de 40.000 bajas austriacas y unas 34.000 francesas. Cuatro días después Carlos pidió un armisticio, al que siguió en octubre el tratado de Schönbrunn.',
          fuentes: [0],
        },
      ],
    },
    en: {
      slug: 'battle-of-wagram',
      nombre: 'Battle of Wagram',
      lugar: 'Wagram, on the Marchfeld, northeast of Vienna',
      resumen: 'Napoleon defeated Archduke Charles and forced Austria to seek an armistice.',
      secciones: [
        {
          titulo: 'After Aspern-Essling',
          texto: 'Defeated at Aspern-Essling in May 1809, Napoleon needed a victory to prevent a new coalition. Archduke Charles, brother of Emperor Francis, deployed some 158,000 Austrians on a 23 km front with Wagram at its centre, awaiting reinforcements from his brother John.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Two days on the Marchfeld',
          texto: 'On the evening of 5 July, having crossed the Danube, Napoleon attacked the Austrian positions and was beaten back. On the 6th the archduke tried to envelop the French southern flank, but Napoleon reinforced it, succeeded in the north and launched the final assault on the centre, which split. By the time Archduke John appeared, Charles’s army was already retreating.',
          fuentes: [0, 1],
        },
        {
          titulo: 'Schönbrunn',
          texto: 'The heaviest concentration of artillery yet used caused more than 40,000 Austrian and about 34,000 French casualties. Four days later Charles asked for an armistice, followed in October by the Treaty of Schönbrunn.',
          fuentes: [0],
        },
      ],
    },
  },
  {
    id: 'leipzig-1813',
    fecha: 'key706-leipzig-1813',
    tipo: 'batalla',
    anioAtlas: 1813,
    personas: ['NAPOLEON1', 'ALEXANDER1RUS', 'FREDWIL3PRU', 'FRAN2HRE'],
    territorios: ['Francia', 'Rusia', 'Prusia', 'Austria', 'Suecia', 'Sajonia'],
    fuentes: [
      {
        titulo: 'Encyclopaedia Britannica · Battle of Leipzig',
        url: BRIT('Battle-of-Leipzig'),
        localizador: 'Artículo completo: fuerzas y mandos, combates del 16 y el 18 de octubre, voladura del puente del Elster y pérdidas.',
        localizadorEn: 'Whole article: forces and commanders, the fighting on 16 and 18 October, the blowing of the Elster bridge and losses.',
      },
      {
        titulo: 'History of War · Battle of Leipzig',
        url: HOW('leipzig'),
        localizador: 'Artículo: campaña de 1813 y retirada francesa.',
        localizadorEn: 'Article: the 1813 campaign and the French retreat.',
      },
    ],
    es: {
      slug: 'batalla-de-leipzig',
      nombre: 'Batalla de Leipzig',
      lugar: 'Leipzig, Sajonia',
      resumen: 'Austriacos, prusianos, rusos y suecos derrotaron a Napoleón y acabaron con el poder francés en Alemania.',
      alias: ['Batalla de las Naciones'],
      secciones: [
        {
          titulo: 'La campaña de 1813',
          texto: 'Tras la retirada de Rusia, Napoleón abrió una nueva ofensiva en Alemania, pero no tomó Berlín y tuvo que retroceder al oeste del Elba. Cuando los aliados amenazaron sus comunicaciones, concentró sus fuerzas, unos 185.000 hombres, en Leipzig. Le rodeaban unos 320.000 austriacos, prusianos, rusos y suecos al mando de Schwarzenberg, Blücher, Bennigsen y el príncipe heredero sueco Bernadotte.',
          fuentes: [0, 1],
        },
        {
          titulo: 'La batalla de las Naciones',
          texto: 'El 16 de octubre Napoleón contuvo los ataques de Schwarzenberg y Blücher sin derrotarlos. El 17 llegaron Bennigsen y Bernadotte. El 18 más de 300.000 aliados atacaron el perímetro de la ciudad y, tras nueve horas, empujaron a los franceses hasta los arrabales.',
          fuentes: [0],
        },
        {
          titulo: 'El puente del Elster',
          texto: 'En la madrugada del 19 Napoleón inició la retirada por el único puente sobre el Elster. Un cabo lo voló antes de tiempo y unos 30.000 franceses quedaron atrapados en la ciudad. La batalla puso fin al dominio francés al este del Rin.',
          fuentes: [0, 1],
        },
      ],
    },
    en: {
      slug: 'battle-of-leipzig',
      nombre: 'Battle of Leipzig',
      lugar: 'Leipzig, Saxony',
      resumen: 'Austrians, Prussians, Russians and Swedes defeated Napoleon and ended French power in Germany.',
      alias: ['Battle of the Nations'],
      secciones: [
        {
          titulo: 'The 1813 campaign',
          texto: 'After the retreat from Russia, Napoleon opened a new offensive in Germany, but failed to take Berlin and had to fall back west of the Elbe. When the allies threatened his communications, he concentrated about 185,000 men at Leipzig. Around him stood some 320,000 Austrians, Prussians, Russians and Swedes under Schwarzenberg, Blücher, Bennigsen and the Swedish crown prince Bernadotte.',
          fuentes: [0, 1],
        },
        {
          titulo: 'The Battle of the Nations',
          texto: 'On 16 October Napoleon held off Schwarzenberg’s and Blücher’s attacks without defeating either. On the 17th Bennigsen and Bernadotte arrived. On the 18th more than 300,000 allied troops converged on the city’s perimeter and, after nine hours, pushed the French back into the suburbs.',
          fuentes: [0],
        },
        {
          titulo: 'The Elster bridge',
          texto: 'Early on the 19th Napoleon began to retreat over the single bridge across the Elster. A corporal blew it up too soon, trapping some 30,000 French troops in the city. The battle ended the French Empire east of the Rhine.',
          fuentes: [0, 1],
        },
      ],
    },
  },
];
