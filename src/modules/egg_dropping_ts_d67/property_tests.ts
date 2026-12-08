import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 670007;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const coverage = (floors: number, eggs: number): number => {
  if (floors === 0) return 0;
  if (eggs === 0) return Infinity;
  let trials = 0;
  let covered = 0;
  while (covered < floors) {
    trials++;
    let combination = 1;
    let total = 0;
    const upto = Math.min(eggs, trials);
    for (let i = 1; i <= upto; i++) {
      combination = (combination * (trials - i + 1)) / i;
      total += combination;
    }
    covered = total;
  }
  return trials;
};
for (let floors = 0; floors <= 40; floors++) {
  for (let eggs = 0; eggs <= 5; eggs++) {
    const result = Core.eggDrop(floors, eggs);
    const expected = coverage(floors, eggs);
    ensureTrue(result.trials === expected, "minimax trials match the binomial coverage identity");
    ensureTrue(result.floors === floors && result.eggs === eggs, "report echoes the request");
  }
}
for (let eggs = 1; eggs <= 5; eggs++) {
  let previous = -1;
  for (let floors = 0; floors <= 40; floors++) {
    const trials = Core.eggDrop(floors, eggs).trials;
    ensureTrue(trials >= previous, "trials are non-decreasing in floors");
    previous = trials;
  }
}
for (let floors = 1; floors <= 30; floors++) {
  let previous = Infinity;
  for (let eggs = 1; eggs <= 6; eggs++) {
    const trials = Core.eggDrop(floors, eggs).trials;
    ensureTrue(trials <= previous, "trials are non-increasing in eggs");
    previous = trials;
  }
}
