import Crowny from '../../../components/crowny/Crowny.jsx';
import duda from '../../../components/crowny/poses/duda.js';

export default function EmptyCatalog({children, onClear, locale = 'es'}) {
  return <p className="public-muted crowny-empty catalog-empty"><Crowny pose={duda} size={112}/><span>{children} <button type="button" className="catalog-clear" onClick={onClear}>{locale === 'en' ? 'Clear filters' : 'Quitar filtros'}</button></span></p>;
}
