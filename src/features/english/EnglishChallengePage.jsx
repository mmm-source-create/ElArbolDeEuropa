import {lazy, Suspense} from 'react';
import {usePublicMeta} from '../public/publicShared.jsx';
import {entityMeta} from '../public/publicMeta.js';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import EnglishLayout from './EnglishLayout.jsx';
import '../../styles/theme.css';

const EnglishChallenge = lazy(() => import('./EnglishChallenge.jsx'));

// The static page passes the Challenge already drawn: the server cannot wait for it.
export default function EnglishChallengePage({page, content = null}) {
  usePublicMeta(entityMeta('english', page.data, page.slug));
  return <EnglishLayout page={page} className="desafio-page"><Suspense fallback={<ReadingSkeleton locale="en"/>}>{content || <EnglishChallenge/>}</Suspense></EnglishLayout>;
}
