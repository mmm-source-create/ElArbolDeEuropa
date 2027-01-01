import {stackPapalBlueprints, PAPAL_RANK} from './papalSuccession.js';
import {countFamilyCrossings} from './crossingCount.js';
import { mergeIntervals, assignIntervalLanes, roundedPath } from "./treeGeometry.js";
import { BY_ID, clavePareja, listaParejas, mediana } from "./relations.js";

import {TREE_BOX_W,TREE_BOX_H} from './treeMetrics.js';
export {TREE_BOX_W,TREE_BOX_H} from './treeMetrics.js';
export const TREE_MINI_MIN_H = 28;
export const TREE_UNIT_GAP = 112;
export const TREE_ROW_GAP = 190;
export const TREE_PAD_X = 92;
export const TREE_PAD_TOP = 38;
export const TREE_PAD_BOTTOM = 64;
export const TREE_ROW_STEP = TREE_BOX_H + TREE_ROW_GAP;
const TREE_COLUMN_STEP = 14;
export const TREE_PARTNER_EXIT_BASE = 14;
export const TREE_PARTNER_EXIT_STEP = 10;

export function computeGenerations(people) {
  const byId = Object.fromEntries(people.map(persona => [persona.id, persona]));
  const knownIds = new Set(people.map((persona) => persona.id));
  const gen = Object.fromEntries(people.map((persona) => [persona.id, 0]));
  const maxPasses = Math.max(40, people.length + 5);

  const relaxConstraints = () => {
    let changed = true;
    let guard = 0;
    while (changed && guard < maxPasses) {
      changed = false;

      people.forEach((persona) => {
        let nextGen = gen[persona.id];
        [persona.padre, persona.madre].forEach((parentId) => {
          if (knownIds.has(parentId)) nextGen = Math.max(nextGen, gen[parentId] + 1);
        });
        if (nextGen !== gen[persona.id]) {
          gen[persona.id] = nextGen;
          changed = true;
        }
      });

      // Matrimonios y relaciones de amantes se representan en la misma fila.
      people.forEach((persona) => {
        listaParejas(persona).forEach((partnerId) => {
          if (!knownIds.has(partnerId)) return;
          const sharedGen = Math.max(gen[persona.id], gen[partnerId]);
          if (gen[persona.id] !== sharedGen) {
            gen[persona.id] = sharedGen;
            changed = true;
          }
          if (gen[partnerId] !== sharedGen) {
            gen[partnerId] = sharedGen;
            changed = true;
          }
        });
      });

      guard += 1;
    }
    return changed;
  };

  // Primero respetamos exclusivamente la genealogía conocida.
  let hitGuard = relaxConstraints();

  // El ritmo generacional se estima con fechas plausibles. La cronología
  // alinea componentes desconectados sin alterar el orden padre -> hijo.
  const parentAgeGaps = [];
  people.forEach((persona) => {
    if (!Number.isFinite(persona.nac)) return;
    [persona.padre, persona.madre].forEach((parentId) => {
      const parent = byId[parentId];
      if (!knownIds.has(parentId) || !Number.isFinite(parent?.nac)) return;
      const gap = persona.nac - parent.nac;
      if (gap >= 14 && gap <= 65) parentAgeGaps.push(gap);
    });
  });
  const generationSpan = Math.max(23, Math.min(35, mediana(parentAgeGaps) || 28));

  const originSamples = people
    .filter((persona) => Number.isFinite(persona.nac)
      && [persona.padre, persona.madre].some((parentId) => knownIds.has(parentId)))
    .map((persona) => persona.nac - gen[persona.id] * generationSpan);
  const datedYears = people.map((persona) => persona.nac).filter(Number.isFinite);
  const originYear = mediana(originSamples)
    ?? (datedYears.length ? Math.min(...datedYears) : 1200);

  const adjacency = new Map(people.map(persona => [persona.id, new Set()]));
  const link = (a, b) => {
    if (!knownIds.has(a) || !knownIds.has(b)) return;
    adjacency.get(a).add(b);
    adjacency.get(b).add(a);
  };
  people.forEach(persona => {
    [persona.padre, persona.madre, ...listaParejas(persona)].forEach(id => link(persona.id, id));
  });
  const visited = new Set();
  people.forEach((persona) => {
    if (visited.has(persona.id)) return;
    const component = [];
    const queue = [persona.id];
    visited.add(persona.id);

    while (queue.length) {
      const currentId = queue.shift();
      component.push(currentId);
      adjacency.get(currentId).forEach((partnerId) => {
        if (!knownIds.has(partnerId) || visited.has(partnerId)) return;
        visited.add(partnerId);
        queue.push(partnerId);
      });
    }

    const exact = component.filter(id => Number.isFinite(byId[id]?.nac) && !byId[id].nacAprox);
    const dated = exact.length >= 2 ? exact : component.filter(id => Number.isFinite(byId[id]?.nac));
    const componentOrigin = mediana(dated.map(id => byId[id].nac - gen[id] * generationSpan));
    if (!Number.isFinite(componentOrigin)) return;
    const shift = Math.round((componentOrigin - originYear) / generationSpan);
    component.forEach(id => { gen[id] += shift; });
  });

  // Las parejas y la filiación siguen siendo restricciones duras.
  hitGuard = relaxConstraints() || hitGuard;

  // La primera cohorte visible ocupa la fila 0: sin filas vacías encima ni
  // generaciones negativas cuando la cronología adelanta un componente.
  const minGeneration = Math.min(...Object.values(gen));
  if (Number.isFinite(minGeneration) && minGeneration !== 0) {
    Object.keys(gen).forEach((id) => {
      gen[id] -= minGeneration;
    });
  }

  if (hitGuard) {
    console.warn("[Árbol] El cálculo de generaciones alcanzó el límite de seguridad; revisa posibles ciclos de filiación.");
  }
  return gen;
}

export function orderPartnerComponent(ids, adjacency, inputIndex) {
  if (ids.length <= 1) return ids.slice();

  const componentSet = new Set(ids);
  const edges = [];
  const degrees = Object.fromEntries(ids.map((id) => [id, 0]));
  ids.forEach((id) => {
    (adjacency[id] || []).forEach((otherId) => {
      if (!componentSet.has(otherId) || inputIndex[id] >= inputIndex[otherId]) return;
      edges.push([id, otherId]);
      degrees[id] += 1;
      degrees[otherId] += 1;
    });
  });

  const scoreOrder = (order) => {
    const pos = Object.fromEntries(order.map((id, index) => [id, index]));
    const center = (order.length - 1) / 2;
    let score = 0;

    edges.forEach(([a, b]) => {
      const distance = Math.abs(pos[a] - pos[b]);
      score += ((distance - 1) ** 2) * 1000 + distance * 12;
    });
    order.forEach((id) => {
      score += degrees[id] * Math.abs(pos[id] - center) * 4;
    });
    return score;
  };

  // En la base actual el componente mayor tiene seis personas. Probar todas
  // las permutaciones nos permite colocar el núcleo de cada unión en el centro
  // y reducir al mínimo la distancia entre parejas sin heurísticas frágiles.
  if (ids.length <= 7) {
    let best = null;
    let bestScore = Infinity;
    let bestTie = "";
    const used = new Set();
    const order = [];

    const visit = () => {
      if (order.length === ids.length) {
        const score = scoreOrder(order);
        const tie = order.map((id) => String(inputIndex[id]).padStart(5, "0")).join("|");
        if (score < bestScore || (score === bestScore && (!best || tie < bestTie))) {
          best = order.slice();
          bestScore = score;
          bestTie = tie;
        }
        return;
      }
      ids
        .slice()
        .sort((a, b) => (degrees[b] - degrees[a]) || (inputIndex[a] - inputIndex[b]))
        .forEach((id) => {
          if (used.has(id)) return;
          used.add(id);
          order.push(id);
          visit();
          order.pop();
          used.delete(id);
        });
    };
    visit();
    return best || ids.slice();
  }

  // Respaldo para futuras bases con componentes de pareja mucho mayores.
  const pending = new Set(ids);
  const start = ids.slice().sort((a, b) => (degrees[b] - degrees[a]) || (inputIndex[a] - inputIndex[b]))[0];
  const ordered = [start];
  pending.delete(start);
  while (pending.size) {
    const candidate = [...pending].sort((a, b) => {
      const aLinks = (adjacency[a] || []).filter((id) => ordered.includes(id)).length;
      const bLinks = (adjacency[b] || []).filter((id) => ordered.includes(id)).length;
      return bLinks - aLinks || degrees[b] - degrees[a] || inputIndex[a] - inputIndex[b];
    })[0];
    const leftCost = scoreOrder([candidate, ...ordered]);
    const rightCost = scoreOrder([...ordered, candidate]);
    if (leftCost < rightCost) ordered.unshift(candidate);
    else ordered.push(candidate);
    pending.delete(candidate);
  }
  return ordered;
}


