import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 700100;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const reference = (a: string, b: string): number => {
  const n = a.length;
  const m = b.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = 0; i <= n; i++) dp[i][0] = i;
  for (let j = 0; j <= m; j++) dp[0][j] = j;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[n][m];
};
const SYMBOLS = "abc";
for (let trial = 0; trial < 180; trial++) {
  const n = rnd() % 16;
  const m = rnd() % 16;
  let a = "";
  let b = "";
  for (let i = 0; i < n; i++) a += SYMBOLS.charAt(rnd() % SYMBOLS.length);
  for (let i = 0; i < m; i++) b += SYMBOLS.charAt(rnd() % SYMBOLS.length);
  const result = Core.levenshteinDistance(a, b);
  assert.equal(result.distance, reference(a, b));
  assert.equal(Core.levenshteinDistance(b, a).distance, result.distance);
  ensureTrue(result.distance >= Math.abs(n - m), "distance at least the length gap");
  ensureTrue(result.distance <= Math.max(n, m), "distance at most the longer length");
}
