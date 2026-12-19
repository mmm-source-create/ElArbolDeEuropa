import {DEFAULT_SITE_URL, SITE_NAME, SITE_NAME_EN} from '../app/siteConfig.js';

export function pageReference(doc, locale, now = new Date()) {
  const site = locale === 'en' ? SITE_NAME_EN : SITE_NAME;
  const path = new URL(doc.querySelector('link[rel="canonical"]')?.href || doc.location.href, DEFAULT_SITE_URL).pathname;
  const title = (doc.querySelector('main h1')?.textContent?.trim() || doc.title || site).replace(/\s+/g,' ');
  const accessed = [now.getFullYear(), now.getMonth()+1, now.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
  return {site, title, url: DEFAULT_SITE_URL + path, accessed, locale};
}

const tex = text => text.replace(/[\\{}%&#_$~^]/g, c =>
  ({'\\':'\\textbackslash{}','~':'\\textasciitilde{}','^':'\\textasciicircum{}'})[c] || '\\'+c);

export function formatReference({title, site, url, accessed, locale}, format) {
  if (format === 'ris') return ['TY  - ELEC','TI  - '+title,'T2  - '+site,'UR  - '+url,
    'Y2  - '+accessed.replaceAll('-','/'),'LA  - '+locale,'ER  - '].join('\r\n');
  if (format === 'bib') {
    const key = new URL(url).pathname.replace(/[^a-z0-9]+/gi,'-');
    return `@online{tree${key},
  title = {{${tex(title)}}},
  organization = {{${tex(site)}}},
  url = {${url}},
  urldate = {${accessed}},
  langid = {${locale==='en'?'english':'spanish'}}
}`;
  }
  const date = new Intl.DateTimeFormat(locale==='en'?'en-GB':'es-ES',{dateStyle:'long',timeZone:'UTC'}).format(new Date(accessed+'T00:00:00Z'));
  return locale==='en' ? `“${title}.” ${site}. Accessed ${date}. ${url}` :
    `«${title}». ${site}. Consultado el ${date}. ${url}`;
}