// Cuando los filtros ocultan a una persona central, una unidad de pareja puede
// quedar partida en varios grupos. Los separamos para que dos ex-cónyuges que
// ya no tienen una persona visible en común no aparezcan pegados entre sí.
export function splitPartnerComponents(ids, byId) {
  if (ids.length <= 1) return ids.length ? [ids.slice()] : [];
  const idSet = new Set(ids);
  const rank = Object.fromEntries(ids.map((id, index) => [id, index]));

  // La relación de pareja se trata como un vínculo simétrico aunque solo una
  // de las dos fichas declare conyuge/amantes. Esto evita que una pareja real
  // se separe al aplicar filtros (p. ej. Caterina Sforza y Popolano).
  const adjacency = Object.fromEntries(ids.map((id) => [id, new Set()]));
  ids.forEach((id) => {
    listaParejas(byId[id]).forEach((partnerId) => {
      if (!idSet.has(partnerId)) return;
      adjacency[id].add(partnerId);
      adjacency[partnerId].add(id);
    });
  });

  const seen = new Set();
  const components = [];
  ids.forEach((startId) => {
    if (seen.has(startId)) return;
    const queue = [startId];
    const component = [];
    seen.add(startId);
    while (queue.length) {
      const current = queue.shift();
      component.push(current);
      adjacency[current].forEach((partnerId) => {
        if (seen.has(partnerId)) return;
        seen.add(partnerId);
        queue.push(partnerId);
      });
    }
    component.sort((a, b) => rank[a] - rank[b]);
    components.push(component);
  });
  return components;
}

export function orderPathIds(ids, adjacency, rank) {
  if (ids.length <= 1) return ids.slice();
  const idSet = new Set(ids);
  const degree = (id) => (adjacency[id] || []).filter((otherId) => idSet.has(otherId)).length;
  const endpoints = ids.filter((id) => degree(id) <= 1);
  const start = (endpoints.length ? endpoints : ids)
    .slice()
    .sort((a, b) => rank[a] - rank[b])[0];
  const ordered = [];
  const seen = new Set();
  let current = start;

  while (current && !seen.has(current)) {
    ordered.push(current);
    seen.add(current);
    const next = (adjacency[current] || [])
      .filter((otherId) => idSet.has(otherId) && !seen.has(otherId))
      .sort((a, b) => rank[a] - rank[b])[0];
    current = next;
  }

  ids
    .filter((id) => !seen.has(id))
    .sort((a, b) => rank[a] - rank[b])
    .forEach((id) => ordered.push(id));
  return ordered;
}

