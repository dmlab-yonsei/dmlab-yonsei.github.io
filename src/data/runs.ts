// ES runs in the MS-Human-700 eating scene. Edited in src/content/runs.json (Pages CMS: "실험 Run 기록").
// status: "0" = no success, "1" = reached the mouth sphere, "2" = success
import raw from '../content/runs.json';

export const runs = ((raw as any[]) ?? []).filter(Boolean).map((r) => ({
  id: r.id ?? '', change: r.change ?? '', gens: r.gens ?? '', time: r.time ?? '', result: r.result ?? '',
  status: ([0, 1, 2].includes(Number(r.status)) ? Number(r.status) : 0) as 0 | 1 | 2,
}));
