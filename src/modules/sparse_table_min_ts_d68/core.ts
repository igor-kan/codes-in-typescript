import { SparseTableDesc } from "./types.js";

export function buildSparseTable(values: readonly number[]): SparseTableDesc {
  const n = values.length;
  const log = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) log[i] = log[i >> 1] + 1;
  const levels: Int32Array[] = [];
  if (n > 0) {
    levels.push(Int32Array.from(values));
    for (let k = 1; (1 << k) <= n; k++) {
      const size = n - (1 << k) + 1;
      const cur = new Int32Array(size);
      const prev = levels[k - 1];
      const half = 1 << (k - 1);
      for (let i = 0; i < size; i++) {
        cur[i] = Math.min(prev[i], prev[i + half]);
      }
      levels.push(cur);
    }
  }
  return { log, levels };
}

export function rangeMin(table: SparseTableDesc, lo: number, hi: number): number {
  if (
    table.levels.length === 0 ||
    lo > hi ||
    lo < 0 ||
    hi >= table.log.length - 1
  ) {
    throw new Error("range out of bounds");
  }
  const k = table.log[hi - lo + 1];
  const span = 1 << k;
  return Math.min(table.levels[k][lo], table.levels[k][hi - span + 1]);
}
