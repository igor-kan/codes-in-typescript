import { ExactCoverOutcome, RowSelection } from "./types.js";

export function exactCover(
  numColumns: number,
  inputRows: readonly (readonly number[])[],
): ExactCoverOutcome {
  if (!Number.isInteger(numColumns) || numColumns < 0) {
    throw new Error("column count must be a non-negative integer");
  }
  const left: number[] = [0];
  const right: number[] = [0];
  const up: number[] = [0];
  const down: number[] = [0];
  const colOf: number[] = [-1];
  const rowOf: number[] = [-1];
  const colSize: number[] = [0];
  left[0] = 0;
  right[0] = 0;
  for (let c = 1; c <= numColumns; c++) {
    left.push(c - 1);
    right.push(0);
    up.push(c);
    down.push(c);
    colOf.push(c);
    rowOf.push(-1);
    colSize.push(0);
    right[c - 1] = c;
    left[0] = c;
  }
  for (let r = 0; r < inputRows.length; r++) {
    const cols = inputRows[r];
    if (cols.length === 0) continue;
    const first = left.length;
    for (const c0 of cols) {
      const c = c0 + 1;
      if (c < 1 || c > numColumns) throw new Error("row references out-of-range column");
      const node = left.length;
      left.push(node - 1);
      right.push(node + 1);
      up.push(up[c]);
      down.push(c);
      colOf.push(c);
      rowOf.push(r);
      colSize.push(0);
      down[up[c]] = node;
      up[c] = node;
      colSize[c]++;
    }
    right[left.length - 1] = first;
    left[first] = left.length - 1;
  }

  const cover = (c: number): void => {
    right[left[c]] = right[c];
    left[right[c]] = left[c];
    for (let i = down[c]; i !== c; i = down[i]) {
      for (let j = right[i]; j !== i; j = right[j]) {
        down[up[j]] = down[j];
        up[down[j]] = up[j];
        colSize[colOf[j]]--;
      }
    }
  };

  const uncover = (c: number): void => {
    for (let i = up[c]; i !== c; i = up[i]) {
      for (let j = left[i]; j !== i; j = left[j]) {
        colSize[colOf[j]]++;
        down[up[j]] = j;
        up[down[j]] = j;
      }
    }
    right[left[c]] = c;
    left[right[c]] = c;
  };

  const solution: RowSelection = [];
  const search = (): boolean => {
    if (right[0] === 0) return true;
    let best = right[0];
    if (best === 0) return false;
    for (let c = right[0]; c !== 0; c = right[c]) {
      if (colSize[c] < colSize[best]) best = c;
    }
    if (colSize[best] === 0) return false;
    cover(best);
    for (let r = down[best]; r !== best; r = down[r]) {
      solution.push(rowOf[r]);
      for (let j = right[r]; j !== r; j = right[j]) cover(colOf[j]);
      if (search()) return true;
      for (let j = left[r]; j !== r; j = left[j]) uncover(colOf[j]);
      solution.pop();
    }
    uncover(best);
    return false;
  };

  return search() ? solution.slice() : null;
}
