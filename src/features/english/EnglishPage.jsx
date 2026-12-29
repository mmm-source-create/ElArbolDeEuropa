// An English page opened inside the application, without its static HTML: it asks for its data and then for its own code.
import {lazy, Suspense, useMemo} from 'react';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import {pageKey, PAGES} from '../../app/pages.js';
import {useJson, usePublicMeta} from '../public/publicShared.jsx';
import {entityMeta} from '../public/publicMeta.js';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import {englishRoute, englishSkeletonKind} from './routes.js';

function Waiting({route, loading}) {
  const kind = englishSkeletonKind(route);
  return <div className="public-site"><SiteHeader locale="en"/><main className={`public-main${kind === 'story' ? ' story-page' : ''}`} aria-busy={loading}>{loading ? <ReadingSkeleton locale="en" kind={kind}/> : <div className="public-error" role="alert"><h1>Translation not available</h1><p>This page has not been translated or could not be loaded.</p><button className="public-primary" onClick={() => window.location.reload()}>Try again</button> <a className="public-secondary" href="/en">English home</a></div>}</main><SiteFooter locale="en"/></div>;
}

export default function EnglishPage({pathname}) {
  const route = useMemo(() => englishRoute(pathname || (typeof window === 'undefined' ? '/en/' : window.location.pathname)), [pathname]);
  const {data, loading} = useJson(route ? `/english-meta/${route.slug}${route.chapter ? `/capitulo/${route.chapter}` : ''}.json` : '/english-meta/unavailable.json');
  const Page = useMemo(() => data && lazy(PAGES[pageKey({...route, data})].load), [data, route]);
  usePublicMeta(entityMeta('english', data, route?.slug));
  if (!data) return <Waiting route={route} loading={loading}/>;
  return <Suspense fallback={<Waiting route={route} loading/>}><Page page={{...route, data, prerendered: false}}/></Suspense>;
}
