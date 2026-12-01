// Source-calendar dates for the future anniversary feature; no homepage feature yet.
import EVENTS_642 from './datedEvents642.json' with {type:'json'};
import EVENTS_643 from './datedEvents643.json' with {type:'json'};
export const KEY_EVENTS_643=Object.freeze(EVENTS_643);
export const HISTORICAL_EVENTS=Object.freeze([...EVENTS_642,...KEY_EVENTS_643]);
