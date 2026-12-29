// Each part of the Atlas restores what it knows of a saved session. A field that the session does not have stays as it is.
export const restoreWith = setters => session => {
  for (const [field, set] of Object.entries(setters)) if (session[field] !== undefined) set(session[field]);
};
