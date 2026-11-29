// Compare the canonical-name merge against a clean 6.3.10 checkout. No baseline is rewritten.
import fs from 'node:fs';
import {atlasPoliticalMosaicAt as now,atlasMosaicPalette as nowPalette} from '../../../src/cartography/atlasMosaic.js';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
if(!process.argv[2])throw Error('Pass a clean 6.3.10 checkout as the first argument.');
const {atlasPoliticalMosaicAt:before,atlasMosaicPalette:oldPalette}=await import(pathToFileURL(path.resolve(process.argv[2],'src/cartography/atlasMosaic.js')));
const read=p=>JSON.parse(fs.readFileSync(p));const data=read('data/cartography/corridor-locations.json');const a=nowPalette(data),b=oldPalette(data);const corrections=new Map();
for(let y=1200;y<=1348;y++){
 const n=now(data,y,a).byLocation,o=before(data,y,b).byLocation;
 for(const [id,layers]of o){const original=layers.map(l=>l.entityId).sort();if(!original.includes('Principado de Galicia-Volinia'))continue;const actual=(n.get(id)||[]).map(l=>l.entityId).sort();if(JSON.stringify(original)===JSON.stringify(actual))continue;
 const expected=[...new Set(original.map(x=>x==='Principado de Galicia-Volinia'?'Galicia-Volinia':x))].sort();if(JSON.stringify(expected)!==JSON.stringify(actual))throw Error(`Unexpected change ${id}/${y}: ${original} -> ${actual}`);
 const key=id+'|'+original.join('|')+'|'+actual.join('|'),last=corrections.get(key)?.at(-1);
 if(last?.through===y-1)last.through=y;else {const record={id:`galicia-6311-${id}-${y}`,locationId:id,scope:'retained',from:y,through:y,previous:original,expected:actual,reviewedAt:'2026-11-29',reason:'Las dos denominaciones medievales remiten al mismo estado de Galicia-Volinia; se conserva la atribución y el intervalo de la referencia independiente con una sola identidad canónica. El reino habsbúrgico de Galicia y Lodomeria sigue separado.',source:'https://www.encyclopediaofukraine.com/display.asp?linkpath=pagesGAGalicia6VolhyniaPrincipalityof.htm'};corrections.set(key,[...(corrections.get(key)||[]),record]);}
 }
 if(y%25===0)console.log(y,corrections.size);
}
const file='data/cartography/germany-completion-preservation-corrections.json';const old=read(file).filter(c=>!c.id.startsWith('galicia-6311'));const added=[...corrections.values()].flat();fs.writeFileSync(file,JSON.stringify([...old,...added],null,2)+'\n');console.log(added.length,'exact dated identity corrections; compared with unmodified 6.3.10 code');
