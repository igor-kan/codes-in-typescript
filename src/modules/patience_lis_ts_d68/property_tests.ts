import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 680400;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const quadratic = (values: number[]): number => {
  if (values.length === 0) return 0;
  const dp: number[] = [];
  let best = 0;
  for (let i = 0; i < values.length; i++) {
    dp.push(1);
    for (let j = 0; j < i; j++) {
      if (values[j] < values[i] && dp[j] + 1 > dp[i]) dp[i] = dp[j] + 1;
    }
    if (dp[i] > best) best = dp[i];
  }
  return best;
};
for (let trial = 0; trial < 160; trial++) {
  const n = rnd() % 44;
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((rnd() % 25) - 12);
  const result = Core.longestIncreasingSubsequence(values);
  assert.equal(result.length, quadratic(values));
  ensureTrue(result.length <= n, "length bounded by the input size");
  for (let i = 1; i < result.tails.length; i++) {
    ensureTrue(result.tails[i] > result.tails[i - 1], "tails are strictly increasing");
  }
  for (const tail of result.tails) {
    ensureTrue(values.indexOf(tail) >= 0, "every tail value comes from the input");
  }
}
