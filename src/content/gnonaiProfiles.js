// 7.2.0 · Thinkers of the tree who have a thought profile in Gnonai, the atlas of
// ideas. The key is the person's ID in the tree; the value, the profile ID in
// Gnonai (index.html#figura=<id> opens the thinker's page).
export const GNONAI_URL='https://gnonai.mmurielcagigal.workers.dev/';
export const GNONAI_PROFILES=Object.freeze({
  SANTOTOMAS:'aquinas',
  NICCOLOMACHIAVELLI:'maquiavelo',
  THOMASHOBBES:'hobbes',
  DESCARTES:'descartes',
  JOHNLOCKE:'locke',
  DAVIDHUME:'hume',
  ROUSSEAU:'rousseau',
  ADAMSMITH:'smith',
  EDMUNDBURKE:'burke',
  IMMANUELKANT:'kant',
});
export const gnonaiProfileUrl=id=>GNONAI_PROFILES[id]?`${GNONAI_URL}#figura=${GNONAI_PROFILES[id]}`:null;
