// V12 · The ranks of a territory as one sequence without gaps. A record only
// lists the exceptional phases (Poland without a crown in 963–1024, 1032–1076
// and 1080–1138); between and after them the territory has its own rank again,
// from the first recorded government of that phase.
export function rankStages(entity, governments = []) {
  const phases = [...(entity.etapas || [])].sort((a, b) => (a.desde ?? -Infinity) - (b.desde ?? -Infinity));
  if (!phases.length) return [];
  const stages = [];
  const push = stage => {
    const last = stages.at(-1);
    if (last && last.clase === stage.clase && Number.isFinite(last.hasta) && last.hasta + 1 === stage.desde) last.hasta = stage.hasta;
    else stages.push(stage);
  };
  const last = entity.hasta ?? null;
  phases.forEach((phase, i) => {
    const next = phases[i + 1];
    const until = phase.hasta ?? (Number.isFinite(next?.desde) ? next.desde - 1 : last);
    push({desde: phase.desde ?? null, hasta: until, clase: phase.clase === 'reinado' ? 'reino' : phase.clase});
    if (!Number.isFinite(phase.hasta)) return;
    const limit = Number.isFinite(next?.desde) ? next.desde - 1 : Infinity;
    // Only the years with a recorded government of the usual rank: silence stays silence.
    const starts = governments.filter(g => g.hasta > phase.hasta && g.desde <= limit).map(g => Math.max(g.desde, phase.hasta + 1));
    const ends = governments.filter(g => g.hasta > phase.hasta && g.desde <= limit).map(g => Math.min(g.hasta, limit));
    if (starts.length) push({desde: Math.min(...starts), hasta: Math.max(...ends), clase: entity.clase});
  });
  return stages;
}
