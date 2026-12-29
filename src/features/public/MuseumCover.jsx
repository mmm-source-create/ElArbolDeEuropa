import React from 'react';
import usePictureDialog from '../../ui/usePictureDialog.js';
import {ArrowLeft, ArrowDown, Info, X} from 'lucide-react';
import {EVENT_INDEX} from '../../content/eventos/rutas.js';
import './museum.css';

// Focus of the detail in landscape and portrait viewports. Keys are stable across editions.
// Keep the two sitters, the medals and works with very little image area inside a frame.
const FRAMED = new Set(['valladolid-1469', 'karlowitz-1699', 'kalmar-1397', 'tordesillas-1494', 'augsburgo-1555', 'union-1707']);
const FOCUS = {
  'union-aragon-barcelona-1137':['50% 30%', '67% 40%'],
  'legnano-1176':['50% 35%', '65% 45%'],
  'navas-de-tolosa-1212':['50% 58%', '53% 55%'],
  'muret-1213':['50% 33%', '56% 45%'],
  'bouvines-1214':['50% 45%', '66% 45%'],
  'caltabellotta-1302':['50% 20%', '50% 30%'],
  'crecy-1346':['50% 40%', '30% 45%'],
  'bula-de-oro-1356':['50% 30%', '50% 30%'],
  'ankara-1402':['50% 30%', '50% 25%'],
  'grunwald-1410':['50% 35%', '57% 35%'],
  'castillon-1453':['50% 16%', '50% 10%'],
  'morat-1476':['50% 15%', '50% 12%'],
  'nancy-1477':['50% 15%', '53% 15%'],
  'granada-1492':['50% 42%', '62% 35%'],
  'lier-1496':['50% 65%', '50% 50%'],
  'burgos-1497':['50% 10%', '50% 10%'],
  'cerinola-1503':['50% 35%', '72% 45%'],
  'eleccion-carlos-1519':['50% 18%', '50% 12%'],
  'worms-1521':['50% 45%', '68% 45%'],
  'pavia-1525':['50% 50%', '49% 50%'],
  'mohacs-1526':['50% 40%', '52% 40%'],
  'muhlberg-1547':['50% 12%', '43% 15%'],
  'lublin-1569':['50% 40%', '57% 40%'],
  'breitenfeld-1631':['50% 12%', '42% 15%'],
  'pirineos-1659':['50% 48%', '57% 45%'],
  'san-juan-luz-1660':['50% 50%', '51% 45%'],
  'viena-1683':['50% 62%', '58% 50%'],
  'koenigsberg-1701':['50% 12%', '50% 12%'],
  'pragmatica-1713':['50% 34%', '50% 35%'],
  'bastilla-1789':['50% 44%', '42% 45%'],
  'austerlitz-1805':['50% 35%', '65% 40%'],
  'jena-1806':['50% 25%', '60% 40%'],
  'wagram-1809':['50% 25%', '50% 40%'],
};

function ArtworkDetails({image, tr}) {
  const dialog = usePictureDialog(() => document.querySelector('.museum-cover .museum-image'));
  const shape = image.width < 700 ? 'small' : image.width / image.height < 1.1 ? 'tall' : 'wide';
  return <>
    <button className="museum-info" type="button" aria-haspopup="dialog" onClick={dialog.open}>
      <Info size={16} aria-hidden="true"/>{tr('Sobre la obra', 'About the artwork')}
    </button>
    <dialog {...dialog.props} className="museum-dialog" aria-labelledby="artwork-title">
      <form method="dialog"><button aria-label={tr('Cerrar','Close')}><X size={20} aria-hidden="true"/></button></form>
      <figure className="event-artwork" data-shape={shape}>
        <a href={image.source} target="_blank" rel="noreferrer" aria-label={tr('Consultar la obra original', 'View original artwork')}>
          <img src={image.full || image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async"/>
        </a>
        <figcaption>
          <strong id="artwork-title">{image.title}</strong>
          <span>{image.caption}</span>
          <span>{image.artist} · {image.date} · {image.collection}</span>
          <small><a href={image.licenseUrl} target="_blank" rel="noreferrer">{image.license}</a> · <a href={image.source} target="_blank" rel="noreferrer">{tr('Fuente y créditos', 'Source and credits')}</a></small>
        </figcaption>
      </figure>
    </dialog>
  </>;
}

export default function MuseumCover({item, locale, tr, index = false, children}) {
  const image = item.imagen;
  const framed = !image || image.width < 700 || FRAMED.has(item.id);
  const [wide, narrow] = FOCUS[item.id] || ['50% 38%', '50% 40%'];
  const label = index ? tr('Obras destacadas','Selected works') : item.nombre;
  return <section aria-label={label} className={`museum-cover${framed ? ' is-framed' : ''}${index ? ' is-gallery' : ''}`}>
    <div className="museum-guide">
      {index
        ? <a href="#event-list"><ArrowDown size={16} aria-hidden="true"/>{tr('Ver índice', 'All events')}</a>
        : <a href={EVENT_INDEX[locale]}><ArrowLeft size={16} aria-hidden="true"/>{tr('Acontecimientos', 'Events')}</a>}
      {image?.source && <ArtworkDetails image={image} tr={tr}/>}
    </div>
    {image && <img className="museum-image" key={item.id} alt={framed ? image.alt : ''}
      src={image.full || image.src} srcSet={image.srcSet} sizes={framed ? '(max-width: 860px) 90vw, 40vw' : '(max-width: 600px) 400px, (max-width: 960px) 1280px, 100vw'}
      width={image.width} height={image.height} fetchPriority="high" decoding="async"
      style={{'--focus-wide': wide, '--focus-narrow': narrow, '--frame-width': Math.round(image.width * 1.3) + 'px'}}/>}
    {children}
  </section>;
}
