import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const classic = Core.longestIncreasingSubsequence([10, 9, 2, 5, 3, 7, 101, 18]);
assert.equal(classic.length, 4);
assert.equal(classic.tails.length, 4);
for (let i = 1; i < classic.tails.length; i++) {
  assert.equal(classic.tails[i] > classic.tails[i - 1], true);
}
assert.equal(Core.longestIncreasingSubsequence([]).length, 0);
assert.equal(Core.longestIncreasingSubsequence([42]).length, 1);
assert.equal(Core.longestIncreasingSubsequence([2, 2, 2]).length, 1);
assert.equal(Core.longestIncreasingSubsequence([1, 2, 3, 4]).length, 4);
assert.equal(Core.longestIncreasingSubsequence([4, 3, 2, 1]).length, 1);
assert.equal(Core.longestIncreasingSubsequence([3, 5, 6, 2, 5, 4, 19, 5, 6, 7, 12]).length, 6);
