import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 680600;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 200; trial++) {
  const n = rnd() % 50;
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((rnd() % 13) - 6);
  const pivot = (rnd() % 13) - 6;
  const original = values.slice();
  const bounds = Core.dutchPartition(values, pivot);
  for (let i = 0; i < bounds.low; i++) {
    ensureTrue(values[i] < pivot, "low band below the pivot");
  }
  for (let i = bounds.low; i < bounds.high; i++) {
    ensureTrue(values[i] === pivot, "equal band matches the pivot");
  }
  for (let i = bounds.high; i < n; i++) {
    ensureTrue(values[i] > pivot, "high band above the pivot");
  }
  const sumOriginal = original.reduce((a, b) => a + b, 0);
  const sumResult = values.reduce((a, b) => a + b, 0);
  assert.equal(sumResult, sumOriginal);
  ensureTrue(values.length === n, "length is preserved");
}
