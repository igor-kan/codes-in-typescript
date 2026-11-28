import { TreeQuery } from "./types.js";

export class BinaryLiftingLca {
  private readonly depth: Int32Array;
  private readonly up: Int32Array[];
  private readonly log: number;

  constructor(n: number, adj: readonly number[][]) {
    this.depth = new Int32Array(n);
    let log = 1;
    while ((1 << log) <= n) log++;
    this.log = log;
    this.up = Array.from({ length: log }, () => new Int32Array(n));
    const parent = new Int32Array(n).fill(-1);
    parent[0] = 0;
    const order: number[] = [0];
    for (let h = 0; h < order.length; h++) {
      const u = order[h];
      for (const v of adj[u]) {
        if (v === parent[u]) continue;
        parent[v] = u;
        this.depth[v] = this.depth[u] + 1;
        order.push(v);
      }
    }
    this.up[0] = parent;
    for (let k = 1; k < log; k++) {
      for (let v = 0; v < n; v++) {
        this.up[k][v] = this.up[k - 1][this.up[k - 1][v]];
      }
    }
  }

  public lca(a: number, b: number): number {
    let u = a;
    let v = b;
    if (this.depth[u] < this.depth[v]) {
      const tmp = u;
      u = v;
      v = tmp;
    }
    const diff = this.depth[u] - this.depth[v];
    for (let k = 0; k < this.log; k++) {
      if (((diff >> k) & 1) !== 0) u = this.up[k][u];
    }
    if (u === v) return u;
    for (let k = this.log - 1; k >= 0; k--) {
      if (this.up[k][u] !== this.up[k][v]) {
        u = this.up[k][u];
        v = this.up[k][v];
      }
    }
    return this.up[0][u];
  }

  public distance(a: number, b: number): number {
    return this.depth[a] + this.depth[b] - 2 * this.depth[this.lca(a, b)];
  }

  public path(q: TreeQuery): number {
    return this.distance(q.u, q.v);
  }
}
