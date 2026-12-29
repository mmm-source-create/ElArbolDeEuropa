import {useEffect, useState} from 'react';
import {loadEvidence, loadedEvidence} from '../../evidence/evidenceRuntime.js';

// The evidence module once it has arrived, null before. Mounting the hook
// requests it. The reviews and sources weigh more than the tree, so a screen passes `wanted`
// only when it is about to show them.
export function useEvidence(wanted = true) {
  const [evidence, setEvidence] = useState(loadedEvidence);
  useEffect(() => {
    if (!wanted || evidence) return undefined;
    let active = true;
    loadEvidence().then(module => { if (active) setEvidence(() => module); }).catch(() => {});
    return () => { active = false; };
  }, [wanted, evidence]);
  return evidence;
}
