// The whole English presentation of the people of the Atlas, for the challenge, the generators and the tests. The
// Atlas asks for it in parts (englishRuntime.js).
import {personClaims,evidenceReady} from '../../../evidence/evidenceRuntime.js';
import {englishSourceTitle} from '../v535Vocabulary.js';
import profilesRuntime from '../../../generated/englishProfilesRuntime.json' with {type:'json'};
import {PROFILE_NOTES,translatedProfileText} from '../profileVocabulary.js';
import {CLAIM_TEXTS_621} from '../claimTexts621.js';
import {applyEnglishPersonPresentation as applyNames,englishLabel,SPANISH_DISPLAY} from './atlasNames.js';
export {englishLabel};
export {englishNote} from './atlasNotes.js';

const claimsCache=new WeakMap();
function localizeClaims() {
 if(claimsCache.has(this))return claimsCache.get(this);
 const claims=personClaims(this).map(claim=>({...claim,note:claim.noteEn||CLAIM_TEXTS_621[claim.note]||this.englishNotes[claim.note]||translatedProfileText(claim.note,undefined,claim),alternatives:(claim.alternatives||[]).map(text=>this.englishNotes[text]||translatedProfileText(text,undefined,claim)),sources:claim.sources.map(source=>({...source,title:source.titleEn||englishSourceTitle(source.title),locator:source.locatorEn||translatedProfileText(source.locator,undefined,claim)}))}));
 if(evidenceReady())claimsCache.set(this,claims);
 return claims;
}

export function englishProfileFor(id) {
  return profilesRuntime.profiles[id] || null;
}

const COMPLETE=Symbol('english-presentation');
export function applyEnglishPersonPresentation(people) {
  applyNames(people);
  for (const person of people || []) {
    const profile=englishProfileFor(person.id);
    if (!profile || !person[SPANISH_DISPLAY] || person[COMPLETE]) continue;
    Object.defineProperty(person,COMPLETE,{value:true,enumerable:false});
    person.localizeClaims=localizeClaims;
    person.summary=profile.summary;
    person.englishNotes=profile.governmentNotes && Object.keys(profile.governmentNotes).length ? Object.assign(Object.create(PROFILE_NOTES),profile.governmentNotes) : PROFILE_NOTES;
  }
  return people;
}
