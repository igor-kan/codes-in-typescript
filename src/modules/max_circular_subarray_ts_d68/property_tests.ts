import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 680300;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const brute = (values: number[]): number => {
  const n = values.length;
  if (n === 0) return 0;
  let best = values[0];
  for (let start = 0; start < n; start++) {
    let sum = 0;
    for (let length = 1; length <= n; length++) {
      sum += values[(start + length - 1) % n];
      if (sum > best) best = sum;
    }
  }
  return best;
};
for (let trial = 0; trial < 160; trial++) {
  const n = 1 + (rnd() % 12);
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((rnd() % 19) - 9);
  const result = Core.maxCircularSubarray(values);
  assert.equal(result.value, brute(values));
  const maxElement = Math.max(...values);
  ensureTrue(result.value >= maxElement, "result at least the maximum element");
  ensureTrue(Number.isFinite(result.value), "result is finite");
}
