import { SubmatrixRect } from "./types.js";

export function maxSubmatrix(matrix: readonly number[][]): SubmatrixRect {
  const rows = matrix.length;
  if (rows === 0) return { sum: 0, top: -1, left: -1, bottom: -1, right: -1 };
  const cols = matrix[0].length;
  if (cols === 0) return { sum: 0, top: -1, left: -1, bottom: -1, right: -1 };
  let bestSum = Number.NEGATIVE_INFINITY;
  let bestTop = 0;
  let bestLeft = 0;
  let bestBottom = 0;
  let bestRight = 0;
  const colSums = new Float64Array(cols);
  for (let top = 0; top < rows; top++) {
    colSums.fill(0);
    for (let bottom = top; bottom < rows; bottom++) {
      for (let c = 0; c < cols; c++) colSums[c] += matrix[bottom][c];
      let running = 0;
      let start = 0;
      for (let c = 0; c < cols; c++) {
        if (running <= 0) {
          running = colSums[c];
          start = c;
        } else {
          running += colSums[c];
        }
        if (running > bestSum) {
          bestSum = running;
          bestTop = top;
          bestBottom = bottom;
          bestLeft = start;
          bestRight = c;
        }
      }
    }
  }
  return { sum: bestSum, top: bestTop, left: bestLeft, bottom: bestBottom, right: bestRight };
}
