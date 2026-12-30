// What the search offers besides pages with a name: the tools of the Atlas and the indexes. `words` are other ways of
// asking for each one.
const LIST = [
  {icon: 'atlas', es: ['Abrir el Atlas', 'El árbol y el mapa, como los dejaste', '/es?atlas=1&continuar=1'], en: ['Open the Atlas', 'The tree and the map, as you left them', '/en?atlas=1&continuar=1'], words: ['árbol genealógico', 'mapa', 'explorar', 'family tree', 'map', 'explore']},
  {icon: 'link', es: ['Conectar a dos personas', 'Qué parentesco tenían y por dónde les venía', '/es?atlas=1&vista=arbol&conectar='], en: ['Connect two people', 'How they were related, and through whom', '/en?atlas=1&vista=arbol&conectar='], words: ['parentesco', 'relación familiar', 'antepasados', 'familia', 'kinship', 'relationship', 'ancestors', 'family', 'related']},
  {icon: 'map', es: ['Quién gobernaba en cada año', 'El mapa de Europa, año a año', '/es?atlas=1&anio=1500&panel=europa'], en: ['Who ruled in each year', 'The map of Europe, year by year', '/en?atlas=1&anio=1500&panel=europa'], words: ['mapa de europa', 'gobernantes', 'reyes', 'fronteras', 'map of europe', 'rulers', 'kings', 'borders']},
  {icon: 'calendar', es: ['Europa por años', 'Años señalados, con su mapa y sus soberanos', '/es/europa'], en: ['Europe by year', 'Key years, with their map and rulers', '/en/europe'], words: ['cronología', 'época', 'siglo', 'timeline', 'century']},
  {icon: 'question', es: ['Preguntas de historia', 'Respuestas breves, con su árbol', '/es/preguntas'], en: ['Questions of history', 'Short answers, each with its tree', '/en/questions'], words: ['dudas', 'por qué', 'why', 'answers']},
  {icon: 'list', es: ['Personas de la A a la Z', 'El índice completo', '/es/personas/indice'], en: ['People from A to Z', 'The complete index', '/en/people/a-z'], words: ['índice alfabético', 'lista', 'alphabetical index', 'list']},
  {icon: 'scale', es: ['Genealogías discutidas', 'Filiaciones con más de una hipótesis', '/es/genealogias-discutidas'], en: ['Disputed genealogies', 'Parentages with more than one hypothesis', '/en/disputed-genealogies'], words: ['dudosa', 'hipótesis', 'debate', 'doubtful']},
  {icon: 'numbers', es: ['Estadísticas', 'El Atlas en cifras', '/es/estadisticas'], en: ['Statistics', 'The Atlas in figures', '/en/statistics'], words: ['cifras', 'datos', 'gráficos', 'figures', 'data', 'charts']},
  {icon: 'book', es: ['Metodología y fuentes', 'Cómo se hace el Atlas', '/es/fuentes'], en: ['Methodology and sources', 'How the Atlas is made', '/en/methodology'], words: ['bibliografía', 'criterios', 'bibliography', 'criteria']},
  {icon: 'help', es: ['Ayuda del Atlas', 'Recorridos para aprender a usarlo', '/es?atlas=1&tutorial=1'], en: ['Atlas help', 'Walkthroughs to learn how to use it', '/en?atlas=1&tutorial=1'], words: ['tutorial', 'guía', 'cómo funciona', 'guide', 'how it works']},
];
const byLocale = locale => LIST.map(({icon, words, ...tool}) => ({type: 'tool', icon, name: tool[locale][0], context: tool[locale][1], path: tool[locale][2], aliases: words}));
export const SEARCH_TOOLS = {es: byLocale('es'), en: byLocale('en')};
