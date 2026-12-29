import {useRef} from 'react';
import {enlarge} from './motion.js';

// A <dialog> about a picture of the page: the picture grows from its place and returns to it.
// `source` finds the picture on the page.
export default function usePictureDialog(source) {
  const dialog = useRef(null);
  const inside = () => dialog.current?.querySelector('img');
  const open = () => enlarge({from: source, to: inside, update: () => dialog.current?.showModal()});
  const close = () => enlarge({from: inside, to: source, update: () => dialog.current?.close()});
  return {open, close, props: {
    ref: dialog,
    onCancel: event => { if (event.target === dialog.current) { event.preventDefault(); close(); } },
    onSubmit: event => { event.preventDefault(); close(); },
    onClick: event => { if (event.target === dialog.current) close(); },
  }};
}
