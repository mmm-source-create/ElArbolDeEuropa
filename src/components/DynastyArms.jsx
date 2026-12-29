import {englishCredit, englishReference} from '../features/english/imageCredits.js';
import {nombreEmblema, esEmblemaNoHeraldico} from '../content/dinastias/emblemas.js';
import {useTables} from '../utils/useTables.js';
import {armsOf} from './armsOf.js';
import {armsImage} from './armsImage.js';

// Every shield is a published image, from Wikimedia Commons or supplied by the author. A house without one shows none.
export default function DynastyArms({dinastia, size = 56, className = '', locale = 'es', label, image}) {
  useTables();
  // `image` shows the shield of one moment of the house instead of its usual arms.
  const escudo = image ? {imagen: image, blason: label} : armsOf(dinastia);
  if (!escudo?.imagen) return null;
  // A blazon with no English version is not read out in Spanish: the name of the house is always beside it.
  // The credit travels with the image as a tooltip; pages show it in full at
  // their foot or on the licences page.
  return <img className={`dynasty-arms dynasty-arms-image ${esEmblemaNoHeraldico(escudo) ? 'dynasty-arms-tughra' : ''} ${className}`.trim()} src={armsImage(escudo.imagen.archivo, size)}
    width={size} height={Math.round(size * 1.2)} alt={escudo.tipo === 'tughra' ? locale === 'en' ? 'Tughra of Orhan, earliest surviving Ottoman tughra' : 'Tuğra de Orhan, primera tuğra otomana conservada' : escudo.tipo === 'signo' ? locale === 'en' ? 'Princely sign of Sviatoslav, drawing of his tenth-century seal' : 'Signo principesco de Sviatoslav, dibujo de su sello del siglo X' : label||escudo.alt?.[locale]||(locale==='en'?escudo.en?.blazon?`Arms: ${escudo.en.blazon}`:'Arms of the house':`Armas: ${escudo.blason}`)} title={`${nombreEmblema(escudo, locale)}: ${escudo.imagen.autor} · ${locale==='en'?englishCredit(escudo.imagen.licencia):escudo.imagen.licencia} · ${locale==='en'?englishCredit(escudo.imagen.procedencia||'Wikimedia Commons'):escudo.imagen.procedencia||'Wikimedia Commons'}`}
    loading="lazy" decoding="async"/>;
}

// Where the blazon is read.
export const ArmsSources = ({fuentes, en = false}) => fuentes.map(f => <span key={f.url}><a href={f.url} target="_blank" rel="noreferrer">{en ? englishReference(f.titulo) : f.titulo}</a>{f.voz && `, ${en ? englishReference(f.voz) : f.voz}`}.</span>);

// Author, licence and file page of a Commons image, shown under the shield.
export function ArmsCredit({dinastia, className = '', locale = 'es'}) {
  useTables();
  const escudo = armsOf(dinastia);
  const imagen = escudo?.imagen;
  if (!imagen) return null;
  return <small className={`dynasty-arms-credit ${className}`.trim()}>
    {nombreEmblema(escudo, locale)+': '}<a href={imagen.fuente} target="_blank" rel="noreferrer">{imagen.autor}</a>
    {' · '}{imagen.licenciaUrl ? <a href={imagen.licenciaUrl} target="_blank" rel="noreferrer license">{imagen.licencia}</a> : imagen.licencia}
    {' · '}{imagen.procedencia||'Wikimedia Commons'}
    {imagen.modificaciones && <span> · {imagen.modificaciones}</span>}
    {imagen.fuentesAdicionales?.map(f=><span key={f.fuente}> · <a href={f.fuente} target="_blank" rel="noreferrer">{f.titulo} · {f.autor}</a>{' · '}<a href={f.licenciaUrl} target="_blank" rel="noreferrer license">{f.licencia}</a></span>)}
  </small>;
}
