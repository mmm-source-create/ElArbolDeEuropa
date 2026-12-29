import {useEffect, useSyncExternalStore} from 'react';
import {englishNotesReady, loadEnglishNotes, subscribeEnglishNotes} from './englishRuntime.js';

// Asks for the English notes when a view is about to show them, and draws it again once they arrive.
export function useEnglishNotes(wanted) {
  const ready = useSyncExternalStore(subscribeEnglishNotes, englishNotesReady, englishNotesReady);
  useEffect(() => { if (wanted && !ready) loadEnglishNotes().catch(() => {}); }, [wanted, ready]);
  return ready;
}
