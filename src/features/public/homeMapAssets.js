import manifest from './homeMapManifest.json' with {type:'json'};
export function homeMapImage(year,dark,small=false){
 const filename=`mapa-${year}-${dark?'oscuro':'claro'}${small?'-800':''}.webp`;
 const hash=manifest.assets[filename]?.hash;
 return `/home/${filename}${hash?`?v=${hash}`:''}`;
}
