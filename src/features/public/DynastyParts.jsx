// The opening, the summary and the arms of a house page, shared by both languages.
import {ArrowRight, Shield} from 'lucide-react';
import LinkedText from './LinkedText.jsx';
import {PersonaMiniCard, SectionHeading} from './publicShared.jsx';
import DynastyArms, {ArmsCredit, ArmsSources} from '../../components/DynastyArms.jsx';
import {escudoDe, esEmblemaNoHeraldico, nombreEmblema} from '../../content/dinastias/escudos.js';
import {HISTORIC_ARMS} from '../../content/dinastias/escudosHistoricos.js';
import {englishCredit, englishReference} from '../english/imageCredits.js';

export function HouseHero({house, name, eyebrow, counts, href, en = false}) {
  const arms = escudoDe(house)?.imagen;
  return <header className="dynasty-hero">
    {arms ? <DynastyArms dinastia={house} size={112} className="dynasty-hero-arms" locale={en ? 'en' : 'es'}/> : <div className="public-page-icon"><Shield size={22}/></div>}
    <div className="dynasty-hero-text"><span>{eyebrow}</span><h1>{name}</h1>
      <div className="dynasty-counts">{counts.map(([n, label]) => <span key={label}><b>{n}</b> {label}</span>)}</div></div>
    <a className="public-primary" href={href}>{en ? 'Explore this house in the Atlas' : 'Explorar esta casa en el Atlas'} <ArrowRight size={15}/></a>
  </header>;
}

export function HouseSummary({parts, founder, founderParts, en = false}) {
  return <section id={en ? 'summary' : 'resumen'} className={`dynasty-summary${founder ? ' has-founder' : ''}`} aria-label={en ? 'Summary' : 'Resumen'}>
    <p className="dynasty-lead">{parts}</p>
    {founder && <aside className="house-founder"><span>{en ? 'Founding figure' : 'Figura fundadora'}</span><PersonaMiniCard persona={founder} locale={en ? 'en' : 'es'} compact/><p><LinkedText parts={founderParts}/></p></aside>}
  </section>;
}

function ShieldCredit({image, en}) {
  const say = text => en ? englishCredit(text) : text, author = en && image.en?.autor || say(image.autor);
  return <>{en ? 'Image: ' : 'Imagen: '}<a href={image.fuente} target="_blank" rel="noreferrer">{author}</a>, {image.licenciaUrl ? <a href={image.licenciaUrl} target="_blank" rel="noreferrer license">{say(image.licencia)}</a> : say(image.licencia)}.</>;
}

function ArmsGallery({items, parts, en}) {
  return <ol className="house-arms">{items.map((item, i) => {
    const image = item.lamina ? HISTORIC_ARMS[item.lamina] : escudoDe(item.escudo).imagen;
    return <li key={item.titulo} className="public-content-card">
      <DynastyArms image={image} size={104} label={item.blason} locale={en ? 'en' : 'es'}/>
      <div><span>{item.periodo}</span><h3>{item.titulo}</h3><p className="house-blazon">{item.blason}</p><p><LinkedText parts={parts[i]}/></p>
        <small>{en ? 'Source: ' : 'Fuente: '}<a href={item.fuente.url} target="_blank" rel="noreferrer">{en ? englishReference(item.fuente.titulo) : item.fuente.titulo}</a>, {en ? englishReference(item.fuente.localizador) : item.fuente.localizador}. <ShieldCredit image={image} en={en}/></small></div>
    </li>;
  })}</ol>;
}

// The usual arms of the house with their blazon, and how they changed where the page tells it.
export function HouseArms({house, blazon, note, gallery, parts, credit = null, en = false}) {
  const escudo = escudoDe(house);
  if (!escudo?.imagen && !gallery?.length) return null;
  const locale = en ? 'en' : 'es', sign = esEmblemaNoHeraldico(escudo);
  return <section id={en ? 'arms-of-the-house' : 'escudo'} className="public-section">
    <SectionHeading eyebrow={gallery?.length ? en ? 'How the shield changed' : 'Cómo cambió el escudo' : en ? 'The sign of the lineage' : 'La señal del linaje'}>{sign ? nombreEmblema(escudo, locale) : en ? 'Arms of the house' : 'Armas de la casa'}</SectionHeading>
    {gallery?.length ? <>{note && <p className="dynasty-intro">{note}</p>}<ArmsGallery items={gallery} parts={parts} en={en}/></>
      : <div className="house-arms-single"><DynastyArms dinastia={house} size={132} locale={locale}/><div>{blazon && <p className="house-blazon">{blazon}</p>}{note && <p>{note}</p>}{escudo.fuentes?.[0]?.voz && <small className="dynasty-arms-credit">{en ? 'Blazon: ' : 'Blasón: '}<ArmsSources fuentes={escudo.fuentes} en={en}/></small>}{credit || <ArmsCredit dinastia={house} locale={locale}/>}</div></div>}
  </section>;
}
