// Atlas 2nd pass: the browser copies of the base map.
// - corridorLocations.json: the reviewed map layers without their `sources`,
//   which are 6 of its 17 MB and are only read when a region is inspected.
// - corridorSources.json: those sources, aligned by layer position, loaded on demand.
// - euv-locations-crop.svg: the base map without metadata nor attributes that
//   repeat what the paths already say (the Atlas recolours every land cell).
// The research files in data/cartography/ stay as they are.
import fs from 'node:fs/promises';

const read=async file=>JSON.parse(await fs.readFile(new URL(`../../data/cartography/${file}`,import.meta.url),'utf8'));
const out=file=>new URL(`../../src/generated/${file}`,import.meta.url);
const data=await read('corridor-locations.json');
const sources={};
const light={...data};
for(const key of ['territories','additionalTerritories']){
 sources[key]=(data[key]||[]).map(entry=>entry.sources??null);
 light[key]=(data[key]||[]).map(({sources:_,...entry})=>entry);
}
const svg=(await fs.readFile(new URL('../../data/cartography/euv-locations-crop.svg',import.meta.url),'utf8'))
 .replace(/<metadata>[\s\S]*?<\/metadata>/,'')
 .replaceAll(' style="fill:#d8d6ce;stroke:#d8d6ce;stroke-width:0.08"','')
 .replace(/ data-originalStrokeWidth="[^"]*"/g,'')
 .replace(/>\s+</g,'><');
await fs.mkdir(out(''),{recursive:true});
await Promise.all([
 fs.writeFile(out('corridorLocations.json'),JSON.stringify(light)),
 fs.writeFile(out('corridorSources.json'),JSON.stringify(sources)),
 fs.writeFile(out('euv-locations-crop.svg'),svg),
]);
console.log(`Mapa base: capas sin fuentes (${light.territories.length+light.additionalTerritories.length}), fuentes aparte y SVG de ${(svg.length/1e6).toFixed(2)} MB.`);
