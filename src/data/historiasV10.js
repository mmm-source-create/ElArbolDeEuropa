import succession from './storiesV10Succession.js';

import government from './storiesV10Government.js';

const drafts = [...government,...succession];
function translate(story,lang){
  const [id,,title,subtitle,description,related,refs,chapters]=story;
  const sources=refs.map(([titulo,url,es,en])=>({titulo,url,localizador:lang?en:es,localizadorEn:en}));
  const pasos=chapters.map(([date,cast,title,text,indices,evento])=>{
    const personas=cast.split(' ');
    return {
      anio:parseInt(date,10), ...(typeof date==='string'?{fecha:date}:{}),
      persona:personas[0],personas,titulo:title[lang],texto:text[lang],
      fuentes:indices.map(i=>sources[i]),evento,
    };
  });
  return {id,titulo:title[lang],subtitulo:subtitle[lang],descripcion:description[lang],
    disponible:true,recomendadas:related,fuentes:sources,pasos};
}
export const STORIES_V10_ES=drafts.map(d=>translate(d,0));
export const STORIES_V10_EN=Object.fromEntries(drafts.map(d=>[d[0],{enSlug:d[1],content:translate(d,1)}]));
