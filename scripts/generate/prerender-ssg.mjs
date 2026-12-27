import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {build,loadEnv} from 'vite';
import {STATIC_SCHEMA,STATIC_FOLDERS,validatePage} from '../../src/features/public/staticData.js';
import {resolveSiteUrl} from '../../src/app/siteConfig.js';
import {canonicalDynastySlug} from '../../src/data/dynastyAliases.js';
import {routesFromSitemap,assetsForStaticPage,makeStaticDocument,withCssBundle} from '../lib/ssg-utils.mjs';
import {staticPageData} from '../../src/features/public/catalogPreview.js';
import {homeMapImage} from '../../src/features/public/homeMapAssets.js';
import {HOME_YEAR} from '../../src/features/public/homeYears.js';

const root=process.cwd(),dist=path.resolve(root,'dist');
const siteUrl=resolveSiteUrl(loadEnv('production',root,'VITE_').VITE_SITE_URL);
const sample=process.argv.includes('--sample');
const shell=await fs.readFile(path.join(dist,'index.html'),'utf8');
const manifest=JSON.parse(await fs.readFile(path.join(dist,'.vite/manifest.json'),'utf8'));
const allRoutes=routesFromSitemap(await fs.readFile(path.join(dist,'sitemap-full.xml'),'utf8'),siteUrl);
const examples={persona:['carlos-v','isabel-i-de-castilla','fernando-iii','margarita-i-de-dinamarca','juana-de-brabante','jacoba-de-baviera','alix-de-thouars','jelena-zrinski','ruxandra-rares','francisco-i-rakoczi','alejo-iv-de-trebisonda','petar-iv-zrinski'],dinastia:['habsburgo','borbon','zrinski','gran-comneno'],territorio:['castilla','croacia','herzegovina','trebisonda']};
function selectSample(routes) {
 const out=[];
 for(const [kind,limit] of [['persona',12],['dinastia',4],['territorio',4]]) {
  const pool=routes.filter(r=>r.kind===kind),preferred=pool.filter(r=>examples[kind].includes(r.slug));
  out.push(...[...preferred,...pool.filter(r=>!preferred.includes(r))].slice(0,limit));
 }
 if(out.length!==20)throw new Error('Muestra insuficiente');return out;
}
const routes=sample?selectSample(allRoutes):allRoutes;
const temp=await fs.mkdtemp(path.join(root,'.ssg-build-'));
const target=sample?path.join(root,'.ssg-sample'):dist;
if(sample)await fs.rm(target,{recursive:true,force:true});
const stats={version:JSON.parse(await fs.readFile('package.json','utf8')).version,mode:sample?'sample':'full',counts:{persona:0,dinastia:0,territorio:0,historia:0,english:0,catalogo:0},pages:[],assets:{}};
try {
 await build({configFile:false,root,publicDir:false,logLevel:'error',build:{ssr:'src/features/public/ssg-entry.jsx',outDir:path.join(temp,'renderer'),emptyOutDir:true,minify:false,rolldownOptions:{output:{entryFileNames:'entry.mjs'}}}});
 const {renderPage,renderNotFound,renderPrivacy}=await import(pathToFileURL(path.join(temp,'renderer/entry.mjs')).href);
 for(const route of routes) {
  const assets=await withCssBundle(dist,assetsForStaticPage(manifest,route.kind,route.path),{write:true,shell});
  // 6.1.0: the home map is the largest element of the first view and was found
  // only after the stylesheets. The theme follows the system unless chosen; the small copy on tablets. Phones do not show the map.
  if(['/es','/es/','/en','/en/'].includes(route.path))assets.preload=[['min-width: 651px) and (max-width: 980px',true],['min-width: 981px',false]].flatMap(([width,small])=>[['light',false],['dark',true]].map(([scheme,dark])=>`<link rel="preload" as="image" href="${homeMapImage(HOME_YEAR,dark,small)}" media="(${width}) and (prefers-color-scheme: ${scheme})" fetchpriority="high">`));
  for(const file of [...assets.css,...assets.js])await fs.access(path.join(dist,file));
  stats.assets[route.kind] ||= assets;
  let data=JSON.parse(await fs.readFile(path.join(dist,STATIC_FOLDERS[route.kind],`${route.slug}${route.chapter?`/capitulo/${route.chapter}`:""}.json`),'utf8'));
  // 6.1.0: catalogues carry their first items; the page loads the complete file.
  data=staticPageData(route,data);
  if(route.kind==='dinastia'&&canonicalDynastySlug(route.slug)!==data.slug)throw new Error(`Alias dinástico no reconocido: ${route.path}`);
  const page={schema:STATIC_SCHEMA,...route,data};
  if(!validatePage(page))throw new Error(`Metadatos incompletos: ${route.path}`);
  const rendered=renderPage(page,siteUrl);
  if(!/<h1\b/.test(rendered.html)||/role="alert"/.test(rendered.html)||/Cargando ficha|Preparando ficha histórica|Cargando historia…/.test(rendered.html))throw new Error(`Contenido no disponible: ${route.path}`);
  const html=makeStaticDocument(shell,rendered,page,assets);
  const out=path.join(target,route.path.slice(1),'index.html');
  await fs.mkdir(path.dirname(out),{recursive:true});await fs.writeFile(out,html);
  stats.counts[route.kind]++;stats.pages.push({path:route.path,canonical:rendered.meta.canonical,bytes:Buffer.byteLength(html),js:assets.js});
 }
 if(!sample) {
  const notFoundAssets=await withCssBundle(dist,assetsForStaticPage(manifest,'persona'),{write:true,shell});
  for(const file of [...notFoundAssets.css,...notFoundAssets.js])await fs.access(path.join(dist,file));
  const rendered=renderNotFound('es',siteUrl);
  const html=makeStaticDocument(shell,rendered,null,notFoundAssets);
  if(!/Esta rama no existe/.test(html)||!/noindex,follow/.test(html))throw new Error('La página 404 no contiene el contrato esperado');
  await fs.writeFile(path.join(dist,'404.html'),html);
  // 6.1.2: an English 404 for /en addresses, with its own title and language.
  const renderedEn=renderNotFound('en',siteUrl);
  const htmlEn=makeStaticDocument(shell,renderedEn,null,notFoundAssets);
  if(!/This branch does not exist/.test(htmlEn)||!/<html lang="en">/.test(htmlEn)||!/noindex,follow/.test(htmlEn))throw new Error('The English 404 page does not meet its contract');
  await fs.writeFile(path.join(dist,'404-en.html'),htmlEn);
  // 8.3.4: the privacy page in both languages, as static HTML with its <h1>.
  for(const locale of ['es','en']) {
   const html=makeStaticDocument(shell,renderPrivacy(locale,siteUrl),null,notFoundAssets);
   if(!/<h1\b/.test(html)||!/<link rel="canonical"/.test(html))throw new Error(`La página de privacidad (${locale}) no contiene el contrato esperado`);
   const out=path.join(dist,locale==='en'?'en/privacy':'es/privacidad','index.html');
   await fs.mkdir(path.dirname(out),{recursive:true});await fs.writeFile(out,html);
  }
 }
 if(await fs.readFile(path.join(dist,'index.html'),'utf8')!==shell)throw new Error('Se ha alterado el shell dinámico');
 await fs.writeFile(path.join(sample?target:dist,sample?'report.json':'ssg-report.json'),JSON.stringify(stats,null,2));
 console.log(`SSG ${stats.mode}: ${stats.pages.length} fichas · ${Object.entries(stats.counts).map(([k,n])=>`${n} ${k}`).join(' · ')} · sin solicitudes de red`);
} finally {await fs.rm(temp,{recursive:true,force:true});}
