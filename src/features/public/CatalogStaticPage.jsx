// 6.0.10: static pages for the Spanish home, the Spanish catalogues and the
// A–Z people index in both languages. Same tree on the server and the client.
import {HomePage} from './HomePage.jsx';
import {CatalogPage} from './PublicSite.jsx';
import PeopleIndexPage from './PeopleIndexPage.jsx';
import DayPage from './DayPage.jsx';
import '../../styles/theme.css';

export default function CatalogStaticPage({page}) {
 if(page.slug==='inicio')return <HomePage prerendered/>;
 if(page.slug==='indice')return <PeopleIndexPage data={page.data} locale="es"/>;
 if(page.slug==='index-en')return <PeopleIndexPage data={page.data} locale="en"/>;
 // 7.5.0: the page of each day of «Hoy en la Historia».
 if(/^(dia|day)-\d\d-\d\d$/.test(page.slug))return <DayPage data={page.data} locale={page.slug.startsWith('day-')?'en':'es'}/>;
 return <CatalogPage tipo={page.slug} initialData={page.data}/>;
}
