import AtlasSkeleton from './AtlasSkeleton.jsx';
import {useEffect, useState} from 'react';
import treeBaseUrl from '../../generated/treeBasePacked.json?url';
import {unpackTreeBase} from '../../domain/genealogy/treeBasePack.js';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import {loadEnglishPresentation} from '../english/v6/englishRuntime.js';
import {localeDesdePath} from '../../app/i18n.js';
const EMPTY_TREE_BASE = {gen:{}, rows:[], layout:{positions:{}, pairContacts:{},
  units:[], rowUnits:[], rowBands:[], rowHeights:[], width:1200, height:600}};
let explorerRequest;
function loadExplorer() {
  // The English vocabulary travels apart from the Atlas; an English Atlas
  // mounts only once both have arrived, so it never shows Spanish labels.
  const english = typeof window !== 'undefined' && localeDesdePath(window.location.pathname) === 'en';
  // The databases are asked for on their own as well: they download together with the Atlas and each one is read in
  // a task of its own, so the page keeps answering meanwhile.
  import('../../data/personas.js').catch(() => {});
  import('../../domain/government/governmentPresentation.js').catch(() => {});
  import('../public/tables/atlas.js').catch(() => {});
  return explorerRequest ||= Promise.all([import('./Explorer.jsx'), english ? loadEnglishPresentation() : null])
    .then(([module]) => module).catch(error => {
    explorerRequest = null; throw error;
  });
}
export default function AtlasLoader(props) {
  const [Explorer, setExplorer] = useState(null);
  const [treeBase, setTreeBase] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let cancelled = false;
    setError(false);
    // Start independent downloads together. Keep the real Explorer mounted
    // while the tree arrives; .sk overlays its actual boxes.
    loadExplorer().then(module => { if (!cancelled) setExplorer(() => module.default); })
      .catch(() => { if (!cancelled) setError(true); });
    loadJsonAsset(treeBaseUrl).then(data => { if (!cancelled) setTreeBase(unpackTreeBase(data)); })
      .catch(() => { if (!cancelled) setError(true); });
    return () => { cancelled = true; };
  }, [attempt]);
  const retry = () => setAttempt(n => n + 1);
  if (!Explorer) return <AtlasSkeleton error={error} onRetry={retry} locale={props.locale}/>;
  return <Explorer {...props} treeBase={treeBase || EMPTY_TREE_BASE}
    loading={!treeBase && !error} loadError={error} onRetry={retry} ready={Boolean(treeBase) && !error}/>;
}
