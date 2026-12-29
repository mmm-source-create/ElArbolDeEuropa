// The complete lists of translated pages. The public pages read only their own addresses (routes.js, utils/pageTables.js).
// Atlas 2nd pass: the route tables are computed at generate time from
// routeTables.source.js; here only the compact es/en pairs are loaded.
import table from '../../generated/englishRoutes.json' with {type:'json'};
export const TRANSLATED_DYNASTIES=table.dynasties.map(([es,en])=>({es,en}));
export const TRANSLATED_TERRITORIES=table.territories.map(([es,en])=>({es,en}));
export const TRANSLATED_STORIES=table.stories.map(([id,es,en,chapters])=>({id,es,en,chapters}));
export const TRANSLATED_PEOPLE=table.people.map(([id,es,en])=>({id,es,en}));
export function englishPaths() {
 return ['/en/dynasties','/en/territories','/en/challenge',...TRANSLATED_DYNASTIES.map(p=>`/en/dynasty/${p.en}`),...TRANSLATED_TERRITORIES.map(p=>`/en/territory/${p.en}`),'/en/','/en/about','/en/stories','/en/people','/en/methodology','/en/licences','/en/acknowledgements',...TRANSLATED_PEOPLE.map(p=>`/en/person/${p.en}`),...TRANSLATED_STORIES.filter(s=>s.chapters>0).flatMap(s=>[`/en/story/${s.en}`,...Array.from({length:s.chapters},(_,i)=>`/en/story/${s.en}/chapter/${i+1}`)])];
}
