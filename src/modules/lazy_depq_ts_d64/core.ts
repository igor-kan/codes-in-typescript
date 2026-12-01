import { DepqStats } from "./types.js";

interface Entry {
  readonly value: number;
  readonly id: number;
}

export class DoubleEndedPriorityQueue {
  private readonly minTree: Entry[] = [];
  private readonly maxTree: Entry[] = [];
  private readonly alive: boolean[] = [];
  private live = 0;
  private nextId = 0;

  private static before(a: Entry, b: Entry): boolean {
    return a.value < b.value || (a.value === b.value && a.id < b.id);
  }

  private static after(a: Entry, b: Entry): boolean {
    return a.value > b.value || (a.value === b.value && a.id > b.id);
  }

  private static swap(items: Entry[], i: number, j: number): void {
    const tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
  }

  private upMin(index: number): void {
    let idx = index;
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (!DoubleEndedPriorityQueue.before(this.minTree[idx], this.minTree[parent])) break;
      DoubleEndedPriorityQueue.swap(this.minTree, idx, parent);
      idx = parent;
    }
  }

  private downMin(index: number): void {
    let idx = index;
    const n = this.minTree.length;
    for (;;) {
      const left = idx * 2 + 1;
      if (left >= n) break;
      let pick = left;
      const right = left + 1;
      if (right < n && DoubleEndedPriorityQueue.before(this.minTree[right], this.minTree[left])) {
        pick = right;
      }
      if (!DoubleEndedPriorityQueue.before(this.minTree[pick], this.minTree[idx])) break;
      DoubleEndedPriorityQueue.swap(this.minTree, idx, pick);
      idx = pick;
    }
  }

  private upMax(index: number): void {
    let idx = index;
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (!DoubleEndedPriorityQueue.after(this.maxTree[idx], this.maxTree[parent])) break;
      DoubleEndedPriorityQueue.swap(this.maxTree, idx, parent);
      idx = parent;
    }
  }

  private downMax(index: number): void {
    let idx = index;
    const n = this.maxTree.length;
    for (;;) {
      const left = idx * 2 + 1;
      if (left >= n) break;
      let pick = left;
      const right = left + 1;
      if (right < n && DoubleEndedPriorityQueue.after(this.maxTree[right], this.maxTree[left])) {
        pick = right;
      }
      if (!DoubleEndedPriorityQueue.after(this.maxTree[pick], this.maxTree[idx])) break;
      DoubleEndedPriorityQueue.swap(this.maxTree, idx, pick);
      idx = pick;
    }
  }

  public insert(value: number): void {
    if (!Number.isFinite(value)) {
      throw new Error("cannot insert a non-finite value");
    }
    const id = this.nextId++;
    const entry: Entry = { value, id };
    this.alive.push(true);
    this.live++;
    this.minTree.push(entry);
    this.upMin(this.minTree.length - 1);
    this.maxTree.push(entry);
    this.upMax(this.maxTree.length - 1);
  }

  private pruneMin(): void {
    while (this.minTree.length > 0 && !this.alive[this.minTree[0].id]) {
      DoubleEndedPriorityQueue.swap(this.minTree, 0, this.minTree.length - 1);
      this.minTree.pop();
      if (this.minTree.length > 0) this.downMin(0);
    }
  }

  private pruneMax(): void {
    while (this.maxTree.length > 0 && !this.alive[this.maxTree[0].id]) {
      DoubleEndedPriorityQueue.swap(this.maxTree, 0, this.maxTree.length - 1);
      this.maxTree.pop();
      if (this.maxTree.length > 0) this.downMax(0);
    }
  }

  public min(): number {
    this.pruneMin();
    if (this.minTree.length === 0) throw new Error("empty queue");
    return this.minTree[0].value;
  }

  public max(): number {
    this.pruneMax();
    if (this.maxTree.length === 0) throw new Error("empty queue");
    return this.maxTree[0].value;
  }

  public extractMin(): number {
    this.pruneMin();
    if (this.minTree.length === 0) throw new Error("empty queue");
    const top = this.minTree[0];
    DoubleEndedPriorityQueue.swap(this.minTree, 0, this.minTree.length - 1);
    this.minTree.pop();
    if (this.minTree.length > 0) this.downMin(0);
    this.alive[top.id] = false;
    this.live--;
    return top.value;
  }

  public extractMax(): number {
    this.pruneMax();
    if (this.maxTree.length === 0) throw new Error("empty queue");
    const top = this.maxTree[0];
    DoubleEndedPriorityQueue.swap(this.maxTree, 0, this.maxTree.length - 1);
    this.maxTree.pop();
    if (this.maxTree.length > 0) this.downMax(0);
    this.alive[top.id] = false;
    this.live--;
    return top.value;
  }

  public size(): number {
    return this.live;
  }

  public summary(): DepqStats {
    return { size: this.live };
  }
}
