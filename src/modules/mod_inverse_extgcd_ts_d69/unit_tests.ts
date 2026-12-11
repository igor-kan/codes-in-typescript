import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const invertible = Core.modInverse(3, 11);
assert.equal(invertible.inverse, 4);
assert.equal(invertible.gcd, 1);
assert.equal(Core.modInverse(10, 17).inverse, 12);
assert.equal(Core.modInverse(1, 7).inverse, 1);
assert.equal(Core.modInverse(6, 9).inverse, 0);
assert.equal(Core.modInverse(6, 9).gcd, 3);
assert.equal(Core.modInverse(0, 1).gcd, 1);
assert.equal(Core.modInverse(-3, 11).inverse, 7);
assert.equal(Core.modInverse(2, 4).gcd, 2);
let rejected = false;
try {
  Core.modInverse(2, 0);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
