import test from 'node:test';import assert from 'node:assert/strict';
import PEOPLE from '../src/content/v7111/people.json' with {type:'json'};
import {biografiaExtensaPersona} from '../src/content/biografias-extensas.js';
import {COMPLETE_ENGLISH_PROFILES} from '../src/features/english/fullProfiles.js';

const NAMES={FEL1CAST:'Philip I of Castile',MARGAUST:'Margaret of Austria',MARIAAUST:'Mary of Austria',ALB1HAB:'Albert I of Habsburg',FED1HERM:'Frederick of Habsburg',ALB2AUS:'Albert II of Austria',RUD4AUS:'Rudolf IV of Austria',ALB3AUST:'Albert III of Austria',LEOP3AUS:'Leopold III of Austria',ALB2HABS:'Albert II of Germany',LADISLAOPOST:'Ladislaus of Habsburg',JOSE1HRE:'Joseph I of the Holy Roman Empire',FRAN1HRE:'Francis I of the Holy Roman Empire',LEOP2HRE:'Leopold II of the Holy Roman Empire',FRAN2HRE:'Francis II of the Holy Roman Empire',CARLOS2ESTIRIA:'Charles II, Archduke of Inner Austria',FERN2TIROL:'Ferdinand II, Archduke of Austria'};

test('seventeen leading Habsburgs gain bilingual extended biographies sourced from the Deutsche Biographie',()=>{
 assert.deepEqual(Object.keys(PEOPLE).sort(),Object.keys(NAMES).sort());
 for(const [id,record] of Object.entries(PEOPLE)){
  const bio=biografiaExtensaPersona(id);assert(bio&&bio.length>=2,id);assert.equal(bio.length,record.parts.length,id);
  const en=COMPLETE_ENGLISH_PROFILES[id];assert.equal(en.sections.length,record.parts.length,id);
  for(const [tEs,tEn,es,enText] of record.parts)assert(tEs&&tEn&&es.length>300&&enText.length>300,id);
  assert(record.refs.length&&record.refs.every(r=>/^https:\/\/www\.deutsche-biographie\.de\/sfz\d+\.html$/.test(r.url)),id);
 }
});

test('the new biographies keep the English name and nickname of each page, so its address does not change',()=>{
 for(const [id,name] of Object.entries(NAMES))assert.equal(COMPLETE_ENGLISH_PROFILES[id].name,name,id);
 assert.equal(COMPLETE_ENGLISH_PROFILES.FEL1CAST.nickname,'the Handsome');
 assert.equal(COMPLETE_ENGLISH_PROFILES.RUD4AUS.nickname,'the Founder');
 assert.equal(COMPLETE_ENGLISH_PROFILES.ALB2AUS.nickname,'the Wise');
 assert(COMPLETE_ENGLISH_PROFILES.FERN2TIROL.governmentNotes);
});

