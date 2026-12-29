import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';

export default function EnglishLayout({page, className = 'public-site', children}) {
  return <div className={className}>
    <SiteHeader locale="en" pathname={page.data.path} prerendered={page.prerendered !== false}/>
    {children}
    <SiteFooter locale="en"/>
  </div>;
}
