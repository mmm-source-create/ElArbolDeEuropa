// 7.19.0: titles of the Spanish information pages, shared by the page itself,
// its static metadata (publicMeta.js) and the data written by generate-seo.mjs.
export const INFO_META = Object.freeze({
  proyecto: {eyebrow: 'El proyecto', title: 'Acerca de El Árbol de Europa', description: 'Qué es el atlas, para qué sirve y cómo leer sus datos.'},
  fuentes: {eyebrow: 'Fuentes y metodología', title: 'Cómo se construye la base', description: 'Repertorios genealógicos, biografías académicas, archivos e instituciones consultados.'},
  licencias: {eyebrow: 'Licencias', title: 'Derechos y materiales de terceros', description: 'Qué partes del proyecto son originales y qué materiales conservan licencias propias.'},
  agradecimientos: {eyebrow: 'Agradecimientos', title: 'Gracias a quienes mejoran el proyecto', description: 'Lectores, herramientas y proyectos que han ayudado a mejorar el atlas.'},
});
export const INFO_SLUGS = Object.freeze(Object.keys(INFO_META));
