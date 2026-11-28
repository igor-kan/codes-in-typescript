import { RankStat } from "./types.js";

class AvlNode {
  public height = 1;
  public size = 1;
  public left: AvlNode | null = null;
  public right: AvlNode | null = null;
  constructor(public readonly key: number, public count = 1) {}
}

export class AvlOrderStat {
  private root: AvlNode | null = null;
  private distinctCount = 0;

  private h(n: AvlNode | null): number {
    return n ? n.height : 0;
  }

  private sz(n: AvlNode | null): number {
    return n ? n.size : 0;
  }

  private fix(n: AvlNode): void {
    n.height = 1 + Math.max(this.h(n.left), this.h(n.right));
    n.size = n.count + this.sz(n.left) + this.sz(n.right);
  }

  private rotRight(y: AvlNode): AvlNode {
    const x = y.left!;
    y.left = x.right;
    x.right = y;
    this.fix(y);
    this.fix(x);
    return x;
  }

  private rotLeft(x: AvlNode): AvlNode {
    const y = x.right!;
    x.right = y.left;
    y.left = x;
    this.fix(x);
    this.fix(y);
    return y;
  }

  private rebalance(n: AvlNode): AvlNode {
    this.fix(n);
    const bf = this.h(n.left) - this.h(n.right);
    if (bf > 1) {
      if (this.h(n.left!.left) < this.h(n.left!.right)) n.left = this.rotLeft(n.left!);
      return this.rotRight(n);
    }
    if (bf < -1) {
      if (this.h(n.right!.right) < this.h(n.right!.left)) n.right = this.rotRight(n.right!);
      return this.rotLeft(n);
    }
    return n;
  }

  public insert(key: number): void {
    this.root = this.ins(this.root, key);
  }

  private ins(n: AvlNode | null, key: number): AvlNode {
    if (!n) {
      this.distinctCount++;
      return new AvlNode(key);
    }
    if (key === n.key) n.count++;
    else if (key < n.key) n.left = this.ins(n.left, key);
    else n.right = this.ins(n.right, key);
    return this.rebalance(n);
  }

  public rank(key: number): number {
    let n = this.root;
    let res = 0;
    while (n) {
      if (key <= n.key) {
        n = n.left;
      } else {
        res += this.sz(n.left) + n.count;
        n = n.right;
      }
    }
    return res;
  }

  public select(k: number): number {
    let n = this.root;
    let idx = k;
    while (n) {
      const ls = this.sz(n.left);
      if (idx < ls) {
        n = n.left;
      } else if (idx < ls + n.count) {
        return n.key;
      } else {
        idx -= ls + n.count;
        n = n.right;
      }
    }
    throw new Error("select index out of bounds");
  }

  public size(): number {
    return this.sz(this.root);
  }

  public stats(): RankStat {
    return { size: this.size(), distinct: this.distinctCount };
  }
}
