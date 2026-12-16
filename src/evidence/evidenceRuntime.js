// 9.3: the claim reviews and sources weigh ~4.7 MB, more than the rest of the
// Atlas code. The Atlas paints without them (they only add source links and the
// «documented» filter) and asks for them here.
//
// - Browser (Vite defines import.meta.env): atlasEvidence.js is a separate
//   download, requested by loadEvidence(); the Atlas starts it after its first
//   paint. Until it arrives, personClaims() answers [] and caches built from it
//   must not be kept (see evidenceReady()).
// - Node without Vite (generators, audits, tests): the evidence is read
//   synchronously on first use, so their results are the same as before 9.3.
let evidence = null;
let request = null;

function readWithNode() {
  if (evidence || import.meta.env) return;
  const {createRequire} = globalThis.process.getBuiltinModule('node:module');
  evidence = createRequire(import.meta.url)('./atlasEvidence.js');
}

export function evidenceReady() {
  readWithNode();
  return evidence !== null;
}

export function loadedEvidence() {
  return evidenceReady() ? evidence : null;
}

export function loadEvidence() {
  if (evidenceReady()) return Promise.resolve(evidence);
  return request ||= import('./atlasEvidence.js').then(module => (evidence = module))
    .catch(error => { request = null; throw error; });
}

export const personClaims = person => loadedEvidence()?.personClaims(person) || [];
