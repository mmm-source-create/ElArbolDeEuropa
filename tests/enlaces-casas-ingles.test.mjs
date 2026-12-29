import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {profileEntityPath} from '../src/features/english/profilePresentation.js';
import {repairEnglishPresentation} from '../src/features/english/nameCorrections.js';
import {TRANSLATED_PEOPLE} from '../src/features/english/translatedRoutes.js';
import {isNamedDynasty} from '../src/data/dynastyNames.js';

// Five houses had their key translated in the English record, so the link of 54 people led to an address that does not exist.
test('V13: the key of a house is not translated, only its label', () => {
  for (const house of ['Hetúmida', 'Paleólogo-Monferrato', 'Valois-Angulema', 'Montfort-Bretaña', 'Medici de Milán']) {
    assert.equal(repairEnglishPresentation({dinastia: house}).dinastia, house);
    assert.match(profileEntityPath('dinastia', house, 'en'), /^\/en\/dynasty\//);
  }
});

test('V13: every English record links its house to a page that exists', {skip: !fs.existsSync('public/english-meta')}, () => {
  const broken = [];
  for (const {en} of TRANSLATED_PEOPLE) {
    const file = `public/english-meta/person-${en}.json`;
    if (!fs.existsSync(file)) continue;
    const {dinastia} = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!isNamedDynasty(dinastia)) continue;
    const [, locale, , slug] = profileEntityPath('dinastia', dinastia, 'en').split('/');
    if (!fs.existsSync(locale === 'en' ? `public/english-meta/dynasty-${slug}.json` : `public/dinastias-meta/${slug}.json`)) broken.push(`${en}: ${dinastia}`);
  }
  assert.deepEqual(broken, []);
});
