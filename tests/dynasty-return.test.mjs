import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {act, createElement as h} from 'react';
import {createRoot} from 'react-dom/client';

test('Back restores the selected year before reopening its rulers and returning to the reading position', async t => {
  const dom = new JSDOM('<div id="root"></div>', {url:'https://www.treeofeurope.eu/en/dynasty/nassau'});
  const {window} = dom;
  const {document, history} = window;
  let root;
  t.after(async () => { await act(() => root?.unmount()); window.close(); });
  for (const [key, value] of Object.entries({window, document, IS_REACT_ACT_ENVIRONMENT:true})) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, {configurable:true, value});
    t.after(() => original ? Object.defineProperty(globalThis, key, original) : delete globalThis[key]);
  }
  const {useHouseChoice, useHousePosition} = await import('../src/features/public/useHouseVisit.js');
  root = createRoot(document.querySelector('#root'));
  let frame, restored;
  window.requestAnimationFrame = fn => { frame = fn; return 1; };
  window.cancelAnimationFrame = () => { frame = null; };
  window.scrollTo = ({top}) => { restored = top; };
  history.replaceState({other:1,houseVisit:{year:1890,openRulers:['ADOLFLUXEMBURGO'],top:1201,inner:50}}, '');
  function Reading() {
    const [year] = useHouseChoice('year',1590,Number.isInteger);
    useHousePosition(true);
    return h('div',{className:'hr-rulers'},h('details',{key:year,'data-ruler':year===1890?'ADOLFLUXEMBURGO':'OTHER'}));
  }
  await act(() => root.render(h(Reading)));
  frame();
  const details = document.querySelector('details');
  assert.equal(details.dataset.ruler,'ADOLFLUXEMBURGO');
  assert.equal(details.open,true);
  assert.equal(details.parentElement.scrollTop,50);
  assert.equal(restored,1201);
  details.open = false;
  window.dispatchEvent(new window.Event('pagehide'));
  assert.equal(history.length,1);
  assert.equal(history.state.other,1);
  assert.equal(history.state.houseVisit.year,1890);
  assert.deepEqual(history.state.houseVisit.openRulers,[]);
});
