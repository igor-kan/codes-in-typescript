import { PathQuery } from "./types.js";

export class HeavyLightPathSum {
  private readonly n: number;
  private readonly adj: readonly number[][];
  private readonly values: readonly number[];
  private readonly parentArr: Int32Array;
  private readonly depthArr: Int32Array;
  private readonly sizeArr: Int32Array;
  private readonly heavy: Int32Array;
  private readonly headArr: Int32Array;
  private readonly pos: Int32Array;
  private readonly base: Float64Array;
  private readonly bit: Float64Array;
  private cursor = 0;

  constructor(n: number, adj: readonly number[][], values: readonly number[]) {
    this.n = n;
    this.adj = adj;
    this.values = values;
    this.parentArr = new Int32Array(n).fill(-1);
    this.depthArr = new Int32Array(n);
    this.sizeArr = new Int32Array(n);
    this.heavy = new Int32Array(n).fill(-1);
    this.headArr = new Int32Array(n);
    this.pos = new Int32Array(n);
    this.base = new Float64Array(n);
    this.bit = new Float64Array(n + 1);
    this.dfsSize(0, -1);
    this.decompose(0, 0);
    for (let p = 0; p < n; p++) this.bitAdd(p, this.base[p]);
  }

  private dfsSize(u: number, p: number): number {
    this.parentArr[u] = p;
    let total = 1;
    let best = 0;
    for (const v of this.adj[u]) {
      if (v === p) continue;
      this.depthArr[v] = this.depthArr[u] + 1;
      const sz = this.dfsSize(v, u);
      if (sz > best) {
        best = sz;
        this.heavy[u] = v;
      }
      total += sz;
    }
    this.sizeArr[u] = total;
    return total;
  }

  private decompose(u: number, h: number): void {
    this.headArr[u] = h;
    this.pos[u] = this.cursor;
    this.base[this.cursor] = this.values[u];
    this.cursor++;
    const hv = this.heavy[u];
    if (hv !== -1) this.decompose(hv, h);
    for (const v of this.adj[u]) {
      if (v !== this.parentArr[u] && v !== hv) this.decompose(v, v);
    }
  }

  private bitAdd(idx: number, delta: number): void {
    for (let i = idx + 1; i <= this.n; i += i & -i) this.bit[i] += delta;
  }

  private bitPrefix(end: number): number {
    let s = 0;
    for (let i = end; i > 0; i -= i & -i) s += this.bit[i];
    return s;
  }

  private rangeSum(l: number, r: number): number {
    return this.bitPrefix(r + 1) - this.bitPrefix(l);
  }

  public pathSum(a: number, b: number): number {
    let u = a;
    let v = b;
    let total = 0;
    while (this.headArr[u] !== this.headArr[v]) {
      if (this.depthArr[this.headArr[u]] < this.depthArr[this.headArr[v]]) {
        const tmp = u;
        u = v;
        v = tmp;
      }
      total += this.rangeSum(this.pos[this.headArr[u]], this.pos[u]);
      u = this.parentArr[this.headArr[u]];
    }
    if (this.depthArr[u] > this.depthArr[v]) {
      const tmp = u;
      u = v;
      v = tmp;
    }
    total += this.rangeSum(this.pos[u], this.pos[v]);
    return total;
  }

  public query(q: PathQuery): number {
    return this.pathSum(q.u, q.v);
  }

  public subtreeSize(u: number): number {
    return this.sizeArr[u];
  }
}
