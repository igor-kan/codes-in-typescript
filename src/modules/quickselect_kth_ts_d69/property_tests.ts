import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 690400;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 180; trial++) {
  const n = 1 + (rnd() % 40);
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((rnd() % 61) - 30);
  const sortedBefore = values.slice().sort((a, b) => a - b);
  const k = rnd() % n;
  const result = Core.quickSelect(values, k);
  assert.equal(result.value, sortedBefore[k]);
  assert.equal(values.length, n);
  const sortedAfter = values.slice().sort((a, b) => a - b);
  assert.deepEqual(sortedAfter, sortedBefore);
  ensureTrue(result.comparisons >= 0, "comparison counter is nonnegative");
}
