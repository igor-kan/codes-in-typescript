import { PersistentStats } from "./types.js";

export class PersistentSegmentTree {
  private readonly length: number;
  private readonly base: number[];
  private readonly leftChild: number[] = [];
  private readonly rightChild: number[] = [];
  private readonly sums: number[] = [];
  private readonly roots: number[] = [];

  constructor(values: readonly number[]) {
    this.base = Array.from(values);
    this.length = this.base.length;
    for (const value of this.base) {
      if (!Number.isFinite(value)) throw new Error("values must be finite");
    }
    if (this.length > 0) this.roots.push(this.build(0, this.length));
    else this.roots.push(-1);
  }

  private newNode(left: number, right: number, sum: number): number {
    this.leftChild.push(left);
    this.rightChild.push(right);
    this.sums.push(sum);
    return this.sums.length - 1;
  }

  private build(lo: number, hi: number): number {
    if (hi - lo === 1) return this.newNode(-1, -1, this.base[lo]);
    const mid = (lo + hi) >> 1;
    const left = this.build(lo, mid);
    const right = this.build(mid, hi);
    return this.newNode(left, right, this.sums[left] + this.sums[right]);
  }

  private total(node: number): number {
    return node === -1 ? 0 : this.sums[node];
  }

  private updateNode(prev: number, lo: number, hi: number, position: number, value: number): number {
    if (hi - lo === 1) return this.newNode(-1, -1, value);
    const mid = (lo + hi) >> 1;
    if (position < mid) {
      const left = this.updateNode(this.leftChild[prev], lo, mid, position, value);
      return this.newNode(left, this.rightChild[prev], this.total(left) + this.total(this.rightChild[prev]));
    }
    const right = this.updateNode(this.rightChild[prev], mid, hi, position, value);
    return this.newNode(this.leftChild[prev], right, this.total(this.leftChild[prev]) + this.total(right));
  }

  public update(version: number, position: number, value: number): number {
    if (!Number.isInteger(version) || version < 0 || version >= this.roots.length) {
      throw new Error("unknown version");
    }
    if (this.length === 0) throw new Error("cannot update an empty tree");
    if (!Number.isInteger(position) || position < 0 || position >= this.length) {
      throw new Error("position out of range");
    }
    if (!Number.isFinite(value)) throw new Error("value must be finite");
    const root = this.updateNode(this.roots[version], 0, this.length, position, value);
    this.roots.push(root);
    return this.roots.length - 1;
  }

  private queryNode(node: number, lo: number, hi: number, ql: number, qr: number): number {
    if (node === -1 || qr <= lo || hi <= ql) return 0;
    if (ql <= lo && hi <= qr) return this.sums[node];
    const mid = (lo + hi) >> 1;
    return this.queryNode(this.leftChild[node], lo, mid, ql, qr) +
      this.queryNode(this.rightChild[node], mid, hi, ql, qr);
  }

  public query(version: number, left: number, right: number): number {
    if (!Number.isInteger(version) || version < 0 || version >= this.roots.length) {
      throw new Error("unknown version");
    }
    if (!Number.isInteger(left) || !Number.isInteger(right) || left < 0 || right > this.length || left > right) {
      throw new Error("invalid query range");
    }
    if (left === right) return 0;
    return this.queryNode(this.roots[version], 0, this.length, left, right);
  }

  public versionCount(): number {
    return this.roots.length;
  }

  public summary(): PersistentStats {
    return { versions: this.roots.length, length: this.length, nodes: this.sums.length };
  }
}
