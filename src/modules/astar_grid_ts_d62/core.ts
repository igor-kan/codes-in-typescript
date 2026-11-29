import { GridPoint, PathResult } from "./types.js";

interface HeapItem {
  readonly f: number;
  readonly idx: number;
}

class MinHeap {
  private readonly data: HeapItem[] = [];

  public get length(): number {
    return this.data.length;
  }

  public push(item: HeapItem): void {
    this.data.push(item);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[p].f <= this.data[i].f) break;
      const tmp = this.data[p];
      this.data[p] = this.data[i];
      this.data[i] = tmp;
      i = p;
    }
  }

  public pop(): HeapItem {
    const top = this.data[0];
    const last = this.data.pop();
    if (last !== undefined && this.data.length > 0) {
      this.data[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let best = i;
        if (l < this.data.length && this.data[l].f < this.data[best].f) best = l;
        if (r < this.data.length && this.data[r].f < this.data[best].f) best = r;
        if (best === i) break;
        const tmp = this.data[best];
        this.data[best] = this.data[i];
        this.data[i] = tmp;
        i = best;
      }
    }
    return top;
  }
}

export function astar(
  grid: readonly number[][],
  start: GridPoint,
  goal: GridPoint,
): PathResult {
  const rows = grid.length;
  const cols = rows === 0 ? 0 : grid[0].length;
  const inside = (r: number, c: number): boolean => r >= 0 && r < rows && c >= 0 && c < cols;
  if (!inside(start.row, start.col) || !inside(goal.row, goal.col)) {
    throw new Error("start or goal outside grid");
  }
  if (grid[start.row][start.col] !== 0 || grid[goal.row][goal.col] !== 0) {
    throw new Error("start or goal blocked");
  }
  const total = rows * cols;
  const gScore = new Float64Array(total).fill(Number.POSITIVE_INFINITY);
  const parent = new Int32Array(total).fill(-1);
  const closed = new Uint8Array(total);
  const startIdx = start.row * cols + start.col;
  const goalIdx = goal.row * cols + goal.col;
  const heuristic = (idx: number): number => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    return Math.abs(r - goal.row) + Math.abs(c - goal.col);
  };
  gScore[startIdx] = 0;
  const heap = new MinHeap();
  heap.push({ f: heuristic(startIdx), idx: startIdx });
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  while (heap.length > 0) {
    const cur = heap.pop();
    if (closed[cur.idx] !== 0) continue;
    closed[cur.idx] = 1;
    if (cur.idx === goalIdx) break;
    const r = Math.floor(cur.idx / cols);
    const c = cur.idx % cols;
    for (let k = 0; k < 4; k++) {
      const nr = r + dr[k];
      const nc = c + dc[k];
      if (!inside(nr, nc) || grid[nr][nc] !== 0) continue;
      const nIdx = nr * cols + nc;
      const tentative = gScore[cur.idx] + 1;
      if (tentative < gScore[nIdx]) {
        gScore[nIdx] = tentative;
        parent[nIdx] = cur.idx;
        heap.push({ f: tentative + heuristic(nIdx), idx: nIdx });
      }
    }
  }
  if (gScore[goalIdx] === Number.POSITIVE_INFINITY) {
    return { cost: -1, path: [] };
  }
  const path: GridPoint[] = [];
  let at = goalIdx;
  while (at !== -1) {
    path.push({ row: Math.floor(at / cols), col: at % cols });
    at = parent[at];
  }
  path.reverse();
  return { cost: gScore[goalIdx], path };
}
