// Source-calendar dates for the future anniversary feature; no homepage feature yet.
import EVENTS_642 from './datedEvents642.json' with {type:'json'};
import EVENTS_643 from './datedEvents643.json' with {type:'json'};
import EVENTS_645 from './datedEvents645.json' with {type:'json'};
import EVENTS_646 from './datedEvents646.json' with {type:'json'};
export const KEY_EVENTS_643=Object.freeze(EVENTS_643);
export const KEY_EVENTS_645=Object.freeze(EVENTS_645);
export const KEY_EVENTS_646=Object.freeze(EVENTS_646);
export const HISTORICAL_EVENTS=Object.freeze([...EVENTS_642,...KEY_EVENTS_643,...KEY_EVENTS_645,...KEY_EVENTS_646]);
