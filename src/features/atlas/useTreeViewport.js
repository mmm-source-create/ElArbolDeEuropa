import { useLayoutEffect, useState } from "react";
import { treeViewport } from "./treeViewport.js";

const MARGIN = 350;

export function useTreeViewport(ref, zoom, active) {
  const [viewport, setViewport] = useState(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!active || !element) return;
    let frame;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setViewport(treeViewport(element, zoom)));
    };
    setViewport(treeViewport(element, zoom));
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    element.addEventListener("scroll", measure, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      element.removeEventListener("scroll", measure);
    };
  }, [ref, zoom, active]);
  // Before the first measure, the corner where the tree starts: drawing the four thousand people
  // only to remove them at once was half of the opening time.
  return viewport || {x: -MARGIN, y: -MARGIN, width: window.innerWidth / zoom + MARGIN * 2, height: window.innerHeight / zoom + MARGIN * 2};
}
