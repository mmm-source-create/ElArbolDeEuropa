import config from '../routes.json' with {type: 'json'};

// Compila el subconjunto de rutas usado por el proyecto. Las reglas siguen
// teniendo una sola fuente, incluido su orden y las condiciones de atlas=1.
function compile(source) {
  const keys=[];let pattern='',cursor=0;
  for(const match of source.matchAll(/:([A-Za-z]\w*)(?:\(([^()]+)\))?(\*)?/g)) {
    pattern+=source.slice(cursor,match.index).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    keys.push(match[1]);pattern+=`(${match[3]?'.*':match[2]||'[^/]+'})`;
    cursor=match.index+match[0].length;
  }
  pattern+=source.slice(cursor).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  return {keys,expression:new RegExp(`^${pattern}$`)};
}

function match(rule, url) {
  const values = rule.expression.exec(url.pathname);
  if (!values) return null;
  if (!rule.has.every(condition => url.searchParams.get(condition.key) === condition.value)) return null;
  return Object.fromEntries(rule.keys.map((key, index) => [key, values[index + 1]]));
}

function rules(list) {
  return list.map(rule => {
    if (rule.has?.some(condition => condition.type !== 'query')) throw new Error('Condición de alojamiento no admitida');
    return {...rule, ...compile(rule.source), has: rule.has || []};
  });
}

const redirects = rules(config.redirects || []);
const rewrites = rules(config.rewrites || []);
const substitute = (destination, params) => destination.replace(/:([A-Za-z]\w*)\*?/g, (_, key) => params[key]);

export function resolveHostingRoute(url) {
  for (const rule of redirects) {
    const params = match(rule, url);
    if (params) return {redirect: substitute(rule.destination, params), status: rule.statusCode || (rule.permanent ? 308 : 307)};
  }
  for (const rule of rewrites) {
    const params = match(rule, url);
    if (params) return {asset: substitute(rule.destination, params)};
  }
  return {asset: url.pathname};
}

// The root opens the edition of the visitor's first language: Spanish and the other
// languages of Spain go to /es, everyone else to /en. Without Accept-Language
// (search engines) it keeps the permanent redirect to /es, and so do old links
// that carry a panel or a person, which belong to the Spanish application.
const SPANISH_EDITION=new Set(['es','ca','gl','eu','ast','an']);
export function rootLanguageRedirect(url,acceptLanguage){
  if(url.pathname!=='/'||!acceptLanguage||['persona','panel','atlas'].some(key=>url.searchParams.has(key)))return null;
  const first=acceptLanguage.split(',').map((entry,order)=>{
    const [tag,...parameters]=entry.trim().toLowerCase().split(';');
    const quality=Number(parameters.map(p=>p.trim()).find(p=>p.startsWith('q='))?.slice(2)??1);
    return {language:tag.split('-')[0],quality:Number.isFinite(quality)?quality:0,order};
  }).filter(({language,quality})=>/^[a-z]{2,3}$/.test(language)&&quality>0).sort((a,b)=>b.quality-a.quality||a.order-b.order)[0];
  return first?(SPANISH_EDITION.has(first.language)?'/es':'/en'):null;
}

// La CSP de routes.json ya es la de Cloudflare; se conserva el punto de extensión.
export function cloudflareCsp(value) {
  return value;
}

const generalHeaders = config.headers.find(rule => rule.source === '/(.*)').headers;
const mainHeaders = config.headers.find(rule => rule.headers.some(header => header.key === 'X-Frame-Options')).headers;
const embedHeaders = config.headers.find(rule => rule.source === '/embed/arbol').headers;

export function securityHeaders(pathname) {
  const embedded = /^\/embed\/(?:persona\/[^/]+\/?|arbol\/?)$/.test(pathname);
  return [...generalHeaders, ...(embedded ? embedHeaders : mainHeaders)].map(({key, value}) =>
    [key, key === 'Content-Security-Policy' ? cloudflareCsp(value) : value]
  );
}

// 7.16.1: the JSON catalogs feed the app; they are not pages for search results.
export function staticHeadersFile() {
  return `/*\n${securityHeaders('/').map(([key, value]) => `  ${key}: ${value}`).join('\n')}\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/catalogos/*\n  X-Robots-Tag: noindex\n\nhttps://:worker.:subdomain.workers.dev/*\n  X-Robots-Tag: noindex, nofollow\n`;
}

// Asset routing must precede the Worker, except for canonical URL redirects.
function redirectPatterns(source) {
  const group=source.match(/:[A-Za-z]\w*\(([^()]+)\)/);
  if(group)return group[1].split('|').flatMap(value=>redirectPatterns(source.replace(group[0],value)));
  const story=source.match(/^(?:\/es)?\/historia\/[^/]+|^\/en\/story\/[^/]+/);
  return [story ? `${story[0]}*` : source.replace(/:[A-Za-z]\w*\*/g,'*')];
}
// Rules marked "workerFirst": false point from URLs that no longer have a
// generated page (renamed people). Cloudflare already sends a request with no
// matching asset to the Worker, and run_worker_first allows at most 100 rules.
export const redirectWorkerPatterns=[...new Set((config.redirects||[]).filter(rule=>rule.workerFirst!==false).flatMap(rule=>redirectPatterns(rule.source)))];

// 6.1.0: Cloudflare's own trailing-slash and /index.html redirects are 307
// (temporary). These rules run before html_handling and make them permanent,
// so search engines consolidate both forms on the canonical URL. The root "/"
// is not here: the Worker redirects it, because a "/" rule would also redirect
// the shell that the Worker fetches for embeds and atlas views.
export function staticRedirectsFile(depth=6){
  const lines=['/index.html /es 301'];
  for(let n=1;n<=depth;n++){
    const path=Array.from({length:n},(_,i)=>`/:p${i}`).join('');
    lines.push(`${path}/ ${path} 301`,`${path}/index.html ${path} 301`);
  }
  return `${lines.join('\n')}\n`;
}
