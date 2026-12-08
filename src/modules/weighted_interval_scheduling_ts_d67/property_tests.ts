import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 670006;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const brute = (jobs: Array<{ start: number; end: number; weight: number }>): number => {
  const n = jobs.length;
  let best = 0;
  for (let mask = 0; mask < (1 << n); mask++) {
    const chosen: number[] = [];
    let weight = 0;
    for (let i = 0; i < n; i++) {
      if ((mask & (1 << i)) !== 0) {
        chosen.push(i);
        weight += jobs[i].weight;
      }
    }
    if (weight <= best) continue;
    chosen.sort((a, b) => jobs[a].start - jobs[b].start || jobs[a].end - jobs[b].end);
    let feasible = true;
    for (let i = 1; i < chosen.length; i++) {
      if (jobs[chosen[i]].start < jobs[chosen[i - 1]].end) {
        feasible = false;
        break;
      }
    }
    if (feasible) best = weight;
  }
  return best;
};
for (let trial = 0; trial < 60; trial++) {
  const n = rnd() % 11;
  const jobs: Array<{ start: number; end: number; weight: number }> = [];
  for (let i = 0; i < n; i++) {
    const start = rnd() % 16;
    const duration = 1 + (rnd() % 5);
    jobs.push({ start, end: start + duration, weight: 1 + (rnd() % 9) });
  }
  const result = Core.weightedIntervalSchedule(jobs);
  const expected = brute(jobs);
  assert.equal(result.weight, expected);
  let sum = 0;
  for (const index of result.jobs) {
    ensureTrue(index >= 0 && index < n, "selected job index in range");
    sum += jobs[index].weight;
  }
  ensureTrue(Math.abs(sum - result.weight) < 1e-9, "selected weights sum to the optimum");
  const ordered = result.jobs.slice().sort(
    (a, b) => jobs[a].start - jobs[b].start || jobs[a].end - jobs[b].end,
  );
  for (let i = 1; i < ordered.length; i++) {
    ensureTrue(
      jobs[ordered[i]].start >= jobs[ordered[i - 1]].end,
      "reconstructed jobs are pairwise compatible",
    );
  }
}
