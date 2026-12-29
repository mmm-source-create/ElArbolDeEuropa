import '../../src/features/public/tables/all.js';
import {auditScriptPolicy} from '../lib/security-policy.mjs';
import {reviewMarks} from '../lib/review-marks.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {loadEnv} from 'vite';
import {STATIC_SCHEMA,STATIC_DATA_ID,STATIC_FOLDERS,validatePage,parsePage} from '../../src/features/public/staticData.js';
import {DEFAULT_SITE_URL,entityMeta,publicMeta} from '../../src/features/public/publicMeta.js';
import {canonicalDynastySlug} from '../../src/data/dynastyAliases.js';
import {routesFromSitemap,assetsForStaticPage,escapeHtml,withCssBundle} from '../lib/ssg-utils.mjs';
import {staticPageData} from '../../src/features/public/catalogPreview.js';

// Comprueba el artefacto escrito, sin confiar en el informe del generador.
// shellPreloads: the module preloads of the entry point (index.html), allowed on every page.
export function auditDocument(html,page,assets,siteUrl=DEFAULT_SITE_URL,shellPreloads=new Set()) {
 const errors=auditScriptPolicy(html,siteUrl);
 const head=html.match(/<head>([\s\S]*?)<\/head>/i)?.[1]||'';
 const meta=publicMeta(entityMeta(page.kind,page.data,page.slug),siteUrl);
 const exactly=(pattern,n=1)=>[...head.matchAll(pattern)].length===n;
 if(!html.includes(`<html lang="${meta.lang}">`))errors.push('Idioma del documento incorrecto');
 if(!exactly(/<title\b/g)||!head.includes(`<title>${escapeHtml(meta.title)}</title>`))errors.push('Título ausente, duplicado o incorrecto');
 if(!exactly(/<link\b[^>]*rel="canonical"/g)||!head.includes(`rel="canonical" href="${escapeHtml(meta.canonical)}"`))errors.push('Canonical incorrecto');
 for(const [attribute,key,value] of meta.meta) {
  const tags=[...head.matchAll(/<meta\b[^>]*>/g)].map(m=>m[0]).filter(t=>t.includes(`${attribute}="${key}"`));
  if(tags.length!==1||!tags[0].includes(`content="${escapeHtml(value)}"`))errors.push(`Metadato incorrecto: ${key}`);
 }
 for(const {hreflang,href} of meta.alternates)if(!head.includes(`hreflang="${hreflang}" href="${escapeHtml(href)}"`))errors.push(`Falta alternate ${hreflang}`);
 const body=html.slice(html.indexOf('<body'));
 if(!/<div id="root">\s*</.test(body)||[...body.matchAll(/<h1\b/g)].length!==1)errors.push('La ficha no contiene una raíz renderizada y un único H1');
 const reactEscape=s=>escapeHtml(s).replaceAll('&#39;','&#x27;');
 if(!body.includes(`<h1>${reactEscape(page.data.nombre)}</h1>`))errors.push('El H1 no corresponde a la entidad');
 if(/Cargando ficha|Preparando ficha histórica|Cargando historia…|Ficha no disponible|role="alert"/.test(body))errors.push('Se ha renderizado una carga o un error');
 if(page.kind==='english'&&page.data.type==='dynasty') {
  for(const anchor of ['houses','history','members','sources']) {
   if(body.includes(`href="#${anchor}"`)&&!body.includes(`id="${anchor}"`))errors.push(`Enlace a sección dinástica ausente: #${anchor}`);
  }
  if(/<h2>(?:Origin|Development|Legacy)<\/h2><p>\s*<\/p>/.test(body))errors.push('Sección dinástica inglesa sin texto');
 }
 for(const mark of reviewMarks(body))errors.push(`Marca de revisión visible para el lector: ${mark}`);
 const scripts=[...body.matchAll(new RegExp(`<script id="${STATIC_DATA_ID}" type="application/json">([\\s\\S]*?)<\\/script>`,'g'))];
 try {
  if(scripts.length!==1)throw new Error();
  // The entries of the shared tables (utils/pageTables.js) are not in the source file.
  const raw=scripts[0][1],{tables,...embedded}=parsePage(raw);
  if(/[<>&\u2028\u2029]/.test(raw)||!validatePage(embedded)||JSON.stringify(embedded)!==JSON.stringify(page))throw new Error();
 } catch {errors.push('Datos iniciales ausentes, inseguros o distintos del JSON fuente');}
 const links=[...head.matchAll(/<link\b[^>]*>/g)].map(m=>m[0]);
 for(const css of assets.css)if(!links.some(tag=>tag.includes('rel="stylesheet"')&&tag.includes(`href="/${css}"`)))errors.push(`CSS ausente: ${css}`);
 // 6.1.0: one blocking stylesheet with the page's CSS; the separate files stay as non-applying links.
 if(assets.cssBundle&&!links.some(tag=>tag.includes('rel="stylesheet"')&&tag.includes(`href="/${assets.cssBundle}"`)&&!tag.includes('media=')))errors.push(`CSS combinado ausente: ${assets.cssBundle}`);
 // 6.3.0: static pages do not preload their own modules; main.jsx loads them after the page.
 for(const tag of links.filter(tag=>tag.includes('rel="modulepreload"'))){const href=tag.match(/href="([^"]+)"/)?.[1];if(!shellPreloads.has(href))errors.push(`Precarga de módulos en una página estática: ${href}`);}
 if(!body.includes('?atlas=1'))errors.push('Falta el acceso al Atlas');
 if(/href="\/(?:es|en)\/\?atlas=1\b/.test(body))errors.push('Enlace al Atlas con barra antes de los parámetros');
 return errors;
}

async function auditBuild(root=process.cwd()) {
 const dist=path.join(root,'dist');
 const siteUrl=loadEnv('production',root,'VITE_').VITE_SITE_URL||DEFAULT_SITE_URL;
 const routes=routesFromSitemap(await fs.readFile(path.join(dist,'sitemap-full.xml'),'utf8'),siteUrl);
 const manifest=JSON.parse(await fs.readFile(path.join(dist,'.vite/manifest.json'),'utf8'));
 const shell=await fs.readFile(path.join(dist,'index.html'),'utf8');
 const shellPreloads=new Set([...shell.matchAll(/<link\b[^>]*rel="modulepreload"[^>]*>/g)].map(m=>m[0].match(/href="([^"]+)"/)?.[1]));
 if(!shell.includes('<div id="root"></div>')||shell.includes(STATIC_DATA_ID))throw new Error('El shell del Atlas ha sido reemplazado');
 const counts={persona:0,dinastia:0,territorio:0,historia:0,english:0},errors=auditScriptPolicy(shell,siteUrl).map(e=>`Shell: ${e}`);
 for(const route of routes) {
  try {
   const assets=await withCssBundle(dist,assetsForStaticPage(manifest,route),{shell});
   for(const asset of [...assets.css,...assets.js])await fs.access(path.join(dist,asset));
   const data=staticPageData(route,JSON.parse(await fs.readFile(path.join(dist,STATIC_FOLDERS[route.kind],`${route.slug}${route.chapter?`/capitulo/${route.chapter}`:""}.json`),'utf8')));
   const page={schema:STATIC_SCHEMA,...route,data};
   if(!validatePage(page))throw new Error('JSON fuente incompleto');
   if(route.kind==='dinastia'&&canonicalDynastySlug(route.slug)!==data.slug)throw new Error('Alias no registrado');
   const html=await fs.readFile(path.join(dist,route.path.slice(1),'index.html'),'utf8');
   errors.push(...auditDocument(html,page,assets,siteUrl,shellPreloads).map(e=>`${route.path}: ${e}`));
   counts[route.kind]++;
  } catch(error) {errors.push(`${route.path}: ${error.message}`);}
 }
 const expected=new Set(routes.map(r=>r.path));
 // 8.3.4: the privacy page is static HTML too, outside the sitemap routes.
 for(const page of ['/es/privacidad','/en/privacy']) {
  expected.add(page);
  try { const html=await fs.readFile(path.join(dist,page.slice(1),'index.html'),'utf8');
   if(!/<h1\b/.test(html)||!/<link rel="canonical"/.test(html))errors.push(`${page}: sin <h1> o sin canónica`);
  } catch { errors.push(`${page}: falta el HTML estático`); }
 }
 // Detecta fichas obsoletas y páginas dinámicas generadas accidentalmente.
 async function inspect(dir,prefix='/es') {
  for(const entry of await fs.readdir(dir,{withFileTypes:true})) {
   const url=`${prefix}/${entry.name}`;
   if(entry.isDirectory())await inspect(path.join(dir,entry.name),url);
   else if(entry.name==='index.html'&&!expected.has(prefix)&&!expected.has(prefix+'/'))errors.push(`HTML fuera del alcance SSG: ${prefix}`);
  }
 }
 await inspect(path.join(dist,'es'));
 await inspect(path.join(dist,'en'),'/en');
 const report={version:JSON.parse(await fs.readFile(path.join(root,'package.json'),'utf8')).version,expected:routes.length,counts,errors};
 await fs.writeFile(path.join(dist,'ssg-audit.json'),JSON.stringify(report,null,2));
 if(errors.length)throw new Error(`Auditoría SSG: ${errors.length} errores\n${errors.slice(0,25).join('\n')}`);
 console.log(`Auditoría SSG: ${routes.length} fichas comprobadas; 0 errores; shell dinámico conservado.`);
 return report;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)await auditBuild();
