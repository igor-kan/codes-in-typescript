import { PairingStats } from "./types.js";

interface PairingNode {
  key: number;
  child: PairingNode | null;
  sibling: PairingNode | null;
}

export class PairingHeap {
  private root: PairingNode | null = null;
  private count = 0;

  private static meld(a: PairingNode | null, b: PairingNode | null): PairingNode | null {
    if (a === null) return b;
    if (b === null) return a;
    let first = a;
    let second = b;
    if (second.key < first.key) {
      const swap = first;
      first = second;
      second = swap;
    }
    second.sibling = first.child;
    first.child = second;
    return first;
  }

  private static mergePass(first: PairingNode | null): PairingNode | null {
    if (first === null) return null;
    const merged: PairingNode[] = [];
    let cursor: PairingNode | null = first;
    while (cursor !== null) {
      const partner: PairingNode | null = cursor.sibling;
      if (partner === null) {
        merged.push(cursor);
        cursor = null;
      } else {
        const next: PairingNode | null = partner.sibling;
        cursor.sibling = null;
        partner.sibling = null;
        merged.push(PairingHeap.meld(cursor, partner) as PairingNode);
        cursor = next;
      }
    }
    let result: PairingNode | null = merged[merged.length - 1];
    for (let i = merged.length - 2; i >= 0; i--) {
      result = PairingHeap.meld(merged[i], result);
    }
    return result;
  }

  public insert(key: number): void {
    if (!Number.isFinite(key)) throw new Error("key must be finite");
    const node: PairingNode = { key, child: null, sibling: null };
    this.root = PairingHeap.meld(this.root, node);
    this.count++;
  }

  public meldWith(other: PairingHeap): void {
    this.root = PairingHeap.meld(this.root, other.root);
    this.count += other.count;
    other.root = null;
    other.count = 0;
  }

  public peek(): number {
    if (this.root === null) throw new Error("heap is empty");
    return this.root.key;
  }

  public extractMin(): number {
    if (this.root === null) throw new Error("heap is empty");
    const value = this.root.key;
    this.root = PairingHeap.mergePass(this.root.child);
    this.count--;
    return value;
  }

  public isEmpty(): boolean {
    return this.root === null;
  }

  public size(): number {
    return this.count;
  }

  public drainSorted(): number[] {
    const out: number[] = [];
    while (!this.isEmpty()) out.push(this.extractMin());
    return out;
  }

  public summary(): PairingStats {
    return { size: this.count, rootKey: this.root === null ? null : this.root.key };
  }
}
