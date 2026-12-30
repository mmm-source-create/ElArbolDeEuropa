// V17 · The questions with a page of their own. `kin` draws the closest tie between two people; `scene` places the people
// of a longer chart by hand (generation by generation) and its lines are checked against the recorded parents and
// marriages. Sections name their sources by position in `fuentes`. `evidence`: how the short answer is supported.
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
  {id: 'maria-estuardo-isabel-i', tema: 'parentescos', cartel: ['MARIAESTUARDO', 'ISABEL1ING'],
    es: {pregunta: '¿Qué parentesco tenían María Estuardo e Isabel I?', corta: 'Isabel I era prima hermana de Jacobo V, el padre de María Estuardo'},
    en: {pregunta: 'How were Mary, Queen of Scots, and Elizabeth I related?', corta: 'Elizabeth I was a first cousin of James V, Mary’s father'}},
  {id: 'napoleon-maria-antonieta', tema: 'parentescos', cartel: ['NAPOLEON1', 'MARIAANTONIETA'],
    es: {pregunta: '¿Qué parentesco tenían Napoleón y María Antonieta?', corta: 'Napoleón se casó con María Luisa de Austria, sobrina nieta de María Antonieta'},
    en: {pregunta: 'How were Napoleon and Marie Antoinette related?', corta: 'Napoleon married Marie Louise of Austria, Marie Antoinette’s great-niece'}},
  {id: 'habsburgo-espana', tema: 'tronos', cartel: ['ISAB1CAST', 'CARLOS5'],
    es: {pregunta: '¿Cómo llegaron los Habsburgo al trono de España?', corta: 'Por el matrimonio de Juana de Castilla con Felipe el Hermoso y la muerte de los herederos que iban delante'},
    en: {pregunta: 'How did the Habsburgs come to rule Spain?', corta: 'Through the marriage of Joanna of Castile and Philip the Handsome, and the deaths of the heirs before her'}},
  {id: 'borbones-espana', tema: 'tronos', cartel: ['CARLOS2ESP', 'FEL5ESP'],
    es: {pregunta: '¿Cómo llegaron los Borbones al trono de España?', corta: 'Carlos II murió sin hijos y nombró heredero a Felipe de Anjou, nieto de su hermana María Teresa'},
    en: {pregunta: 'How did the Bourbons come to rule Spain?', corta: 'Charles II died childless and named as heir Philip of Anjou, grandson of his sister Maria Theresa'}},
  {id: 'eduardo-iii-francia', tema: 'tronos', cartel: ['EDUARDO3ING', 'FEL6FRA'],
    es: {pregunta: '¿Por qué Eduardo III reclamó el trono de Francia?', corta: 'Era nieto de Felipe IV de Francia por su madre, Isabel'},
    en: {pregunta: 'Why did Edward III claim the French throne?', corta: 'He was a grandson of Philip IV of France through his mother, Isabella'}},
  {id: 'jorge-i-gran-bretana', tema: 'tronos', cartel: ['ANNEQUEEN', 'GEORGE1GB'],
    es: {pregunta: '¿Por qué Jorge I heredó el trono británico?', corta: 'Era el pariente protestante más próximo de la reina Ana, según la ley de 1701'},
    en: {pregunta: 'Why did George I inherit the British throne?', corta: 'He was Queen Anne’s nearest Protestant relative under the law of 1701'}},
  {id: 'descendientes-reyes-catolicos', tema: 'familias', cartel: ['FERN2ARAG', 'ISAB1CAST'],
    es: {pregunta: '¿Qué reyes de Europa descendían de los Reyes Católicos?', corta: 'La mayoría de los que reinaban hacia 1780'},
    en: {pregunta: 'Which European monarchs descended from Ferdinand and Isabella?', corta: 'Most of those reigning around 1780'}},
  {id: 'matrimonios-habsburgo', tema: 'familias', cartel: ['FEL2ESP', 'CARLOS2ESP'],
    es: {pregunta: '¿Por qué los Habsburgo se casaban entre parientes?', corta: 'Para que las herencias y las alianzas quedaran entre las ramas de Madrid y Viena'},
    en: {pregunta: 'Why did the Habsburgs marry their relatives?', corta: 'To keep inheritances and alliances between the branches of Madrid and Vienna'}},
  {id: 'utrecht-territorios', tema: 'familias', cartel: ['FEL5ESP', 'CARLOS6HRE'],
    es: {pregunta: '¿Qué territorios perdió España en Utrecht?', corta: 'Los Países Bajos, Milán, Nápoles, Cerdeña, Sicilia, Gibraltar y Menorca'},
    en: {pregunta: 'What territories did Spain lose at Utrecht?', corta: 'The Netherlands, Milan, Naples, Sardinia, Sicily, Gibraltar and Minorca'}},
];
