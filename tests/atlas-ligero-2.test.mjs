import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {withLayerSources} from '../src/cartography/layerSources.js';
import {TRANSLATED_PEOPLE,TRANSLATED_DYNASTIES,TRANSLATED_TERRITORIES,TRANSLATED_STORIES} from '../src/features/english/translatedRoutes.js';
import * as source from '../src/features/english/routeTables.source.js';

const read=path=>JSON.parse(fs.readFileSync(new URL(path,import.meta.url),'utf8'));

test('las capas del mapa sin fuentes y sus fuentes reconstruyen el archivo de investigación', () => {
  const full=read('../data/cartography/corridor-locations.json');
  const light=read('../src/generated/corridorLocations.json');
  assert.ok(light.additionalTerritories.every(entry=>!Object.hasOwn(entry,'sources')));
  const joined=withLayerSources(light,read('../src/generated/corridorSources.json'));
  for(const key of ['territories','additionalTerritories'])assert.deepEqual(joined[key],full[key],key);
  assert.equal(withLayerSources(light,null),light);
});

test('el SVG del Atlas conserva todas las celdas del mapa base', () => {
  const cells=svg=>svg.match(/<path [^>]*id="[^"]+"/g).length;
  const base=fs.readFileSync(new URL('../data/cartography/euv-locations-crop.svg',import.meta.url),'utf8');
  const light=fs.readFileSync(new URL('../src/generated/euv-locations-crop.svg',import.meta.url),'utf8');
  assert.equal(cells(light),cells(base));
  assert.ok(light.length<base.length*0.9);
});

test('las rutas inglesas compactas coinciden con las calculadas', () => {
  assert.deepEqual(TRANSLATED_PEOPLE,source.TRANSLATED_PEOPLE.map(({id,es,en})=>({id,es,en})));
  assert.deepEqual(TRANSLATED_DYNASTIES,source.TRANSLATED_DYNASTIES.map(({es,en})=>({es,en})));
  assert.deepEqual(TRANSLATED_TERRITORIES,source.TRANSLATED_TERRITORIES.map(({es,en})=>({es,en})));
  assert.deepEqual(TRANSLATED_STORIES,source.TRANSLATED_STORIES.map(({id,es,en,chapters})=>({id,es,en,chapters})));
});
