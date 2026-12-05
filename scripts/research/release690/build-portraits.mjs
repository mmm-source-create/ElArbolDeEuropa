// 6.9.0 · Portraits of the rulers of 1801–1815 new to the tree, where an identified likeness exists.
// Identified likenesses only; dates refer to the artwork, never the upload or photograph.
import fs from 'node:fs';
const research=JSON.parse(fs.readFileSync('scripts/research/release690/image-research.json'));
const PD=['Dominio público','https://creativecommons.org/publicdomain/mark/1.0/'];
// id: [encuadre, tipo es, tipo en, obra es, obra en, autor es, autor en, fecha es, fecha en]
const R={
 LUIS18FRA:['50% 15%','Pintura contemporánea','Contemporary painting','Luis XVIII con el manto de la coronación','Louis XVIII in coronation robes','François Gérard','François Gérard','Hacia 1814','c. 1814'],
 FERN7ESP:['50% 18%','Pintura contemporánea','Contemporary painting','Retrato de Fernando VII con uniforme de capitán general','Portrait of Ferdinand VII in the uniform of a captain general','Vicente López Portaña','Vicente López Portaña','1814','1814'],
 MAHMUD2OSM:['50% 15%','Pintura','Painting','Retrato del sultán Mahmud II, Museo del Palacio de Topkapı','Portrait of Sultan Mahmud II, Topkapı Palace Museum','Autor no identificado','Unidentified artist','Mediados del siglo XIX','Mid-nineteenth century'],
 LUDOVICO1ETR:['50% 20%','Pintura contemporánea','Contemporary painting','Luis de Borbón-Parma, futuro rey de Etruria','Louis of Bourbon-Parma, later King of Etruria','Francisco de Goya','Francisco de Goya','Hacia 1800','c. 1800'],
 CARLOLUDOVICOETR:['50% 15%','Pintura contemporánea','Contemporary painting','Retrato de Carlos Luis de Borbón, duque de Lucca','Portrait of Charles Louis of Bourbon, Duke of Lucca','Pintor no identificado','Unidentified painter','Hacia 1824','c. 1824'],
 MARIALUISAETR:['50% 25%','Pintura contemporánea','Contemporary painting','Retrato de María Luisa de Borbón, reina de Etruria','Portrait of Maria Luisa of Bourbon, Queen of Etruria','François-Xavier Fabre','François-Xavier Fabre','1801','1801'],
 CHRISTIAN8DEN:['50% 18%','Pintura contemporánea','Contemporary painting','Retrato del rey Cristián VIII de Dinamarca','Portrait of King Christian VIII of Denmark','Johan Vilhelm Gertner','Johan Vilhelm Gertner','1845','1845'],
};
const es={},en={};
for(const [id,[encuadre,tipo,tipoEn,obra,obraEn,autor,autorEn,fecha,fechaEn]] of Object.entries(R)){
 const info=research[id]?.info;if(!info)throw Error('No image '+id);
 if(!fs.existsSync(`.cache/portraits690/${id}_690.webp`))throw Error('Not downloaded '+id);
 const m=info.extmetadata||{};const license=(m.LicenseShortName?.value||'').trim();
 const [derechos,derechosUrl]=license==='Public domain'?PD:[license,m.LicenseUrl?.value];
 if(!derechos||!derechosUrl)throw Error('Unlicensed '+id);
 es[id]={archivo:`/personas-img/${id}_690.webp`,encuadre,tipo,obra,autor,fecha,alt:obra,fuente:'Wikimedia Commons',fuenteUrl:info.descriptionurl,derechos,derechosUrl};
 en[id]={tipo:tipoEn,obra:obraEn,autor:autorEn,fecha:fechaEn,alt:obraEn};
}
fs.writeFileSync('src/data/imagenesPersonas690.js','// 6.9.0 · Portraits of the most relevant people without one, with artwork dates and licences.\nexport const PORTRAITS_690='+JSON.stringify(es,null,1)+';\n');
fs.writeFileSync('src/features/english/portraits690.js','// 6.9.0 · English artwork credits.\nexport const PORTRAITS_690_EN='+JSON.stringify(en,null,1)+';\n');
console.log(Object.keys(es).length,'portraits');
