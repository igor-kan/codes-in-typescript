import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
import type { TreeNodeLike } from "./types.js";

let seed = 690100;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const insert = (root: TreeNodeLike | null, value: number): TreeNodeLike => {
  if (root === null) return { value, left: null, right: null };
  if (value < root.value) root.left = insert(root.left, value);
  else root.right = insert(root.right, value);
  return root;
};
const collect = (node: TreeNodeLike | null, out: number[]): void => {
  if (node === null) return;
  collect(node.left, out);
  out.push(node.value);
  collect(node.right, out);
};
for (let trial = 0; trial < 160; trial++) {
  const n = rnd() % 40;
  let root: TreeNodeLike | null = null;
  for (let i = 0; i < n; i++) root = insert(root, (rnd() % 50) - 25);
  const expected: number[] = [];
  collect(root, expected);
  const result = Core.morrisInorder(root);
  assert.deepEqual(result.values, expected);
  ensureTrue(result.rotations <= Math.max(0, n - 1), "rotations bounded by nodes minus one");
  if (n > 0) {
    for (let i = 1; i < result.values.length; i++) {
      ensureTrue(result.values[i] >= result.values[i - 1], "inorder is nondecreasing");
    }
  }
}
