// 6.4.5 · References of the Caucasian family units and the two new houses, registered once with every person they support.
import PEOPLE from './v645/people.json' with {type:'json'};
import HOUSES from './v645/houses.json' with {type:'json'};
import {RELEASE_645_REVIEWS} from '../evidence/release645Reviews.js';
const HOUSE_TITLES={'019511':'Dictionnaire historique de la Suisse · Chalon, de','047795':'Dictionnaire historique de la Suisse · Bourgogne, de','Delobette':'Laurence Delobette y Nicole Brocard · El matrimonio de Otón IV y Mahaut de Artois','maria-de-molina':'Gran Enciclopèdia Catalana · Maria de Molina','berenguera':'Gran Enciclopèdia Catalana · Berenguera I de Castella'};
const sources=new Map();
const add=(ref,id,group,territory)=>{const old=sources.get(ref.url)||{titulo:ref.titulo||ref.title,url:ref.url,grupo:group,personas:[],territorios:[]};if(id&&!old.personas.includes(id))old.personas.push(id);if(territory&&!old.territorios.includes(territory))old.territorios.push(territory);sources.set(ref.url,old);};
for(const [id,r] of Object.entries(PEOPLE))for(const ref of r.refs)add(ref,id,'Familias del Cáucaso');
for(const [claim,review] of Object.entries(RELEASE_645_REVIEWS))for(const ref of review.sources)add(ref,claim.split(':')[1],claim.includes('ALFMOL')?'Casas de Ivrea-Chalon y Molina':'Familias del Cáucaso');
for(const house of Object.values(HOUSES))for(const url of house.refs)for(const id of house.people)add({titulo:Object.entries(HOUSE_TITLES).find(([k])=>url.includes(k))[1],url},id,'Casas de Ivrea-Chalon y Molina',house.territories[0]);
export const SOURCES_645=[...sources.values()];
