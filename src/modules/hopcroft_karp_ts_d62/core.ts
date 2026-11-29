import { MatchingResult } from "./types.js";

export function hopcroftKarp(
  nLeft: number,
  nRight: number,
  adj: readonly number[][],
): MatchingResult {
  const matchL = new Int32Array(nLeft).fill(-1);
  const matchR = new Int32Array(nRight).fill(-1);
  const dist = new Int32Array(nLeft);
  const bfs = (): boolean => {
    const queue: number[] = [];
    for (let u = 0; u < nLeft; u++) {
      if (matchL[u] === -1) {
        dist[u] = 0;
        queue.push(u);
      } else {
        dist[u] = -1;
      }
    }
    let found = false;
    for (let head = 0; head < queue.length; head++) {
      const u = queue[head];
      for (const v of adj[u]) {
        const w = matchR[v];
        if (w === -1) {
          found = true;
        } else if (dist[w] === -1) {
          dist[w] = dist[u] + 1;
          queue.push(w);
        }
      }
    }
    return found;
  };
  const dfs = (u: number): boolean => {
    for (const v of adj[u]) {
      const w = matchR[v];
      if (w === -1 || (dist[w] === dist[u] + 1 && dfs(w))) {
        matchL[u] = v;
        matchR[v] = u;
        return true;
      }
    }
    dist[u] = -1;
    return false;
  };
  let size = 0;
  while (bfs()) {
    for (let u = 0; u < nLeft; u++) {
      if (matchL[u] === -1 && dfs(u)) size++;
    }
  }
  return { size, matchLeft: matchL, matchRight: matchR };
}
