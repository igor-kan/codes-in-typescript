import { SplayStats } from "./types.js";

interface SplayNode {
  key: number;
  left: SplayNode | null;
  right: SplayNode | null;
  parent: SplayNode | null;
}

export class SplayTree {
  private root: SplayNode | null = null;
  private count = 0;

  private static rotate(x: SplayNode): void {
    const p = x.parent;
    if (p === null) return;
    const g = p.parent;
    if (p.left === x) {
      const beta = x.right;
      p.left = beta;
      if (beta !== null) beta.parent = p;
      x.right = p;
    } else {
      const beta = x.left;
      p.right = beta;
      if (beta !== null) beta.parent = p;
      x.left = p;
    }
    p.parent = x;
    x.parent = g;
    if (g !== null) {
      if (g.left === p) g.left = x;
      else g.right = x;
    }
  }

  private splay(x: SplayNode): void {
    while (x.parent !== null) {
      const p = x.parent;
      const g = p.parent;
      if (g === null) {
        SplayTree.rotate(x);
      } else if ((g.left === p) === (p.left === x)) {
        SplayTree.rotate(p);
        SplayTree.rotate(x);
      } else {
        SplayTree.rotate(x);
        SplayTree.rotate(x);
      }
    }
    this.root = x;
  }

  private findNode(key: number): SplayNode | null {
    let node = this.root;
    let last: SplayNode | null = null;
    while (node !== null) {
      last = node;
      if (key < node.key) node = node.left;
      else if (key > node.key) node = node.right;
      else {
        this.splay(node);
        return node;
      }
    }
    if (last !== null) this.splay(last);
    return null;
  }

  public insert(key: number): boolean {
    if (!Number.isFinite(key)) throw new Error("key must be finite");
    if (this.root === null) {
      this.root = { key, left: null, right: null, parent: null };
      this.count = 1;
      return true;
    }
    let node = this.root;
    for (;;) {
      if (key === node.key) {
        this.splay(node);
        return false;
      }
      if (key < node.key) {
        if (node.left === null) {
          const leaf: SplayNode = { key, left: null, right: null, parent: node };
          node.left = leaf;
          this.count++;
          this.splay(leaf);
          return true;
        }
        node = node.left;
      } else {
        if (node.right === null) {
          const leaf: SplayNode = { key, left: null, right: null, parent: node };
          node.right = leaf;
          this.count++;
          this.splay(leaf);
          return true;
        }
        node = node.right;
      }
    }
  }

  public contains(key: number): boolean {
    return this.findNode(key) !== null;
  }

  public delete(key: number): boolean {
    const node = this.findNode(key);
    if (node === null) return false;
    const left = node.left;
    const right = node.right;
    if (left === null) {
      this.root = right;
      if (right !== null) right.parent = null;
    } else {
      left.parent = null;
      let max = left;
      while (max.right !== null) max = max.right;
      this.root = left;
      this.splay(max);
      max.right = right;
      if (right !== null) right.parent = max;
    }
    this.count--;
    return true;
  }

  public toArray(): number[] {
    const out: number[] = [];
    const stack: SplayNode[] = [];
    let node = this.root;
    while (node !== null || stack.length > 0) {
      while (node !== null) {
        stack.push(node);
        node = node.left;
      }
      node = stack.pop() as SplayNode;
      out.push(node.key);
      node = node.right;
    }
    return out;
  }

  public size(): number {
    return this.count;
  }

  public height(): number {
    if (this.root === null) return 0;
    let best = 0;
    const stack: Array<[SplayNode, number]> = [[this.root, 1]];
    while (stack.length > 0) {
      const frame = stack.pop() as [SplayNode, number];
      const node = frame[0];
      const depth = frame[1];
      if (depth > best) best = depth;
      if (node.left !== null) stack.push([node.left, depth + 1]);
      if (node.right !== null) stack.push([node.right, depth + 1]);
    }
    return best;
  }

  public summary(): SplayStats {
    return { size: this.count, height: this.height() };
  }
}
