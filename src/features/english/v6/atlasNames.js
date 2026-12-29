// What an English Atlas needs before it can be shown: the labels, the name of each person and the titles of the
// stories. Notes, summaries and credits travel apart (englishRuntime.js).
import labels from '../../../generated/englishLabelsRuntime.json' with {type:'json'};
import names from '../../../generated/englishNamesRuntime.json' with {type:'json'};

export const SPANISH_DISPLAY=Symbol.for('eade.spanish-display');

export function englishLabel(value) {
  // 7.0.2: a grouped label («Prusia y Brandeburgo») is translated part by part when every part is known.
  const grouped = part => { const pieces = part.split(" y "); return pieces.length > 1 && pieces.every(piece => labels[piece]) ? pieces.map(piece => labels[piece]).join(" and ") : englishLabel(part); };
  if (typeof value === "string" && value.startsWith("Gobierno registrado: ")) return "Recorded government: " + value.slice(21).split(" · ").map(grouped).join(" · ");
  return value == null ? value : labels[value] || value;
}

export const englishStoryName = id => { const story = names.stories[id]; return story ? {title: story[0], subtitle: story[1]} : null; };

export const englishEventNote = event => names.events[event.id] || '';

// The historical model keeps its IDs, relationship keys, dates and government
// records. Only person-facing name fields are changed for the English runtime.
// A page reload is used for locale changes, so Spanish state never receives
// these presentation values.
export function applyEnglishPersonPresentation(people) {
  for (const person of people || []) {
    if (person[SPANISH_DISPLAY]) continue;
    const entry = names.people[person.id];
    if (!entry) continue;
    const [name, role, nickname, aliases] = entry;
    Object.defineProperty(person,SPANISH_DISPLAY,{value:{nombre:person.nombre,sobrenombre:person.sobrenombre,aliases:person.aliases},enumerable:false});
    person.nombre=name;
    person.sobrenombre=nickname || '';
    person.searchAliases=[...(person.aliases||[]),person[SPANISH_DISPLAY].nombre];
    person.aliases=[...new Set((aliases||[]).filter(Boolean))];
    person.nombreEn=name;
    person.role=role || englishLabel(person.titulo);
    person.englishLabels=labels;
  }
  return people;
}
