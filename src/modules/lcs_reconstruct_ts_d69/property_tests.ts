import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 690300;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const forward = (x: string, y: string): number => {
  const dp: number[][] = Array.from({ length: x.length + 1 }, () => new Array<number>(y.length + 1).fill(0));
  for (let i = 1; i <= x.length; i++) {
    for (let j = 1; j <= y.length; j++) {
      dp[i][j] =
        x.charAt(i - 1) === y.charAt(j - 1)
          ? dp[i - 1][j - 1] + 1
          : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[x.length][y.length];
};
const isSubsequence = (needle: string, hay: string): boolean => {
  let i = 0;
  for (let j = 0; j < hay.length && i < needle.length; j++) {
    if (hay.charAt(j) === needle.charAt(i)) i++;
  }
  return i === needle.length;
};
const SYMBOLS = "abcd";
for (let trial = 0; trial < 150; trial++) {
  const nx = rnd() % 22;
  const ny = rnd() % 22;
  let x = "";
  let y = "";
  for (let i = 0; i < nx; i++) x += SYMBOLS.charAt(rnd() % SYMBOLS.length);
  for (let i = 0; i < ny; i++) y += SYMBOLS.charAt(rnd() % SYMBOLS.length);
  const result = Core.longestCommonSubsequence(x, y);
  assert.equal(result.length, forward(x, y));
  assert.equal(result.text.length, result.length);
  ensureTrue(isSubsequence(result.text, x), "reconstruction is a subsequence of the first input");
  ensureTrue(isSubsequence(result.text, y), "reconstruction is a subsequence of the second input");
}
