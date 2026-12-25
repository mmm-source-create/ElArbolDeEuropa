import {WEDDINGS_1020} from './datedEvents1020.js';
import EVENTS_831 from './datedEvents831.json' with {type:'json'};
import EVENTS_830 from './datedEvents830.json' with {type:'json'};
import EVENTS_860 from './datedEvents860.json' with {type:'json'};
import EVENTS_1490 from './datedEvents1490.json' with {type:'json'};
import EVENTS_7100 from './datedEvents7100.json' with {type:'json'};
// Source-calendar dates; since 7.1.0 they feed «Hoy en la Historia» on the home page.
import EVENTS_642 from './datedEvents642.json' with {type:'json'};
import EVENTS_643 from './datedEvents643.json' with {type:'json'};
import EVENTS_645 from './datedEvents645.json' with {type:'json'};
import EVENTS_646 from './datedEvents646.json' with {type:'json'};
// 7.0.6: twenty sourced events of 1789–1815 for the month's chronology.
import EVENTS_706 from './datedEvents706.json' with {type:'json'};
// 7.0.7: fourteen more battles of 1792–1813.
import EVENTS_707 from './datedEvents707.json' with {type:'json'};
// 7.2.1: 101 battles, 4 events and 57 births and deaths dated to the day, for «Hoy en la Historia».
import EVENTS_721 from './datedEvents721.json' with {type:'json'};
// 7.2.2: nineteen sourced dates for the days of the year that had no anniversary.
import EVENTS_723 from './datedEvents723.json' with {type:'json'};
export const KEY_EVENTS_643=Object.freeze(EVENTS_643);
export const KEY_EVENTS_645=Object.freeze(EVENTS_645);
export const KEY_EVENTS_646=Object.freeze(EVENTS_646);
export const KEY_EVENTS_706=Object.freeze(EVENTS_706);
export const KEY_EVENTS_707=Object.freeze(EVENTS_707);
export const KEY_EVENTS_721=Object.freeze(EVENTS_721);
export const KEY_EVENTS_723=Object.freeze(EVENTS_723);
export const HISTORICAL_EVENTS=Object.freeze([...EVENTS_642,...KEY_EVENTS_643,...KEY_EVENTS_645,...KEY_EVENTS_646,...KEY_EVENTS_706,...KEY_EVENTS_707,...KEY_EVENTS_721,...KEY_EVENTS_723,...EVENTS_7100,...EVENTS_830,...EVENTS_831,...EVENTS_860,...EVENTS_1490,...WEDDINGS_1020]);
