import { CritbitNode } from "./types.js";

export class CritbitTree {
  private readonly nodes: CritbitNode[] = [];
  private root = -1;
  private count = 0;

  private static bitOf(s: string, p: number): boolean {
    const byte = p >> 3;
    const mask = 1 << (7 - (p & 7));
    const code = byte < s.length ? s.charCodeAt(byte) : 0;
    return (code & mask) !== 0;
  }

  private static firstDiff(a: string, b: string): number {
    let i = 0;
    while (i < a.length && i < b.length) {
      const x = a.charCodeAt(i) ^ b.charCodeAt(i);
      if (x !== 0) {
        let mask = 0x80;
        let off = 0;
        while ((x & mask) === 0) {
          mask >>= 1;
          off++;
        }
        return i * 8 + off;
      }
      i++;
    }
    const x = (i < a.length ? a.charCodeAt(i) : 0) ^ (i < b.length ? b.charCodeAt(i) : 0);
    if (x === 0) return -1;
    let mask = 0x80;
    let off = 0;
    while ((x & mask) === 0) {
      mask >>= 1;
      off++;
    }
    return i * 8 + off;
  }

  public insert(key: string): boolean {
    if (key.length === 0) {
      throw new Error("key must not be empty");
    }
    if (this.root === -1) {
      this.root = this.nodes.length;
      this.nodes.push({ p: Number.MAX_SAFE_INTEGER, left: -1, right: -1, key, leaf: true });
      this.count = 1;
      return true;
    }
    let cur = this.root;
    while (!this.nodes[cur].leaf) {
      const node = this.nodes[cur];
      cur = CritbitTree.bitOf(key, node.p) ? node.right : node.left;
    }
    const existing = this.nodes[cur];
    if (existing.key === key) return false;
    const p = CritbitTree.firstDiff(existing.key, key);
    if (p < 0) return false;
    let parent = -1;
    let wentRight = false;
    let node = this.root;
    while (!this.nodes[node].leaf && this.nodes[node].p < p) {
      parent = node;
      wentRight = CritbitTree.bitOf(key, this.nodes[node].p);
      node = wentRight ? this.nodes[node].right : this.nodes[node].left;
    }
    const leafIdx = this.nodes.length;
    this.nodes.push({ p: Number.MAX_SAFE_INTEGER, left: -1, right: -1, key, leaf: true });
    const keyRight = CritbitTree.bitOf(key, p);
    const branchIdx = this.nodes.length;
    this.nodes.push({
      p,
      key: "",
      leaf: false,
      left: keyRight ? node : leafIdx,
      right: keyRight ? leafIdx : node,
    });
    if (parent === -1) this.root = branchIdx;
    else if (wentRight) this.nodes[parent].right = branchIdx;
    else this.nodes[parent].left = branchIdx;
    this.count++;
    return true;
  }

  public contains(key: string): boolean {
    if (this.root === -1) return false;
    let cur = this.root;
    while (!this.nodes[cur].leaf) {
      const node = this.nodes[cur];
      cur = CritbitTree.bitOf(key, node.p) ? node.right : node.left;
    }
    return this.nodes[cur].key === key;
  }

  public size(): number {
    return this.count;
  }
}
