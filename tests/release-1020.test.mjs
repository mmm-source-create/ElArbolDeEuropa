import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {MATRIMONIOS} from '../src/content/eventos/matrimonios.js';
import {eventRouteById,eventCatalogSlug} from '../src/content/eventos/rutas.js';
import {validHistoricalDate} from '../src/domain/time/historicalDates.js';

const read = file=>JSON.parse(fs.readFileSync(file,'utf8'));
const page = (id,lang)=>read('public/catalogos/'+eventCatalogSlug(eventRouteById(id),lang)+'.json');
for (const event of MATRIMONIOS) test('Marriage, both families and dated sources · '+event.id,()=>{
  const spanish = page(event.id,'es');
  const english = page(event.id,'en');
  assert.equal(spanish.alterna,english.path);
  assert.equal(english.alterna,spanish.path);
  assert.deepEqual(spanish.matrimonio.phases.map(p=>p.fecha),english.matrimonio.phases.map(p=>p.fecha));
  for (const data of [spanish,english]) {
    const {tree,parents,phases,related}=data.matrimonio;
    const ids=new URLSearchParams(tree.split('?')[1]).getAll('seleccion');
    assert.equal(new Set(ids).size,6);
    assert.deepEqual(ids,[...event.personas,...parents.flat().map(p=>p.id)]);
    const lang=data.path.split('/')[1];
    for (const p of [...data.personas,...parents.flat()]) assert.ok(p.path.startsWith('/'+lang+'/'));
    for (const p of data.personas) {
      const file=lang==='es'?'personas-meta/'+p.slug:'english-meta/person-'+p.path.split('/').pop();
      assert.ok(read('public/'+file+'.json').eventos.some(e=>e.p===data.path));
    }
    if (event.companion) assert.equal(page(event.companion,lang).matrimonio.related.path,data.path);
    if (related) assert.equal(related.path,page(event.companion,lang).path);
    assert.ok(phases.some(p=>p.fecha.valor===data.fecha.valor));
    let previous='';
    for (const p of phases) {
      assert.ok(validHistoricalDate(p.fecha) && previous<p.fecha.valor);
      previous=p.fecha.valor;
      assert.ok(data.fuentes[p.fuente]?.localizador && p.texto);
      assert.equal(p.mapa,'/'+lang+'?atlas=1&escena=europa&anio='+p.fecha.valor.slice(0,4));
    }
    const day=read('public/catalogos/'+(lang==='es'?'dia':'day')+'-'+data.fecha.valor.slice(5)+'.json');
    assert.ok(JSON.stringify(day).includes(data.path));
  }
});
