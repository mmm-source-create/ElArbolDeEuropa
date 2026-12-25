import {useEffect, useRef} from 'react';
import {chapterSeconds} from './storyModel.js';

// 14.9.0 · Opening a chapter is a visit. It is finished when its end has been on screen and there has been time to
// read it: only the seconds with the page in view count. `end` is the element that closes the text.
export default function useChapterReading({end, text, chapter, enabled = true, onFinished}) {
  const finished = useRef(onFinished);
  finished.current = onFinished;
  useEffect(() => {
    if (!enabled || !chapter || !end.current || !window.IntersectionObserver) return;
    let left = chapterSeconds(text), reached = false;
    const check = () => { if (left > 0 || !reached) return; stop(); finished.current(chapter); };
    const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { reached = true; check(); } });
    observer.observe(end.current);
    const clock = setInterval(() => { if (!document.hidden && left > 0) { left--; check(); } }, 1000);
    const stop = () => { observer.disconnect(); clearInterval(clock); };
    return stop;
  }, [enabled, chapter, text]);
}
