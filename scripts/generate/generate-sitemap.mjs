import {isNamedDynasty} from '../../src/data/dynastyNames.js';
import {englishPaths} from '../../src/features/english/translatedRoutes.js';
import {loadEnv} from "vite";
import {resolveSiteUrl} from "../../src/app/siteConfig.js";
import { TERRITORIOS } from "../../src/data/territorios.js";
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { slugBasePersona, slugPublico } from "../../src/domain/people/personPresentation.js";
import { PERSONAS } from "../../src/data/personas.js";
import { HISTORIAS } from "../../src/data/historias.js";

const ROOT = process.cwd();
const OUTPUT_FILES = [
  path.join(ROOT, "public", "sitemap-full.xml"),
  path.join(ROOT, "public", "sitemap.xml"),
];
const SITE_URL = resolveSiteUrl(loadEnv("production", ROOT, "VITE_").VITE_SITE_URL);

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

if (!Array.isArray(PERSONAS) || !Array.isArray(HISTORIAS)) {
  throw new Error("No se han podido cargar PERSONAS/HISTORIAS para generar el sitemap.");
}

// Debe ser idéntico al sistema de slugs de App.jsx: cuando dos personas tienen
// el mismo nombre, añadimos el ID para que las URLs sigan siendo únicas.
const personaSlugBaseCount = PERSONAS.reduce((acc, persona) => {
  const base = slugBasePersona(persona, "es");
  acc[base] = (acc[base] || 0) + 1;
  return acc;
}, {});

const personaUrls = PERSONAS.map((persona) => {
  const base = slugBasePersona(persona, "es");
  const slug = personaSlugBaseCount[base] > 1
    ? `${base}-${slugPublico(persona.id)}`
    : base;
  return `/es/persona/${slug}`;
});

const dinastiaUrls = [...new Set(PERSONAS.map((p) => p.dinastia).filter(isNamedDynasty))]
  .map((valor) => `/es/dinastia/${slugPublico(valor)}`);

const territorioUrls = Object.keys(TERRITORIOS)
  .map((valor) => `/es/territorio/${slugPublico(valor)}`);

// No indexamos todavía historias marcadas como "Próximamente": evitamos crear
// páginas de contenido escaso hasta que el recorrido exista realmente.
const historiaUrls = HISTORIAS
  .filter((historia) => historia?.disponible && historia?.titulo)
  .flatMap((historia) => { const base = `/es/historia/${slugPublico(historia.titulo)}`; return [base, ...(historia.pasos || []).map((_, i) => `${base}/capitulo/${i + 1}`)]; });

// 7.15.2: el Desafío queda fuera del sitemap mientras esté oculto.
const { CHALLENGE_PUBLIC, isChallengePath } = await import("../../src/features/desafio/visibility.js");
// 6.0.10: homes without the trailing slash (Cloudflare redirects /en/ to /en).
const englishUrls = englishPaths().map((p) => (p === "/en/" ? "/en" : p)).filter((p) => CHALLENGE_PUBLIC || !isChallengePath(p));

const catalogoUrls = ["/es/personas", "/es/personas/indice", "/es/dinastias", "/es/territorios", "/es/historias", "/en/people/a-z", "/es/estadisticas", "/en/statistics", "/es/dh-awards", "/en/dh-awards"];
// 7.5.0: the page of each day of «Hoy en la Historia», in both languages.
const { ALL_DAYS, dayPath } = await import("../../src/features/public/onThisDayDates.js");
const diaUrls = ["es", "en"].flatMap((locale) => ALL_DAYS.map((date) => dayPath(date, locale)));
// 8.1.0: the event pages and their two indexes, in both languages.
const { EVENT_ROUTES, eventPath, EVENT_INDEX } = await import("../../src/content/eventos/rutas.js");
const eventoUrls = [EVENT_INDEX.es, EVENT_INDEX.en, ...["es", "en"].flatMap((locale) => EVENT_ROUTES.map((route) => eventPath(route, locale)))];
// 8.5.0: «Europa por años», the year pages and their two indexes.
const { YEARS, yearPath, YEAR_INDEX } = await import("../../src/content/anios/rutas.js");
const anioUrls = [YEAR_INDEX.es, YEAR_INDEX.en, ...["es", "en"].flatMap((locale) => YEARS.map((year) => yearPath(year, locale)))];
// V17: the question pages and their two indexes.
const { QUESTION_ROUTES, questionPath, QUESTION_INDEX } = await import("../../src/content/preguntas/rutas.js");
const preguntaUrls = [QUESTION_INDEX.es, QUESTION_INDEX.en, ...["es", "en"].flatMap((locale) => QUESTION_ROUTES.map((route) => questionPath(route, locale)))];
const { DISPUTES_PATH } = await import("../../src/content/disputas/rutas.js");
const proyectoUrls = [DISPUTES_PATH.es, DISPUTES_PATH.en, "/es/proyecto", "/es/fuentes", "/es/licencias", "/es/agradecimientos"];
const experienciaUrls = CHALLENGE_PUBLIC ? ["/es/desafio"] : [];

const paths = [
  "/es",
  ...catalogoUrls,
  ...proyectoUrls,
  ...experienciaUrls,
  ...personaUrls,
  ...dinastiaUrls,
  ...territorioUrls,
  ...historiaUrls,
  ...englishUrls,
  ...diaUrls,
  ...eventoUrls,
  ...anioUrls,
  ...preguntaUrls,
];

const uniquePaths = [...new Set(paths)];
if (uniquePaths.length !== paths.length) {
  const duplicates = paths.filter((item, index) => paths.indexOf(item) !== index);
  throw new Error(`Hay URLs duplicadas en el sitemap: ${[...new Set(duplicates)].join(", ")}`);
}

const urls = uniquePaths.map((pathname) => `${SITE_URL}${pathname}`);
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((url) => `  <url><loc>${xmlEscape(url)}</loc></url>`),
  '</urlset>',
  '',
].join("\n");

await fs.mkdir(path.dirname(OUTPUT_FILES[0]), { recursive: true });
await Promise.all(OUTPUT_FILES.map((outputFile) => fs.writeFile(outputFile, xml, "utf8")));

console.log(`sitemap-full.xml + sitemap.xml generados: ${urls.length} URLs`);
console.log(`  Catálogos ES: ${catalogoUrls.length}`);
console.log(`  Proyecto ES: ${proyectoUrls.length}`);
console.log(`  Experiencias ES: ${experienciaUrls.length}`);
console.log(`  Personas ES: ${personaUrls.length}`);
console.log(`  Dinastías ES: ${dinastiaUrls.length}`);
console.log(`  Territorios ES: ${territorioUrls.length}`);
console.log(`  Historias ES: ${historiaUrls.length}`);
console.log(`  Páginas EN: ${englishUrls.length}`);
console.log(`  Hoy en la Historia (ES y EN): ${diaUrls.length}`);
console.log(`  Acontecimientos (ES y EN, con índices): ${eventoUrls.length}`);
console.log(`  Europa por años (ES y EN, con índices): ${anioUrls.length}`);
console.log(`  Preguntas (ES y EN, con índices): ${preguntaUrls.length}`);
