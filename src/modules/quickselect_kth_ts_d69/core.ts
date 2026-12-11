import { SelectResult } from "./types.js";

function medianOfThree(a: number, b: number, c: number): number {
  if ((a - b) * (c - a) >= 0) return a;
  if ((b - a) * (c - b) >= 0) return b;
  return c;
}

export function quickSelect(values: number[], k: number): SelectResult {
  if (values.length === 0 || k < 0 || k >= values.length) {
    throw new Error("rank outside the array");
  }
  let lo = 0;
  let hi = values.length - 1;
  let comparisons = 0;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    const pivot = medianOfThree(values[lo], values[mid], values[hi]);
    let i = lo;
    let j = hi;
    while (i <= j) {
      while (values[i] < pivot) {
        i++;
        comparisons++;
      }
      while (values[j] > pivot) {
        j--;
        comparisons++;
      }
      if (i <= j) {
        const swap = values[i];
        values[i] = values[j];
        values[j] = swap;
        i++;
        j--;
      }
    }
    if (k <= j) hi = j;
    else if (k >= i) lo = i;
    else return { value: values[k], comparisons };
  }
  return { value: values[lo], comparisons };
}
