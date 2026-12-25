import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {localizedPortrait} from '../src/features/english/imageCredits.js';
import {ENGLISH_PROFILE_PORTRAITS} from '../src/features/english/profilePortraits.js';
import {personClaims} from '../src/evidence/claims.js';

test('V14: Isabel Clara Eugenia and Catalina Micaela are both daughters of Philip II and Elisabeth of Valois', () => {
  const byId = new Map(PERSONAS.map(p => [p.id, p]));
  for (const id of ['ISABCLARAEUG', 'CATALINAMICAELAESP']) {
    assert.equal(byId.get(id).padre, 'FEL2ESP', id);
    assert.equal(byId.get(id).madre, 'ISABELVALOISESP', id);
  }
  const mother = personClaims(byId.get('ISABCLARAEUG')).find(c => c.id === 'person:ISABCLARAEUG:mother');
  assert.equal(mother.certainty, 'documented');
});

// Credits imported from Commons must not reach the Spanish site as English titles, file names or Wikidata labels.
test('V14: Spanish portrait credits carry no English titles, file names or Commons labels', () => {
  const english = /\b(the|of|and|by|with|from|portrait|king|queen|emperor|empress|duke|duchess|unknown|unidentified|anonymous|after|century|cropped|crop|engraving|elder|younger)\b/i;
  const commons = /QS:|^(French|German|Italian|Polish|Dutch|Swedish|Russian): |\((cropped|crop)\)|\p{Ll}\d{1,3}$/u;
  // Titles of manuscripts and names of institutions or photographers.
  const names = /Brief Abridgement of the Chronicles of England|Katharina of Bohemia|Poems and Romances|The (National Archives|Beauchamp Pageants|Yorck Project)|Nobility of Europe|Son of Groucho/g;
  for (const [id, {obra = '', autor = ''}] of Object.entries(IMAGENES_PERSONAS)) {
    for (const text of [obra, autor]) assert.doesNotMatch(text.replace(names, ''), english, id);
    assert.doesNotMatch(obra, commons, id);
  }
});

test('V14: English credits that inherit from the Spanish record stay in English', () => {
  const credit = id => localizedPortrait(id, IMAGENES_PERSONAS[id], ENGLISH_PROFILE_PORTRAITS);
  for (const id of ['CECILIANEVILLE', 'ISABELYORK', 'RICARDOYORK', 'EDWARDWESTMINSTER', 'MARGYORK', 'RICHARDNEVILLESALISBURY',
    'RICARDO2ING', 'ENRIQ4ING', 'ENRIQ6ING', 'CATALINAVAL', 'MARGANJOUING']) {
    assert.doesNotMatch(credit(id).autor, /Maestro|Según|Pintor|Copista|Anónimo|Autor/, id);
  }
  assert.equal(credit('LEOP1AUS').obra, 'Leopold I of Habsburg');
  assert.equal(credit('LEONAUST').obra, 'Portrait of Eleanor of Austria, Archduchess of Austria');
});

// A field missing from the English credit is inherited from the Spanish record, so check the merged result.
test('V14: English portrait credits carry no Spanish, file names or Commons labels', () => {
  const spanish = /(?<!\p{L})(el|los|las|con|por|según|siglo|fines|retrato|taller|escuela|círculo|medalla|xilografía|obra|fotografía|serie|Viena|Londres|Nápoles|Aviñón|Dublín|Ámsterdam|Nueva York|Museos|colección|castillo|catedral)(?!\p{L})/iu;
  const commons = /QS:|^(French|German|Italian|Polish|Dutch|Swedish|Russian): |\((cropped|crop)\)|\p{Ll}\d{1,3}$|…$|\p{Script=Greek}|\p{Script=Cyrillic}|\p{Script=Arabic}/u;
  // Proper names that keep their Spanish form in English.
  const names = /El Greco|“El (Empecinado|Charro)”|(San Lorenzo de )?El Escorial|Santo Domingo el Real|Las Huelgas|Los Angeles/g;
  for (const [id, image] of Object.entries(IMAGENES_PERSONAS)) {
    const credit = localizedPortrait(id, image, ENGLISH_PROFILE_PORTRAITS);
    for (const field of ['obra', 'autor', 'fecha', 'institucion', 'tipo', 'derechos']) {
      assert.doesNotMatch((credit[field] ?? '').replace(names, ''), spanish, `${id} ${field}`);
    }
    assert.doesNotMatch(credit.obra ?? '', commons, id);
  }
});
