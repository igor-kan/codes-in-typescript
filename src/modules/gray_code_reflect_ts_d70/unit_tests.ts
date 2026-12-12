import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.deepEqual(Core.reflectedGrayCode(1).codes, [0, 1]);
assert.deepEqual(Core.reflectedGrayCode(2).codes, [0, 1, 3, 2]);
assert.deepEqual(Core.reflectedGrayCode(3).codes, [0, 1, 3, 2, 6, 7, 5, 4]);
const zero = Core.reflectedGrayCode(0);
assert.equal(zero.codes.length, 1);
assert.equal(zero.codes[0], 0);
const four = Core.reflectedGrayCode(4);
assert.equal(four.codes.length, 16);
assert.equal(four.bits, 4);
assert.equal(four.codes[15], 8);
let rejected = false;
try {
  Core.reflectedGrayCode(-1);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
