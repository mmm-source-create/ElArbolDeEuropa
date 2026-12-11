// 7.15.2: el Desafío se oculta del sitio público mientras se pule.
// Con CHALLENGE_PUBLIC en false desaparece de la cabecera, el pie y el
// sitemap, y sus páginas llevan noindex; siguen abiertas por URL directa
// (/es/desafio, /en/challenge) para poder revisarlas. Para volver a
// mostrarlo basta con poner true.
export const CHALLENGE_PUBLIC = false;
export const CHALLENGE_PATHS = Object.freeze(['/es/desafio', '/en/challenge']);
export const isChallengePath = (path) => /^\/(?:es\/desafio|en\/challenge)\/?$/.test(String(path || ''));

// Marca la página como no indexable mientras el Desafío esté oculto.
export function applyChallengeRobots() {
  if (CHALLENGE_PUBLIC || typeof document === 'undefined') return undefined;
  let robots = document.querySelector('meta[name="robots"]');
  const created = !robots, previous = robots?.getAttribute('content');
  if (!robots) { robots = document.createElement('meta'); robots.setAttribute('name', 'robots'); document.head.appendChild(robots); }
  robots.setAttribute('content', 'noindex,follow');
  return () => { if (created) robots.remove(); else robots.setAttribute('content', previous); };
}
