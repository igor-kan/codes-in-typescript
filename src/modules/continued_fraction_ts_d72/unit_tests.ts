import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.deepEqual(Core.toContinuedFraction(415, 93), [4, 2, 6, 7]);
assert.deepEqual(Core.fromContinuedFraction([4, 2, 6, 7]), { numerator: 415, denominator: 93 });
assert.deepEqual(Core.toContinuedFraction(3, 1), [3]);
assert.deepEqual(Core.fromContinuedFraction([3]), { numerator: 3, denominator: 1 });
assert.deepEqual(Core.fromContinuedFraction([1, 2]), { numerator: 3, denominator: 2 });
assert.deepEqual(Core.fromContinuedFraction([-1, -2]), { numerator: -3, denominator: 2 });
assert.deepEqual(Core.convergents([4, 2, 6, 7]), [
  { numerator: 4, denominator: 1 },
  { numerator: 9, denominator: 2 },
  { numerator: 58, denominator: 13 },
  { numerator: 415, denominator: 93 },
]);
assert.equal(Core.continuedFractionSummary(6, 4).coefficients.length, 2);
let rejected = false;
try {
  Core.toContinuedFraction(1, 0);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.fromContinuedFraction([]);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
