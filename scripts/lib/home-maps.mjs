import {createHash} from 'node:crypto';
import {authorityPatternSpec} from '../../src/features/atlas/authorityPatterns.js';
const THEMES={claro:{sea:'#dbe7e6',land:'#FBF7EC'},oscuro:{sea:'#24221f',land:'#2e2a26'}};
const MARKS=new Set(['dependency','delegated','disputed','mixed','tributary','apanage','feudal','vassal','fief']);
const attrs=attributes=>Object.entries(attributes).map(([k,v])=>`${k}="${v}"`).join(' ');
export function homeMapFingerprint(svg,width,renderer){
 return createHash('sha256').update(JSON.stringify([svg,width,renderer,150,82,true])).digest('hex');
}
export function paintHomeMap(svg,cells,theme){
 const palette=THEMES[theme];if(!palette)throw Error(`Unknown home map theme: ${theme}`);
 const patterns=new Map();
 const painted=svg.replace(/<rect id="svg-background"([^>]*?)fill="[^"]*"/,`<rect id="svg-background"$1fill="${palette.sea}"`)
  .replace(/style="background-color:#faf7ef"/,`style="background-color:${palette.sea}"`)
  .replace(/<text[\s\S]*?<\/text>/g,'')
  .replace(/ style="fill:#d8d6ce;stroke:#d8d6ce;stroke-width:0\.08"/g,'')
  .replace(/<path id="([^"]+)" fill="#d8d6ce" stroke="#d8d6ce"/g,(_,id)=>{
   const cell=cells.get(id),colors=[...new Set(cell?.colors||[])];
   const kind=MARKS.has(cell?.kind)?cell.kind:null;
   let fill=colors[0]||palette.land;
   if(colors.length>1||kind){
    const mark=kind&&cell.mark||null;
    const key=`home-${kind||'mosaic'}-${[...colors,...(mark?['m',mark]:[])].join('-').replace(/[^a-z0-9-]/gi,'')}`;
    if(!patterns.has(key)){
     const {tile,shapes}=authorityPatternSpec(colors,kind,mark);
     patterns.set(key,`<pattern id="${key}" width="${tile}" height="${tile}" patternUnits="userSpaceOnUse">${shapes.map(({name,...attributes})=>`<${name} ${attrs(attributes)}/>`).join('')}</pattern>`);
    }
    fill=`url(#${key})`;
   }
   return `<path id="${id}" fill="${fill}" stroke="${colors[0]||palette.land}"`;
  });
 return painted.replace('<defs>',`<defs>${[...patterns.values()].join('')}`);
}
