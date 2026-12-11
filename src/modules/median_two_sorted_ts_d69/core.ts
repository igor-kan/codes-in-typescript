import { MedianResult } from "./types.js";

export function medianOfTwoSorted(a: readonly number[], b: readonly number[]): MedianResult {
  if (a.length + b.length === 0) throw new Error("both inputs are empty");
  let left = a;
  let right = b;
  if (left.length > right.length) {
    const swap = left;
    left = right;
    right = swap;
  }
  const m = left.length;
  const n = right.length;
  const total = m + n;
  const half = (total + 1) >> 1;
  let lo = 0;
  let hi = m;
  while (lo <= hi) {
    const i = (lo + hi) >> 1;
    const j = half - i;
    const leftA = i === 0 ? Number.NEGATIVE_INFINITY : left[i - 1];
    const rightA = i === m ? Number.POSITIVE_INFINITY : left[i];
    const leftB = j === 0 ? Number.NEGATIVE_INFINITY : right[j - 1];
    const rightB = j === n ? Number.POSITIVE_INFINITY : right[j];
    if (leftA <= rightB && leftB <= rightA) {
      const lower = Math.max(leftA, leftB);
      const upper = Math.min(rightA, rightB);
      const median = total % 2 === 1 ? lower : (lower + upper) / 2;
      return { median, lower, upper };
    }
    if (leftA > rightB) hi = i - 1;
    else lo = i + 1;
  }
  throw new Error("unreachable partition state");
}