// Construye la geometría interna de una unidad de pareja sin dibujar líneas
// entre sus integrantes. Las cadenas de matrimonios sucesivos se mantienen
// como una sucesión de cajas normales en contacto. Cuando una persona reúne
// tres o más parejas, las parejas laterales vuelven al formato compacto de
// cajas pequeñas apiladas alrededor de la caja principal.
export function createPartnerUnitBlueprint(ids, byId) {
  const rank = Object.fromEntries(ids.map((id, index) => [id, index]));
  const idSet = new Set(ids);
  const adjacency = Object.fromEntries(ids.map((id) => [id, []]));

  ids.forEach((id) => {
    listaParejas(byId[id]).forEach((partnerId) => {
      if (!idSet.has(partnerId)) return;
      if (!adjacency[id].includes(partnerId)) adjacency[id].push(partnerId);
      if (!adjacency[partnerId].includes(id)) adjacency[partnerId].push(id);
    });
  });

  const degree = Object.fromEntries(ids.map((id) => [id, adjacency[id].length]));
  const maxDegree = Math.max(0, ...Object.values(degree));
  const addContact = (contacts, a, b, points) => {
    if (!a || !b || !(adjacency[a] || []).includes(b)) return;
    contacts[clavePareja(a, b)] = {
      parentIds: [a, b],
      points,
    };
  };

  const fullSequence = (order) => {
    const boxes = order.map((id, index) => ({
      id,
      x: index * TREE_BOX_W,
      y: 0,
      w: TREE_BOX_W,
      h: TREE_BOX_H,
      mini: false,
    }));
    const contacts = {};
    for (let index = 0; index < order.length - 1; index += 1) {
      const a = order[index];
      const b = order[index + 1];
      addContact(contacts, a, b, [[(index + 1) * TREE_BOX_W, TREE_BOX_H]]);
    }
    return {
      ids: order.slice(),
      boxes,
      contacts,
      width: Math.max(TREE_BOX_W, order.length * TREE_BOX_W),
      height: TREE_BOX_H,
    };
  };

  if (ids.length <= 1) return fullSequence(ids);

  // Una pareja simple o una verdadera cadena de matrimonios sucesivos puede
  // representarse íntegramente como una fila de cajas normales en contacto.
  if (maxDegree <= 2) {
    return fullSequence(orderPathIds(ids, adjacency, rank));
  }

  const coreIds = ids.filter((id) => degree[id] > 1);
  const coreSet = new Set(coreIds);
  const coreAdjacency = Object.fromEntries(coreIds.map((id) => [
    id,
    adjacency[id].filter((otherId) => coreSet.has(otherId)),
  ]));
  const coreOrder = orderPathIds(coreIds, coreAdjacency, rank);

  // Si en el futuro aparece una estructura de parejas mucho más compleja que
  // un eje central con parejas laterales, priorizamos no perder a nadie y la
  // mostramos como secuencia completa.
  const coreEdges = coreOrder.slice(0, -1).every((id, index) =>
    (coreAdjacency[id] || []).includes(coreOrder[index + 1])
  );
  if (!coreOrder.length || !coreEdges) {
    return fullSequence(orderPartnerComponent(ids, adjacency, rank));
  }

  const leavesFor = (coreId) => (adjacency[coreId] || [])
    .filter((otherId) => !coreSet.has(otherId))
    .sort((a, b) => rank[a] - rank[b]);

  let leftMiniIds = [];
  let rightMiniIds = [];
  const topLeavesByCore = {};
  let leftSpineLeaf = null;
  let rightSpineLeaf = null;

  if (coreOrder.length === 1) {
    const hub = coreOrder[0];
    const leaves = leavesFor(hub);
    const hubIndex = rank[hub];
    const before = leaves.filter((id) => rank[id] < hubIndex);
    const after = leaves.filter((id) => rank[id] > hubIndex);
    if (before.length && after.length) {
      leftMiniIds = before;
      rightMiniIds = after;
    } else {
      const split = Math.ceil(leaves.length / 2);
      leftMiniIds = leaves.slice(0, split);
      rightMiniIds = leaves.slice(split);
    }
  } else {
    const firstCore = coreOrder[0];
    const lastCore = coreOrder[coreOrder.length - 1];
    const firstLeaves = leavesFor(firstCore);
    const lastLeaves = leavesFor(lastCore);

    // Un único matrimonio anterior/posterior prolonga el eje como en la
    // referencia de matrimonios sucesivos. Dos o más parejas permanecen en
    // una columna compacta al lado de la persona correspondiente.
    if (firstLeaves.length === 1) leftSpineLeaf = firstLeaves[0];
    else leftMiniIds = firstLeaves;
    if (lastLeaves.length === 1) rightSpineLeaf = lastLeaves[0];
    else rightMiniIds = lastLeaves;

    coreOrder.slice(1, -1).forEach((coreId) => {
      const leaves = leavesFor(coreId);
      if (leaves.length) topLeavesByCore[coreId] = leaves;
    });
  }

  const fullOrder = [
    ...(leftSpineLeaf ? [leftSpineLeaf] : []),
    ...coreOrder,
    ...(rightSpineLeaf ? [rightSpineLeaf] : []),
  ];
  const topLeafCount = Object.values(topLeavesByCore).reduce((sum, leaves) => sum + leaves.length, 0);
  const topHeight = topLeafCount ? TREE_MINI_MIN_H : 0;
  const miniHeightFor = (count) => {
    if (!count) return 0;
    if (count === 1) return Math.floor(TREE_BOX_H / 2);
    return Math.max(TREE_MINI_MIN_H, Math.floor(TREE_BOX_H / count));
  };
  const leftMiniH = miniHeightFor(leftMiniIds.length);
  const rightMiniH = miniHeightFor(rightMiniIds.length);
  const leftStackH = leftMiniH * leftMiniIds.length;
  const rightStackH = rightMiniH * rightMiniIds.length;
  const contentHeight = Math.max(TREE_BOX_H, leftStackH, rightStackH);
  const coreY = topHeight + (contentHeight - TREE_BOX_H) / 2;
  const unitHeight = topHeight + contentHeight;
  const hasLeftColumn = leftMiniIds.length > 0;
  const hasRightColumn = rightMiniIds.length > 0;
  const fullStartX = hasLeftColumn ? TREE_BOX_W : 0;
  const rightColumnX = fullStartX + fullOrder.length * TREE_BOX_W;
  const unitWidth = rightColumnX + (hasRightColumn ? TREE_BOX_W : 0);
  const boxes = [];
  const contacts = {};
  const fullBoxById = {};

  fullOrder.forEach((id, index) => {
    const box = {
      id,
      x: fullStartX + index * TREE_BOX_W,
      y: coreY,
      w: TREE_BOX_W,
      h: TREE_BOX_H,
      mini: false,
    };
    boxes.push(box);
    fullBoxById[id] = box;
  });

  for (let index = 0; index < fullOrder.length - 1; index += 1) {
    const a = fullOrder[index];
    const b = fullOrder[index + 1];
    addContact(
      contacts,
      a,
      b,
      [[fullStartX + (index + 1) * TREE_BOX_W, coreY + TREE_BOX_H]]
    );
  }

  if (leftMiniIds.length) {
    const hubId = coreOrder[0];
    const hubBox = fullBoxById[hubId];
    const stackY = topHeight + (contentHeight - leftStackH) / 2;
    leftMiniIds.forEach((id, index) => {
      const y = stackY + index * leftMiniH;
      const box = { id, x: 0, y, w: TREE_BOX_W, h: leftMiniH, mini: true, side: "left", hubId };
      boxes.push(box);
      const contactY = y + leftMiniH;
      const exitX = -TREE_PARTNER_EXIT_BASE - index * TREE_PARTNER_EXIT_STEP;
      addContact(contacts, id, hubId, [[hubBox.x, contactY], [exitX, contactY]]);
    });
  }

  if (rightMiniIds.length) {
    const hubId = coreOrder[coreOrder.length - 1];
    const hubBox = fullBoxById[hubId];
    const stackY = topHeight + (contentHeight - rightStackH) / 2;
    rightMiniIds.forEach((id, index) => {
      const y = stackY + index * rightMiniH;
      const box = { id, x: rightColumnX, y, w: TREE_BOX_W, h: rightMiniH, mini: true, side: "right", hubId };
      boxes.push(box);
      const contactY = y + rightMiniH;
      const exitX = unitWidth + TREE_PARTNER_EXIT_BASE + index * TREE_PARTNER_EXIT_STEP;
      addContact(contacts, hubId, id, [[hubBox.x + hubBox.w, contactY], [exitX, contactY]]);
    });
  }

  let topLeftExit = 0;
  let topRightExit = 0;
  Object.entries(topLeavesByCore).forEach(([hubId, leaves]) => {
    const hubBox = fullBoxById[hubId];
    const miniW = TREE_BOX_W / leaves.length;
    leaves.forEach((id, index) => {
      const x = hubBox.x + index * miniW;
      const y = coreY - TREE_MINI_MIN_H;
      boxes.push({ id, x, y, w: miniW, h: TREE_MINI_MIN_H, mini: true, side: "top", hubId });
      const contactX = x + miniW / 2;
      const goLeft = contactX <= hubBox.x + hubBox.w / 2;
      const boundaryX = goLeft ? hubBox.x : hubBox.x + hubBox.w;
      const exitIndex = goLeft ? topLeftExit++ : topRightExit++;
      const exitX = goLeft
        ? -TREE_PARTNER_EXIT_BASE - exitIndex * TREE_PARTNER_EXIT_STEP
        : unitWidth + TREE_PARTNER_EXIT_BASE + exitIndex * TREE_PARTNER_EXIT_STEP;
      addContact(contacts, hubId, id, [[contactX, coreY], [boundaryX, coreY], [exitX, coreY]]);
    });
  });

  if (boxes.length !== ids.length) {
    return fullSequence(orderPartnerComponent(ids, adjacency, rank));
  }

  return {
    ids: ids.slice(),
    boxes,
    contacts,
    width: Math.max(TREE_BOX_W, unitWidth),
    height: Math.max(TREE_BOX_H, unitHeight),
  };
}

