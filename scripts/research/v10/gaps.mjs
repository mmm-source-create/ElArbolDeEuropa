import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';
import {EVENTOS} from '../../../src/content/eventos/index.js';

const children=new Map(PERSONAS.map(p=>[p.id,[]]));
for(const p of PERSONAS) for(const parent of [p.padre,p.madre]) if(parent) children.get(parent).push(p.id);
function score(p){
  const family=new Set([p.id,...children.get(p.id),p.madre,p.padre].filter(Boolean));
  const events=EVENTOS.filter(e=>e.personas.some(id=>family.has(id))).length;
  const seen=new Set([p.id]);
  for(const id of seen) for(const child of children.get(id)) seen.add(child);
  return {p,count:seen.size-1,events};
}
const rows=PERSONAS.filter(p=>!!p.padre!==!!p.madre).map(score)
  .sort((a,b)=>b.count-a.count||b.events-a.events||a.p.id.localeCompare(b.p.id,'en'));
const report=`# Filiaciones pendientes · Parentage backlog

536 → 532 en la primera tanda. Se documentan las madres de Vladislao de Opole, Eufrosina, Conrado III y Alejandro I. La fuente georgiana identifica a Alejandro. Queda abierta la maternidad de Jorge.

536 → 532 in the first batch. The mothers of Władysław of Opole, Euphrosyne, Konrad III and Alexander I are documented. The Georgian source names Alexander. George’s mother remains an open question.

${rows.length} personas con un solo progenitor registrado / people with one recorded parent.
Orden por descendientes únicos y luego por acontecimientos de la persona, sus padres o sus hijos. Una ausencia puede reflejar los límites de la documentación.
Ranked by distinct descendants, then events featuring the person, parents or children. Gaps may reflect the limits of surviving evidence.

`+'| ID | Persona / Person | Falta / Missing | Desc. | Acontecimientos / Events |\n|---|---|---|---:|---:|\n'+rows.map(({p,count,events})=>
  `| ${p.id} | ${p.nombre} | ${p.padre?'Madre / Mother':'Padre / Father'} | ${count} | ${events} |`).join('\n')+'\n';
fs.writeFileSync('docs/v10/lagunas.md',report);
