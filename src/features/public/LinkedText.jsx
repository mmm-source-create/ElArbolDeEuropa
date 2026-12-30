import {splitLinkedText} from '../../domain/people/biographyLinks.js';

// 8.0.0: the first mention by name of a person (and since 8.2.0 of an event with its own page) links to its
// page. The links come computed by the generators. A text made of several sections links each name once in
// all of them: the parent splits them together with linkedParts and passes each section its `parts`, so the
// rendering stays pure (a set shared between components would differ when React renders twice).
// V17: `k` says how the person named was related to the subject of the biography, for the card that the name opens
// (src/features/previews/NamePreviews.jsx).
export function linkedParts(texts, links) {
  const done = new Set();
  return texts.map(text => links?.length ? splitLinkedText(text, links, done) : [text]);
}

export default function LinkedText({text, links, parts}) {
  const list = parts || (links?.length ? splitLinkedText(text, links) : [text]);
  return list.map((part, i) => typeof part === 'string' ? part : <a key={i} className="public-bio-link" href={part.p} data-kin={part.k}>{part.t}</a>);
}
