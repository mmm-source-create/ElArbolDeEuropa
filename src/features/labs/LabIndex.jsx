import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import Crowny from '../../components/crowny/Crowny.jsx';
import lupa from '../../components/crowny/poses/lupa.js';
import {usePublicMeta} from '../public/publicShared.jsx';
import {LABS, LAB_INDEX_PATHS, LAB_INDEX_TEXT} from './labCatalog.js';
import {LabBar, LabCard, useNoIndex} from './labShared.jsx';
import '../public/public.css';
import '../../styles/theme.css';
import './moving-polygons-lab.css';

export default function LabIndex({locale = 'es'}) {
  const lang = locale === 'en' ? 'en' : 'es', t = LAB_INDEX_TEXT[lang], path = LAB_INDEX_PATHS[lang];
  usePublicMeta({title: `${t.title} — ${t.site}`, description: t.description, path});
  useNoIndex();
  return <div className="public-site"><SiteHeader locale={lang} pathname={path}/>
    <main className="public-main public-info-page mp-lab lab-index" lang={lang}>
      <LabBar lang={lang} otherHref={LAB_INDEX_PATHS[lang === 'en' ? 'es' : 'en']}/>
      <header className="public-page-title"><Crowny pose={lupa} size={150}/><span>{t.eyebrow}</span><h1>{t.title}</h1><p>{t.lead}</p></header>
      <p className="mp-badge" role="note">{t.badge}</p>
      <div className="lab-grid">{LABS.map(lab => <LabCard key={lab.key} lab={lab} lang={lang}/>)}</div>
    </main>
    <SiteFooter locale={lang}/></div>;
}