export function buildRows(people, gen, options = {}) {
  const maxGen = Math.max(0, ...Object.values(gen));
  const rows = Array.from({ length: maxGen + 1 }, () => []);
  const inputIndex = Object.fromEntries(people.map((persona, index) => [persona.id, index]));
  const knownIds = new Set(people.map((persona) => persona.id));
  const partnerAdj = Object.fromEntries(people.map((persona) => [persona.id, []]));

  people.forEach((persona) => {
    listaParejas(persona).forEach((partnerId) => {
      if (!knownIds.has(partnerId) || gen[partnerId] !== gen[persona.id]) return;
      if (!partnerAdj[persona.id].includes(partnerId)) partnerAdj[persona.id].push(partnerId);
      if (!partnerAdj[partnerId].includes(persona.id)) partnerAdj[partnerId].push(persona.id);
    });
  });

  const used = new Set();
  people.forEach((persona) => {
    if (used.has(persona.id)) return;
    const component = [];
    const queue = [persona.id];
    used.add(persona.id);
    while (queue.length) {
      const current = queue.shift();
      component.push(current);
      (partnerAdj[current] || []).forEach((partnerId) => {
        if (!used.has(partnerId)) {
          used.add(partnerId);
          queue.push(partnerId);
        }
      });
    }
    rows[gen[persona.id]].push(orderPartnerComponent(component, partnerAdj, inputIndex));
  });

  const childrenOf = {};
  people.forEach((persona) => {
    [persona.padre, persona.madre].filter((id) => knownIds.has(id)).forEach((parentId) => {
      (childrenOf[parentId] ||= []).push(persona.id);
    });
  });

  // 6.3.2: una pareja en filas distintas también atrae a sus dos miembros.
  const crossPartnersOf = (id) => listaParejas(BY_ID[id])
    .filter((partnerId) => knownIds.has(partnerId) && gen[partnerId] !== gen[id]);

  const normalizedOrder = (rowsState) => rowsState.map((row) => {
    const order = new Map();
    const total = row.reduce((sum, unit) => sum + unit.length, 0) + Math.max(0, row.length - 1) * 0.58;
    let cursor = 0;
    row.forEach((unit) => {
      const center = total > 0 ? (cursor + unit.length / 2) / total : 0.5;
      unit.forEach((id) => order.set(id, center));
      cursor += unit.length + 0.58;
    });
    return order;
  });

  // 6.3.3: con columnas por dinastía, cada fila se ordena primero por la
  // columna de la casa y, dentro de ella, por la posición de la familia.
  const columnOf = options.columnOf || null;
  const unitColumn = (unit) => {
    if (!columnOf) return 0;
    const value = columnOf.get(unit[0]);
    return Number.isFinite(value) ? value : 1e6;
  };
  const sortRow = (row, refFn) => row
    .map((unit, originalIndex) => {
      const refs = unit.flatMap((id) => refFn(id)).filter(Number.isFinite);
      const local = refs.length ? mediana(refs) : columnOf ? originalIndex / Math.max(1, row.length) : originalIndex;
      return {
        unit,
        originalIndex,
        key: columnOf ? unitColumn(unit) * 4 + local : local,
      };
    })
    .sort((a, b) => a.key - b.key || a.originalIndex - b.originalIndex)
    .map(({ unit }) => unit);

  const scoreRows = (rowsState) => {
    const order = normalizedOrder(rowsState);
    const edgesByLayer = {};
    let distanceScore = 0;
    const siblingGroups = {};

    people.forEach((child) => {
      const childOrder = order[gen[child.id]]?.get(child.id);
      if (!Number.isFinite(childOrder)) return;
      const familyKey = [child.padre, child.madre].filter((id) => knownIds.has(id)).sort().join("|") || child.id;
      (siblingGroups[`${familyKey}@${gen[child.id]}`] ||= []).push(childOrder);

      [child.padre, child.madre].forEach((parentId) => {
        if (!knownIds.has(parentId)) return;
        const parentOrder = order[gen[parentId]]?.get(parentId);
        if (!Number.isFinite(parentOrder)) return;
        const layerKey = `${gen[parentId]}>${gen[child.id]}`;
        (edgesByLayer[layerKey] ||= []).push({
          source: parentOrder,
          target: childOrder,
          familyKey,
        });
        distanceScore += Math.abs(parentOrder - childOrder);
      });
    });

    const crossings=Object.values(edgesByLayer).reduce((total,edges)=>total+countFamilyCrossings(edges),0);

    let siblingSpread = 0;
    Object.values(siblingGroups).forEach((values) => {
      if (values.length > 1) siblingSpread += Math.max(...values) - Math.min(...values);
    });

    return crossings * 100000 + siblingSpread * 700 + distanceScore * 100;
  };

  let current = rows.map((row) => row.map((unit) => unit.slice()));
  let best = current.map((row) => row.map((unit) => unit.slice()));
  let bestScore = scoreRows(best);

  for (let pass = 0; pass < 12; pass += 1) {
    let order = normalizedOrder(current);
    if (pass % 2 === 0) {
      for (let rowIndex = 1; rowIndex <= maxGen; rowIndex += 1) {
        current[rowIndex] = sortRow(current[rowIndex], (id) => {
          const persona = BY_ID[id];
          if (!persona) return [];
          return [persona.padre, persona.madre, ...(options.crossPartners ? crossPartnersOf(id) : [])]
            .filter((otherId) => knownIds.has(otherId) && gen[otherId] < rowIndex)
            .map((otherId) => order[gen[otherId]]?.get(otherId))
            .filter(Number.isFinite);
        });
        order = normalizedOrder(current);
      }
    } else {
      for (let rowIndex = maxGen - 1; rowIndex >= 0; rowIndex -= 1) {
        current[rowIndex] = sortRow(current[rowIndex], (id) =>
          [...(childrenOf[id] || []), ...(options.crossPartners ? crossPartnersOf(id).filter((otherId) => gen[otherId] > rowIndex) : [])]
            .map((childId) => order[gen[childId]]?.get(childId))
            .filter(Number.isFinite)
        );
        order = normalizedOrder(current);
      }
    }

    const score = scoreRows(current);
    if (score < bestScore) {
      bestScore = score;
      best = current.map((row) => row.map((unit) => unit.slice()));
    }
  }

  // Última pasada local: un intercambio adyacente solo se conserva si
  // reduce cruces, distancia entre generaciones o dispersión de hermanos.
  current = best.map((row) => row.map((unit) => unit.slice()));
  let currentScore=scoreRows(current);
  // Cada intercambio vuelve a puntuar todo el árbol: en una selección grande
  // del Atlas (6.3.2) esta pasada se omite para que responda al momento.
  const swapRounds = people.length > (options.swapLimit ?? Infinity) ? 0 : 2;
  for (let round = 0; round < swapRounds; round += 1) {
    for (let rowIndex = 0; rowIndex < current.length; rowIndex += 1) {
      for (let index = 0; index < current[rowIndex].length - 1; index += 1) {
        if (columnOf && unitColumn(current[rowIndex][index]) !== unitColumn(current[rowIndex][index + 1])) continue;
        const before = currentScore;
        [current[rowIndex][index], current[rowIndex][index + 1]] = [current[rowIndex][index + 1], current[rowIndex][index]];
        const after = scoreRows(current);
        if (after < before) {
          currentScore=after;
          if (after < bestScore) {
            bestScore = after;
            best = current.map((row) => row.map((unit) => unit.slice()));
          }
        } else {
          [current[rowIndex][index], current[rowIndex][index + 1]] = [current[rowIndex][index + 1], current[rowIndex][index]];
        }
      }
    }
  }

  // 6.3.2: quien no tiene parientes visibles va al final de su fila, por
  // fecha, en lugar de quedar entre familias ajenas.
  // The initial order may score best: the columns are imposed in any case.
  if (columnOf) best = best.map((row) => row.map((unit, index) => ({unit, index}))
    .sort((a, b) => unitColumn(a.unit) - unitColumn(b.unit) || a.index - b.index).map(({unit}) => unit));

  if (options.isolatedLast) {
    const related = (id) => [BY_ID[id]?.padre, BY_ID[id]?.madre, ...(childrenOf[id] || []), ...crossPartnersOf(id)]
      .some((otherId) => knownIds.has(otherId));
    const year = (unit) => mediana(unit.map((id) => BY_ID[id]?.nac).filter(Number.isFinite)) ?? Infinity;
    best = best.map((row) => {
      const isolated = row.filter((unit) => !unit.some(related));
      if (!isolated.length) return row;
      if (columnOf) {
        // Al final de su columna, por fecha.
        const indexed = row.map((unit, index) => ({unit, index, isolated: !unit.some(related)}));
        return indexed.sort((a, b) => unitColumn(a.unit) - unitColumn(b.unit) || a.isolated - b.isolated
          || (a.isolated ? year(a.unit) - year(b.unit) : a.index - b.index)).map(({unit}) => unit);
      }
      return [...row.filter((unit) => unit.some(related)), ...isolated.slice().sort((a, b) => year(a) - year(b))];
    });
  }

  return best;
}

