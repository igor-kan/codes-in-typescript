import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 670005;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
for (let trial = 0; trial < 80; trial++) {
  const n = rnd() % 45;
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((rnd() % 41) - 20);
  let brute = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (values[i] > values[j]) brute++;
    }
  }
  const result = Core.countInversions(values);
  assert.equal(result.count, brute);
  assert.equal(result.sorted.length, n);
  const expected = values.slice().sort((a, b) => a - b);
  assert.equal(result.sorted.join(","), expected.join(","));
  ensureTrue(result.count >= 0, "inversion count is non-negative");
  ensureTrue(result.count <= (n * (n - 1)) / 2, "inversion count respects the quadratic upper bound");
  for (let i = 0; i + 1 < result.sorted.length; i++) {
    ensureTrue(result.sorted[i] <= result.sorted[i + 1], "output is non-decreasing");
  }
}
