import {Crown} from 'lucide-react';
import {useTables} from '../../utils/useTables.js';
import {portraitOf} from './portraitEntry.js';
import './portrait.css';

// 8.3.4: every image carries a text alternative (Bing flags an empty alt as
// missing). The wrapper stays aria-hidden, so screen readers do not repeat the
// name printed next to the portrait.
export function portraitAlt(image, name, locale = 'es') {
  const en = locale === 'en';
  if (name) return `${en ? 'Portrait of' : 'Retrato de'} ${name}`;
  return (!en && image?.alt) || (en ? 'Portrait' : 'Retrato');
}

export default function Portrait({id, name, locale = 'es', className = '', sizes = '(max-width: 650px) 76vw, 300px', crop}) {
  useTables();
  const image = portraitOf(id, sizes);
  // `crop` shows only a part of the picture, in a frame of 3:4: [left, top, width], as fractions of it.
  const ratio = picture => picture.width && picture.height ? picture.height / picture.width : 4 / 3;
  const source = image?.picture;
  const framed = crop && {position: 'absolute', maxWidth: 'none', width: `${100 / crop[2]}%`, height: 'auto', left: `${-100 * crop[0] / crop[2]}%`, top: `${-75 * crop[1] * ratio(source) / crop[2]}%`};
  return <span className={`home-portrait ${className}`.trim()} aria-hidden="true">{image
    ? <img {...source} alt={portraitAlt(image, name, locale)} loading="lazy" decoding="async" style={framed || {objectPosition: image.position}}/>
    : <Crown size={64} strokeWidth={.65}/>}</span>;
}
