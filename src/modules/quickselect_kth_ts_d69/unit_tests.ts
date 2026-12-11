import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const sample = [3, 1, 4, 1, 5, 9, 2, 6];
const fourth = Core.quickSelect(sample.slice(), 4);
assert.equal(fourth.value, 4);
assert.equal(fourth.comparisons > 0, true);
assert.equal(Core.quickSelect([7], 0).value, 7);
assert.equal(Core.quickSelect([2, 1], 0).value, 1);
assert.equal(Core.quickSelect([2, 1], 1).value, 2);
assert.equal(Core.quickSelect([5, 5, 5, 5], 2).value, 5);
const preserved = sample.slice();
Core.quickSelect(preserved, 3);
assert.deepEqual(preserved.slice().sort((a, b) => a - b), [1, 1, 2, 3, 4, 5, 6, 9]);
let rejected = false;
try {
  Core.quickSelect([1, 2, 3], 3);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
