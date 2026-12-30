// The Spanish information pages. Their text comes with the data of each page (infoContent.js).
import SourceList from '../../components/SourceList.jsx';
import ProjectSupport from '../../components/ProjectSupport.jsx';
import Crowny from '../../components/crowny/Crowny.jsx';
import gracias from '../../components/crowny/poses/gracias.js';
import {SITE_NAME} from '../../app/siteConfig.js';
import {ExternalLink} from 'lucide-react';
import AckPeople from './AckPeople.jsx';
import {INFO_META} from './infoPages.js';
import {usePublicMeta, PublicLayout, Breadcrumbs, useJson} from './publicShared.jsx';
import './infoPage.css';
import '../../styles/theme.css';

export default function InfoPage({ tipo, initialData = null }) {
  const slug = INFO_META[tipo] ? tipo : 'proyecto', page = INFO_META[slug];
  const {data, error} = useJson(`/catalogos/${slug}.json`, initialData);
  usePublicMeta({ title: `${page.title} — ${SITE_NAME}`, description: page.description, path: `/es/${tipo}` });
  return (
    <PublicLayout>
      <main className="public-main public-info-page">
        <Breadcrumbs items={[{ label: "Inicio", href: "/es" }, { label: page.title }]} />
        <section className="public-page-title">
          {tipo === 'agradecimientos' && <Crowny pose={gracias} size={150}/>}
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </section>
        <div className="public-info-grid">
          {(data?.sections || []).map((section) => (
            <section className="public-info-card" key={section.title} id={section.id}>
              <h2>{section.title}</h2>
              {(section.paragraphs || []).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {!!section.people?.length && <AckPeople people={section.people} />}
              {!!section.links?.length && (section.links.length > 5 ? <SourceList links={section.links} title={section.title} locale="es" credits={section.id === "escudos"}/> : <div className="public-info-links">{section.links.map(([label, href]) => href.startsWith('/') ? <a key={href} href={href}>{label}</a> : <a key={href} href={href} target="_blank" rel="noreferrer">{label} <ExternalLink size={14} /></a>)}</div>)}
            </section>
          ))}
          {error && <p role="alert">No se ha podido cargar esta página.</p>}
          {tipo === 'proyecto' && <ProjectSupport />}
        </div>
      </main>
    </PublicLayout>
  );
}
