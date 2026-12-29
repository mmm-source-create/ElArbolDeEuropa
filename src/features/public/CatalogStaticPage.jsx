// 6.0.10: static pages for the Spanish home, the Spanish catalogues and the
// A–Z people index in both languages. Same tree on the server and the client.
import {HomePage} from './HomePage.jsx';
import {CatalogPage, InfoPage} from './PublicSite.jsx';
import {INFO_SLUGS} from './infoPages.js';
import StatisticsPage from './StatisticsPage.jsx';
import {statisticsLocale} from './statisticsRoutes.js';
import DhAwardsPage from './DhAwardsPage.jsx';
import {dhLocale} from './dhAwards.js';
import PeopleIndexPage from './PeopleIndexPage.jsx';
import DayPage from './DayPage.jsx';
import EventPage, {EventsIndexPage} from './EventPage.jsx';
import {eventFromCatalogSlug, EVENT_INDEX_SLUG} from '../../content/eventos/rutas.js';
import YearPage, {YearsIndexPage} from './YearPage.jsx';
import {yearFromCatalogSlug, YEAR_INDEX_SLUG} from '../../content/anios/rutas.js';
import '../../styles/theme.css';

export default function CatalogStaticPage({page}) {
 if(page.slug==='inicio')return <HomePage prerendered/>;
 // 7.19.0: the Spanish information pages.
 if(INFO_SLUGS.includes(page.slug))return <InfoPage tipo={page.slug}/>;
 if(statisticsLocale(page.slug))return <StatisticsPage data={page.data} locale={statisticsLocale(page.slug)}/>;
 if(dhLocale(page.slug))return <DhAwardsPage data={page.data} locale={dhLocale(page.slug)}/>;
 if(page.slug==='indice')return <PeopleIndexPage data={page.data} locale="es"/>;
 if(page.slug==='index-en')return <PeopleIndexPage data={page.data} locale="en"/>;
 // 7.5.0: the page of each day of «Hoy en la Historia».
 if(/^(dia|day)-\d\d-\d\d$/.test(page.slug))return <DayPage data={page.data} locale={page.slug.startsWith('day-')?'en':'es'}/>;
 // 8.1.0: event pages and their indexes.
 {const event=eventFromCatalogSlug(page.slug);if(event)return <EventPage data={page.data} locale={event.locale}/>;}
 if(page.slug===EVENT_INDEX_SLUG.es||page.slug===EVENT_INDEX_SLUG.en)return <EventsIndexPage data={page.data} locale={page.slug===EVENT_INDEX_SLUG.en?'en':'es'}/>;
 // 8.5.0: «Europa por años».
 {const year=yearFromCatalogSlug(page.slug);if(year)return <YearPage data={page.data} locale={year.locale}/>;}
 if(page.slug===YEAR_INDEX_SLUG.es||page.slug===YEAR_INDEX_SLUG.en)return <YearsIndexPage data={page.data} locale={page.slug===YEAR_INDEX_SLUG.en?'en':'es'}/>;
 return <CatalogPage tipo={page.slug} initialData={page.data}/>;
}
