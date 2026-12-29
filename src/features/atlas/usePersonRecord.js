import {useEffect, useState} from 'react';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import {slugPersonaPorLocale} from './atlasRoutes.js';

// The published record of one person (the data of their page): their claims, sources and English texts, some 20 kB,
// instead of the evidence of the whole Atlas. A person without an English page has only the Spanish record.
export function personRecordUrl(person, locale) {
  const english = locale === 'en' && slugPersonaPorLocale(person, 'en');
  return english ? `/english-meta/person-${english}.json` : `/personas-meta/${slugPersonaPorLocale(person, 'es')}.json`;
}

// The record once it arrives; null while it travels, and `failed` if it could not be read.
export function usePersonRecord(person, locale, wanted = true) {
  const [answer, setAnswer] = useState(null);
  const url = person && wanted ? personRecordUrl(person, locale) : null;
  useEffect(() => {
    if (!url) return undefined;
    let active = true;
    loadJsonAsset(url).then(record => { if (active) setAnswer({url, record}); }).catch(() => { if (active) setAnswer({url, record: null}); });
    return () => { active = false; };
  }, [url]);
  const current = answer?.url === url ? answer : null;
  return {record: current?.record || null, failed: Boolean(current && !current.record)};
}