export function pavaNonDecreasing(targets, weights) {
  const blocks = targets.map((value, index) => ({
    start: index,
    end: index,
    weight: weights[index],
    value,
  }));

  for (let index = 0; index < blocks.length - 1;) {
    if (blocks[index].value <= blocks[index + 1].value) {
      index += 1;
      continue;
    }
    const left = blocks[index];
    const right = blocks[index + 1];
    const weight = left.weight + right.weight;
    blocks.splice(index, 2, {
      start: left.start,
      end: right.end,
      weight,
      value: (left.value * left.weight + right.value * right.weight) / weight,
    });
    if (index > 0) index -= 1;
  }

  const result = Array(targets.length);
  blocks.forEach((block) => {
    for (let index = block.start; index <= block.end; index += 1) result[index] = block.value;
  });
  return result;
}

// 6.3.2: el espacio entre dos unidades depende de su parentesco. Hermanos
// (mismos padres) quedan más juntos; familias sin relación, más separadas.
export const TREE_SIBLING_GAP = 44;
export const TREE_FAMILY_GAP = 128;
const parentKeyOf = (persona) => [persona?.padre, persona?.madre].filter(Boolean).sort().join("|");
export function unitGap(left, right, byId) {
  if (!left || !right) return TREE_FAMILY_GAP;
  const keys = new Set(left.ids.map((id) => parentKeyOf(byId[id])).filter(Boolean));
  return right.ids.some((id) => keys.has(parentKeyOf(byId[id]))) ? TREE_SIBLING_GAP : TREE_FAMILY_GAP;
}

// 6.3.2: un grupo grande de hermanos sin pareja ni hijos visibles se reparte
// en dos líneas al tresbolillo. Cada caja de la segunda línea queda bajo el
// hueco entre dos de la primera, por donde baja su conector.
export const TREE_FAN_MIN = 8;
const TREE_FAN_LINE_GAP = 34;
export function createFanBlueprint(ids) {
  const step = TREE_BOX_W + TREE_SIBLING_GAP;
  const firstLine = Math.ceil(ids.length / 2);
  const boxes = ids.map((id, index) => {
    const second = index >= firstLine;
    const column = second ? index - firstLine : index;
    return {
      id,
      x: column * step + (second ? step / 2 : 0),
      y: second ? TREE_BOX_H + TREE_FAN_LINE_GAP : 0,
      w: TREE_BOX_W,
      h: TREE_BOX_H,
      mini: false,
    };
  });
  return {
    ids: ids.slice(),
    boxes,
    contacts: {},
    fan: true,
    width: Math.max(...boxes.map((box) => box.x + box.w)),
    height: TREE_BOX_H * 2 + TREE_FAN_LINE_GAP,
  };
}

function groupFans(row, byId, childrenById, visible) {
  const leafKey = (unit) => {
    if (unit.length !== 1 || PAPAL_RANK.has(unit[0])) return null;
    const persona = byId[unit[0]];
    if (!persona || (childrenById[unit[0]] || []).some((id) => visible.has(id))) return null;
    const parents = [persona.padre, persona.madre].filter((id) => visible.has(id));
    return parents.length ? parents.sort().join("|") : null;
  };
  const groups = new Map();
  row.forEach((unit) => {
    const key = leafKey(unit);
    if (key) groups.set(key, [...(groups.get(key) || []), unit[0]]);
  });
  const fans = new Map([...groups].filter(([, ids]) => ids.length >= TREE_FAN_MIN));
  if (!fans.size) return row.map((ids) => ({ids}));
  const placed = new Set();
  return row.flatMap((unit) => {
    const key = leafKey(unit);
    if (!fans.has(key)) return [{ids: unit}];
    if (placed.has(key)) return [];
    placed.add(key);
    return [{ids: fans.get(key), fan: true}];
  });
}

// 6.3.3: entre dos casas (columnas) queda un pasillo más ancho.
export const TREE_COLUMN_GAP = 260;
const COLUMN_PULL = 0.8;

