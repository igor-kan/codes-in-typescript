import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 690200;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const brute = (a: readonly number[], b: readonly number[]): number => {
  const merged = a.concat(b).sort((p, q) => p - q);
  const n = merged.length;
  return n % 2 === 1 ? merged[(n - 1) >> 1] : (merged[n / 2 - 1] + merged[n / 2]) / 2;
};
for (let trial = 0; trial < 180; trial++) {
  const na = rnd() % 14;
  const nb = rnd() % 14;
  if (na + nb === 0) continue;
  const a: number[] = [];
  const b: number[] = [];
  for (let i = 0; i < na; i++) a.push((rnd() % 41) - 20);
  for (let i = 0; i < nb; i++) b.push((rnd() % 41) - 20);
  a.sort((p, q) => p - q);
  b.sort((p, q) => p - q);
  const result = Core.medianOfTwoSorted(a, b);
  assert.equal(result.median, brute(a, b));
  assert.equal(Core.medianOfTwoSorted(b, a).median, result.median);
  ensureTrue(result.lower <= result.upper, "lower boundary precedes upper boundary");
  ensureTrue(Number.isFinite(result.median), "median is finite");
}
