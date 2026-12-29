// The page as the generator draws it: the same component and properties as in the browser (app/pages.js), with every
// module already loaded, so no Suspense takes the place of a page.
import {PAGES, pageElement, pageKey} from '../../app/pages.js';
import EnglishChallenge from '../english/EnglishChallenge.jsx';
import './tables/all.js';

const COMPONENTS = Object.fromEntries(await Promise.all(Object.entries(PAGES).map(async ([key, {load}]) => [key, (await load()).default])));

export default function StaticPublicPage({page}) {
 const key=pageKey(page),{Component,props}=pageElement(COMPONENTS[key],page);
 return <Component {...props} {...(key==='englishChallenge'?{content:<EnglishChallenge/>}:{})}/>;
}