export function computeTreeLayout(rows, byId, childrenById, options = {}) {
  const visible = new Set(rows.flat(2));
  const columnOf = options.columnOf || null;
  const columnOfUnit = (unit) => {
    const value = columnOf?.get(unit.ids[0]);
    return Number.isFinite(value) ? value : null;
  };
  const rowUnits = rows.map((row, rowIndex) => {
    const blueprints = stackPapalBlueprints(groupFans(row, byId, childrenById, visible)
      .map(({ids, fan}) => fan ? createFanBlueprint(ids) : createPartnerUnitBlueprint(ids, byId)), TREE_ROW_GAP / 2, {compact: options.papalCompact !== false});
    const gaps = blueprints.map((unit, index) => !index ? 0
      : columnOf && columnOfUnit(blueprints[index - 1]) !== columnOfUnit(unit) ? TREE_COLUMN_GAP
      : unitGap(blueprints[index - 1], unit, byId));
    const totalWidth = blueprints.reduce((sum, unit, index) => sum + unit.width + gaps[index], 0);
    let cursor = -totalWidth / 2;
    return blueprints.map((blueprint, unitIndex) => {
      cursor += gaps[unitIndex];
      const unit = {
        ...blueprint,
        key: `${rowIndex}-${unitIndex}-${blueprint.ids.join("-")}`,
        row: rowIndex,
        x: cursor,
        gapBefore: gaps[unitIndex],
      };
      cursor += unit.width;
      return unit;
    });
  });

  const rebuildUnitByPerson = () => {
    const map = {};
    rowUnits.forEach((row) => row.forEach((unit) => unit.ids.forEach((id) => { map[id] = unit; })));
    return map;
  };

  // Centro de cada columna en todo el árbol, para que una casa forme una franja.
  let columnCenters = new Map();
  const updateColumnCenters = () => {
    if (!columnOf) return;
    const sums = new Map();
    rowUnits.forEach((row) => row.forEach((unit) => {
      const column = columnOfUnit(unit);
      if (column === null) return;
      const [sum, weight] = sums.get(column) || [0, 0];
      sums.set(column, [sum + (unit.x + unit.width / 2) * unit.ids.length, weight + unit.ids.length]);
    }));
    columnCenters = new Map([...sums].map(([column, [sum, weight]]) => [column, sum / weight]));
  };

  const repositionRow = (rowIndex, direction, inertia = 0.18) => {
    const row = rowUnits[rowIndex];
    if (!row.length) return;
    const unitByPerson = rebuildUnitByPerson();
    const offsets = [];
    let offset = 0;
    row.forEach((unit, index) => {
      offset += unit.gapBefore;
      offsets[index] = offset;
      offset += unit.width;
    });

    const targets = [];
    const weights = [];
    row.forEach((unit, index) => {
      const references = [];
      unit.ids.forEach((id) => {
        const persona = byId[id];
        if (!persona) return;
        const linkedIds = direction === "down"
          ? [persona.padre, persona.madre]
          : (childrenById[id] || []);
        linkedIds.forEach((linkedId) => {
          const linkedUnit = unitByPerson[linkedId];
          if (linkedUnit) references.push(linkedUnit.x + linkedUnit.width / 2);
        });
      });

      const currentCenter = unit.x + unit.width / 2;
      let targetCenter = references.length
        ? currentCenter * inertia + mediana(references) * (1 - inertia)
        : currentCenter;
      const columnCenter = columnCenters.get(columnOfUnit(unit));
      if (Number.isFinite(columnCenter)) {
        const pull = references.length ? COLUMN_PULL : 0.7;
        targetCenter = targetCenter * (1 - pull) + columnCenter * pull;
      }
      targets[index] = targetCenter - unit.width / 2 - offsets[index];
      weights[index] = references.length ? Math.min(6, references.length + 1) : 0.35;
    });

    const fitted = pavaNonDecreasing(targets, weights);
    row.forEach((unit, index) => {
      unit.x = fitted[index] + offsets[index];
    });
  };

  for (let pass = 0; pass < 10; pass += 1) {
    updateColumnCenters();
    for (let rowIndex = 1; rowIndex < rowUnits.length; rowIndex += 1) repositionRow(rowIndex, "down");
    for (let rowIndex = rowUnits.length - 2; rowIndex >= 0; rowIndex -= 1) repositionRow(rowIndex, "up");
  }
  // 6.3.2: una última bajada sin inercia deja cada grupo de hermanos centrado
  // bajo sus padres y apila las cadenas de hijo único.
  for (let rowIndex = 1; rowIndex < rowUnits.length; rowIndex += 1) repositionRow(rowIndex, "down", 0);

  const allUnits = rowUnits.flat();
  const papalUnits = allUnits.filter(u => Number.isFinite(u.papalAnchor));
  if (papalUnits.length) {
    const others = allUnits.filter(u => !Number.isFinite(u.papalAnchor));
    const laneLeft = Math.max(0, ...others.map(u => u.x + u.width)) + TREE_COLUMN_GAP;
    const anchor = laneLeft + Math.max(...papalUnits.map(u => u.papalAnchor));
    papalUnits.forEach(u => { u.x = anchor - u.papalAnchor; });
  }
  const minX = allUnits.length ? Math.min(...allUnits.map((unit) => unit.x)) : 0;
  const shiftX = TREE_PAD_X - minX;
  allUnits.forEach((unit) => { unit.x += shiftX; });

  // A filtered selection retains the original generation indexes for routing,
  // but generations without visible people must not consume canvas space.
  const rowHeights = rowUnits.map((row) => row.length ? Math.max(TREE_BOX_H, ...row.map((unit) => unit.height)) : 0);
  const rowTops = [];
  let nextRowTop = TREE_PAD_TOP;
  rowHeights.forEach((height, rowIndex) => {
    if (!height) return;
    rowTops[rowIndex] = nextRowTop;
    nextRowTop += height + TREE_ROW_GAP;
  });

  const positions = {};
  const pairContacts = {};
  allUnits.forEach((unit) => {
    const rowHeight = rowHeights[unit.row] || TREE_BOX_H;
    unit.y = rowTops[unit.row] + (rowHeight - unit.height) / 2;
    unit.boxes.forEach((box) => {
      positions[box.id] = {
        x: unit.x + box.x,
        y: unit.y + box.y,
        w: box.w,
        h: box.h,
        row: unit.row,
        unitKey: unit.key,
        mini: box.mini,
        papalCompact: box.papalCompact,
        side: box.side,
        hubId: box.hubId,
      };
    });
    Object.entries(unit.contacts || {}).forEach(([pairKey, contact]) => {
      pairContacts[pairKey] = {
        ...contact,
        unitKey: unit.key,
        points: contact.points.map(([x, y]) => [unit.x + x, unit.y + y]),
      };
    });
  });

  const maxX = allUnits.length ? Math.max(...allUnits.map((unit) => unit.x + unit.width)) : 0;
  const width = Math.max(1200, maxX + TREE_PAD_X);
  const height = Math.max(
    700,
    (allUnits.length ? Math.max(...allUnits.map((unit) => unit.y + unit.height)) : TREE_PAD_TOP)
      + TREE_PAD_BOTTOM
  );

  // Empty logical rows lie halfway through the real inter-generation gap.
  // Connectors still address their original parent/child row indexes: the
  // parent's exit lane uses the upper half and the child's entry the lower.
  const nextVisibleTops = [];
  let nextVisibleTop = nextRowTop - TREE_ROW_GAP;
  for (let rowIndex = rows.length - 1; rowIndex >= 0; rowIndex -= 1) {
    if (rowHeights[rowIndex]) nextVisibleTop = rowTops[rowIndex];
    nextVisibleTops[rowIndex] = nextVisibleTop;
  }
  let previousBottom = TREE_PAD_TOP;
  const rowBands = rows.map((_, rowIndex) => {
    if (rowHeights[rowIndex]) {
      const top = rowTops[rowIndex];
      previousBottom = top + rowHeights[rowIndex];
      return [top, previousBottom];
    }
    const middle = previousBottom + Math.max(0, nextVisibleTops[rowIndex] - previousBottom) / 2;
    return [middle, middle];
  });

  return {
    positions,
    pairContacts,
    units: allUnits,
    rowUnits,
    rowBands,
    rowHeights,
    width,
    height,
  };
}

function computeColumnCandidates(rowsData, positions, canvasWidth, rowStart, rowEnd) {
  const occupied = [];
  rowsData.forEach((row, rowIndex) => {
    if (rowIndex < rowStart || rowIndex > rowEnd) return;
    row.flat().forEach((id) => {
      const pos = positions[id];
      if (pos) occupied.push([pos.x - 8, pos.x + pos.w + 8]);
    });
  });

  const merged = mergeIntervals(occupied, 2);
  const gaps = [];
  let cursor = 8;
  merged.forEach(([start, end]) => {
    if (start > cursor) gaps.push([cursor, start]);
    cursor = Math.max(cursor, end);
  });
  if (cursor < canvasWidth - 8) gaps.push([cursor, canvasWidth - 8]);
  if (!gaps.length) gaps.push([8, canvasWidth - 8]);

  const candidates = [];
  gaps.forEach(([start, end]) => {
    const low = start + 8;
    const high = end - 8;
    if (high < low) {
      candidates.push((start + end) / 2);
      return;
    }
    const count = Math.max(1, Math.floor((high - low) / TREE_COLUMN_STEP) + 1);
    const usedWidth = (count - 1) * TREE_COLUMN_STEP;
    const first = (low + high - usedWidth) / 2;
    for (let index = 0; index < count; index += 1) candidates.push(first + index * TREE_COLUMN_STEP);
  });
  return [...new Set(candidates.map((value) => Math.round(value * 10) / 10))];
}

