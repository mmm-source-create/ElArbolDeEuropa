import {useEffect, useState} from 'react';

const NOBODY = new Set();
let people = null;

// Who has at least one claim checked against a source: a list of its own, without the claims themselves.
export function useDocumentedPeople(wanted) {
  const [documented, setDocumented] = useState(people);
  useEffect(() => {
    if (!wanted || documented) return undefined;
    let active = true;
    import('../../generated/documentedPeople.json').then(({default: ids}) => { people = new Set(ids); if (active) setDocumented(people); }).catch(() => {});
    return () => { active = false; };
  }, [wanted, documented]);
  return documented || NOBODY;
}
