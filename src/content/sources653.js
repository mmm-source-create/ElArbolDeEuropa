// 6.5.3 · References of the MacCarthy house and its members.
import PEOPLE from './v653/people.json' with {type:'json'};
import {RELEASE_653_REVIEWS} from '../evidence/release653Reviews.js';
const sources=new Map();
const add=(ref,id)=>{const old=sources.get(ref.url)||{titulo:ref.titulo||ref.title,url:ref.url,grupo:'Irlanda',personas:[],territorios:['Irlanda','Desmond']};if(id&&!old.personas.includes(id))old.personas.push(id);sources.set(ref.url,old);};
for(const [id,r] of Object.entries(PEOPLE))for(const ref of r.refs)add(ref,id);
for(const [claim,review] of Object.entries(RELEASE_653_REVIEWS))for(const ref of review.sources)add(ref,claim.split(':')[1]);
// House references that no personal claim cites.
add({titulo:'«MacCarthy Reagh, Florence» · Dictionary of National Biography, 1885-1900, vol. 34',url:'https://en.wikisource.org/wiki/Dictionary_of_National_Biography,_1885-1900/MacCarthy_Reagh,_Florence'},'FLORENCEMACCARTHY');
export const SOURCES_653=[...sources.values()];
