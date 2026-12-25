import Crowny from '../../../components/crowny/Crowny.jsx';
import duda from '../../../components/crowny/poses/duda.js';

export default function EmptyCatalog({children, onClear, locale = 'es'}) {
  return <p className="crowny-empty catalog-empty"><Crowny pose={duda} size={132}/><span>{children}<button type="button" className="public-secondary" onClick={onClear}>{locale === 'en' ? 'Clear filters' : 'Quitar filtros'}</button></span></p>;
}
