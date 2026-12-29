// The references of the full biographies, apart from the biographies: only the pages of sources read them.
import {authorityReferences} from '../evidence/authorityReviews.js';
import {reliableReferences} from './reliableReferences616.js';
import {V607_RECORDS as records} from './v607People.js';

// 6.0.16: Wikipedia pages are replaced by the reference work that covers the same subject;
// a record left without references falls back on the person’s authority record.
const EXTRA_REFERENCES={HELENAAUST:[{titulo:'Deutsche Nationalbibliothek · Ficha de autoridad GND · Helene, Österreich, Erzherzogin',url:'https://d-nb.info/gnd/129416339'}]};
export const V607_REFERENCES=Object.fromEntries(Object.entries(records).map(([id,r])=>{const refs=reliableReferences(r.refs,EXTRA_REFERENCES[id]);return [id,refs.length>1?refs:reliableReferences(refs,authorityReferences(id))];}));
