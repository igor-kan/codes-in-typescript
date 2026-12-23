import { GridPoint } from "./types.js";

export function astarGridDistance(grid: readonly string[], start: GridPoint, goal: GridPoint): number {
  const rows = grid.length, cols = grid[0].length;
  const h = (r: number, c: number): number => Math.abs(r - goal.r) + Math.abs(c - goal.c);
  const key = (r: number, c: number): number => r * cols + c;
  const gScore = new Int32Array(rows * cols).fill(1e9);
  gScore[key(start.r, start.c)] = 0;
  const open: Array<{ r: number; c: number; f: number; g: number }> = [
    { r: start.r, c: start.c, f: h(start.r, start.c), g: 0 },
  ];
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (open.length > 0) {
    let best = 0;
    for (let i = 1; i < open.length; i++) if (open[i].f < open[best].f) best = i;
    const cur = open.splice(best, 1)[0];
    if (cur.r === goal.r && cur.c === goal.c) return cur.g;
    if (cur.g > gScore[key(cur.r, cur.c)]) continue;
    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr, nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] === "#") continue;
      const ng = cur.g + 1;
      if (ng < gScore[key(nr, nc)]) {
        gScore[key(nr, nc)] = ng;
        open.push({ r: nr, c: nc, f: ng + h(nr, nc), g: ng });
      }
    }
  }
  return -1;
}
