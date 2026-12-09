import { LisResult } from "./types.js";

function lowerBound(tails: readonly number[], target: number): number {
  let lo = 0;
  let hi = tails.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (tails[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

export function longestIncreasingSubsequence(values: readonly number[]): LisResult {
  const tails: number[] = [];
  for (const value of values) {
    const position = lowerBound(tails, value);
    if (position === tails.length) tails.push(value);
    else tails[position] = value;
  }
  return { length: tails.length, tails };
}
