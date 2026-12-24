import { DagEdge } from "./types.js";

export function topoSort(n: number, edges: readonly DagEdge[]): number[] | null {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indeg = new Int32Array(n);
  for (const e of edges) { adj[e.from].push(e.to); indeg[e.to]++; }
  const q: number[] = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  const out: number[] = [];
  for (let h = 0; h < q.length; h++) {
    const u = q[h]; out.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return out.length === n ? out : null;
}
