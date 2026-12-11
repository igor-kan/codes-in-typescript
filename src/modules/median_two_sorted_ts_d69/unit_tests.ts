import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const odd = Core.medianOfTwoSorted([1, 3], [2]);
assert.equal(odd.median, 2);
assert.equal(odd.lower, 2);
const even = Core.medianOfTwoSorted([1, 2], [3, 4]);
assert.equal(even.median, 2.5);
assert.equal(even.upper, 3);
assert.equal(Core.medianOfTwoSorted([], [1]).median, 1);
assert.equal(Core.medianOfTwoSorted([2], []).median, 2);
assert.equal(Core.medianOfTwoSorted([1, 1], [1, 1]).median, 1);
assert.equal(Core.medianOfTwoSorted([1, 2, 3], [4, 5, 6]).median, 3.5);
assert.equal(Core.medianOfTwoSorted([0, 0], [0, 0, 0]).median, 0);
let threw = false;
try {
  Core.medianOfTwoSorted([], []);
} catch {
  threw = true;
}
assert.equal(threw, true);
