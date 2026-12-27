import test from 'node:test';
import assert from 'node:assert/strict';
import {fitPeople} from '../src/features/atlas/treeViewport.js';

const box=(x,y)=>({x,y,w:160,h:60}), area={left:330,width:700,height:600,margin:340};
test('un camino que cabe se centra en la parte libre del árbol',()=>{
 const {zoom,left}=fitPeople([box(1400,100),box(1900,400)],area);
 assert.ok(zoom<1&&zoom>0.45);
 const middle=area.margin+(1400+2060)/2*zoom-left;
 assert.ok(Math.abs(middle-(area.left+area.width/2))<1);
});
test('un camino demasiado largo empieza por la primera persona, sin letra ilegible',()=>{
 const {zoom,left,top}=fitPeople([box(400,300),box(4000,4000)],area);
 assert.equal(zoom,0.45);assert.ok(Math.abs(area.margin+400*zoom-left-(area.left+28))<1);assert.ok(Math.abs(300*zoom-top-28)<1);
});
