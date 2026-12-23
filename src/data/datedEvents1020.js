const wedding = (id, es, en, personas, valor, title, url, locator, locatorEn) => ({
  id, seleccion:'10.2.0', tipo:'matrimonio', titulo:{es,en}, personas,
  inicio:{valor, calendario:'juliano', precision:'dia', certeza:'documentada'},
  fuentes:[{title,url,locator,locatorEn}], destino:{tipo:'persona',id:personas[0]},
});

export const WEDDINGS_1020 = [
  wedding('lier-1496','Matrimonio de Juana de Castilla y Felipe el Hermoso','Marriage of Joanna of Castile and Philip the Handsome',
    ['JUANA1CAST','FEL1CAST'],'1496-10-20','Galería de las Colecciones Reales · Felipe I',
    'https://www.galeriadelascoleccionesreales.es/monarca/felipe-i/ee2c131f-5105-05ad-c350-b18f174be8dd',
    'Alianza con Maximiliano y boda del 20 de octubre en San Gumaro de Lier.',
    'Alliance with Maximilian and wedding at St Gummarus in Lier on 20 October.'),
  wedding('burgos-1497','Velaciones de Juan de Aragón y Margarita de Austria','Nuptial blessing of John of Aragon and Margaret of Austria',
    ['JUANASTURIAS','MARGAUST'],'1497-04-03','Universidad de Salamanca · Literatura consolatoria en torno a la muerte del príncipe don Juan',
    'https://revistas.usal.es/uno/index.php/Studia_H_Historia_Medieval/es/article/download/4417/4433/14458#page=4',
    'Desposorios del 19 de marzo y velaciones del lunes de Quasimodo, 3 de abril, según Zurita.',
    'Betrothal on 19 March and nuptial blessing on 3 April, the Monday after Low Sunday, following Zurita.'),
];

// Additional milestones, each cited in the corresponding marriage record.
const day = (valor, calendario) => ({valor, calendario, precision:'dia', certeza:'documentada'});
export const MARRIAGE_MILESTONES = {
  betrothal: day('1497-03-19','juliano'),
  johnDeath: day('1497-10-04','juliano'),
  acceptance: day('1700-11-12','gregoriano'),
  presentation: day('1700-11-16','gregoriano'),
  guisando: day('1468-09-19','juliano'),
  flandersInheritance: {valor:'1384', calendario:'juliano', precision:'anio', certeza:'documentada'},
  arthurDeath: day('1502-04-02','juliano'),
  catherineHenry: day('1509-06-11','juliano'),
  maryDeath: day('1482-03-27','juliano'),
  maryTudorDeath: day('1558-11-17','juliano'),
  antoinetteProxy: day('1770-04-19','gregoriano'),
};
