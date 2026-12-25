import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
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
