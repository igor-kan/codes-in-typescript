import { DeterminantResult } from "./types.js";

export function determinant(matrix: readonly (readonly number[])[]): DeterminantResult {
  const n = matrix.length;
  if (n === 0) {
    throw new Error("matrix must not be empty");
  }
  for (const row of matrix) {
    if (row.length !== n) {
      throw new Error("matrix must be square");
    }
    for (const value of row) {
      if (!Number.isInteger(value)) {
        throw new Error("matrix entries must be integers");
      }
    }
  }
  if (n === 1) {
    return {
      value: matrix[0][0],
      singular: matrix[0][0] === 0,
      pivotSwaps: 0,
      size: 1,
    };
  }
  const a: number[][] = matrix.map((row) => row.slice());
  let sign = 1;
  let swaps = 0;
  let prev = 1;
  for (let k = 0; k < n - 1; k++) {
    if (a[k][k] === 0) {
      let swapRow = -1;
      for (let r = k + 1; r < n; r++) {
        if (a[r][k] !== 0) {
          swapRow = r;
          break;
        }
      }
      if (swapRow === -1) {
        return { value: 0, singular: true, pivotSwaps: swaps, size: n };
      }
      const tmp = a[k];
      a[k] = a[swapRow];
      a[swapRow] = tmp;
      sign = -sign;
      swaps++;
    }
    const pivot = a[k][k];
    for (let i = k + 1; i < n; i++) {
      for (let j = k + 1; j < n; j++) {
        const num = a[i][j] * pivot - a[i][k] * a[k][j];
        if (num % prev !== 0) {
          throw new Error("non-exact Bareiss division");
        }
        a[i][j] = num / prev;
      }
      a[i][k] = 0;
    }
    prev = pivot;
  }
  const raw = a[n - 1][n - 1];
  const value = raw === 0 ? 0 : sign * raw;
  return { value, singular: value === 0, pivotSwaps: swaps, size: n };
}
