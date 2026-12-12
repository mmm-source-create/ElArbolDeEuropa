// A separate, non-interactive SVG layer: removing it restores the exact map
// underneath, including dependency and occupation patterns.
export const IMPERIAL_GREY='#6b6b6b';
export const IMPERIAL_OPACITY='0.58';

export function renderImperialOverlay(svg, ids, lookup) {
 svg.querySelector('[data-imperial-overlay]')?.remove();
 if(!ids.length)return;
 const ns='http://www.w3.org/2000/svg',group=svg.ownerDocument.createElementNS(ns,'g');
 group.setAttribute('data-imperial-overlay','');group.setAttribute('pointer-events','none');
 group.setAttribute('aria-hidden','true');
 group.setAttribute('opacity',IMPERIAL_OPACITY);
 for(const id of new Set(ids)) {
  const original=lookup(id);if(!original)continue;
  const clone=original.cloneNode(true);
  for(const node of [clone,...clone.querySelectorAll('*')]) {
   node.removeAttribute('id');node.removeAttribute('style');node.removeAttribute('class');
   // 8.4.0: gris neutro sin contorno. El trazo del mismo color solo cierra
   // las juntas entre celdas; la opacidad va en el grupo, así no hay costuras.
   node.setAttribute('fill',IMPERIAL_GREY);node.setAttribute('stroke',IMPERIAL_GREY);
   node.setAttribute('stroke-width','0.12');node.setAttribute('stroke-linejoin','round');
  }
  // Keep the source coordinate system, even when regions live in groups.
  const transforms=[];
  for(let parent=original.parentElement;parent&&parent!==svg;parent=parent.parentElement)
   if(parent.hasAttribute('transform'))transforms.unshift(parent.getAttribute('transform'));
  const wrapper=svg.ownerDocument.createElementNS(ns,'g');
  if(transforms.length)wrapper.setAttribute('transform',transforms.join(' '));
  wrapper.append(clone);group.append(wrapper);
 }
 svg.append(group);
}
