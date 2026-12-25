// Collections are optional and may overlap. They never classify the whole catalogue.
// `portadas`: the three stories whose covers illustrate the collection.
export const STORY_COLLECTIONS = [
  {id:'cruzadas', es:'Cruzadas', en:'Crusades', portadas:['lepanto-alianza','ricardo-felipe-cruzada','constantinopla-dos-conquistas']},
  {id:'cultura-popular', es:'Cultura Popular', en:'Popular Culture', portadas:['gioconda','dracula-detras-de-la-leyenda','braveheart-detras-del-mito']},
  {id:'herencias-conflictivas', es:'Herencias conflictivas', en:'Contested Inheritances', portadas:['ultimo-austria','borgona','iberia']},
  {id:'dinastias', es:'Dinastías', en:'Dynasties', portadas:['valois-francia','trastamara-montiel-reyes-catolicos','romanov-rusia']},
  {id:'companias-libres', es:'Compañías libres', en:'Free Companies', portadas:['compania-blanca','grandes-companias','condotieros']},
  // 14.7.0: the stories that had no collection.
  {id:'corte-y-poder', es:'La corte y el poder', en:'Court and Power', portadas:['duque-lerma','hijos-maria-teresa','ejecucion-maria-estuardo']},
  {id:'fronteras-en-guerra', es:'Fronteras en guerra', en:'Borders at War', portadas:['bastilla-waterloo','gustavo-adolfo','guerras-italianas']},
  {id:'imperio-y-fe', es:'Imperio y fe', en:'Empire and Faith', portadas:['emperadores-reforma','revolucion-protestante','corona-dos-credos']},
];
const membership = {
  'herencias-conflictivas':['europa-sin-herederos','mohacs-caida-buda','habsburgo-capetos','iberia','ultimo-austria','estuardo-hannover','leonor-aquitania','visconti-sforza','borgona','dos-coronas-dos-hijas','corona-demasiado-grande','dos-rosas','reino-partido-dos','napoles-corona-disputada','federico-emperador-excomulgado','mindaugas-jogaila'],
  cruzadas:['balduino-saladino','sebastian-marruecos','lepanto-alianza','puertas-viena','constantinopla-dos-conquistas','ricardo-felipe-cruzada','federico-emperador-excomulgado'],
  // 6.1.2: guided stories of a whole house, from its rise to its end.
  dinastias:['anjou-hungria','jagellones-cracovia-buda','luxemburgo-casa-imperial','oldemburgo-dinamarca','paleologos-ultima-dinastia','romanov-rusia','saboya-alpes-corona','trastamara-montiel-reyes-catolicos','valois-francia','vasa-corona-baltico'],
  // 6.1.3: the free companies, from the Catalans in Byzantium to the condottieri of Milan.
  'companias-libres':['compania-catalana','grandes-companias','compania-blanca','condotieros'],
  'cultura-popular':['balduino-saladino','braveheart-detras-del-mito','dracula-detras-de-la-leyenda','gioconda','favoritos-maquiavelo'],
  'corte-y-poder':['siglo-validos','reinas-regentes','duque-lerma','hijos-maria-teresa','coronas-hannover','poder-fugger','conspiracion-pazzi','papales','don-juan-manuel','ejecucion-maria-estuardo','favoritos-maquiavelo'],
  'fronteras-en-guerra':['baltico-disputa','repartos-polonia','bastilla-waterloo','gustavo-adolfo','guerras-italianas','cien-anos','kosciuszko-polonia-ocupada','oneill-yellow-ford','maritsa-1371','confederacion-suiza','brandeburgo-prusia','republica-nobles'],
  'imperio-y-fe':['emperadores','emperadores-reforma','emperadores-sucesion','revolucion-protestante','corona-dos-credos','ochenta-anos','orden-teutonica-maestrazgo-sin-prusia','federico-emperador-excomulgado'],
};
export function storyCollections(id) {
  return STORY_COLLECTIONS.filter(c => membership[c.id].includes(id)).map(c => c.id);
}
export function collectionGroups(items) {
  return STORY_COLLECTIONS.map(c => ({...c, stories:items.filter(s => (s.colecciones || storyCollections(s.id)).includes(c.id))}));
}

export function collectionLabels(story,locale='es') {
 const ids=story.colecciones || storyCollections(story.id);
 return STORY_COLLECTIONS.filter(c=>ids.includes(c.id)).map(c=>locale==='en'?c.en:c.es);
}
