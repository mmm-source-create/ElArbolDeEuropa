// V14 · How the arms changed in houses without a full profile, in both languages. Same fields as `armas` in
// fichas/<house>.json: `escudo` reuses the arms of a house and `lamina` names an image of escudosHistoricos.js.
const DE_VRIES = (titulo, archivo, localizador) => ({titulo: `Hubert de Vries, ${titulo}`, url: `http://www.hubert-herald.nl/${archivo}.htm`, localizador});
const NAPOLES = localizador => DE_VRIES('Naples, Part 1', 'ItalSicNaples', localizador);
const PORTUGAL = localizador => DE_VRIES('Portugal', 'Portugalessay', localizador);
const MILAN = localizador => DE_VRIES('Milano', 'ItalMilano', localizador);
const TRATADO = {titulo: 'J. Woodward y G. Burnett, A Treatise on Heraldry, British and Foreign, I', url: 'https://archive.org/details/treatiseonherald00wooduoft'};

export const ARMAS_GALERIAS = Object.freeze({
  Sforza: [
    {periodo: 'Siglo XV', period: '15th century', titulo: 'El león del membrillo', title: 'The lion with the quince',
      blason: 'De azur, un león rampante de oro que sostiene un membrillo de oro con hojas de sinople.', blazon: 'Azure, a lion rampant or holding a quince of the last, slipped vert.',
      texto: 'El membrillo, «cotogna» en italiano, es un juego con el nombre de Cotignola, el pueblo de la familia. Las ramas que no gobernaron en Milán conservaron este escudo.',
      text: 'The quince, «cotogna» in Italian, plays on the name of Cotignola, the family’s home town. The branches that did not rule in Milan kept this shield.',
      escudo: 'Sforza', fuente: {...TRATADO, localizador: 'p. 218'}},
    {periodo: 'Desde 1450', period: 'From 1450', titulo: 'Las armas de los Visconti', title: 'The arms of the Visconti',
      blason: 'Cuartelado: 1.º y 4.º, de oro, un águila de sable coronada; 2.º y 3.º, de plata, una bisa de azur coronada de oro que engola a una figura humana de gules.',
      blazon: 'Quarterly: 1 and 4, or, an eagle sable, crowned; 2 and 3, argent, a serpent azure crowned or, swallowing a human figure gules.',
      texto: 'Al convertirse en duque de Milán, Francisco I Sforza tomó el escudo de sus antecesores. Lo hizo como marido de Blanca María Visconti, hija del último duque de esa casa, para mostrar que su derecho al ducado era legítimo. El águila la había concedido el emperador Wenceslao a los Visconti en 1397.',
      text: 'On becoming duke of Milan, Francesco I Sforza took the shield of his predecessors. He did so as the husband of Bianca Maria Visconti, daughter of the last duke of that house, to show that his claim to the duchy was lawful. Emperor Wenceslaus had granted the eagle to the Visconti in 1397.',
      lamina: 'sforza-milan', fuente: MILAN('Francesco Sforza, 1450')},
  ],
  'Borgoña-Portugal': [
    {periodo: 'Atribuido, siglo XII', period: 'Attributed, 12th century', titulo: 'La cruz del condado', title: 'The cross of the county',
      blason: 'De plata, una cruz de azur.', blazon: 'Argent, a cross azure.',
      texto: 'La tradición da esta cruz a Enrique de Borgoña, conde de Portugal. No se conserva ningún sello ni dibujo de su época que lo pruebe, así que es un escudo atribuido más tarde.',
      text: 'Tradition gives this cross to Henry of Burgundy, count of Portugal. No seal or drawing of his time survives to prove it, so it is a shield attributed to him later.',
      lamina: 'condado-portugal', fuente: PORTUGAL('Henry of Burgundy')},
    {periodo: 'Seguro desde 1211', period: 'Certain from 1211', titulo: 'Las quinas', title: 'The quinas',
      blason: 'De plata, cinco escudetes de azur puestos en cruz, los de los lados tumbados, cargados de bezantes de plata.', blazon: 'Argent, five escutcheons in cross azure, those at the sides laid flat, each charged with plates.',
      texto: 'Los cinco escudetes se llaman quinas. La tradición los atribuye a Alfonso I de Portugal, el primer rey. La prueba segura más antigua es el sello de Alfonso II de Portugal, de 1211.',
      text: 'The five small shields are called quinas. Tradition gives them to Afonso I of Portugal, the first king. The oldest certain proof is the seal of Afonso II of Portugal, from 1211.',
      lamina: 'portugal-quinas', fuente: PORTUGAL('Alfonso II, 1211')},
    {periodo: 'Desde 1255', period: 'From 1255', titulo: 'La bordura de castillos', title: 'The border of castles',
      blason: 'De plata, cinco escudetes de azur puestos en cruz y cargados de bezantes de plata; bordura de gules con castillos de oro.', blazon: 'Argent, five escutcheons in cross azure charged with plates; a border gules charged with castles or.',
      texto: 'Alfonso III de Portugal rodeó las quinas con los castillos de su abuelo materno, Alfonso VIII de Castilla. El primer sello que los muestra es de 1255. La bordura sigue hoy en el escudo de Portugal.',
      text: 'Afonso III of Portugal surrounded the quinas with the castles of his maternal grandfather, Alfonso VIII of Castile. The first seal that shows them dates from 1255. The border is still part of the arms of Portugal today.',
      escudo: 'Borgoña-Portugal', fuente: PORTUGAL('Alfonso III, 1255')},
  ],
  'Anjou-Tarento': [
    {periodo: 'Siglo XIV', period: '14th century', titulo: 'La banda de Tarento', title: 'The bend of Taranto',
      blason: 'De azur, sembrado de flores de lis de oro, un lambel de gules y una banda de plata.', blazon: 'Azure semé-de-lis or, a label gules and a bend argent.',
      texto: 'Felipe I de Tarento, hijo de Carlos II de Nápoles, llevó las armas de los Anjou de Nápoles. La banda de plata distinguía a su línea de la de los reyes.',
      text: 'Philip I of Taranto, son of Charles II of Naples, bore the arms of the Anjou of Naples. The silver bend set his line apart from that of the kings.',
      escudo: 'Anjou-Tarento', fuente: {titulo: 'Foundation for Medieval Genealogy · MedLands, Sicily (reyes de Sicilia y Nápoles)', url: 'https://fmg.ac/Projects/MedLands/SICILY.htm', localizador: 'Philippe, principe di Taranto'}},
    {periodo: '1346–1364', period: '1346–1364', titulo: 'Tarento y Constantinopla', title: 'Taranto and Constantinople',
      blason: 'Partido: 1.º, Anjou-Tarento; 2.º, de gules, una cruz de oro acompañada de cuatro anillos con cruz y de crucetas, todo de oro (Imperio latino).',
      blazon: 'Per pale: 1, Anjou-Taranto; 2, gules, a cross or between four annulets, each enclosing a cross, and crosslets, all or (Latin Empire).',
      texto: 'Roberto de Tarento heredó de su madre, Catalina II de Valois-Courtenay, el título de emperador latino de Constantinopla. La ciudad se había perdido en 1261, pero el escudo unía las armas de su padre con las del imperio que reclamaba.',
      text: 'Robert of Taranto inherited the title of Latin emperor of Constantinople from his mother, Catherine of Valois, titular Latin Empress. The city had been lost in 1261, but the shield joined his father’s arms with those of the empire he claimed.',
      lamina: 'tarento-constantinopla', fuente: {titulo: 'Larousse, Robert II d’Anjou-Tarente', url: 'https://www.larousse.fr/encyclopedie/personnage/Robert_II_dAnjou-Tarente/141161', localizador: 'Robert II d’Anjou-Tarente'}},
  ],
  'Anjou-Durazzo': [
    {periodo: 'Siglo XIV', period: '14th century', titulo: 'Duques de Durazzo', title: 'Dukes of Durazzo',
      blason: 'De azur, sembrado de flores de lis de oro, lambel de gules y bordura componada de plata y gules.', blazon: 'Azure semé-de-lis or, a label gules and a border compony argent and gules.',
      texto: 'La bordura de trozos rojos y blancos distinguía a los descendientes de Juan de Durazzo de sus primos de Nápoles y de Tarento.',
      text: 'The border of red and white pieces set the descendants of John of Durazzo apart from their cousins of Naples and Taranto.',
      escudo: 'Anjou-Durazzo', fuente: NAPOLES('Charles III of Durazzo')},
    {periodo: 'Desde 1381', period: 'From 1381', titulo: 'Reyes de Nápoles', title: 'Kings of Naples',
      blason: 'Partido: 1.º, de azur, sembrado de flores de lis de oro (Anjou); 2.º, de plata, una cruz potenzada de oro acompañada de crucetas (Jerusalén); bordura componada de gules y plata.',
      blazon: 'Per pale: 1, azure semé-de-lis or (Anjou); 2, argent, a cross potent between crosslets or (Jerusalem); a border compony gules and argent.',
      texto: 'Al conquistar el reino, Carlos III de Nápoles unió sus armas con las de Jerusalén, un título que los reyes de Nápoles llevaban desde Carlos I de Anjou.',
      text: 'When he conquered the kingdom, Charles III of Naples joined his arms with those of Jerusalem, a title the kings of Naples had borne since Charles I of Anjou.',
      lamina: 'napoles-carlos-iii', fuente: NAPOLES('Charles III of Durazzo, 1381')},
    {periodo: '1385–1435', period: '1385–1435', titulo: 'Hungría, Anjou y Jerusalén', title: 'Hungary, Anjou and Jerusalem',
      blason: 'Terciado en palo: 1.º, fajado de gules y plata (Hungría); 2.º, de azur, sembrado de flores de lis de oro (Anjou); 3.º, de plata, una cruz potenzada de oro acompañada de crucetas (Jerusalén); bordura componada de gules y plata.',
      blazon: 'Tierced in pale: 1, barry gules and argent (Hungary); 2, azure semé-de-lis or (Anjou); 3, argent, a cross potent between crosslets or (Jerusalem); a border compony gules and argent.',
      texto: 'En 1385 el mismo rey reclamó Hungría, donde se le cuenta como Carlos II, y añadió las fajas de los Árpád. Sus hijos, Ladislao de Nápoles y Juana II de Nápoles, siguieron usando los tres cuarteles, aunque ya no gobernaban en Hungría.',
      text: 'In 1385 the same king claimed Hungary, where he counts as Charles II, and added the bars of the Árpáds. His children, Ladislaus of Naples and Joanna II of Naples, went on using the three parts, although they no longer ruled in Hungary.',
      lamina: 'napoles-hungria-jerusalen', fuente: NAPOLES('Charles III, Ladislas, Joanna II')},
  ],
});

const inLanguage = {
  es: ({periodo, titulo, blason, texto, escudo, lamina, fuente}) => ({periodo, titulo, blason, texto, escudo, lamina, fuente}),
  en: ({period, title, blazon, text, escudo, lamina, fuente}) => ({periodo: period, titulo: title, blason: blazon, texto: text, escudo, lamina, fuente}),
};
export const armsGallery = (items, locale = 'es') => items?.map(inLanguage[locale]);
