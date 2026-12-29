// The complete tree, without what can be worked out: a unit says where its boxes are, so the
// position of each person, the contacts of each couple and the units of each row follow from it.
// `treeBase.json` stays whole for the audits; the browser downloads `treeBasePacked.json`.
const BOX_EXTRAS = ['side', 'hubId', 'papalCompact'];
const pick = (source, keys) => Object.fromEntries(keys.filter(key => source[key] !== undefined).map(key => [key, source[key]]));

export function packTreeBase({gen, rows, columns, layout}) {
  const {positions: _positions, pairContacts: _contacts, units, rowUnits: _rowUnits, ...rest} = layout;
  const ids = units.flatMap(unit => unit.boxes.map(box => box.id));
  const at = new Map(ids.map((id, index) => [id, index]));
  return {
    ids,
    gen: ids.map(id => gen[id]),
    columns: ids.map(id => columns[id] ?? null),
    rows: rows.map(row => row.map(unit => unit.map(id => at.get(id)))),
    units: units.map(({ids: unitIds, boxes, contacts, width, height, key, row, x, y, gapBefore, ...extra}) => [
      row, x, y, width, height, gapBefore, key.startsWith(`${row}-`) && key.endsWith(`-${unitIds.join('-')}`) ? Number(key.slice(`${row}-`.length, -`-${unitIds.join('-')}`.length)) : key,
      unitIds.map(id => at.get(id)),
      boxes.map(box => { const more = pick(box, BOX_EXTRAS); return [box.x, box.y, box.w, box.h, box.mini ? 1 : 0, ...(Object.keys(more).length ? [more] : [])]; }),
      Object.entries(contacts || {}).map(([pair, contact]) => [pair === contact.parentIds.toSorted().join('|') ? 0 : pair, contact.parentIds.map(id => at.get(id)), contact.points]),
      ...(Object.keys(extra).length ? [extra] : []),
    ]),
    rest,
  };
}

export function unpackTreeBase({ids, gen, columns, rows, units: packed, rest}) {
  const positions = {}, pairContacts = {}, rowUnits = rest.rowHeights.map(() => []);
  let next = 0;
  const units = packed.map(([row, x, y, width, height, gapBefore, key, unitIds, packedBoxes, packedContacts, extra]) => {
    const names = unitIds.map(index => ids[index]);
    const unit = {
      ids: names,
      boxes: packedBoxes.map(([bx, by, w, h, mini, more]) => ({id: ids[next++], x: bx, y: by, w, h, mini: Boolean(mini), ...more})),
      contacts: Object.fromEntries(packedContacts.map(([pair, parents, points]) => {
        const parentIds = parents.map(index => ids[index]);
        return [pair || parentIds.toSorted().join('|'), {parentIds, points}];
      })),
      width, height, ...extra, key: typeof key === 'number' ? `${row}-${key}-${names.join('-')}` : key, row, x, gapBefore, y,
    };
    for (const {id, x: bx, y: by, w, h, mini, ...more} of unit.boxes) positions[id] = {x: x + bx, y: y + by, w, h, row, unitKey: unit.key, mini, ...more};
    for (const [pair, contact] of Object.entries(unit.contacts)) {
      pairContacts[pair] = {...contact, unitKey: unit.key, points: contact.points.map(([px, py]) => [x + px, y + py])};
    }
    rowUnits[row].push(unit);
    return unit;
  });
  const byId = values => Object.fromEntries(ids.map((id, index) => [id, values[index]]));
  return {gen: byId(gen), rows: rows.map(row => row.map(unit => unit.map(index => ids[index]))), columns: byId(columns),
    layout: {positions, pairContacts, units, rowUnits, ...rest}};
}
