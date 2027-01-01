// Collections are optional and may overlap. They never classify the whole catalogue.
// `portada`: the story whose cover illustrates the collection.
// `tono`: the colour of the collection and of its stories (--story-<tono> in storyCover.css).
export const STORY_COLLECTIONS = [
  {id:'cruzadas', es:'Cruzadas', en:'Crusades', portada:'lepanto-alianza', tono:'vino'},
  {id:'cultura-popular', es:'Cultura Popular', en:'Popular Culture', portada:'gioconda', tono:'violeta'},
  {id:'herencias-conflictivas', es:'Herencias conflictivas', en:'Contested Inheritances', portada:'borgona', tono:'teja'},
  {id:'dinastias', es:'Dinastías', en:'Dynasties', portada:'valois-francia', tono:'azul'},
  {id:'companias-libres', es:'Compañías libres', en:'Free Companies', portada:'grandes-companias', tono:'pizarra'},
  // 14.7.0: the stories that had no collection.
  {id:'corte-y-poder', es:'La corte y el poder', en:'Court and Power', portada:'hijos-maria-teresa', tono:'mora'},
  {id:'fronteras-en-guerra', es:'Fronteras en guerra', en:'Borders at War', portada:'bastilla-waterloo', tono:'verde'},
  {id:'imperio-y-fe', es:'Imperio y fe', en:'Empire and Faith', portada:'emperadores-reforma', tono:'petroleo'},
];
const membership = {
  'herencias-conflictivas':['europa-sin-herederos','mohacs-caida-buda','habsburgo-capetos','iberia','ultimo-austria','estuardo-hannover','leonor-aquitania','visconti-sforza','borgona','dos-coronas-dos-hijas','corona-demasiado-grande','dos-rosas','reino-partido-dos','napoles-corona-disputada','federico-emperador-excomulgado','mindaugas-jogaila'],
  cruzadas:['balduino-saladino','sebastian-marruecos','lepanto-alianza','puertas-viena','constantinopla-dos-conquistas','ricardo-felipe-cruzada','federico-emperador-excomulgado','atleta-de-cristo'],
  // 6.1.2: guided stories of a whole house, from its rise to its end.
  dinastias:['anjou-hungria','jagellones-cracovia-buda','luxemburgo-casa-imperial','oldemburgo-dinamarca','paleologos-ultima-dinastia','romanov-rusia','saboya-alpes-corona','trastamara-montiel-reyes-catolicos','valois-francia','vasa-corona-baltico'],
  // 6.1.3: the free companies, from the Catalans in Byzantium to the condottieri of Milan.
  'companias-libres':['compania-catalana','grandes-companias','compania-blanca','condotieros'],
  'cultura-popular':['balduino-saladino','braveheart-detras-del-mito','dracula-detras-de-la-leyenda','gioconda','favoritos-maquiavelo'],
  'corte-y-poder':['siglo-validos','reinas-regentes','duque-lerma','hijos-maria-teresa','coronas-hannover','poder-fugger','conspiracion-pazzi','papales','don-juan-manuel','ejecucion-maria-estuardo','favoritos-maquiavelo'],
  'fronteras-en-guerra':['baltico-disputa','repartos-polonia','bastilla-waterloo','gustavo-adolfo','guerras-italianas','cien-anos','kosciuszko-polonia-ocupada','oneill-yellow-ford','maritsa-1371','confederacion-suiza','brandeburgo-prusia','republica-nobles'],
  'imperio-y-fe':['emperadores','emperadores-reforma','emperadores-sucesion','revolucion-protestante','corona-dos-credos','ochenta-anos','orden-teutonica-maestrazgo-sin-prusia','federico-emperador-excomulgado'],
};
// A story in several collections takes the colour of the one its subject belongs to.
const MAIN_COLLECTION = {
  'balduino-saladino':'cruzadas',
  'federico-emperador-excomulgado':'imperio-y-fe',
  'favoritos-maquiavelo':'corte-y-poder',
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
export function mainCollection(story) {
  const ids = story.colecciones || storyCollections(story.id), main = MAIN_COLLECTION[story.id] || ids[0];
  return STORY_COLLECTIONS.find(c => c.id === main);
}
export const storyTone = id => mainCollection({id}).tono;
