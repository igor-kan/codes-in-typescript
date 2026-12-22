import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.determinant([[7]]).value, 7);
assert.equal(Core.determinant([[1, 2], [3, 4]]).value, -2);
assert.equal(Core.determinant([[0, 1], [1, 0]]).value, -1);
assert.equal(Core.determinant([[0, 1], [1, 0]]).pivotSwaps, 1);
assert.equal(Core.determinant([[1, 0, 0], [0, 1, 0], [0, 0, 1]]).value, 1);
assert.equal(Core.determinant([[1, 2, 3], [4, 5, 6], [7, 8, 10]]).value, -3);
assert.equal(Core.determinant([[1, 2], [2, 4]]).singular, true);
assert.equal(Core.determinant([[1, 2], [2, 4]]).value, 0);
let rejected = false;
try {
  Core.determinant([[1, 2, 3], [4, 5, 6]]);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.determinant([[1.5, 2], [3, 4]]);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
