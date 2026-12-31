import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const meta = new URL('../public/english-meta/', import.meta.url);
const people = fs.readdirSync(meta).filter(name => name.startsWith('person-')).map(name => JSON.parse(fs.readFileSync(new URL(name, meta), 'utf8')));
const RELATIVES = ['padres', 'conyuges', 'hijos', 'abuelos', 'otrasParejas', 'contemporaneos', 'relacionadosDinastia'];

// What the old machine translation wrote and nobody would write in English.
const MACHINE = /\bcondom\b|\bLoafer\b|Their career was|Paleologist|Marquessate|Barbudo|Zerevne|\bMr\. Toron|the Illustre\b|the Belicose|the Legislator|Grand dolphin|Little Dolphin|[Ee]ncicklotija|Schwedan|Trencani|Nazi Kingdom|\bBanana\b|cross-sections|by Philip II between/;
const HALF_TRANSLATED = /\b(?:Eugenio IV|Benedicto XIV|Hesse- Kassel|Petru el Cojo)\b/;
const REPEATED = /\b(the|of|and|his|her|was|to) \1\b/i;
const text = person => [person.nombre, person.sobrenombre, person.role, person.summary, person.biografia, ...Object.values(person.englishLabels || {}), ...Object.values(person.englishNotes || {})].filter(Boolean);

test('the English profiles hold none of the known machine-translation errors', () => {
  assert.ok(people.length > 4000);
  for (const person of people) for (const value of text(person)) {
    assert.doesNotMatch(value, MACHINE, `${person.path}: ${value.slice(0, 160)}`);
    assert.doesNotMatch(value, HALF_TRANSLATED, `${person.path}: ${value.slice(0, 160)}`);
    assert.doesNotMatch(value, REPEATED, `${person.path}: ${value.slice(0, 160)}`);
  }
});

test('the card of a relative carries the summary of their own profile', () => {
  const own = new Map(people.map(person => [person.id, person.summary]));
  for (const person of people) for (const field of RELATIVES) for (const card of person[field] || []) if (card.resumen && own.get(card.id)) assert.equal(card.resumen, own.get(card.id), `${person.path}: ${card.id}`);
});

test('no profile gives a king the wrong pronoun', () => {
  // Short profiles that name the office and then say «his life» or «her life».
  for (const person of people) {
    if (/^(King|Duke|Count|Prince|Emperor|Lord|Margrave) .*\bHer life was\b/.test(person.summary)) assert.fail(`${person.path}: ${person.summary}`);
    if (/^(Queen|Duchess|Countess|Princess|Empress|Lady|Margravine) .*\bHis life was\b/.test(person.summary)) assert.fail(`${person.path}: ${person.summary}`);
  }
});

test('every government note of an English profile has its translation', () => {
  for (const person of people) for (const g of person.gobiernos || []) if (g.nota) assert.ok(person.englishNotes?.[g.nota], `${person.path}: ${g.nota}`);
});
