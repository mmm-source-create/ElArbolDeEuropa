// The English version of the notes of the map, the timeline and the governments: the heaviest part of the vocabulary.
import {englishNameText} from '../nameCorrections.js';
import {PROFILE_LABELS,PROFILE_NOTES} from '../profileVocabulary.js';
import {CLAIM_TEXTS_621} from '../claimTexts621.js';

export function englishNote(value) {
  return value == null ? value : englishNameText(CLAIM_TEXTS_621[value] || PROFILE_NOTES[value] || PROFILE_LABELS[value] || value);
}
