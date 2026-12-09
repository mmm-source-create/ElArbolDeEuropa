const references = [
  {
    titulo: 'Treccani · Aldobrandini',
    url: 'https://www.treccani.it/enciclopedia/aldobrandini_(Enciclopedia-Italiana)/',
    nota: 'Introducción y entradas de Silvestro, Ippolito y Pietro: procedencia florentina, traslado a Roma y ascenso en la curia.',
  },
  {
    titulo: 'Santa Sede · Clemente VIII',
    url: 'https://www.vatican.va/content/vatican/es/holy-father/clemente-viii.html',
    nota: 'Nombre secular e inicio y fin del pontificado.',
  },
  {
    titulo: 'Treccani · Ranuccio I Farnese',
    url: 'https://www.treccani.it/enciclopedia/ranuccio-i-farnese-duca-di-parma-e-piacenza_(Dizionario-Biografico)/',
    nota: 'Pasaje sobre las negociaciones matrimoniales y la ceremonia del 7 de mayo de 1600 en la Capilla Sixtina.',
  },
  {
    titulo: 'Treccani · Margherita Aldobrandini',
    url: 'https://www.treccani.it/enciclopedia/margherita-aldobrandini-duchessa-di-parma-e-piacenza_(Dizionario-Biografico)/',
    nota: 'Pasaje sobre la minoría de Odoardo y la regencia tras la muerte de Ranuccio y del cardenal Odoardo.',
  },
];

export const ALDOBRANDINI_SOURCES = references.map(source => ({
  ...source,
  grupo: 'Casa Aldobrandini',
  personas: [],
  territorios: [],
}));

export const ALDOBRANDINI_HISTORY = {
  resumen: 'Familia florentina que alcanzó el centro de la curia romana con Clemente VIII y se unió a los Farnesio de Parma por el matrimonio de Margarita Aldobrandini.',
  origen: 'Los Aldobrandini procedían de Florencia, donde miembros de la familia ocuparon cargos de la república. El jurista Silvestro Aldobrandini se exilió tras la caída de la república y acabó al servicio de la curia romana. Su hijo Ippolito fue papa con el nombre de Clemente VIII entre 1592 y 1605.',
  trayectoria: 'En Roma, Clemente VIII nombró cardenal a su sobrino Pietro en 1593. La familia también se vinculó a Parma: tras una larga negociación, el 7 de mayo de 1600 el papa celebró en la Capilla Sixtina el matrimonio de su sobrina nieta Margarita con el duque Ranuccio I Farnesio.',
  legado: 'Al morir Ranuccio en 1622, su hijo Odoardo era menor de edad. Margarita compartió la regencia de Parma y Piacenza con el cardenal Odoardo Farnesio, tío del joven duque. Tras la muerte del cardenal en 1626, Margarita quedó al frente de la regencia durante la minoría de su hijo. El parentesco que había unido a las dos casas en Roma se tradujo así en una responsabilidad de gobierno en Parma.',
  territorios: ['Florencia', 'Estados Pontificios', 'Parma'],
  protagonistas: ['SILVESTROALDOBRANDINI', 'PAPA_CLEMENTE8', 'PIETROALDOBRANDINI_CARD', 'MARGALDOBRANDINIFARN', 'RANU1FARNESIO', 'ODOARDO1FARN'],
  fuentes: references.map(({url}) => url),
};

export const ALDOBRANDINI_HISTORY_EN = {
  key: 'Aldobrandini',
  es: 'aldobrandini',
  en: 'aldobrandini',
  name: 'Aldobrandini',
  summary: 'A Florentine family that rose to prominence in the Roman Curia under Clement VIII and married into Parma’s Farnese dynasty through Margherita Aldobrandini.',
  origin: 'The Aldobrandini came from Florence, where members of the family held office in the republic. The jurist Silvestro Aldobrandini went into exile after the republic fell and eventually entered the service of the Roman Curia. His son Ippolito was pope as Clement VIII from 1592 to 1605.',
  history: 'In Rome, Clement VIII made his nephew Pietro a cardinal in 1593. The family also forged ties with Parma: after lengthy negotiations, on 7 May 1600 the pope celebrated the marriage of his great-niece Margherita to Duke Ranuccio I Farnese in the Sistine Chapel.',
  legacy: 'When Ranuccio died in 1622, his son Odoardo was still a minor. Margherita shared the regency of Parma and Piacenza with Cardinal Odoardo Farnese, the young duke’s uncle. After the cardinal died in 1626, Margherita headed the regency during her son’s minority. The marriage that had linked the two families in Rome thus led to a governing role in Parma.',
};
