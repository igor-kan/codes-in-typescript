import { InversionResult } from "./types.js";

export function countInversions(values: readonly number[]): InversionResult {
  for (const value of values) {
    if (!Number.isFinite(value)) throw new Error("values must be finite numbers");
  }
  const work = values.slice();
  const buffer: number[] = new Array<number>(work.length);
  let inversions = 0;
  const sort = (lo: number, hi: number): void => {
    if (hi - lo <= 1) return;
    const mid = (lo + hi) >> 1;
    sort(lo, mid);
    sort(mid, hi);
    let i = lo;
    let j = mid;
    let out = lo;
    while (i < mid && j < hi) {
      if (work[i] <= work[j]) {
        buffer[out] = work[i];
        out++;
        i++;
      } else {
        inversions += mid - i;
        buffer[out] = work[j];
        out++;
        j++;
      }
    }
    while (i < mid) {
      buffer[out] = work[i];
      out++;
      i++;
    }
    while (j < hi) {
      buffer[out] = work[j];
      out++;
      j++;
    }
    for (let k = lo; k < hi; k++) work[k] = buffer[k];
  };
  sort(0, work.length);
  return { count: inversions, sorted: work };
}
