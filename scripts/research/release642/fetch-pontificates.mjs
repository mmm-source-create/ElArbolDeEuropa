// Research-only acquisition; normal builds use the reviewed committed registry.
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
const url='https://www.vatican.va/content/vatican/en/holy-father.html';
const response=await fetch(url);
if(!response.ok)throw Error(`Vatican source: HTTP ${response.status}`);
const html=await response.text(),document=new JSDOM(html).window.document;
const rows=[...document.querySelectorAll('tr')].map(tr=>[...tr.querySelectorAll('td')].map(td=>td.textContent.replace(/\s+/g,' ').trim()))
 .filter(row=>/^\d+$/.test(row[0])&&Number(row[0])>=176&&Number(row[0])<=251);
if(rows.length!==76||rows[0][0]!=='176'||rows.at(-1)[0]!=='251')throw Error('Pontiff table changed: review before importing');
fs.mkdirSync('.cache/release642',{recursive:true});
fs.writeFileSync('.cache/release642/vatican-rows.json',JSON.stringify(rows,null,2)+'\n');
console.log(`Fetched 76 source rows from ${url}; review before prepare-pontificates.mjs`);
