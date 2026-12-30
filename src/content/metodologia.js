// V17 · The public method of the Atlas, in both languages. It opens /es/fuentes and /en/methodology, before the bibliography.
import {PERSON_NAMING_POLICY} from './personNamingPolicy.js';
import {DISPUTES_PATH} from './disputas/rutas.js';

export const METHOD_SECTIONS = {
  es: [
    {id: 'certeza', title: 'Qué certeza tiene cada dato', paragraphs: [
      'Cada fecha, parentesco, matrimonio y gobierno lleva su propio grado. Se consulta en la ficha de cada persona, junto a la fuente y el pasaje.',
      'Documentado: una fuente citada dice exactamente eso.',
      'Aproximado: la fuente da un año probable o un intervalo.',
      'Discutido: las fuentes se contradicen o los historiadores no están de acuerdo.',
      'Inferido: se deduce de otros datos documentados.',
      'Sin confirmar: el dato está en la base, pero todavía no tiene una fuente propia.',
    ]},
    {id: 'fuentes-validas', title: 'Qué sirve como fuente', paragraphs: [
      'Se citan diccionarios biográficos nacionales, repertorios genealógicos, archivos, estudios académicos e instituciones.',
      'Fechas, filiaciones, matrimonios y algunos cargos se contrastan también con las fichas de autoridad de la Deutsche Nationalbibliothek (GND).',
      'Una referencia general no demuestra por sí sola todos los datos de una ficha.',
      'Wikipedia y Wikidata sirven para orientarse. No se citan como fuente.',
    ]},
    {id: 'fechas', title: 'Fechas', paragraphs: [
      'Las fechas suelen darse por año y «c.» marca las aproximadas. Si solo se conoce un intervalo, la ficha lo muestra así.',
      'Una última noticia en los documentos no se convierte en fecha de muerte.',
      'Cuando dos fuentes serias dan años distintos, la ficha recoge las dos.',
    ]},
    {id: 'parentescos', title: 'Padres, hijos y casas', paragraphs: [
      'Un parentesco se registra cuando consta en una fuente. Compartir el nombre de una casa no demuestra una filiación.',
      'Las ramas cadetes se distinguen de las herencias y los matrimonios.',
      'Si falta un padre o un cónyuge, significa que no está registrado, no que no existiera.',
    ]},
    {id: 'disputas', title: 'Genealogías discutidas', paragraphs: [
      'El padre que reconoció al hijo se mantiene en el árbol, y la duda se indica. Una conjetura se explica, pero no cambia el árbol.',
    ], links: [['Ver las ocho filiaciones discutidas', DISPUTES_PATH.es]]},
    {id: 'gobiernos', title: 'Gobiernos, regencias y pretensiones', paragraphs: [
      'Cada gobierno indica territorio, título, años y condición. Tener un título no equivale a gobernar.',
      'Una regencia o un gobierno delegado indican quién administraba en nombre de otro. El soberano se menciona aparte.',
      'Un pretendiente conserva su título y no recibe el territorio en el mapa. Si dos personas gobernaron a la vez en conflicto, se registran las dos.',
      'Los años de inicio y final se incluyen enteros. En un año de relevo pueden aparecer dos gobernantes.',
    ]},
    {id: 'mapa', title: 'El mapa', paragraphs: [
      'Es una representación simplificada, con celdas que se aproximan a los territorios históricos. El gris indica que falta documentación.',
    ]},
    {id: 'correcciones', title: 'Qué falta y cómo corregirlo', paragraphs: [
      'La página de estadísticas enseña qué parte de las fichas tiene ya cada dato. Para corregir algo, usa «Reportar un error» en el pie de cada página e indica la fuente.',
    ], links: [['Estado de la base', '/es/estadisticas#cobertura'], ['Quién ha aportado correcciones', '/es/agradecimientos']]},
    {id: 'nombres', ...PERSON_NAMING_POLICY.es},
  ],
  en: [
    {id: 'certainty', title: 'How certain each fact is', paragraphs: [
      'Every date, family tie, marriage and government has its own grade. It is shown on the page of each person, with the source and the passage.',
      'Documented: a cited source says exactly that.',
      'Approximate: the source gives a probable year or a range.',
      'Disputed: the sources contradict each other, or historians disagree.',
      'Inferred: it follows from other documented facts.',
      'Unconfirmed: the fact is in the database but does not have its own source yet.',
    ]},
    {id: 'valid-sources', title: 'What counts as a source', paragraphs: [
      'The Atlas cites national biographical dictionaries, genealogical reference works, archives, academic studies and institutions.',
      'Dates, parentage, marriages and some offices are also checked against the authority files of the Deutsche Nationalbibliothek (GND).',
      'A general reference does not by itself prove every fact on a page.',
      'Wikipedia and Wikidata are used for orientation. They are not cited as sources.',
    ]},
    {id: 'dates', title: 'Dates', paragraphs: [
      'Dates are usually given by year, and “c.” marks approximate ones. Where only a range is known, the page shows the range.',
      'The last mention of a person in the documents is not turned into a date of death.',
      'When two serious sources give different years, the page records both.',
    ]},
    {id: 'family-ties', title: 'Parents, children and houses', paragraphs: [
      'A family tie is recorded when a source states it. A shared house name does not prove descent.',
      'Cadet branches are kept apart from transfers by inheritance or marriage.',
      'A missing parent or spouse means that the tie is not recorded, not that it never existed.',
    ]},
    {id: 'disputes', title: 'Disputed genealogies', paragraphs: [
      'The father who acknowledged the child stays in the tree, and the doubt is stated. A conjecture is explained, but it does not change the tree.',
    ], links: [['See the eight disputed parentages', DISPUTES_PATH.en]]},
    {id: 'governments', title: 'Governments, regencies and claims', paragraphs: [
      'Each government states its territory, title, years and condition. Holding a title is not the same as ruling.',
      'A regency or a delegated government shows who administered in the name of another. The sovereign is named separately.',
      'A claimant keeps the title and does not receive the territory on the map. If two people ruled at the same time in conflict, both are recorded.',
      'The first and last years are included in full. In a year of succession two rulers can appear.',
    ]},
    {id: 'map', title: 'The map', paragraphs: [
      'It is a simplified representation, with cells that approximate historical territories. Grey means that documentation is missing.',
    ]},
    {id: 'corrections', title: 'What is missing and how to correct it', paragraphs: [
      'The statistics page shows how many records already have each fact. To correct something, use “Report an error” at the foot of any page and give the source.',
    ], links: [['State of the database', '/en/statistics#coverage'], ['Who has sent corrections', '/en/acknowledgements']]},
    {id: 'names', ...PERSON_NAMING_POLICY.en},
  ],
};
