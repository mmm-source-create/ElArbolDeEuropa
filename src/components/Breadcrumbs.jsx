import {Fragment} from 'react';
import './breadcrumbs.css';

// The one breadcrumb trail of the site: every page uses it, so colour, hover,
// left margin and distance from the header stay the same. The last item is the
// current page and carries no `href`.
export default function Breadcrumbs({items, locale = 'es'}) {
  return <nav className="public-breadcrumbs" aria-label={locale === 'en' ? 'Breadcrumb' : 'Migas de pan'}>
    {items.map((item, index) => <Fragment key={`${item.label}-${index}`}>
      {index > 0 && <span className="public-breadcrumbs-separator" aria-hidden="true">›</span>}
      {item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}
    </Fragment>)}
  </nav>;
}