function claimColumn(candidates, targetX, claims, yStart, yEnd, familyKey) {
  const lo = Math.min(yStart, yEnd);
  const hi = Math.max(yStart, yEnd);

  // Una columna visual pertenece a UNA sola familia. La única excepción son
  // los grupos del mismo familyKey: hermanos completos que han quedado en
  // generaciones distintas y, por tanto, deben prolongar el mismo tronco.
  // Aunque dos familias no se solapen verticalmente, reutilizar exactamente la
  // misma X hace que parezcan una línea continua y visualmente las "emparenta".
  const conflictsFor = (x) => {
    let conflicts = 0;
    claims.forEach((claim) => {
      if (claim.familyKey === familyKey) return;
      const sameVisualColumn = Math.abs(x - claim.x) < TREE_COLUMN_STEP * 0.82;
      if (!sameVisualColumn) return;
      const overlapsVertically = lo < claim.yEnd + 8 && hi > claim.yStart - 8;
      conflicts += overlapsVertically ? 1000 : 100;
    });
    return conflicts;
  };

  const isFree = (x) => !claims.some((claim) => claim.familyKey !== familyKey && Math.abs(x - claim.x) < TREE_COLUMN_STEP * 0.82);

  // The candidates come in order, so the nearest free one is found walking outwards from the target.
  let right = 0;
  for (let end = candidates.length; right < end;) {
    const middle = (right + end) >>> 1;
    if (candidates[middle] < targetX) right = middle + 1;
    else end = middle;
  }
  let left = right - 1, selected;
  while (selected === undefined && (left >= 0 || right < candidates.length)) {
    const takeLeft = right >= candidates.length || (left >= 0 && targetX - candidates[left] <= candidates[right] - targetX);
    const x = takeLeft ? candidates[left--] : candidates[right++];
    if (isFree(x)) selected = x;
  }
  if (!Number.isFinite(selected)) {
    selected = candidates.slice().sort((a, b) => Math.abs(a - targetX) - Math.abs(b - targetX))
      .map((x) => ({ x, conflicts: conflictsFor(x), distance: Math.abs(x - targetX) }))
      .sort((a, b) => a.conflicts - b.conflicts || a.distance - b.distance)[0]?.x;
  }
  if (!Number.isFinite(selected)) selected = targetX;
  claims.push({ x: selected, yStart: lo, yEnd: hi, familyKey });
  return selected;
}

