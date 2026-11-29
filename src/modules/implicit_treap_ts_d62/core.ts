import { TreapStats } from "./types.js";

class TreapNode {
  public left: TreapNode | null = null;
  public right: TreapNode | null = null;
  public size = 1;
  public sum: number;
  public rev = false;
  constructor(public readonly value: number, public readonly prio: number) {
    this.sum = value;
  }
}

function nodeSize(n: TreapNode | null): number {
  return n === null ? 0 : n.size;
}

function nodeSum(n: TreapNode | null): number {
  return n === null ? 0 : n.sum;
}

function pull(n: TreapNode): void {
  n.size = 1 + nodeSize(n.left) + nodeSize(n.right);
  n.sum = n.value + nodeSum(n.left) + nodeSum(n.right);
}

function applyRev(n: TreapNode | null): void {
  if (n === null) return;
  const tmp = n.left;
  n.left = n.right;
  n.right = tmp;
  n.rev = !n.rev;
}

function push(n: TreapNode): void {
  if (!n.rev) return;
  applyRev(n.left);
  applyRev(n.right);
  n.rev = false;
}

function split(n: TreapNode | null, k: number): [TreapNode | null, TreapNode | null] {
  if (n === null) return [null, null];
  push(n);
  const lsize = nodeSize(n.left);
  if (k <= lsize) {
    const parts = split(n.left, k);
    n.left = parts[1];
    pull(n);
    return [parts[0], n];
  }
  const parts = split(n.right, k - lsize - 1);
  n.right = parts[0];
  pull(n);
  return [n, parts[1]];
}

function merge(a: TreapNode | null, b: TreapNode | null): TreapNode | null {
  if (a === null) return b;
  if (b === null) return a;
  if (a.prio >= b.prio) {
    push(a);
    a.right = merge(a.right, b);
    pull(a);
    return a;
  }
  push(b);
  b.left = merge(a, b.left);
  pull(b);
  return b;
}

export class ImplicitTreap {
  private root: TreapNode | null = null;
  private rngState: number;

  constructor(seed = 0x9e3779b9) {
    this.rngState = seed >>> 0;
  }

  private nextPriority(): number {
    this.rngState = (Math.imul(this.rngState, 1664525) + 1013904223) >>> 0;
    return this.rngState;
  }

  public append(value: number): void {
    this.root = merge(this.root, new TreapNode(value, this.nextPriority()));
  }

  public size(): number {
    return nodeSize(this.root);
  }

  public stats(): TreapStats {
    return { size: nodeSize(this.root), sum: nodeSum(this.root) };
  }

  public rangeSum(left: number, right: number): number {
    if (left < 0 || left > right || right >= this.size()) return 0;
    const head = split(this.root, left);
    const mid = split(head[1], right - left + 1);
    const total = nodeSum(mid[0]);
    this.root = merge(head[0], merge(mid[0], mid[1]));
    return total;
  }

  public reverseRange(left: number, right: number): void {
    if (left < 0 || left >= right || right >= this.size()) return;
    const head = split(this.root, left);
    const mid = split(head[1], right - left + 1);
    applyRev(mid[0]);
    this.root = merge(head[0], merge(mid[0], mid[1]));
  }

  public toArray(): number[] {
    const out: number[] = [];
    const walk = (n: TreapNode | null): void => {
      if (n === null) return;
      push(n);
      walk(n.left);
      out.push(n.value);
      walk(n.right);
    };
    walk(this.root);
    return out;
  }
}
