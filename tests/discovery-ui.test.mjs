import test, {before, after} from 'node:test';
import assert from 'node:assert/strict';
import React, {act} from 'react';
import {renderToString} from 'react-dom/server';
import {JSDOM} from 'jsdom';
import SegmentedControl from '../src/ui/SegmentedControl.jsx';
import Odometer from '../src/ui/Odometer.jsx';
import ProgressMeter from '../src/ui/ProgressMeter.jsx';

const dom = new JSDOM('<div id="root"></div>', {url:'https://treeofeurope.eu/es/', pretendToBeVisual:true});
for (const name of ['window','document','navigator','HTMLElement','Event','MouseEvent','KeyboardEvent','MutationObserver']) {
  Object.defineProperty(globalThis,name,{value:name==='window'?dom.window:dom.window[name],configurable:true,writable:true});
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
globalThis.requestAnimationFrame = dom.window.requestAnimationFrame.bind(dom.window);
globalThis.cancelAnimationFrame = dom.window.cancelAnimationFrame.bind(dom.window);
window.matchMedia = () => ({matches:false,addEventListener(){},removeEventListener(){}});
const node = document.getElementById('root');
let createRoot, app;
before(async()=>{({createRoot}=await import('react-dom/client'));});
after(async()=>{if(app) await act(async()=>app.unmount()); dom.window.close();});
async function mount(component) {
  if(app) await act(async()=>app.unmount());
  await act(async()=>{app=createRoot(node); app.render(component);});
}
async function key(button,key) {await act(async()=>button.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true})));}
test('los controles del Atlas responden al teclado desde la opción enfocada',async()=>{
  let selected='arbol';
  const options=[{value:'arbol',label:'Árbol'},{value:'mapa',label:'Mapa'},{value:'ambos',label:'Ambos'}];
  await mount(React.createElement(SegmentedControl,{options,value:selected,label:'Vista',onChange:value=>{selected=value;}}));
  const buttons=node.querySelectorAll('button');
  await key(buttons[1],'ArrowRight');assert.equal(selected,'ambos');assert.equal(document.activeElement,buttons[2]);
  await key(buttons[2],'Home');assert.equal(selected,'arbol');
});

test('las cifras y el progreso anuncian sus valores reales, incluso sin movimiento',async()=>{
  document.documentElement.dataset.eadeMotion='reduce';
  await mount(React.createElement('div',null,React.createElement(Odometer,{value:2483}),React.createElement(ProgressMeter,{value:3,max:5,label:'Respondidas',className:'lesson-progress'})));
  // 8.4.2: without motion (and before it scrolls into view) the number is plain text, with no reels.
  assert.equal(node.querySelector('.ui-odometer').textContent,new Intl.NumberFormat('es').format(2483));
  assert.equal(node.querySelector('.ui-odometer-reel'),null);
  const progress=node.querySelector('[role=progressbar]');
  assert.equal(progress.getAttribute('aria-valuenow'),'3');assert.equal(progress.getAttribute('aria-valuemax'),'5');
  assert.ok(progress.classList.contains('lesson-progress'));
  assert.equal(progress.firstElementChild.style.transform,'scaleX(0.6)');
  await mount(React.createElement(Odometer,{value:undefined}));assert.equal(node.textContent,'—');
  await act(async()=>{delete document.documentElement.dataset.eadeMotion;});
});

test('8.4.2: el HTML estático lleva las cifras sin rodillos', () => {
  const number=renderToString(React.createElement(Odometer,{value:3262}));
  assert.doesNotMatch(number,/ui-odometer-reel/);
  assert.match(number,/>3\.?262</);
});
