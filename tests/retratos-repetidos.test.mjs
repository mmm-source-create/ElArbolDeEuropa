import test from 'node:test';
import assert from 'node:assert/strict';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';

// Imágenes que muestran de verdad a las dos personas.
const CONJUNTAS=new Set(['BEATSCALA BERNVISC','BEATRIZSICILIAPAL RUPERTO2PAL','JUAN1BRAND OTTO3BRAND','JUANABR WEN1LUX','BERTAHOLANDA FELIPE1FRA','ANAKIEV ENRIQUE1FRA']);

test('dos personas no comparten el mismo retrato salvo en imágenes conjuntas',()=>{
 const porFuente=new Map();
 for(const [id,imagen] of Object.entries(IMAGENES_PERSONAS)) if(imagen.fuenteUrl)
  porFuente.set(imagen.fuenteUrl,[...(porFuente.get(imagen.fuenteUrl)||[]),id]);
 const repetidos=[...porFuente.values()].filter(ids=>ids.length>1).map(ids=>ids.sort().join(' ')).filter(ids=>!CONJUNTAS.has(ids));
 assert.deepEqual(repetidos,[]);
});
