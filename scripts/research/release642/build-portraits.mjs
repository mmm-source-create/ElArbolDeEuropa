import fs from 'node:fs';
const rows=JSON.parse(fs.readFileSync('scripts/research/release642/image-research.json'));
const choices={
 AMEDEO8SAB:{artist:["Autor no identificado","Unidentified artist"],date:["Siglo XVIII","Eighteenth century"],kind:["Pintura posterior","Later painting"],work:["Retrato de Amadeo VIII de Saboya","Portrait of Amadeus VIII of Savoy"],position:"50% 25%"},
 ANTIPAPA_CLEMENTE7:{artist:['Maestro de Giac','Giac Master'],date:['Siglo XV','Fifteenth century'],kind:['Miniatura de manuscrito','Manuscript miniature'],work:['Clemente VII recibe a Luis de Anjou en Aviñón','Clement VII receives Louis of Anjou at Avignon'],position:'76% 32%'},
 ANTIPAPA_BENEDICTO13:{artist:['Atribuido a Joan Reixac; fotografía: Helguera98','Attributed to Joan Reixac; photograph: Helguera98'],date:['Siglo XV','Fifteenth century'],kind:['Pintura; identificación tradicional','Painting; traditional identification'],work:['San Pedro, tradicionalmente identificado con Benedicto XIII','Saint Peter, traditionally identified as Benedict XIII'],position:'50% 30%'},
 ANTIPAPA_ALEJANDRO5:{artist:['Cristofano dell’Altissimo; fotografía: Fabrizio Garrisi','Cristofano dell’Altissimo; photograph: Fabrizio Garrisi'],date:['1568–1569','1568–1569'],kind:['Pintura posterior','Later painting'],work:['Retrato de Alejandro V, serie Gioviana de los Uffizi','Portrait of Alexander V, Uffizi Giovio series'],position:'50% 30%'},
 ANTIPAPA_JUAN23:{artist:['Donatello y Michelozzo; fotografía: Sailko','Donatello and Michelozzo; photograph: Sailko'],date:['1422–1428','1422–1428'],kind:['Efigie funeraria','Funerary effigy'],work:['Efigie de Baldassare Cossa en el baptisterio de Florencia','Effigy of Baldassare Cossa in the Florence baptistery'],position:'20% 45%'},
};
const es={},en={};
for(const [id,c]of Object.entries(choices)){
 const r=rows[id],m=r.imageInfo.extmetadata,license=m.LicenseShortName.value;
 const source=`.cache/portraits642/${id}_642.webp`;if(!fs.existsSync(source))throw Error('Missing reviewed image '+id);
 fs.copyFileSync(source,`public/personas-img/${id}_642.webp`);
 es[id]={archivo:`/personas-img/${id}_642.webp`,encuadre:c.position,tipo:c.kind[0],obra:c.work[0],autor:c.artist[0],fecha:c.date[0],alt:c.work[0],fuente:'Wikimedia Commons',fuenteUrl:r.imageInfo.descriptionurl,derechos:license==='Public domain'?'Dominio público':license,derechosUrl:m.LicenseUrl?.value||'https://creativecommons.org/publicdomain/mark/1.0/'};
 en[id]={tipo:c.kind[1],obra:c.work[1],autor:c.artist[1],fecha:c.date[1],alt:c.work[1]};
}
fs.writeFileSync('src/data/imagenesPersonas642.js','export const PORTRAITS_642='+JSON.stringify(es,null,2)+';\n');
fs.writeFileSync('src/features/english/portraits642.js','export const PORTRAITS_642_EN='+JSON.stringify(en,null,2)+';\n');