export function routeFamilyConnectors({ groupsByRow, positions, pairContacts, gen, rows, rowBands, canvasWidth }) {
  if (!Object.keys(positions).length) return { families: [], diagnostics: {} };

  // Mantener la geometría V17: cada fila de hijos conserva su barra y sus
  // curvas propias. Lo único que se comparte entre hermanos completos que
  // han caído en generaciones visuales distintas es la salida desde los
  // mismos progenitores (carril superior + canal vertical).
  const visibleGroups = Object.values(groupsByRow).flatMap((groups) => groups).map((group) => {
    const parentIds = group.parentIds.filter((id) => positions[id]);
    const childIds = group.childIds.filter((id) => positions[id]);
    if (!parentIds.length || !childIds.length) return null;
    const parentRow = Math.max(...parentIds.map((id) => gen[id]));
    const childRow = gen[childIds[0]];
    if (!Number.isFinite(childRow) || childRow <= parentRow) return null;
    const childXs = childIds.map((id) => positions[id].x + positions[id].w / 2).sort((a, b) => a - b);
    const familyBaseKey = group.familyBaseKey || group.parentIds.slice().sort().join("|");
    return {
      ...group,
      parentIds,
      childIds,
      parentRow,
      childRow,
      childXs,
      childCenter: (childXs[0] + childXs[childXs.length - 1]) / 2,
      familyBaseKey,
      familyKey: `${familyBaseKey}@${childRow}`,
    };
  }).filter(Boolean);

  // Several pontiffs can occupy one logical generation. Its shared upper
  // bus must not descend through the preceding pontiffs in the papal stack.
  const papalPositions = Object.entries(positions).filter(([id]) => PAPAL_RANK.has(id));
  const papalUnitKeys = new Set(papalPositions.map(([, pos]) => pos.unitKey).filter(Boolean));
  const inPapalUnit = (id, pos) => PAPAL_RANK.has(id) || pos.unitKey && papalUnitKeys.has(pos.unitKey);
  const papalSurface = Object.entries(positions).filter(([id, pos]) => inPapalUnit(id, pos));
  const papalLeft = papalSurface.length ? Math.min(...papalSurface.map(([, pos]) => pos.x)) : 0;
  const otherRight = Math.max(0, ...Object.entries(positions).filter(([id, pos]) => !inPapalUnit(id, pos)).map(([, pos]) => pos.x + pos.w));
  const papalFamilies = [...new Set(visibleGroups.filter(group => [...group.parentIds, ...group.childIds].some(id => PAPAL_RANK.has(id))).map(group => group.familyBaseKey))].sort();
  const papalLaneStep = Math.min(14, Math.max(2, (papalLeft - otherRight - 44) / Math.max(1, papalFamilies.length - 1)));
  const papalLaneX = new Map(papalFamilies.map((key, index) => [key, papalLeft - 22 - index * papalLaneStep]));

  const groupsByFamily = {};
  visibleGroups.forEach((group) => {
    (groupsByFamily[group.familyBaseKey] ||= []).push(group);
  });

  const verticalClaims = [];
  // The free columns depend only on the rows that the line crosses.
  const columnsByRows = new Map();
  const columnsBetween = (from, to) => {
    const key = `${from}:${to}`;
    if (!columnsByRows.has(key)) columnsByRows.set(key, computeColumnCandidates(rows, positions, canvasWidth, from, to));
    return columnsByRows.get(key);
  };
  Object.values(groupsByFamily).forEach((familyGroups) => {
    const first = familyGroups[0];
    const parentCenters = first.parentIds.map((id) => positions[id].x + positions[id].w / 2);
    const pair = first.parentIds.length === 2 ? clavePareja(first.parentIds[0], first.parentIds[1]) : null;
    const contact = pair ? pairContacts?.[pair] : null;
    const fallbackAnchor = {
      x: parentCenters.reduce((sum, value) => sum + value, 0) / parentCenters.length,
      y: Math.max(...first.parentIds.map((id) => positions[id].y + positions[id].h)),
    };
    let anchorPoints = contact?.points?.length
      ? contact.points.map(([x, y]) => [x, y])
      : [[fallbackAnchor.x, fallbackAnchor.y]];
    if (first.parentIds.length === 1 && PAPAL_RANK.has(first.parentIds[0])) {
      const pope = positions[first.parentIds[0]], x = pope.x + pope.w / 2;
      const laneX = papalLaneX.get(first.familyBaseKey);
      // Leave the complete partner component before travelling vertically.
      const nearbyBottoms = papalSurface.map(([, pos]) => pos).filter(pos => pos.x < x && pos.x + pos.w > laneX
        && pos.y < pope.y + pope.h && pos.y + pos.h > pope.y).map(pos => pos.y + pos.h);
      const exitY = Math.max(pope.y + pope.h, ...nearbyBottoms) + (pope.papalCompact ? 6 : 18);
      anchorPoints = [[x, pope.y + pope.h], [x, exitY], [laneX, exitY]];
    }
    const [anchorX, anchorY] = anchorPoints[anchorPoints.length - 1];

    familyGroups.forEach((group) => {
      group.anchorPoints = anchorPoints;
      group.anchor = { x: anchorX, y: anchorY };
    });

    const nonDirect = familyGroups.filter((group) => group.childRow > group.parentRow + 1);
    if (!nonDirect.length) return;

    // Un solo canal para todos los hermanos completos, calculado hasta el hijo
    // visualmente más profundo. No se usa el centro de los hijos para elegirlo:
    // su referencia es exclusivamente el anclaje real de los progenitores.
    const deepestChildRow = Math.max(...nonDirect.map((group) => group.childRow));
    const deepestGroup = nonDirect.find((group) => group.childRow === deepestChildRow) || nonDirect[nonDirect.length - 1];
    const candidates = columnsBetween(first.parentRow + 1, deepestChildRow - 1);
    const sharedTrunkX = claimColumn(
      candidates,
      anchorX,
      verticalClaims,
      rowBands[first.parentRow]?.[1] ?? anchorY,
      rowBands[deepestChildRow]?.[0] ?? positions[nonDirect[nonDirect.length - 1].childIds[0]].y,
      first.familyBaseKey
    );
    nonDirect.forEach((group) => {
      group.trunkX = sharedTrunkX;
      group.sharedTrunkOwner = group === deepestGroup;
    });
  });

  const horizontalRequestsByGap = {};
  Object.values(groupsByFamily).forEach((familyGroups) => {
    const first = familyGroups[0];
    const parentRequestId = `${first.familyBaseKey}:parent-shared`;
    const directGroups = familyGroups.filter((group) => group.childRow === group.parentRow + 1);
    const nonDirectGroups = familyGroups.filter((group) => group.childRow > group.parentRow + 1);

    // Reservar UN solo carril inmediatamente bajo los progenitores para todos
    // los hermanos completos, aunque terminen dibujados varias filas más abajo.
    const parentXs = [first.anchor.x];
    directGroups.forEach((group) => parentXs.push(group.childXs[0], group.childXs[group.childXs.length - 1]));
    nonDirectGroups.forEach((group) => parentXs.push(group.trunkX));
    (horizontalRequestsByGap[first.parentRow] ||= []).push({
      id: parentRequestId,
      x1: Math.min(...parentXs),
      x2: Math.max(...parentXs),
      preference: directGroups.length ? 0.5 : 0,
    });

    familyGroups.forEach((group) => {
      group.startRequestId = parentRequestId;
      if (group.childRow === group.parentRow + 1) {
        group.endRequestId = parentRequestId;
        return;
      }
      const endId = `${group.familyKey}:end`;
      (horizontalRequestsByGap[group.childRow - 1] ||= []).push({
        id: endId,
        x1: Math.min(group.trunkX, group.childXs[0]),
        x2: Math.max(group.trunkX, group.childXs[group.childXs.length - 1]),
        preference: 1,
      });
      group.endRequestId = endId;
    });
  });

  const laneAssignmentsByGap = {};
  const laneCountsByGap = {};
  Object.entries(horizontalRequestsByGap).forEach(([gapKey, requests]) => {
    const gap = Number(gapKey);
    const result = assignIntervalLanes(requests, 12);
    laneAssignmentsByGap[gap] = result.assignment;
    laneCountsByGap[gap] = result.count;
  });

  const laneY = (gap, requestId) => {
    const rowBottom = rowBands[gap]?.[1] ?? (TREE_PAD_TOP + gap * TREE_ROW_STEP + TREE_BOX_H);
    const nextTop = rowBands[gap + 1]?.[0] ?? (rowBottom + TREE_ROW_GAP);
    let top = rowBottom + 18;
    let bottom = nextTop - 22;
    if (bottom <= top) {
      top = rowBottom + 12;
      bottom = nextTop - 12;
    }
    const count = Math.max(1, laneCountsByGap[gap] || 1);
    const lane = laneAssignmentsByGap[gap]?.[requestId] ?? 0;
    return top + ((lane + 1) * (bottom - top)) / (count + 1);
  };

  const allChildrenByFamily = {};
  Object.entries(groupsByFamily).forEach(([familyKey, groups]) => {
    allChildrenByFamily[familyKey] = [...new Set(groups.flatMap((group) => group.childIds))];
  });

  const families = visibleGroups.map((group) => {
    const startY = laneY(group.parentRow, group.startRequestId);
    const endY = laneY(group.childRow - 1, group.endRequestId);
    const childMin = group.childXs[0];
    const childMax = group.childXs[group.childXs.length - 1];
    const direct = group.childRow === group.parentRow + 1;
    const busOriginX = direct ? group.anchor.x : group.trunkX;
    const busY = direct ? startY : endY;

    // Geometría V17, con una única corrección direccional: los extremos se
    // curvan HACIA el origen real de su barra. Así nunca hacen primero un giro
    // en sentido contrario para después corregirlo.
    const branchSpecs = group.childIds.map((childId) => {
      const childPos = positions[childId];
      const childX = childPos.x + childPos.w / 2;
      const isOnlyChild = group.childIds.length === 1;
      const isLeftEnd = Math.abs(childX - childMin) < 0.75;
      const isRightEnd = Math.abs(childX - childMax) < 0.75;
      let startX = childX;

      if ((isOnlyChild || isLeftEnd || isRightEnd) && Math.abs(busOriginX - childX) > 1) {
        startX = childX + Math.sign(busOriginX - childX) * Math.min(20, Math.abs(busOriginX - childX));
      }
      const papalEntryX = PAPAL_RANK.has(childId) ? papalLaneX.get(group.familyBaseKey) : null;
      if (Number.isFinite(papalEntryX)) startX = papalEntryX;
      return { childId, childPos, childX, startX, papalEntryX };
    });

    const branchStartMin = Math.min(...branchSpecs.map((branch) => branch.startX));
    const branchStartMax = Math.max(...branchSpecs.map((branch) => branch.startX));
    const busMin = Math.min(busOriginX, branchStartMin);
    const busMax = Math.max(busOriginX, branchStartMax);
    const [anchorTailX] = group.anchorPoints[group.anchorPoints.length - 1];

    const BUS_ENTRY_RADIUS = 11;
    const hasLeftArm = busMin < busOriginX - 0.5;
    const hasRightArm = busMax > busOriginX + 0.5;
    const hasBusArm = hasLeftArm || hasRightArm;
    const trunkEndY = hasBusArm ? busY - BUS_ENTRY_RADIUS : busY;

    const trunkPoints = direct
      ? [...group.anchorPoints, [anchorTailX, trunkEndY], [busOriginX, trunkEndY]]
      : [...group.anchorPoints, [anchorTailX, startY], [group.trunkX, startY], [group.trunkX, trunkEndY]];

    const busDs = [];
    if (hasLeftArm) {
      busDs.push(roundedPath([
        [busOriginX, trunkEndY],
        [busOriginX, busY],
        [busMin, busY],
      ], BUS_ENTRY_RADIUS));
    }
    if (hasRightArm) {
      busDs.push(roundedPath([
        [busOriginX, trunkEndY],
        [busOriginX, busY],
        [busMax, busY],
      ], BUS_ENTRY_RADIUS));
    }

    return {
      key: group.familyKey,
      familyBaseKey: group.familyBaseKey,
      parentIds: group.parentIds,
      childIds: group.childIds,
      allChildIds: allChildrenByFamily[group.familyBaseKey] || group.childIds,
      trunkD: direct || group.sharedTrunkOwner ? roundedPath(trunkPoints, 11) : "",
      busDs,
      branches: branchSpecs.map(({ childId, childPos, childX, startX, papalEntryX }) => {
        const points = Number.isFinite(papalEntryX)
          ? [[papalEntryX, busY], [papalEntryX, childPos.y - (childPos.papalCompact ? 6 : 18)], [childX, childPos.y - (childPos.papalCompact ? 6 : 18)], [childX, childPos.y]]
          : Math.abs(startX - childX) > 0.5
          ? [[startX, busY], [childX, busY], [childX, childPos.y]]
          : [[childX, busY], [childX, childPos.y]];
        return {
          childId,
          d: roundedPath(points, 10),
          // From the parents to this child alone, to highlight one relationship.
          lineD: roundedPath([...group.anchorPoints, [anchorTailX, startY], ...(direct ? [] : [[group.trunkX, startY], [group.trunkX, busY]]),
            ...(Number.isFinite(papalEntryX) ? points : [[childX, busY], [childX, childPos.y]])], 10),
        };
      }),
    };
  });

  return {
    families,
    diagnostics: {
      familyGroups: families.length,
      sharedSiblingBuses: families.filter((family) => family.childIds.length > 1).length,
      sharedMultiRowFamilies: Object.values(groupsByFamily).filter((groups) => groups.length > 1).length,
      verticalColumns: verticalClaims.length,
      maxHorizontalLanes: Math.max(0, ...Object.values(laneCountsByGap)),
    },
  };
}
