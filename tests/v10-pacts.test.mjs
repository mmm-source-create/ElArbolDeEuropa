import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {TRATADOS} from '../src/content/eventos/tratados.js';
import {eventCatalogSlug,eventRouteById} from '../src/content/eventos/rutas.js';
const page=(id,lang)=>JSON.parse(fs.readFileSync('public/catalogos/'+eventCatalogSlug(eventRouteById(id),lang)+'.json'));
test('Pacts, annual comparisons and reciprocal marriage links',()=>{
  assert.equal(TRATADOS.length,7);
  for(const lang of ['es','en']){
    for(const e of TRATADOS){
      const p=page(e.id,lang);
      assert.deepEqual(Object.keys(p.roles),p.personas.map(x=>x.id));
      for(const s of p.secciones) assert.ok(s.year && s.fuentes.every(i=>p.fuentes[i].localizador));
    }
    assert.deepEqual(page('repartos-1772-1795',lang).secciones.map(s=>s.year),[1772,1793,1795]);
    const a=page('pirineos-1659',lang),b=page('san-juan-luz-1660',lang);
    assert.equal(a.pacto.path,b.path);
    assert.equal(b.pacto.path,a.path);
  }
});
