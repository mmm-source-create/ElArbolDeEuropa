import test from 'node:test';
import assert from 'node:assert/strict';
import {findKey,locsFromSitemap,urlsToSubmit} from '../scripts/deploy/indexnow.mjs';

const S='https://www.treeofeurope.eu';
test('IndexNow: la clave pública existe y coincide con su archivo',()=>{
  assert.match(findKey(),/^[0-9a-f]{32}$/);
});
test('IndexNow: lee el sitemap y envía solo las URL nuevas y las portadas',()=>{
  const xml=`<urlset><url><loc>${S}</loc></url><url><loc>${S}/es</loc></url><url><loc>${S}/en</loc></url><url><loc>${S}/es/persona/a</loc></url><url><loc>${S}/es/persona/b?x=1&amp;y=2</loc></url></urlset>`;
  const current=locsFromSitemap(xml);
  assert.equal(current[4],`${S}/es/persona/b?x=1&y=2`);
  const previous=new Set(current.slice(0,4));
  assert.deepEqual(urlsToSubmit({current,previous}),[S,`${S}/es`,`${S}/en`,`${S}/es/persona/b?x=1&y=2`]);
  assert.equal(urlsToSubmit({current,all:true}).length,5);
});
