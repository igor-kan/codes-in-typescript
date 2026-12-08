import { BoruvkaResult, MstEdge } from "./types.js";

class DisjointSet {
  private readonly parent: Int32Array;
  private readonly rank: Int32Array;

  constructor(size: number) {
    this.parent = new Int32Array(size);
    this.rank = new Int32Array(size);
    for (let i = 0; i < size; i++) this.parent[i] = i;
  }

  public find(x: number): number {
    let root = x;
    while (this.parent[root] !== root) root = this.parent[root];
    let node = x;
    while (this.parent[node] !== node) {
      const next = this.parent[node];
      this.parent[node] = root;
      node = next;
    }
    return root;
  }

  public union(a: number, b: number): boolean {
    let rootA = this.find(a);
    let rootB = this.find(b);
    if (rootA === rootB) return false;
    if (this.rank[rootA] < this.rank[rootB]) {
      const swap = rootA;
      rootA = rootB;
      rootB = swap;
    }
    this.parent[rootB] = rootA;
    if (this.rank[rootA] === this.rank[rootB]) this.rank[rootA]++;
    return true;
  }
}

export function boruvkaMst(vertexCount: number, edges: readonly MstEdge[]): BoruvkaResult {
  if (!Number.isInteger(vertexCount) || vertexCount < 0) {
    throw new Error("vertexCount must be a non-negative integer");
  }
  for (const edge of edges) {
    if (!Number.isInteger(edge.u) || !Number.isInteger(edge.v)) {
      throw new Error("edge endpoints must be integers");
    }
    if (edge.u < 0 || edge.v < 0 || edge.u >= vertexCount || edge.v >= vertexCount) {
      throw new Error("edge endpoint out of range");
    }
    if (!Number.isFinite(edge.weight)) throw new Error("edge weight must be finite");
  }
  const dsu = new DisjointSet(vertexCount);
  const chosen: MstEdge[] = [];
  let total = 0;
  let components = vertexCount;
  while (components > 1) {
    const cheapest = new Int32Array(vertexCount).fill(-1);
    for (let idx = 0; idx < edges.length; idx++) {
      const edge = edges[idx];
      const rootU = dsu.find(edge.u);
      const rootV = dsu.find(edge.v);
      if (rootU === rootV) continue;
      const bestU = cheapest[rootU];
      if (bestU === -1 || edge.weight < edges[bestU].weight) cheapest[rootU] = idx;
      const bestV = cheapest[rootV];
      if (bestV === -1 || edge.weight < edges[bestV].weight) cheapest[rootV] = idx;
    }
    let merged = false;
    for (let root = 0; root < vertexCount; root++) {
      const idx = cheapest[root];
      if (idx === -1) continue;
      const edge = edges[idx];
      if (dsu.union(edge.u, edge.v)) {
        chosen.push(edge);
        total += edge.weight;
        components--;
        merged = true;
      }
    }
    if (!merged) break;
  }
  return { weight: total, edges: chosen, components };
}
