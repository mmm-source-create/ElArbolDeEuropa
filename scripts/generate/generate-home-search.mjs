import {dynastyAliasesFor} from '../../src/data/dynastyNames.js';
import {collectionLabels} from '../../src/features/stories/storyThemes.js';
import fs from 'node:fs/promises';
import {HOMONYM_YEARS} from '../../src/data/homonyms.js';
// 6.0.9: people who share a name show their years in the results.
const withYears = (context, id) => [context, HOMONYM_YEARS[id]].filter(Boolean).join(' · ');
const read = async file => JSON.parse(await fs.readFile(file,'utf8'));
const es = [];
for (const [catalogue,type,singular] of [['personas','person','persona'],['dinastias','dynasty','dinastia'],['territorios','territory','territorio'],['historias','story','historia']]) {
  const data = await read(`public/catalogos/${catalogue}.json`);
  for (const item of data.items) {
    if (type === 'story' && !item.disponible) continue;
    es.push({name:item.nombre || item.titulo,path:`/es/${singular}/${item.slug}`,type,aliases:[...(item.aliases || []),...(type==='person'?dynastyAliasesFor(item.dinastia):[]),...(item.searchAliases || []),...(item.sobrenombre ? [item.sobrenombre] : [])],collections:type==='story'?collectionLabels(item,'es'):[],context:type === 'person' ? withYears(item.dinastia || '', item.id) : type==='story'?collectionLabels(item,'es').join(' · '):''});
  }
}
// The people index remains complete even though the home carousel is curated.
const en = [];
// Use full catalogues: english-meta contains only the first 120 entries.
const source=Object.fromEntries(await Promise.all(['people','dynasties','territories','stories'].map(async field=>[field,field==='stories'?(await read('public/english-meta/stories.json')).stories:(await read(`public/catalogos/${field}-en.json`)).items])));
for (const [field,type] of [['people','person'],['dynasties','dynasty'],['territories','territory'],['stories','story']]) for (const item of source[field].filter(item=>item.disponible!==false)) en.push({name:item.nombre,path:item.path,type,aliases:[...(item.aliases || []),...(type==='person'?dynastyAliasesFor(item.dinastia):[]),...(item.searchAliases || []),...(item.sobrenombre ? [item.sobrenombre] : [])],collections:type==='story'?collectionLabels(item,'en'):[],context:type === 'person' ? withYears(item.role || '', item.id) : type==='story'?collectionLabels(item,'en').join(' · '):''});
await Promise.all([fs.writeFile('public/catalogos/search-es.json',JSON.stringify({items:es})),fs.writeFile('public/catalogos/search-en.json',JSON.stringify({items:en}))]);
console.log(`Buscador de portada: ${es.length} entradas ES · ${en.length} entradas EN.`);
