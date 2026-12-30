// V17 · The questions with a page of their own. `kin` draws the closest tie between two people; `scene` places the people
// of a longer chart by hand (generation by generation) and its lines are checked against the recorded parents and
// marriages; `monarcas`, `bodas` and `reparto` are the charts that are not one tree. Sections name their sources by position in `fuentes`.
const rah = (titulo, path, es, en) => ({titulo: `Real Academia de la Historia · Historia Hispánica · ${titulo}`, url: `https://historia-hispanica.rah.es/biografias/${path}`, es, en});
const treccani = (titulo, path, es, en) => ({titulo: `Treccani · Enciclopedia Italiana · ${titulo}`, url: `https://www.treccani.it/enciclopedia/${path}_(Enciclopedia-Italiana)/`, es, en});

export const PREGUNTAS = [
  {
    id: 'carlos-v-enrique-viii', tema: 'parentescos', kin: ['CARLOS5', 'ENRIQ8ING'], cartel: ['CARLOS5', 'ENRIQ8ING'],
    personas: ['CARLOS5', 'ENRIQ8ING', 'CATARAG', 'MARIA1ING', 'JUANA1CAST'], eventos: ['burgos-1497'], enlazar: ['JUANGASTE', 'JOHNBEAUFORT1', 'ARTUROGALES', 'FEL1CAST', 'FEL2ESP'],
    es: {
      pregunta: '¿Qué parentesco tenían Carlos V y Enrique VIII?', corta: 'Enrique VIII era tío político de Carlos V',
      respuesta: 'Enrique VIII era tío político de Carlos V. Su primera esposa, Catalina de Aragón, era hermana de Juana I de Castilla, la madre del emperador. También los unía un antepasado lejano, Juan de Gante.',
      pie: 'Fernando e Isabel eran abuelos de Carlos V y suegros de Enrique VIII.',
      secciones: [
        {titulo: 'Dos hermanas y dos coronas', fuentes: [0, 1], texto: 'Catalina de Aragón y Juana I de Castilla eran hijas de los Reyes Católicos. Juana se casó en 1496 con Felipe I de Castilla y fue la madre de Carlos V. Catalina se casó primero con Arturo de Gales, que murió en 1502, y en 1509 con su hermano, Enrique VIII de Inglaterra. Desde ese día el rey inglés fue tío político del futuro emperador, que tenía nueve años.'},
        {titulo: 'Un divorcio en la familia', fuentes: [1, 2], texto: 'De los hijos de Enrique y Catalina solo sobrevivió María I de Inglaterra, prima hermana de Carlos V. Cuando el rey quiso anular el matrimonio, la reina era la tía del monarca más poderoso de Europa. Enrique acabó rompiendo con Roma, y su hija María se casó años después con Felipe II de España, hijo de Carlos.'},
        {titulo: 'El antepasado común', fuentes: [], texto: 'Los dos descendían además de Juan de Gante, duque de Lancaster, cinco generaciones atrás. Carlos V venía de su hija Catalina, reina de Castilla. Enrique VIII, de su hijo Juan Beaufort.'},
      ],
    },
    en: {
      pregunta: 'How were Charles V and Henry VIII related?', corta: 'Henry VIII was Charles V’s uncle by marriage',
      respuesta: 'Henry VIII was Charles V’s uncle by marriage. His first wife, Catherine of Aragon, was the sister of Joanna of Castile, the emperor’s mother. They also shared a distant ancestor, John of Gaunt.',
      pie: 'Ferdinand and Isabella were Charles V’s grandparents and Henry VIII’s parents-in-law.',
      secciones: [
        {titulo: 'Two sisters and two crowns', fuentes: [0, 1], texto: 'Catherine of Aragon and Joanna of Castile were daughters of the Catholic Monarchs. In 1496 Joanna married Philip the Handsome, and she was the mother of Charles V. Catherine first married Arthur, Prince of Wales, who died in 1502, and in 1509 his brother, Henry VIII of England. From that day the English king was uncle by marriage to the future emperor, then nine years old.'},
        {titulo: 'A divorce in the family', fuentes: [1, 2], texto: 'Of Henry and Catherine’s children only Mary I of England survived. She was Charles V’s first cousin. When the king sought to annul the marriage, the queen was the aunt of the most powerful monarch in Europe. Henry eventually broke with Rome, and years later his daughter Mary married Charles’s son, Philip II of Spain.'},
        {titulo: 'The ancestor they shared', fuentes: [], texto: 'Both men also descended from John of Gaunt, Duke of Lancaster, five generations back. Charles V came from his daughter Catherine, queen of Castile. Henry VIII came from his son John Beaufort.'},
      ],
    },
    fuentes: [
      rah('Catalina de Aragón', '10278-catalina-de-aragon', 'Padres, matrimonios de 1501 y 1509, regencia y anulación.', 'Parents, marriages of 1501 and 1509, regency and annulment.'),
      treccani('Caterina d’Aragona, regina d’Inghilterra', 'caterina-d-aragona-regina-d-inghilterra', 'Carlos V como sobrino de la reina; de sus hijos solo quedó viva María.', 'Charles V as the queen’s nephew; of her children only Mary survived.'),
      {titulo: 'The Royal Family · Henry VIII (r. 1509–1547)', url: 'https://www.royal.uk/henry-viii', es: 'Matrimonio de 1509 y Carlos V, sobrino de Catalina.', en: 'Marriage of 1509 and Charles V as Catherine’s nephew.'},
    ],
  },
  {
    id: 'maria-estuardo-isabel-i', tema: 'parentescos', kin: ['MARIAESTUARDO', 'ISABEL1ING'], cartel: ['MARIAESTUARDO', 'ISABEL1ING'],
    personas: ['MARIAESTUARDO', 'ISABEL1ING', 'JACOBO5ESCOCIA', 'MARGARETTUDOR', 'ENRIQ7ING', 'JACOBO1ING'], enlazar: ['ENRIQ8ING'], historias: ['la-ejecucion-de-maria-estuardo'],
    es: {
      pregunta: '¿Qué parentesco tenían María Estuardo e Isabel I?', corta: 'Isabel I era prima hermana de Jacobo V, el padre de María Estuardo',
      respuesta: 'Isabel I de Inglaterra era prima hermana de Jacobo V de Escocia, el padre de María Estuardo. No eran hermanas ni primas hermanas entre sí: Isabel pertenecía a la generación del padre de María. Las dos descendían de Enrique VII de Inglaterra.',
      pie: 'Enrique VII era bisabuelo de María Estuardo y abuelo de Isabel I.',
      cortos: {MARIAESTUARDO: 'María Estuardo'}, alias: {'María Estuardo': 'MARIAESTUARDO'},
      secciones: [
        {titulo: 'Una boda entre Escocia e Inglaterra', fuentes: [0], texto: 'Margarita Tudor, hija mayor de Enrique VII, se casó con Jacobo IV de Escocia. Su hijo fue Jacobo V y su nieta, María Estuardo. El hermano de Margarita, Enrique VIII, fue el padre de Isabel I. Los hijos de los dos hermanos, Jacobo e Isabel, eran por tanto primos hermanos.'},
        {titulo: 'Un parentesco peligroso', fuentes: [0], texto: 'Por ser bisnieta de Enrique VII, María podía aspirar también al trono inglés. En 1568, vencida en Escocia, buscó refugio en Inglaterra y confió en la ayuda de su pariente. Isabel la mantuvo cautiva diecinueve años. María fue el centro de varias conspiraciones católicas, y el 8 de febrero de 1587 fue ejecutada en Fotheringhay.'},
        {titulo: 'El hijo de una heredó a la otra', fuentes: [1], texto: 'Isabel murió sin hijos en 1603. La corona pasó a Jacobo I de Inglaterra, que ya era rey de Escocia y era el hijo de María Estuardo. El parentesco que había enfrentado a las dos reinas unió a sus reinos bajo un mismo monarca.'},
      ],
    },
    en: {
      pregunta: 'How were Mary, Queen of Scots, and Elizabeth I related?', corta: 'Elizabeth I was a first cousin of James V, Mary’s father',
      respuesta: 'Elizabeth I of England was a first cousin of James V of Scotland, the father of Mary, Queen of Scots. They were neither sisters nor first cousins of each other: Elizabeth belonged to the generation of Mary’s father. Both descended from Henry VII of England.',
      pie: 'Henry VII was Mary’s great-grandfather and Elizabeth’s grandfather.',
      cortos: {MARIAESTUARDO: 'Mary, Queen of Scots'},
      secciones: [
        {titulo: 'A marriage between Scotland and England', fuentes: [0], texto: 'Margaret Tudor, the eldest daughter of Henry VII, married James IV of Scotland. Her son was James V and her granddaughter was Mary, Queen of Scots. Margaret’s brother, Henry VIII, was the father of Elizabeth I. The children of the brother and the sister, James and Elizabeth, were therefore first cousins.'},
        {titulo: 'A dangerous relationship', fuentes: [0], texto: 'As a great-granddaughter of Henry VII, Mary could also aspire to the English throne. In 1568, defeated in Scotland, she sought refuge in England and counted on her relative’s help. Elizabeth kept her captive for nineteen years. Mary became the focus of several Catholic plots, and on 8 February 1587 she was executed at Fotheringhay.'},
        {titulo: 'The son of one succeeded the other', fuentes: [1], texto: 'Elizabeth died childless in 1603. The crown passed to James I of England, who was already king of Scots and was the son of Mary, Queen of Scots. The kinship that had set the two queens against each other brought their kingdoms under one monarch.'},
      ],
    },
    fuentes: [
      {titulo: 'The Royal Family · Mary, Queen of Scots (r. 1542–1567)', url: 'https://www.royal.uk/mary-queen-scots-r1542-1567', es: 'Bisnieta de Enrique VII, derechos al trono inglés, cautiverio de diecinueve años y ejecución.', en: 'Great-granddaughter of Henry VII, claim to the English throne, nineteen years of captivity and execution.'},
      {titulo: 'The Royal Family · James I (r. 1603–1625)', url: 'https://www.royal.uk/james-i', es: 'Hijo de María Estuardo y sucesor de Isabel I en 1603.', en: 'Son of Mary, Queen of Scots, and successor of Elizabeth I in 1603.'},
    ],
  },
  {
    id: 'napoleon-maria-antonieta', tema: 'parentescos', kin: ['NAPOLEON1', 'MARIAANTONIETA'], cartel: ['NAPOLEON1', 'MARIAANTONIETA'],
    personas: ['NAPOLEON1', 'MARIALUISAAUSTRIAPARMA', 'MARIAANTONIETA', 'FRAN2HRE', 'LEOP2HRE', 'MARIATERESAHAB'], enlazar: ['LUIS16FRA'], eventos: ['versalles-1770'],
    es: {
      pregunta: '¿Qué parentesco tenían Napoleón y María Antonieta?', corta: 'Napoleón se casó con María Luisa de Austria, sobrina nieta de María Antonieta',
      respuesta: 'Napoleón era sobrino nieto político de María Antonieta. En 1810 se casó con María Luisa de Austria, nieta de Leopoldo II, hermano de la reina. No tenían parentesco de sangre conocido, y la reina había muerto diecisiete años antes de la boda.',
      pie: 'María Antonieta era tía abuela de María Luisa, la segunda esposa de Napoleón.',
      cortos: {NAPOLEON1: 'Napoleón', LEOP2HRE: 'Leopoldo II', FRAN2HRE: 'Francisco II', FRAN1HRE: 'Francisco I', MARIAANTONIETA: 'María Antonieta'}, alias: {'Napoleón': 'NAPOLEON1', 'María Antonieta': 'MARIAANTONIETA'},
      secciones: [
        {titulo: 'Una familia de Viena', fuentes: [0], texto: 'María Teresa de Austria fue la madre de Leopoldo II y de María Antonieta. El hijo de Leopoldo, Francisco II, fue el padre de María Luisa. La archiduquesa era además sobrina nieta de la reina por los dos lados, porque también su madre era sobrina de María Antonieta.'},
        {titulo: 'La segunda archiduquesa en París', fuentes: [0, 1], texto: 'María Antonieta de Austria murió en la guillotina en octubre de 1793, cuando María Luisa no había cumplido dos años. La niña creció entre guerras contra Francia y aprendió a detestar a Napoleón, al que llamaba «el ogro corso». Aun así, su matrimonio selló en 1810 la paz entre los dos imperios.'},
        {titulo: 'Un emperador dentro de la familia', fuentes: [0], texto: 'La boda emparentó a Napoleón I también con Luis XVI de Francia, el marido de María Antonieta. El rey guillotinado pasó a ser tío abuelo político de la nueva emperatriz.'},
      ],
    },
    en: {
      pregunta: 'How were Napoleon and Marie Antoinette related?', corta: 'Napoleon married Marie Louise of Austria, Marie Antoinette’s great-niece',
      respuesta: 'Napoleon was Marie Antoinette’s great-nephew by marriage. In 1810 he married Marie Louise of Austria, a granddaughter of Leopold II, the queen’s brother. They had no known tie of blood, and the queen had died seventeen years before the wedding.',
      pie: 'Marie Antoinette was the great-aunt of Marie Louise, Napoleon’s second wife.',
      cortos: {NAPOLEON1: 'Napoleon', LEOP2HRE: 'Leopold II', FRAN2HRE: 'Francis II', FRAN1HRE: 'Francis I', MARIAANTONIETA: 'Marie Antoinette'}, alias: {'Napoleon': 'NAPOLEON1', 'Marie Antoinette': 'MARIAANTONIETA'},
      secciones: [
        {titulo: 'A family from Vienna', fuentes: [0], texto: 'Maria Theresa of Austria was the mother of Leopold II and of Marie Antoinette. Leopold’s son, Francis II, was the father of Marie Louise. The archduchess was the queen’s great-niece on both sides, because her mother was also a niece of Marie Antoinette.'},
        {titulo: 'The second archduchess in Paris', fuentes: [0, 1], texto: 'Marie Antoinette died on the guillotine in October 1793, before Marie Louise had turned two. The girl grew up amid wars against France and learned to loathe Napoleon, whom she called “the Corsican ogre”. Even so, in 1810 her marriage sealed the peace between the two empires.'},
        {titulo: 'An emperor in the family', fuentes: [0], texto: 'The wedding also made Napoleon I a relative by marriage of Louis XVI of France, Marie Antoinette’s husband. The guillotined king became the new empress’s great-uncle by marriage.'},
      ],
    },
    fuentes: [
      {titulo: 'Fondation Napoléon · Marie-Louise de Habsbourg-Lorraine', url: 'https://www.napoleon.org/histoire-des-2-empires/biographies/marie-louise-de-habsbourg-lorraine-1791-1847-archiduchesse-dautriche-imperatrice-des-francais-1810-1815/', es: 'Padres, abuela y tía común, infancia en Viena y matrimonio con Napoleón.', en: 'Parents, shared grandmother and aunt, childhood in Vienna and marriage to Napoleon.'},
      {titulo: 'Die Welt der Habsburger · The Queen of France', url: 'https://www.habsburger.net/en/chapter/queen-france', es: 'Matrimonio de María Antonieta, impopularidad y ejecución.', en: 'Marie Antoinette’s marriage, unpopularity and execution.'},
    ],
  },
  {
    id: 'habsburgo-espana', tema: 'tronos', cartel: ['ISAB1CAST', 'CARLOS5'],
    scene: {filas: [[['FERN2ARAG', 1], ['ISAB1CAST', 2]], [['JUANASTURIAS', 0], ['ISABARAGINF', 1], ['JUANA1CAST', 2], ['FEL1CAST', 3]], [['MIGPAZ', 1], ['CARLOS5', 2.5]]], parejas: [['FERN2ARAG', 'ISAB1CAST'], ['JUANA1CAST', 'FEL1CAST']], destacadas: ['JUANA1CAST', 'CARLOS5']},
    personas: ['ISAB1CAST', 'FERN2ARAG', 'JUANASTURIAS', 'MIGPAZ', 'JUANA1CAST', 'FEL1CAST', 'CARLOS5'], enlazar: ['ISABARAGINF', 'MAXIM1', 'MARIABORG'], eventos: ['lier-1496', 'burgos-1497'], historias: ['los-trastamara-de-montiel-a-los-reyes-catolicos'],
    es: {
      pregunta: '¿Cómo llegaron los Habsburgo al trono de España?', corta: 'Por el matrimonio de Juana de Castilla con Felipe el Hermoso y la muerte de los herederos que iban delante',
      respuesta: 'Los Habsburgo llegaron por una boda y tres muertes. Juana I de Castilla se casó en 1496 con Felipe el Hermoso cuando tenía dos hermanos mayores. Entre 1497 y 1500 murieron los dos y el único nieto que iba delante de ella. Su hijo, Carlos V, heredó Castilla y Aragón, y ahí terminó la dinastía Trastámara.',
      pie: 'Juan, Isabel y Miguel iban por delante de Juana en la sucesión.',
      notas: {JUANASTURIAS: 'murió en 1497', ISABARAGINF: 'murió en 1498', MIGPAZ: 'murió en 1500'},
      cortos: {JUANASTURIAS: 'Príncipe Juan', MIGPAZ: 'Miguel de la Paz', FEL1CAST: 'Felipe el Hermoso'}, alias: {'Felipe el Hermoso': 'FEL1CAST', 'Miguel de la Paz': 'MIGPAZ', 'Margarita de Austria': 'MARGAUTLAND'},
      secciones: [
        {titulo: 'Una alianza, no una herencia', fuentes: [0, 1], texto: 'Los Reyes Católicos buscaron la alianza del emperador Maximiliano I contra Francia y acordaron en 1495 una doble boda. Su heredero, Juan de Aragón y Castilla, se casaría con Margarita de Austria, y Juana I de Castilla con Felipe I de Castilla, llamado el Hermoso. Nadie esperaba entonces que Juana llegara a reinar.'},
        {titulo: 'Tres muertes en tres años', fuentes: [2], texto: 'El príncipe Juan murió en octubre de 1497 y su hija nació muerta. La siguiente era su hermana Isabel, reina de Portugal, que murió en 1498 al dar a luz. Su hijo, Miguel de la Paz, fue durante dos años el heredero de Castilla, Aragón y Portugal. Murió en 1500, y Juana pasó a encabezar la sucesión. Ese mismo año había nacido en Gante su hijo Carlos.'},
        {titulo: 'De los Trastámara a los Austrias', fuentes: [2, 3], texto: 'Isabel I de Castilla murió en 1504 y Juana heredó Castilla. Fernando II de Aragón gobernó después el reino en nombre de su hija y murió en 1516. Carlos V tomó entonces el título de rey junto a su madre, que vivió apartada en Tordesillas hasta 1555. Castilla y Aragón siguieron siendo coronas distintas, pero ya tenían un mismo rey Habsburgo.'},
      ],
    },
    en: {
      pregunta: 'How did the Habsburgs come to rule Spain?', corta: 'Through the marriage of Joanna of Castile and Philip the Handsome, and the deaths of the heirs before her',
      respuesta: 'The Habsburgs came to Spain through one wedding and three deaths. Joanna of Castile married Philip the Handsome in 1496, when she had an older brother and an older sister. Between 1497 and 1500 both died, and so did the only grandchild who stood before her. Her son, Charles V, inherited Castile and Aragon, and the Trastámara dynasty came to an end.',
      pie: 'John, Isabella and Miguel all stood before Joanna in the succession.',
      notas: {JUANASTURIAS: 'died in 1497', ISABARAGINF: 'died in 1498', MIGPAZ: 'died in 1500'},
      cortos: {JUANASTURIAS: 'Prince John', FEL1CAST: 'Philip the Handsome'}, alias: {'Margaret of Austria': 'MARGAUTLAND'},
      secciones: [
        {titulo: 'An alliance, not an inheritance', fuentes: [0, 1], texto: 'The Catholic Monarchs sought the alliance of Maximilian I against France and in 1495 agreed on a double wedding. Their heir, John, Prince of Asturias, would marry Margaret of Austria, and Joanna of Castile would marry Philip the Handsome. No one then expected Joanna to reign.'},
        {titulo: 'Three deaths in three years', fuentes: [2], texto: 'Prince John died in October 1497, and his daughter was stillborn. Next came his sister Isabella, queen of Portugal, who died in childbirth in 1498. For two years her son, Miguel da Paz, was heir to Castile, Aragon and Portugal. He died in 1500, and Joanna became first in line. Her son Charles had been born in Ghent that same year.'},
        {titulo: 'From the Trastámaras to the Habsburgs', fuentes: [2, 3], texto: 'Isabella I of Castile died in 1504 and Joanna inherited Castile. Ferdinand II of Aragon later governed the kingdom in his daughter’s name and died in 1516. Charles V then took the title of king alongside his mother, who lived in seclusion at Tordesillas until 1555. Castile and Aragon remained separate crowns, but they now shared a Habsburg king.'},
      ],
    },
    fuentes: [
      rah('Felipe I', '15711-felipe-i', 'Contrato de Malinas del 5 de noviembre de 1495 y encuentro en Lier en 1496.', 'Mechelen contract of 5 November 1495 and meeting at Lier in 1496.'),
      {titulo: 'Galería de las Colecciones Reales · Felipe I', url: 'https://www.galeriadelascoleccionesreales.es/monarca/felipe-i/ee2c131f-5105-05ad-c350-b18f174be8dd', es: 'Alianza con Maximiliano y boda en Lier.', en: 'Alliance with Maximilian and wedding at Lier.'},
      {titulo: 'Ministerio de Cultura · Juana I de Castilla', url: 'https://www.cultura.gob.es/dam/jcr%3Abf3c9279-fdaa-487e-9e84-6b0c7898fe45/folleto-juana-1-de-castilla.pdf#page=2', es: 'Muertes de Juan, Isabel y Miguel; herencia de Castilla en 1504.', en: 'Deaths of John, Isabella and Miguel; inheritance of Castile in 1504.'},
      treccani('Carlo V imperatore', 'carlo-v-imperatore', 'Herencia de Castilla y Aragón a la muerte de Fernando en 1516.', 'Inheritance of Castile and Aragon on Ferdinand’s death in 1516.'),
    ],
  },
  {
    id: 'borbones-espana', tema: 'tronos', cartel: ['CARLOS2ESP', 'FEL5ESP'],
    scene: {filas: [[['ISABELBORBON', 0.5], ['FEL4ESP', 1.5], ['MARIANAAUSTESP', 2.5]], [['LUIS14FRA', 0], ['MARIATERESAESP', 1], ['CARLOS2ESP', 2], ['MARGTERESAAUT', 3]], [['LUISDELFIN1661', 0.5], ['MARIAANTONIAAUT', 3]], [['FEL5ESP', 0.5], ['JOSEFERNANDOBAV', 3]]], parejas: [['ISABELBORBON', 'FEL4ESP'], ['FEL4ESP', 'MARIANAAUSTESP'], ['LUIS14FRA', 'MARIATERESAESP']], destacadas: ['CARLOS2ESP', 'FEL5ESP']},
    personas: ['CARLOS2ESP', 'FEL5ESP', 'MARIATERESAESP', 'LUIS14FRA', 'JOSEFERNANDOBAV', 'CARLOS6HRE'], enlazar: ['FEL4ESP', 'FEL3ESP', 'LEOP1HRE'], eventos: ['utrecht-1713'], historias: ['el-ultimo-austria'],
    es: {
      pregunta: '¿Cómo llegaron los Borbones al trono de España?', corta: 'Carlos II murió sin hijos y nombró heredero a Felipe de Anjou, nieto de su hermana María Teresa',
      respuesta: 'Los Borbones llegaron por el testamento de Carlos II, el último Habsburgo español, que no tuvo hijos. En octubre de 1700 nombró heredero a Felipe de Anjou, nieto de su hermana María Teresa y de Luis XIV. Felipe V reinó, pero tuvo que ganar una guerra europea para conservar el trono.',
      pie: 'Felipe V y José Fernando eran nietos de dos hermanas de Carlos II.',
      cortos: {LUISDELFIN1661: 'Luis, el gran delfín', FEL4ESP: 'Felipe IV', LUIS14FRA: 'Luis XIV', MARIATERESAESP: 'María Teresa', CARLOS2ESP: 'Carlos II', MARGTERESAAUT: 'Margarita Teresa', MARIAANTONIAAUT: 'María Antonia', FEL5ESP: 'Felipe V', JOSEFERNANDOBAV: 'José Fernando'}, alias: {'Felipe de Anjou': 'FEL5ESP', 'María Teresa': 'MARIATERESAESP', 'Margarita Teresa': 'MARGTERESAAUT'}, notas: {JOSEFERNANDOBAV: 'murió en 1699'},
      secciones: [
        {titulo: 'Dos hermanas y tres candidatos', fuentes: [0, 1], texto: 'Felipe IV de España había casado a sus hijas con los dos grandes rivales de Europa. De María Teresa de Austria y Luis XIV de Francia descendía Felipe de Anjou. De Margarita Teresa y el emperador Leopoldo I descendía José Fernando de Baviera. El archiduque Carlos, hijo de Leopoldo y de otra esposa, era bisnieto de Felipe III de España.'},
        {titulo: 'El heredero que murió antes', fuentes: [0], texto: 'La primera solución fue José Fernando. En 1698 las potencias pactaron que recibiera la mayor parte de la monarquía, porque no unía España ni a Francia ni a Austria. El niño murió en febrero de 1699 y el reparto volvió a empezar.'},
        {titulo: 'El testamento de 1700', fuentes: [0, 2], texto: 'Carlos II eligió al nieto de Luis XIV con la condición de que las dos coronas no se unieran. Murió el 1 de noviembre de 1700. María Teresa había renunciado a sus derechos al casarse, pero el testamento llamó a su nieto como heredero.'},
        {titulo: 'Un trono ganado en la guerra', fuentes: [3], texto: 'Austria y sus aliados apoyaron al archiduque, y la guerra de Sucesión duró hasta 1714. La muerte del emperador José I en 1711 cambió las cuentas: Carlos VI heredó Austria y sus aliados ya no quisieron verlo también en Madrid. Felipe V de España conservó España y América, y perdió los dominios europeos de la monarquía.'},
      ],
    },
    en: {
      pregunta: 'How did the Bourbons come to rule Spain?', corta: 'Charles II died childless and named as heir Philip of Anjou, grandson of his sister Maria Theresa',
      respuesta: 'The Bourbons came to Spain through the will of Charles II, the last Spanish Habsburg, who had no children. In October 1700 he named as heir Philip of Anjou, the grandson of his sister Maria Theresa and Louis XIV. Philip V reigned, but he had to win a European war to keep the throne.',
      pie: 'Philip V and Joseph Ferdinand were grandsons of two sisters of Charles II.',
      cortos: {LUISDELFIN1661: 'Louis, the Grand Dauphin', FEL4ESP: 'Philip IV', LUIS14FRA: 'Louis XIV', MARIATERESAESP: 'Maria Theresa', CARLOS2ESP: 'Charles II', MARGTERESAAUT: 'Margaret Theresa', MARIAANTONIAAUT: 'Maria Antonia', FEL5ESP: 'Philip V', JOSEFERNANDOBAV: 'Joseph Ferdinand'}, alias: {'Philip of Anjou': 'FEL5ESP', 'Maria Theresa': 'MARIATERESAESP', 'Margaret Theresa': 'MARGTERESAAUT'}, notas: {JOSEFERNANDOBAV: 'died in 1699'},
      secciones: [
        {titulo: 'Two sisters and three candidates', fuentes: [0, 1], texto: 'Philip IV of Spain had married his daughters to the two great rivals of Europe. Philip of Anjou descended from Maria Theresa and Louis XIV of France. Joseph Ferdinand of Bavaria descended from Margaret Theresa and the emperor Leopold I. Archduke Charles, Leopold’s son by another wife, was a great-grandson of Philip III of Spain.'},
        {titulo: 'The heir who died first', fuentes: [0], texto: 'Joseph Ferdinand was the first solution. In 1698 the powers agreed that he should receive most of the monarchy, because he would unite Spain with neither France nor Austria. The boy died in February 1699, and the bargaining began again.'},
        {titulo: 'The will of 1700', fuentes: [0, 2], texto: 'Charles II chose the grandson of Louis XIV on condition that the two crowns were never united. He died on 1 November 1700. Maria Theresa had renounced her rights when she married, but the will named her grandson as heir.'},
        {titulo: 'A throne won in war', fuentes: [3], texto: 'Austria and its allies backed the archduke, and the War of the Spanish Succession lasted until 1714. The death of the emperor Joseph I in 1711 changed the reckoning: Charles VI inherited Austria, and his allies no longer wanted him in Madrid as well. Philip V of Spain kept Spain and the Americas and lost the monarchy’s European possessions.'},
      ],
    },
    fuentes: [
      {titulo: 'Die Welt der Habsburger · Charles II and the issue of the succession', url: 'https://www.habsburger.net/en/chapter/charles-ii-and-issue-succession', es: 'Candidatura y muerte de José Fernando, testamento y comienzo de la guerra.', en: 'Joseph Ferdinand’s candidacy and death, the will and the start of the war.'},
      {titulo: 'Die Welt der Habsburger · Philip IV: marriage and offspring', url: 'https://www.habsburger.net/en/chapter/philip-iv-marriage-and-offspring', es: 'Bodas de María Teresa y Margarita Teresa y renuncia al trono.', en: 'Marriages of Maria Theresa and Margaret Theresa and the renunciation of the throne.'},
      {titulo: 'PARES · Testamento y codicilo de Carlos II', url: 'https://pares.cultura.gob.es/ParesBusquedas20/catalogo/description/7339965', es: 'Copias del testamento y documentos de octubre de 1700.', en: 'Copies of the will and documents of October 1700.'},
      treccani('Filippo V re di Spagna', 'filippo-v-re-di-spagna', 'Designación por Carlos II, guerra y paces de Utrecht y Rastatt.', 'Named by Charles II, the war and the peaces of Utrecht and Rastatt.'),
    ],
  },
  {
    id: 'eduardo-iii-francia', tema: 'tronos', cartel: ['EDUARDO3ING', 'FEL6FRA'],
    scene: {filas: [[['FEL3FRA', 1]], [['FEL4FRA', 0.5], ['CARLOSVAL', 2]], [['CARLOS4FRA', 0], ['ISABFRAING', 1], ['FEL6FRA', 2]], [['EDUARDO3ING', 1]]], destacadas: ['EDUARDO3ING', 'FEL6FRA']},
    personas: ['EDUARDO3ING', 'FEL6FRA', 'ISABFRAING', 'CARLOS4FRA', 'FEL4FRA'], enlazar: ['CARLOSVAL', 'LUIS10FRA', 'FEL5FRA'], eventos: ['sucesion-francesa-1328'], historias: ['la-guerra-de-los-cien-anos'],
    es: {
      pregunta: '¿Por qué Eduardo III reclamó el trono de Francia?', corta: 'Era nieto de Felipe IV de Francia por su madre, Isabel',
      respuesta: 'Eduardo III de Inglaterra era nieto de Felipe IV de Francia por su madre, Isabel de Francia. En 1328 murió Carlos IV, hermano de Isabel, sin hijos varones. Eduardo era su sobrino, pero los franceses prefirieron a un primo por línea masculina, Felipe VI de Francia.',
      pie: 'Eduardo era sobrino de Carlos IV; Felipe VI, primo hermano.',
      cortos: {FEL4FRA: 'Felipe IV de Francia'},
      secciones: [
        {titulo: 'Tres reyes sin un hijo varón', fuentes: [0], texto: 'Felipe IV de Francia dejó tres hijos varones, y los tres reinaron: Luis X, Felipe V y Carlos IV de Francia. El último murió en febrero de 1328 y solo dejó hijas. Desde 1317 se había impuesto la costumbre de que las mujeres no heredaran la corona.'},
        {titulo: 'El sobrino o el primo', fuentes: [0, 1], texto: 'Isabel reclamó la corona para su hijo Eduardo, que tenía quince años. La cuestión era si una mujer que no podía reinar podía transmitir ese derecho. Los franceses respondieron que no y eligieron a Felipe, hijo de Carlos de Valois. Eduardo lo reconoció y le rindió homenaje por sus tierras de Francia.'},
        {titulo: 'Un derecho que volvió con la guerra', fuentes: [1], texto: 'Eduardo recuperó la pretensión cuando las disputas por Aquitania y Escocia rompieron la paz. En enero de 1340 tomó el título de rey de Francia. El trono no fue la única causa de la guerra de los Cien Años, pero le dio a Eduardo un motivo para que otros enemigos de Felipe VI se unieran a él.'},
      ],
    },
    en: {
      pregunta: 'Why did Edward III claim the French throne?', corta: 'He was a grandson of Philip IV of France through his mother, Isabella',
      respuesta: 'Edward III of England was a grandson of Philip IV of France through his mother, Isabella of France. In 1328 Isabella’s brother, Charles IV, died without a son. Edward was his nephew, but the French preferred a cousin in the male line, Philip VI of France.',
      pie: 'Edward was Charles IV’s nephew; Philip VI was his first cousin.',
      cortos: {FEL4FRA: 'Philip IV of France'},
      secciones: [
        {titulo: 'Three kings without a surviving son', fuentes: [0], texto: 'Philip IV of France left three sons, and all three reigned: Louis X, Philip V and Charles IV of France. The last of them died in February 1328 and left only daughters. Since 1317 it had become the custom that women did not inherit the crown.'},
        {titulo: 'The nephew or the cousin', fuentes: [0, 1], texto: 'Isabella claimed the crown for her son Edward, who was fifteen. The question was whether a woman who could not reign could pass on that right. The French answered that she could not and chose Philip, the son of Charles of Valois. Edward recognised him and did homage for his lands in France.'},
        {titulo: 'A right that returned with war', fuentes: [1], texto: 'Edward revived the claim when disputes over Aquitaine and Scotland broke the peace. In January 1340 he took the title of king of France. The throne was not the only cause of the Hundred Years’ War, but it gave other enemies of Philip VI a reason to join Edward.'},
      ],
    },
    fuentes: [
      treccani('Filippo VI re di Francia', 'filippo-vi-re-di-francia', 'Muerte de Carlos IV, decisión de 1317, elección de Felipe y homenaje de Amiens.', 'Death of Charles IV, the ruling of 1317, choice of Philip and homage at Amiens.'),
      treccani('Edoardo III re d’Inghilterra', 'edoardo-iii-re-d-inghilterra', 'Pretensión de 1328, homenaje y título de rey de Francia en 1340.', 'Claim of 1328, homage and title of king of France in 1340.'),
    ],
  },
  {
    id: 'jorge-i-gran-bretana', tema: 'tronos', kin: ['ANNEQUEEN', 'GEORGE1GB'], cartel: ['ANNEQUEEN', 'GEORGE1GB'],
    personas: ['GEORGE1GB', 'ANNEQUEEN', 'SOPHIAPALHAN', 'ISABELSTUARTPAL', 'JACOBO1ING'], enlazar: ['WILLIAM3ORANGE', 'JACOBO2ING'], eventos: ['union-1707'], historias: ['de-estuardo-a-hannover'],
    es: {
      pregunta: '¿Por qué Jorge I heredó el trono británico?', corta: 'Su madre, Sofía, era la heredera protestante que fijó la ley de 1701',
      respuesta: 'Jorge I de Gran Bretaña heredó el trono porque una ley de 1701 excluía a los católicos y llamaba a su madre, Sofía del Palatinado, y a sus descendientes protestantes. Sofía era nieta de Jacobo I. Murió dos meses antes que la reina Ana, y en 1714 la corona pasó a Jorge.',
      pie: 'Jacobo I era bisabuelo de Ana y de Jorge I, que eran primos segundos.',
      alias: {'reina Ana': 'ANNEQUEEN'},
      secciones: [
        {titulo: 'Una reina sin herederos', fuentes: [0], texto: 'El último hijo que le quedaba a Ana, la futura reina, murió en 1700. Su padre, Jacobo II de Inglaterra, había perdido el trono en 1688 y tenía un hijo católico en el exilio. El Parlamento inglés quiso impedir que un católico volviera a reinar.'},
        {titulo: 'Cincuenta parientes por delante', fuentes: [0, 1], texto: 'La Ley de Establecimiento de 1701 buscó a la familia protestante más próxima. La encontró en Hannover: Sofía era hija de Isabel Estuardo y nieta de Jacobo I de Inglaterra. Unos cincuenta parientes católicos tenían mejores derechos por la sangre, pero la ley los dejó fuera.'},
        {titulo: 'Un rey de dos países', fuentes: [1], texto: 'Jorge siguió siendo elector de Hannover y volvía allí con frecuencia. En 1715 Jacobo Estuardo, hijo de Jacobo II, desembarcó en Escocia para disputarle la corona y fracasó. Los reyes de la casa de Hannover gobernaron Gran Bretaña hasta el siglo XIX.'},
      ],
    },
    en: {
      pregunta: 'Why did George I inherit the British throne?', corta: 'His mother, Sophia, was the Protestant heir named by the law of 1701',
      respuesta: 'George I of Great Britain inherited the throne because a law of 1701 excluded Catholics and named his mother, Sophia of the Palatinate, and her Protestant descendants. Sophia was a granddaughter of James I. She died two months before Queen Anne, and in 1714 the crown passed to George.',
      pie: 'James I was the great-grandfather of both Anne and George I, who were second cousins.',
      secciones: [
        {titulo: 'A queen without heirs', fuentes: [0], texto: 'The last surviving child of Anne, the future queen, died in 1700. Her father, James II of England, had lost the throne in 1688 and had a Catholic son in exile. The English Parliament wanted to prevent a Catholic from reigning again.'},
        {titulo: 'Fifty relatives ahead of him', fuentes: [0, 1], texto: 'The Act of Settlement of 1701 looked for the nearest Protestant family. It found it in Hanover: Sophia was the daughter of Elizabeth Stuart and the granddaughter of James I of England. Some fifty Catholic relatives had a better claim by blood, but the law left them out.'},
        {titulo: 'A king of two countries', fuentes: [1], texto: 'George remained elector of Hanover and often returned there. In 1715 James Stuart, the son of James II, landed in Scotland to contest the crown and failed. The kings of the house of Hanover ruled Great Britain until the nineteenth century.'},
      ],
    },
    fuentes: [
      {titulo: 'UK Parliament · The Act of Settlement', url: 'https://www.parliament.uk/about/living-heritage/evolutionofparliament/parliamentaryauthority/revolution/overview/actofsettlement/', es: 'Sucesión a través de Sofía de Hannover y acceso de Jorge I en 1714.', en: 'Succession through Sophia of Hanover and accession of George I in 1714.'},
      {titulo: 'The Royal Family · George I (r. 1714–1727)', url: 'https://www.royal.uk/george-i', es: 'Muerte de Sofía, unos cincuenta parientes católicos con mejores derechos y levantamiento de 1715.', en: 'Sophia’s death, some fifty Catholic relatives with stronger claims and the rising of 1715.'},
    ],
  },
  {
    id: 'descendientes-reyes-catolicos', tema: 'familias', cartel: ['FERN2ARAG', 'ISAB1CAST'],
    monarcas: {anio: 1780, desde: 'ISAB1CAST', ids: ['CARLOS3ESP', 'LUIS16FRA', 'MARIA1PORT', 'MARIATERESAHAB', 'JOSE2HRE', 'FERN4NAP', 'VICTORAMADEO3SAB', 'FRED2PRUSSIA', 'GUSTAV3SUE', 'CHRISTIAN7DEN', 'CATHERINE2RUS']},
    personas: ['ISAB1CAST', 'FERN2ARAG', 'JUANA1CAST', 'CARLOS5', 'FERN1EMP', 'MARIAARAGINF'], enlazar: ['GEORGE3GB', 'STAN2PONIAT', 'CATHERINE2RUS', 'FRED2PRUSSIA', 'LUIS14FRA', 'ANAAUSTRIAFRA', 'FEL2ESP', 'MARIEELEONORECLEVES', 'GUSTAV3SUE', 'CHRISTIAN7DEN'],
    es: {
      pregunta: '¿Qué reyes de Europa descendían de los Reyes Católicos?', corta: 'La mayoría de los que reinaban hacia 1780',
      respuesta: 'Hacia 1780 descendían de Isabel I de Castilla y Fernando II de Aragón los monarcas de España, Francia, Portugal, Austria, Nápoles, Cerdeña, Prusia, Suecia, Dinamarca y Rusia. Casi todas esas líneas pasan por su hija Juana y sus nietos Carlos V y Fernando I.',
      pie: 'Monarcas que reinaban en 1780 y descendían de Isabel y Fernando.',
      secciones: [
        {titulo: 'Dos hermanos que se repartieron Europa', fuentes: [0], texto: 'Juana I de Castilla fue la hija con más descendencia. Su hijo Carlos V es el antepasado de los Austrias españoles. El otro, Fernando I de Habsburgo, lo es de los emperadores de Viena. Las dos ramas se casaron entre sí durante siglo y medio, de modo que los emperadores posteriores descienden de ambos.'},
        {titulo: 'La puerta de Francia', fuentes: [1], texto: 'Ana de Austria, bisnieta de Carlos V, fue la madre de Luis XIV de Francia. Con él entraron en la familia los Borbones, y más tarde sus ramas de España, Nápoles y Parma.'},
        {titulo: 'Los reyes protestantes', fuentes: [2], texto: 'El camino hacia el norte fue María Leonor de Cléveris, nieta de Fernando I. Se casó con el duque Alberto Federico de Prusia, y sus hijas llevaron esa sangre a Brandeburgo y Sajonia. De ellas descendían Federico II de Prusia, Gustavo III de Suecia, Cristián VII de Dinamarca y Catalina II de Rusia.'},
        {titulo: 'Quiénes quedan fuera', fuentes: [], texto: 'En el Atlas no consta una línea hasta Jorge III de Gran Bretaña ni hasta Estanislao II Augusto Poniatowski, rey de Polonia. Eso no demuestra que no existiera: puede faltar algún antepasado por añadir. La respuesta se calcula con los padres y madres registrados.'},
      ],
    },
    en: {
      pregunta: 'Which European monarchs descended from Ferdinand and Isabella?', corta: 'Most of those reigning around 1780',
      respuesta: 'Around 1780 the monarchs of Spain, France, Portugal, Austria, Naples, Sardinia, Prussia, Sweden, Denmark and Russia all descended from Isabella I of Castile and Ferdinand II of Aragon. Almost all of those lines run through their daughter Joanna and their grandsons Ferdinand I and Charles V.',
      pie: 'Monarchs reigning in 1780 who descended from Isabella and Ferdinand.',
      alias: {'Marie Eleonore of Cleves': 'MARIEELEONORECLEVES'},
      secciones: [
        {titulo: 'Two brothers who shared Europe', fuentes: [0], texto: 'Joanna of Castile was the daughter with the most descendants. Her son Charles V is the ancestor of the Spanish Habsburgs. The other, Ferdinand I, is the ancestor of the emperors in Vienna. The two branches married each other for a century and a half, so the later emperors descend from both.'},
        {titulo: 'The way into France', fuentes: [1], texto: 'Anne of Austria, a great-granddaughter of Charles V, was the mother of Louis XIV of France. Through him the Bourbons joined the family, and later their branches in Spain, Naples and Parma.'},
        {titulo: 'The Protestant kings', fuentes: [2], texto: 'The way north was Marie Eleonore of Cleves, a granddaughter of Ferdinand I. She married Duke Albert Frederick of Prussia, and her daughters carried that blood to Brandenburg and Saxony. Frederick II of Prussia, Gustav III of Sweden, Christian VII of Denmark and Catherine II of Russia descended from them.'},
        {titulo: 'Who is left out', fuentes: [], texto: 'The Atlas records no line to George III of Great Britain or to Stanisław August Poniatowski, king of Poland. That does not prove that none existed: an ancestor may still be missing. The answer is worked out from the recorded fathers and mothers.'},
      ],
    },
    fuentes: [
      {titulo: 'Die Welt der Habsburger · Maximilian II: marriage and offspring', url: 'https://www.habsburger.net/en/chapter/maximilian-ii-marriage-and-offspring', es: 'Matrimonios entre las líneas de España y Austria a lo largo de varias generaciones.', en: 'Marriages between the Spanish and Austrian lines over several generations.'},
      treccani('Luigi XIV re di Francia', 'luigi-xiv-re-di-francia', 'Hijo de Luis XIII y Ana de Austria.', 'Son of Louis XIII and Anne of Austria.'),
      {titulo: 'Deutsche Biographie · NDB · Marie Eleonore, Herzogin in Preußen', url: 'https://www.deutsche-biographie.de/pnd121123731.html', es: 'Matrimonio con Alberto Federico y bodas de sus hijas en Brandeburgo y Sajonia.', en: 'Marriage to Albert Frederick and weddings of her daughters in Brandenburg and Saxony.'},
    ],
  },
  {
    id: 'matrimonios-habsburgo', tema: 'familias', cartel: ['FEL2ESP', 'CARLOS2ESP'],
    bodas: [['CARLOS5', 'ISABPORTEMP', 1526], ['FEL2ESP', 'MARIAMANUELA', 1543], ['MAXIM2', 'MARIAAUSTESP', 1548], ['FEL2ESP', 'ANAAUSTESP', 1570], ['FERN3HRE', 'MARIAANAESPFERN3', 1631], ['FEL4ESP', 'MARIANAAUSTESP', 1649], ['LEOP1HRE', 'MARGTERESAAUT', 1666]],
    personas: ['CARLOS5', 'FEL2ESP', 'ANAAUSTESP', 'FEL4ESP', 'LEOP1HRE', 'CARLOS2ESP'], enlazar: ['MARIANAAUSTESP', 'MARGTERESAAUT', 'MAXIM2', 'FEL3ESP', 'MARIAAUSTESP'], historias: ['el-ultimo-austria'],
    es: {
      pregunta: '¿Por qué los Habsburgo se casaban entre parientes?', corta: 'Para que las herencias y las alianzas quedaran entre las ramas de Madrid y Viena',
      respuesta: 'Los Habsburgo se casaban entre parientes para mantener unidas las ramas de Madrid y Viena y para que ninguna herencia saliera de la familia. Felipe II de España y Felipe IV de España llegaron a casarse con sus sobrinas. El último hijo de esa cadena, Carlos II de España, murió sin descendencia.',
      pie: 'Siete bodas de la familia entre 1526 y 1666.',
      alias: {'Margarita Teresa': 'MARGTERESAAUT', 'Mariana': 'MARIANAAUSTESP'},
      secciones: [
        {titulo: 'Dos ramas, una casa', fuentes: [0], texto: 'Carlos V dejó España a su hijo Felipe y el Imperio a su hermano Fernando. Para que las dos ramas siguieran unidas, su hija María de Austria se casó en 1548 con su primo hermano Maximiliano II. Fue la primera de una larga serie de bodas entre los dos lados de la familia.'},
        {titulo: 'La boda como título de herencia', fuentes: [1, 2], texto: 'Cada boda daba a una rama derechos sobre la otra. Leopoldo I se casó en 1666 con Margarita Teresa para reforzar la pretensión austríaca al trono español. Ella era a la vez su sobrina y su prima hermana. Felipe IV buscaba otra cosa: había perdido a su heredero y necesitaba un hijo cuando se casó en 1649 con su sobrina Mariana.'},
        {titulo: 'El precio', fuentes: [3, 4], texto: 'Un estudio genético de 2009 calculó la consanguinidad de los reyes a partir de su genealogía. El coeficiente pasó de 0,025 en Felipe I a 0,254 en Carlos II, tanto como el hijo de dos hermanos. Los autores creen que influyó en el fin de la dinastía. Es una hipótesis: no se conserva un diagnóstico de la época que la confirme.'},
      ],
    },
    en: {
      pregunta: 'Why did the Habsburgs marry their relatives?', corta: 'To keep inheritances and alliances between the branches of Madrid and Vienna',
      respuesta: 'The Habsburgs married their relatives to hold the branches of Madrid and Vienna together and to keep every inheritance in the family. Philip II of Spain and Philip IV of Spain even married their nieces. The last child of that chain, Charles II of Spain, died without children.',
      pie: 'Seven family weddings between 1526 and 1666.',
      alias: {'Margaret Theresa': 'MARGTERESAAUT', 'Mariana': 'MARIANAAUSTESP'},
      secciones: [
        {titulo: 'Two branches, one house', fuentes: [0], texto: 'Charles V left Spain to his son Philip and the Empire to his brother Ferdinand. To keep the two branches together, his daughter Maria of Austria married her first cousin Maximilian II in 1548. It was the first of a long series of weddings between the two sides of the family.'},
        {titulo: 'A wedding as a claim', fuentes: [1, 2], texto: 'Each wedding gave one branch rights over the other. In 1666 Leopold I married Margaret Theresa to strengthen the Austrian claim to the Spanish throne. She was both his niece and his first cousin. Philip IV was after something else: he had lost his heir and needed a son when he married his niece Mariana in 1649.'},
        {titulo: 'The price', fuentes: [3, 4], texto: 'A genetic study of 2009 worked out the inbreeding of the kings from their family tree. The coefficient rose from 0.025 for Philip I to 0.254 for Charles II, as high as for the child of a brother and sister. The authors believe that it played a part in the end of the dynasty. That is a hypothesis: no diagnosis from the time survives to confirm it.'},
      ],
    },
    fuentes: [
      {titulo: 'Die Welt der Habsburger · Maximilian II: marriage and offspring', url: 'https://www.habsburger.net/en/chapter/maximilian-ii-marriage-and-offspring', es: 'Boda de 1548 entre primos hermanos, propósito y continuación de los enlaces.', en: 'Wedding of 1548 between first cousins, its purpose and the later unions.'},
      {titulo: 'Die Welt der Habsburger · Leopold I: Marriage and family', url: 'https://www.habsburger.net/en/chapter/leopold-i-marriage-and-family', es: 'Boda de 1666, doble parentesco y pretensión al trono español.', en: 'Wedding of 1666, double kinship and claim to the Spanish throne.'},
      {titulo: 'Die Welt der Habsburger · Philip IV: marriage and offspring', url: 'https://www.habsburger.net/en/chapter/philip-iv-marriage-and-offspring', es: 'Muerte de Baltasar Carlos y boda de 1649 con Mariana.', en: 'Death of Balthasar Charles and wedding of 1649 with Mariana.'},
      {titulo: 'G. Álvarez, F. C. Ceballos y C. Quinteiro · The Role of Inbreeding in the Extinction of a European Royal Dynasty · PLOS ONE 4 (2009)', url: 'https://doi.org/10.1371/journal.pone.0005174', es: 'Resumen: coeficientes de Felipe I y Carlos II.', en: 'Abstract: coefficients of Philip I and Charles II.'},
      {titulo: 'Die Welt der Habsburger · Charles II: the last Spanish Habsburg', url: 'https://www.habsburger.net/en/chapter/charles-ii-last-spanish-habsburg', es: 'Salud de Carlos II y dificultad de juzgarla hoy.', en: 'Charles II’s health and the difficulty of judging it today.'},
    ],
  },
  {
    id: 'utrecht-territorios', tema: 'familias', cartel: ['FEL5ESP', 'CARLOS6HRE'],
    reparto: [{id: 'CARLOS6HRE', tierras: [['Países Bajos', 'the Spanish Netherlands'], ['Milán', 'Milan'], ['Nápoles', 'Naples'], ['Cerdeña', 'Sardinia']]}, {id: 'VICTORAMADEO2SAB', tierras: [['Sicilia', 'Sicily']]}, {id: 'ANNEQUEEN', tierras: [['Gibraltar', 'Gibraltar'], ['Menorca', 'Minorca']]}],
    personas: ['FEL5ESP', 'CARLOS6HRE', 'VICTORAMADEO2SAB', 'ANNEQUEEN'], enlazar: ['CARLOS3ESP', 'CARLOS2ESP'], eventos: ['utrecht-1713'], historias: ['el-ultimo-austria'],
    es: {
      pregunta: '¿Qué territorios perdió España en Utrecht?', corta: 'Los Países Bajos, Milán, Nápoles, Cerdeña, Sicilia, Gibraltar y Menorca',
      respuesta: 'España perdió los Países Bajos, Milán, Nápoles, Cerdeña, Sicilia, Gibraltar y Menorca. Las cesiones a Gran Bretaña y a Saboya se firmaron en Utrecht en 1713. Las de Austria se cerraron en Rastatt en 1714. Felipe V de España conservó la península, salvo Gibraltar, y los dominios de América y Filipinas.',
      pie: 'Quién recibió cada territorio de la monarquía española.',
      cortos: {CARLOS6HRE: 'Austria (Carlos VI)', VICTORAMADEO2SAB: 'Saboya (Víctor Amadeo II)', ANNEQUEEN: 'Gran Bretaña (Ana)'},
      secciones: [
        {titulo: 'No fue un solo tratado', fuentes: [0, 1], texto: 'La Paz de Utrecht fue una serie de acuerdos entre dos países cada vez. España firmó con Gran Bretaña y con Saboya el 13 de julio de 1713. Carlos VI del Sacro Imperio no aceptó aquella paz y siguió en guerra hasta 1714. Tardó aún más en reconocer a Felipe V: lo hizo en 1725.'},
        {titulo: 'El reparto', fuentes: [1, 2, 3], texto: 'Austria recibió Milán, Nápoles, Cerdeña y los Países Bajos. Víctor Amadeo II de Saboya obtuvo Sicilia y el título de rey. Gran Bretaña se quedó con Gibraltar y Menorca, que ya ocupaba.'},
        {titulo: 'Lo que cambió después', fuentes: [2], texto: 'El mapa de 1714 duró poco. En 1720 Saboya entregó Sicilia a Austria a cambio de Cerdeña. En la década de 1730 Austria perdió Nápoles y Sicilia, que pasaron a un hijo de Felipe V, el futuro Carlos III de España. No volvieron a depender de Madrid: tuvieron rey propio.'},
      ],
    },
    en: {
      pregunta: 'What territories did Spain lose at Utrecht?', corta: 'The Netherlands, Milan, Naples, Sardinia, Sicily, Gibraltar and Minorca',
      respuesta: 'Spain lost the Spanish Netherlands, Milan, Naples, Sardinia, Sicily, Gibraltar and Minorca. The cessions to Great Britain and Savoy were signed at Utrecht in 1713. Those to Austria were settled at Rastatt in 1714. Philip V of Spain kept the peninsula, except Gibraltar, and the possessions in the Americas and the Philippines.',
      pie: 'Who received each territory of the Spanish monarchy.',
      cortos: {CARLOS6HRE: 'Austria (Charles VI)', VICTORAMADEO2SAB: 'Savoy (Victor Amadeus II)', ANNEQUEEN: 'Great Britain (Anne)'},
      secciones: [
        {titulo: 'It was not one treaty', fuentes: [0, 1], texto: 'The Peace of Utrecht was a series of agreements between two countries at a time. Spain signed with Great Britain and with Savoy on 13 July 1713. Charles VI, Holy Roman Emperor, did not accept that peace and fought on until 1714. He took even longer to recognise Philip V: he did so in 1725.'},
        {titulo: 'The division', fuentes: [1, 2, 3], texto: 'Austria received Milan, Naples, Sardinia and the Spanish Netherlands. Victor Amadeus II of Savoy obtained Sicily and the title of king. Great Britain kept Gibraltar and Minorca, which it already occupied.'},
        {titulo: 'What changed later', fuentes: [2], texto: 'The map of 1714 did not last. In 1720 Savoy handed Sicily to Austria in exchange for Sardinia. In the 1730s Austria lost Naples and Sicily, which passed to a son of Philip V, the future Charles III of Spain. They did not return to rule from Madrid: they had a king of their own.'},
      ],
    },
    fuentes: [
      {titulo: 'Ministerio de Asuntos Exteriores · Diplomacia del pasado', url: 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/PublicacionesOficiales/Diplomacia%20del%20pasado.pdf#page=310', es: 'Tratados con Gran Bretaña y Saboya del 13 de julio de 1713 y acuerdos posteriores.', en: 'Treaties with Great Britain and Savoy of 13 July 1713 and later agreements.'},
      treccani('Filippo V re di Spagna', 'filippo-v-re-di-spagna', 'Pérdida de los dominios europeos y reconocimiento por Carlos VI en 1725.', 'Loss of the European possessions and recognition by Charles VI in 1725.'),
      {titulo: 'Treccani · Dizionario di Storia · Carlo VI', url: 'https://www.treccani.it/enciclopedia/carlo-vi-imperatore-del-sacro-romano-impero_%28Dizionario-di-Storia%29/', es: 'Milán, Nápoles, Cerdeña y los Países Bajos en 1714; cambio por Sicilia en 1720; pérdida de Nápoles y Sicilia.', en: 'Milan, Naples, Sardinia and the Netherlands in 1714; exchange for Sicily in 1720; loss of Naples and Sicily.'},
      {titulo: 'Archivo de la Corona de Aragón · Tratado de Utrecht (1713)', url: 'https://www.cultura.gob.es/archivos-aca/actividades/documentos-para-la-historia-de-europa/utrecht.html', es: 'Cesiones a Gran Bretaña, Saboya y Austria.', en: 'Cessions to Great Britain, Savoy and Austria.'},
    ],
  },
];
