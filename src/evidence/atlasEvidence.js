// 9.3: everything the Atlas needs from the evidence (claim reviews, sources,
// coverage). The Atlas downloads it after its first paint through
// evidenceRuntime.js; nothing in the Atlas imports this module directly.
export {personClaims, hasDocumentedClaim, coverageReport, coverageTasks} from './claims.js';
export {sourcesForPerson, SOURCE_GROUPS, SOURCE_METHOD} from '../content/sources.js';
