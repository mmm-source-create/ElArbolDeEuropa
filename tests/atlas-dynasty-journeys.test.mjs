import test from 'node:test';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {FICHAS_DINASTIAS} from '../src/content/dinastias/fichas.js';
import {branchByPerson, buildDynastyProfile, englishDynastyProfile, landsIn} from '../src/domain/genealogy/dynastyBranches.js';
import {HOUSE_MAPS, branchTreeLink, houseYearLink, rulersInYear, houseEmbedUrl} from '../src/features/public/houseMaps.js';
import {atlasIdsFromLocation, familyIndex} from '../src/features/atlas/progressiveAtlas.js';
import {napoleonicPrecision} from '../scripts/audits/audit-napoleonic-precision.mjs';

const index = familyIndex(PERSONAS);
for (const [house, profile] of Object.entries(FICHAS_DINASTIAS)) {
  test(house+' · every map branch opens its members in both trees', () => {
    const data = buildDynastyProfile(profile, PERSONAS, id => ({id}));
    const of = branchByPerson(profile, PERSONAS);
    for (const branch of data.ramas) {
      const expected = [...of].filter(([,id])=>id===branch.id).map(([id])=>id);
      for (const en of [false,true]) {
        const focus=branch.gobernantes[0]?.persona.id;
        const url = new URL(branchTreeLink(branch, profile.maximo, en, focus),'https://example.org');
        if (focus) assert.equal(url.searchParams.get('persona'),focus);
        assert.equal(url.pathname, en?'/en':'/es');
        assert.equal(url.searchParams.get('anio'), String(profile.maximo));
        assert.deepEqual(atlasIdsFromLocation(url.pathname,url.search,index), expected);
      }
    }
    const map=HOUSE_MAPS[house];
    for (const {anio} of [...profile.matrimonios||[], ...profile.cronologia||[]]) {
      for(const en of [false,true]){
        const href = houseYearLink(house,data.mapa.anios,anio,en);
        if(map ? anio>=map.from && anio<=map.to : data.mapa.anios.includes(anio)) {
          assert.equal(href,en?'#lands':'#tierras');
          if(map)assert.equal(new URL(houseEmbedUrl(map,{en,year:anio})).searchParams.get('year'),String(anio));
        } else if (anio>=1200 && anio<=1815) assert.equal(href,`/${en?'en':'es'}?atlas=1&escena=europa&anio=${anio}`);
        else assert.equal(href,null);
      }
    }
  });
}

for (const house of Object.keys(HOUSE_MAPS).filter(house => FICHAS_DINASTIAS[house])) test(house+' · the year of an event and the annual rulers agree', () => {
  const profile=FICHAS_DINASTIAS[house], es=buildDynastyProfile(profile,PERSONAS,id=>({id}));
  const en=englishDynastyProfile(es,profile,p=>p,key=>'EN '+key,name=>name);
  const years=new Set([...profile.cortes, ...profile.matrimonios.map(m=>m.anio), ...profile.cronologia.map(c=>c.anio)]);
  if(house==='Habsburgo') assert.ok(years.has(1496));
  const flatten=rows=>rows.flatMap(b=>b.gobernantes.map(g=>[b.rama,g.persona?.id||g.id,...g.territorios])).sort();
  for(const year of years){
    const original=flatten(landsIn(profile,PERSONAS,year));
    assert.deepEqual(flatten(rulersInYear(es.ramas,year)),original);
    assert.deepEqual(flatten(rulersInYear(en.ramas,year)).map(([r,p,...ts])=>[r,p,...ts.map(t=>t.name)]),
      original.map(([r,p,...ts])=>[r,p,...ts.map(t=>'EN '+t)]));
  }
});

test('The three treaty boundaries carry a day and calendar',()=>{
  const ends = napoleonicPrecision().bounds.filter(b=>b.person==='FRIEDRICHAUGUSTUSINGEN'&&b.year===1806||
    b.person==='WILLIAM1NETHERLANDS'&&b.territorio==='Luxemburgo'&&b.year===1815);
  assert.equal(ends.length,3);
  for(const b of ends){
    assert.equal(b.precision,'dia');
    const key=b.bound==='inicio'?'desde':'hasta';
    const entry=index.byId[b.person].gobiernos.find(g=>g.territorio===b.territorio&&g[key]===b.year);
    assert.equal(entry[key+'Fecha'],b.year===1806?'1806-07-12':'1815-06-09');
    assert.equal(entry.calendarioFechas,'gregoriano');
  }
});

test('Nassau in 1890 keeps the branch and ruler without falling back to 1815', () => {
  const branch = {miembros:['A','B']};
  const link = new URL(branchTreeLink(branch,1890,true,'B'),'https://example.org');
  assert.equal(link.searchParams.has('anio'),false);
  assert.equal(link.searchParams.get('persona'),'B');
  assert.deepEqual(link.searchParams.getAll('seleccion'),branch.miembros);
});

test('both event records point to the 1496 map and retain the house link', () => {
  for (const [file,path,anchor] of [
    ['evento-juana-de-castilla-y-felipe-el-hermoso','/es/dinastia/habsburgo','tierras'],
    ['event-joanna-of-castile-and-philip-the-handsome','/en/dynasty/habsburg','lands']
  ]) {
    const data=JSON.parse(readFileSync('public/catalogos/'+file+'.json','utf8'));
    assert.equal(data.dinastias.find(d=>d.path===path).mapa, path+'?anio=1496#'+anchor);
  }
});

test('Charles V and Philip II have a single translated link in either direction', async () => {
  const {createElement} = await import('react');
  const {renderToStaticMarkup} = await import('react-dom/server');
  const {default:Controls} = await import('../src/features/connections/ConnectionControls.jsx');
  const {buildGraph,rutasEntre} = await import('../src/domain/genealogy/relationshipGraph.js');
  const {routeConnection} = await import('../src/features/connections/connectionTree.js');
  const people = ['CARLOS5','FEL2ESP'].map(id=>index.byId[id]);
  const graph = buildGraph(people);
  for (const locale of ['es','en']) {
    for (const reverse of [false,true]) {
      const ids = people.map(p=>p.id);
      if (reverse) ids.reverse();
      const routes = rutasEntre(graph,ids[0],ids[1],'sangre');
      const html = renderToStaticMarkup(createElement(Controls,{vm:{locale,selection:{},connection:{connectionIds:ids,connectionCriterion:'sangre',connectionRoutes:routes,connectionRoute:routes[0],connectionResult:routeConnection(routes[0],'sangre')}}}));
      const label = locale==='en' ? (reverse?'father':'child') : (reverse?'padre':'hijo/a');
      assert.ok(html.includes('class="connection-route-edge">'+label+'</span>'),label);
      assert.ok(html.includes(locale==='en'?'<b>1 link</b>':'<b>1 vínculo</b>'));
    }
  }
});
