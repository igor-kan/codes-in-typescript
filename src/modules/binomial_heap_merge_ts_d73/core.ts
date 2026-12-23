import { HeapStats } from "./types.js";

interface HeapNode {
  key: number;
  degree: number;
  children: HeapNode[];
}

function link(a: HeapNode, b: HeapNode): HeapNode {
  if (a.key <= b.key) {
    a.children.push(b);
    a.degree++;
    return a;
  }
  b.children.push(a);
  b.degree++;
  return b;
}

export class BinomialHeap {
  private roots: HeapNode[] = [];
  private count = 0;

  private static combine(nodes: HeapNode[]): HeapNode[] {
    const byDegree = new Map<number, HeapNode>();
    for (const node of nodes) {
      let cur = node;
      while (true) {
        const existing = byDegree.get(cur.degree);
        if (existing === undefined) {
          byDegree.set(cur.degree, cur);
          break;
        }
        byDegree.delete(cur.degree);
        cur = link(existing, cur);
      }
    }
    return Array.from(byDegree.values());
  }

  public insert(key: number): void {
    if (!Number.isFinite(key)) {
      throw new Error("key must be a finite number");
    }
    const leaf: HeapNode = { key, degree: 0, children: [] };
    this.roots = BinomialHeap.combine(this.roots.concat([leaf]));
    this.count++;
  }

  public meld(other: BinomialHeap): void {
    if (other === this) {
      throw new Error("cannot meld a heap with itself");
    }
    this.roots = BinomialHeap.combine(this.roots.concat(other.roots));
    this.count += other.count;
    other.roots = [];
    other.count = 0;
  }

  public peek(): number {
    if (this.count === 0) {
      throw new Error("heap is empty");
    }
    let best = this.roots[0].key;
    for (let i = 1; i < this.roots.length; i++) {
      if (this.roots[i].key < best) best = this.roots[i].key;
    }
    return best;
  }

  public extractMin(): number {
    if (this.count === 0) {
      throw new Error("heap is empty");
    }
    let bestIdx = 0;
    for (let i = 1; i < this.roots.length; i++) {
      if (this.roots[i].key < this.roots[bestIdx].key) bestIdx = i;
    }
    const best = this.roots[bestIdx];
    const rest = this.roots.filter((_, idx) => idx !== bestIdx).concat(best.children);
    this.roots = BinomialHeap.combine(rest);
    this.count--;
    return best.key;
  }

  public size(): number {
    return this.count;
  }

  public stats(): HeapStats {
    const size = this.count;
    const minKey = size === 0 ? Number.NaN : this.peek();
    return { size, minKey };
  }
}
