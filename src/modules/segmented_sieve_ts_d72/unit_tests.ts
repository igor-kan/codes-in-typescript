import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.deepEqual(Core.primeSegment(0, 20).primes, [2, 3, 5, 7, 11, 13, 17, 19]);
assert.deepEqual(Core.primeSegment(100, 120).primes, [101, 103, 107, 109, 113]);
assert.deepEqual(Core.primeSegment(14, 16).primes, []);
assert.equal(Core.countPrimesUpTo(100).count, 25);
assert.equal(Core.countPrimesUpTo(1000).count, 168);
assert.equal(Core.countPrimesUpTo(1).count, 0);
assert.equal(Core.countPrimesUpTo(2).count, 1);
assert.equal(Core.primeSegment(0, 1).primes.length, 0);
let rejected = false;
try {
  Core.primeSegment(10, 5);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.countPrimesUpTo(-3);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
