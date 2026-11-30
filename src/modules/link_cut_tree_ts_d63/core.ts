import { ForestStats, NodeId } from "./types.js";

export class LinkCutTree {
  private readonly left: Int32Array;
  private readonly right: Int32Array;
  private readonly parent: Int32Array;
  private readonly rev: Uint8Array;
  private readonly value: Float64Array;
  private readonly sum: Float64Array;
  private readonly total: number;

  constructor(n: number) {
    if (!Number.isInteger(n) || n < 0) {
      throw new Error("node count must be a non-negative integer");
    }
    this.total = n;
    this.left = new Int32Array(n).fill(-1);
    this.right = new Int32Array(n).fill(-1);
    this.parent = new Int32Array(n).fill(-1);
    this.rev = new Uint8Array(n);
    this.value = new Float64Array(n);
    this.sum = new Float64Array(n);
  }

  private isRoot(x: NodeId): boolean {
    const p = this.parent[x];
    return p === -1 || (this.left[p] !== x && this.right[p] !== x);
  }

  private push(x: NodeId): void {
    if (this.rev[x] === 0) return;
    const l = this.left[x];
    const r = this.right[x];
    this.left[x] = r;
    this.right[x] = l;
    if (l !== -1) this.rev[l] ^= 1;
    if (r !== -1) this.rev[r] ^= 1;
    this.rev[x] = 0;
  }

  private pull(x: NodeId): void {
    let s = this.value[x];
    const l = this.left[x];
    const r = this.right[x];
    if (l !== -1) s += this.sum[l];
    if (r !== -1) s += this.sum[r];
    this.sum[x] = s;
  }

  private rotate(x: NodeId): void {
    const p = this.parent[x];
    const g = this.parent[p];
    if (!this.isRoot(p)) {
      if (this.left[g] === p) this.left[g] = x;
      else this.right[g] = x;
    }
    this.parent[x] = g;
    if (this.left[p] === x) {
      const b = this.right[x];
      this.left[p] = b;
      if (b !== -1) this.parent[b] = p;
      this.right[x] = p;
    } else {
      const b = this.left[x];
      this.right[p] = b;
      if (b !== -1) this.parent[b] = p;
      this.left[x] = p;
    }
    this.parent[p] = x;
    this.pull(p);
    this.pull(x);
  }

  private splay(x: NodeId): void {
    const stack: NodeId[] = [];
    let y = x;
    stack.push(y);
    while (!this.isRoot(y)) {
      y = this.parent[y];
      stack.push(y);
    }
    for (let i = stack.length - 1; i >= 0; i--) this.push(stack[i]);
    while (!this.isRoot(x)) {
      const p = this.parent[x];
      const g = this.parent[p];
      if (!this.isRoot(p)) {
        if ((this.left[p] === x) === (this.left[g] === p)) this.rotate(p);
        else this.rotate(x);
      }
      this.rotate(x);
    }
  }

  private access(x: NodeId): void {
    let last = -1;
    let y = x;
    while (y !== -1) {
      this.splay(y);
      this.right[y] = last;
      this.pull(y);
      last = y;
      y = this.parent[y];
    }
    this.splay(x);
  }

  private makeRoot(x: NodeId): void {
    this.access(x);
    this.rev[x] ^= 1;
  }

  public findRoot(x: NodeId): NodeId {
    this.access(x);
    let y = x;
    this.push(y);
    while (this.left[y] !== -1) {
      y = this.left[y];
      this.push(y);
    }
    this.splay(y);
    return y;
  }

  public connected(a: NodeId, b: NodeId): boolean {
    return this.findRoot(a) === this.findRoot(b);
  }

  public link(a: NodeId, b: NodeId): void {
    this.makeRoot(a);
    this.parent[a] = b;
  }

  public cut(a: NodeId, b: NodeId): void {
    this.makeRoot(a);
    this.access(b);
    if (this.left[b] === a && this.right[a] === -1) {
      this.left[b] = -1;
      this.parent[a] = -1;
      this.pull(b);
    }
  }

  public setValue(node: NodeId, v: number): void {
    this.access(node);
    this.value[node] = v;
    this.pull(node);
  }

  public pathSum(a: NodeId, b: NodeId): number {
    this.makeRoot(a);
    this.access(b);
    return this.sum[b];
  }

  public summary(): ForestStats {
    let components = 0;
    for (let i = 0; i < this.total; i++) {
      if (this.findRoot(i) === i) components++;
    }
    return { nodes: this.total, components };
  }
}
