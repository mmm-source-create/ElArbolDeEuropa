import {useEffect, useState} from 'react';
import {loadEvidence, loadedEvidence} from '../../evidence/evidenceRuntime.js';

// The evidence module once it has arrived, null before. Mounting the hook
// requests it (after the first paint, since effects run after it).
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
