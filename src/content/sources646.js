// 6.4.6 · References of the Ivrea trunk and Beatrice I, registered once with every person they support.
import PEOPLE from './v646/people.json' with {type:'json'};
import HOUSES from './v646/houses.json' with {type:'json'};
import {RELEASE_646_REVIEWS} from '../evidence/release646Reviews.js';
const TITLES={'118654179':'Hans Conrad Peyer · Beatrix von Burgund · Neue Deutsche Biographie 1 (1953)','047795':'Dictionnaire historique de la Suisse · Bourgogne, de','019511':'Dictionnaire historique de la Suisse · Chalon, de'};
const sources=new Map();
const add=(ref,id)=>{const old=sources.get(ref.url)||{titulo:ref.titulo||ref.title,url:ref.url,grupo:'Casa de Ivrea',personas:[],territorios:['Condado de Borgoña']};if(id&&!old.personas.includes(id))old.personas.push(id);sources.set(ref.url,old);};
for(const [id,r] of Object.entries(PEOPLE))for(const ref of r.refs)add(ref,id);
for(const [claim,review] of Object.entries(RELEASE_646_REVIEWS))for(const ref of review.sources)add(ref,claim.split(':')[1]);
for(const house of Object.values(HOUSES))for(const url of house.refs)for(const id of house.people)add({titulo:Object.entries(TITLES).find(([k])=>url.includes(k))[1],url},id);
export const SOURCES_646=[...sources.values()];
