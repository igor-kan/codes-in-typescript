import { RbStats } from "./types.js";

interface RbNode {
  key: number;
  left: RbNode | null;
  right: RbNode | null;
  red: boolean;
}

export class RedBlackTree {
  private root: RbNode | null = null;
  private count = 0;

  private static isRed(node: RbNode | null): boolean {
    return node !== null && node.red;
  }

  private static rotateLeft(h: RbNode): RbNode {
    const x = h.right;
    if (x === null) return h;
    h.right = x.left;
    x.left = h;
    x.red = h.red;
    h.red = true;
    return x;
  }

  private static rotateRight(h: RbNode): RbNode {
    const x = h.left;
    if (x === null) return h;
    h.left = x.right;
    x.right = h;
    x.red = h.red;
    h.red = true;
    return x;
  }

  private static flipColors(h: RbNode): void {
    h.red = !h.red;
    if (h.left !== null) h.left.red = !h.left.red;
    if (h.right !== null) h.right.red = !h.right.red;
  }

  private insertNode(h: RbNode | null, key: number): RbNode {
    if (h === null) return { key, left: null, right: null, red: true };
    if (key < h.key) h.left = this.insertNode(h.left, key);
    else if (key > h.key) h.right = this.insertNode(h.right, key);
    else return h;
    if (RedBlackTree.isRed(h.right) && !RedBlackTree.isRed(h.left)) {
      h = RedBlackTree.rotateLeft(h);
    }
    if (h.left !== null && RedBlackTree.isRed(h.left) && RedBlackTree.isRed(h.left.left)) {
      h = RedBlackTree.rotateRight(h);
    }
    if (RedBlackTree.isRed(h.left) && RedBlackTree.isRed(h.right)) {
      RedBlackTree.flipColors(h);
    }
    return h;
  }

  public insert(key: number): void {
    if (!Number.isFinite(key)) throw new Error("key must be finite");
    if (this.contains(key)) return;
    const root = this.insertNode(this.root, key);
    root.red = false;
    this.root = root;
    this.count++;
  }

  public contains(key: number): boolean {
    let node = this.root;
    while (node !== null) {
      if (key < node.key) node = node.left;
      else if (key > node.key) node = node.right;
      else return true;
    }
    return false;
  }

  public toArray(): number[] {
    const out: number[] = [];
    const walk = (node: RbNode | null): void => {
      if (node === null) return;
      walk(node.left);
      out.push(node.key);
      walk(node.right);
    };
    walk(this.root);
    return out;
  }

  private inspect(node: RbNode | null): number {
    if (node === null) return 1;
    if (node.red) {
      if ((node.left !== null && node.left.red) || (node.right !== null && node.right.red)) {
        return -1;
      }
    }
    const leftHeight = this.inspect(node.left);
    const rightHeight = this.inspect(node.right);
    if (leftHeight < 0 || rightHeight < 0 || leftHeight !== rightHeight) return -1;
    return leftHeight + (node.red ? 0 : 1);
  }

  public isValid(): boolean {
    if (this.root !== null && this.root.red) return false;
    if (this.inspect(this.root) < 0) return false;
    const ordered = this.toArray();
    for (let i = 1; i < ordered.length; i++) {
      if (ordered[i - 1] >= ordered[i]) return false;
    }
    return true;
  }

  public blackHeight(): number {
    return this.inspect(this.root);
  }

  public size(): number {
    return this.count;
  }

  public summary(): RbStats {
    return { size: this.count, blackHeight: this.blackHeight() };
  }
}
