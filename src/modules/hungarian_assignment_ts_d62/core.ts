import { AssignmentResult } from "./types.js";

export function hungarian(costMatrix: readonly number[][]): AssignmentResult {
  const n = costMatrix.length;
  if (n === 0) {
    return { cost: 0, assign: new Int32Array(0) };
  }
  const m = costMatrix[0].length;
  const transposed = n > m;
  const rows = transposed ? m : n;
  const cols = transposed ? n : m;
  const a: number[][] = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => (transposed ? costMatrix[c][r] : costMatrix[r][c])),
  );
  const u = new Float64Array(rows + 1);
  const v = new Float64Array(cols + 1);
  const p = new Int32Array(cols + 1);
  const way = new Int32Array(cols + 1);
  for (let i = 1; i <= rows; i++) {
    p[0] = i;
    let j0 = 0;
    const minv = new Float64Array(cols + 1).fill(Number.POSITIVE_INFINITY);
    const used = new Uint8Array(cols + 1);
    do {
      used[j0] = 1;
      const i0 = p[j0];
      let delta = Number.POSITIVE_INFINITY;
      let j1 = 0;
      for (let j = 1; j <= cols; j++) {
        if (used[j] === 0) {
          const cur = a[i0 - 1][j - 1] - u[i0] - v[j];
          if (cur < minv[j]) {
            minv[j] = cur;
            way[j] = j0;
          }
          if (minv[j] < delta) {
            delta = minv[j];
            j1 = j;
          }
        }
      }
      for (let j = 0; j <= cols; j++) {
        if (used[j] !== 0) {
          u[p[j]] += delta;
          v[j] -= delta;
        } else {
          minv[j] -= delta;
        }
      }
      j0 = j1;
    } while (p[j0] !== 0);
    do {
      const j1 = way[j0];
      p[j0] = p[j1];
      j0 = j1;
    } while (j0 !== 0);
  }
  const assign = new Int32Array(n).fill(-1);
  for (let j = 1; j <= cols; j++) {
    const row = p[j];
    if (row === 0) continue;
    if (transposed) {
      assign[j - 1] = row - 1;
    } else {
      assign[row - 1] = j - 1;
    }
  }
  let cost = 0;
  for (let r = 0; r < n; r++) {
    const c = assign[r];
    if (c >= 0) cost += costMatrix[r][c];
  }
  return { cost, assign };
}
