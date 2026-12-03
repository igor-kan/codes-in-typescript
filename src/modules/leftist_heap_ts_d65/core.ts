import { LeftistStats } from "./types.js";

interface HeapNode {
  key: number;
  left: HeapNode | null;
  right: HeapNode | null;
  npl: number;
}

function nullPathLength(node: HeapNode | null): number {
  return node === null ? 0 : node.npl;
}

function meldNodes(a: HeapNode | null, b: HeapNode | null): HeapNode | null {
  if (a === null) return b;
  if (b === null) return a;
  const first = a.key <= b.key ? a : b;
  const second = a.key <= b.key ? b : a;
  const mergedRight = meldNodes(first.right, second);
  const left = first.left;
  const useSwap = nullPathLength(left) < nullPathLength(mergedRight);
  const nextLeft = useSwap ? mergedRight : left;
  const nextRight = useSwap ? left : mergedRight;
  return {
    key: first.key,
    left: nextLeft,
    right: nextRight,
    npl: 1 + Math.min(nullPathLength(nextLeft), nullPathLength(nextRight)),
  };
}

export class LeftistHeap {
  private constructor(
    private readonly root: HeapNode | null,
    private readonly count: number,
  ) {}

  public static empty(): LeftistHeap {
    return new LeftistHeap(null, 0);
  }

  public static fromValues(values: readonly number[]): LeftistHeap {
    let heap = LeftistHeap.empty();
    for (const value of values) heap = heap.insert(value);
    return heap;
  }

  public insert(key: number): LeftistHeap {
    if (!Number.isFinite(key)) throw new Error("key must be finite");
    const singleton: HeapNode = { key, left: null, right: null, npl: 1 };
    return new LeftistHeap(meldNodes(this.root, singleton), this.count + 1);
  }

  public meld(other: LeftistHeap): LeftistHeap {
    return new LeftistHeap(meldNodes(this.root, other.root), this.count + other.count);
  }

  public peek(): number {
    if (this.root === null) throw new Error("heap is empty");
    return this.root.key;
  }

  public extractMin(): { readonly min: number; readonly rest: LeftistHeap } {
    if (this.root === null) throw new Error("heap is empty");
    const rest = new LeftistHeap(
      meldNodes(this.root.left, this.root.right),
      this.count - 1,
    );
    return { min: this.root.key, rest };
  }

  public size(): number {
    return this.count;
  }

  public toSortedArray(): number[] {
    const out: number[] = [];
    let heap: LeftistHeap = this;
    while (heap.size() > 0) {
      const step = heap.extractMin();
      out.push(step.min);
      heap = step.rest;
    }
    return out;
  }

  public summary(): LeftistStats {
    return {
      size: this.count,
      rootKey: this.root === null ? null : this.root.key,
      nullPathLength: nullPathLength(this.root),
    };
  }
}
