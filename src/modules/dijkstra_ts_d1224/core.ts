import { WeightedEdge } from "./types.js";

export function dijkstra(n: number, src: number, adj: readonly (readonly WeightedEdge[])[]): number[] {
  const dist = new Array<number>(n).fill(Infinity);
  const used = new Uint8Array(n);
  dist[src] = 0;
  for (let iter = 0; iter < n; iter++) {
    let u = -1;
    for (let i = 0; i < n; i++) if (!used[i] && (u === -1 || dist[i] < dist[u])) u = i;
    if (u === -1 || !Number.isFinite(dist[u])) break;
    used[u] = 1;
    for (const e of adj[u]) {
      const nd = dist[u] + e.weight;
      if (nd < dist[e.to]) dist[e.to] = nd;
    }
  }
  return dist;
}
