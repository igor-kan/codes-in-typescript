import { TraversalSummary, TreeNodeLike } from "./types.js";

export function morrisInorder(root: TreeNodeLike | null): TraversalSummary {
  const values: number[] = [];
  let rotations = 0;
  let current = root;
  while (current !== null) {
    if (current.left === null) {
      values.push(current.value);
      current = current.right;
      continue;
    }
    let predecessor: TreeNodeLike = current.left;
    while (predecessor.right !== null && predecessor.right !== current) {
      predecessor = predecessor.right;
    }
    if (predecessor.right === null) {
      predecessor.right = current;
      current = current.left;
    } else {
      predecessor.right = null;
      rotations++;
      values.push(current.value);
      current = current.right;
    }
  }
  return { values, rotations };
}
