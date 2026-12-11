import { LcsResult } from "./types.js";

export function longestCommonSubsequence(x: string, y: string): LcsResult {
  const n = x.length;
  const m = y.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] =
        x.charAt(i) === y.charAt(j)
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const chunks: string[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (x.charAt(i) === y.charAt(j)) {
      chunks.push(x.charAt(i));
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i++;
    } else {
      j++;
    }
  }
  return { length: dp[0][0], text: chunks.join("") };
}
