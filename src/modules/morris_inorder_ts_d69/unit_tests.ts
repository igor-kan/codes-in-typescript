import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
import type { TreeNodeLike } from "./types.js";

const node = (
  value: number,
  left: TreeNodeLike | null,
  right: TreeNodeLike | null,
): TreeNodeLike => ({ value, left, right });
const tree = node(2, node(1, null, null), node(3, null, null));
const balanced = Core.morrisInorder(tree);
assert.deepEqual(balanced.values, [1, 2, 3]);
assert.equal(balanced.rotations, 1);
assert.equal(tree.left!.right, null);
const chain = node(3, node(2, node(1, null, null), null), null);
assert.deepEqual(Core.morrisInorder(chain).values, [1, 2, 3]);
assert.equal(Core.morrisInorder(null).values.length, 0);
assert.equal(Core.morrisInorder(node(7, null, null)).values[0], 7);
const right = node(1, null, node(2, null, node(3, null, null)));
assert.deepEqual(Core.morrisInorder(right).values, [1, 2, 3]);
assert.equal(Core.morrisInorder(node(4, node(2, null, null), node(6, null, null))).rotations, 1);
