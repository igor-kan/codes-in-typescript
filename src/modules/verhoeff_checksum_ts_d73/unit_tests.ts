import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.verhoeffCheckDigit([2, 3, 6]), 3);
assert.deepEqual(Core.appendVerhoeff([2, 3, 6]), [2, 3, 6, 3]);
assert.equal(Core.appendVerhoeffText("236"), "2363");
assert.equal(Core.validateVerhoeffText("2363"), true);
assert.equal(Core.validateVerhoeffText("2364"), false);
assert.equal(Core.validateVerhoeff([2, 3, 6, 3]), true);
assert.equal(Core.validateVerhoeff([2, 3, 6, 4]), false);
assert.equal(Core.validateVerhoeff([]), false);
assert.equal(Core.validateVerhoeffText("12a3"), false);
const summary = Core.verhoeffSummary([2, 3, 6]);
assert.equal(summary.checkDigit, 3);
assert.equal(summary.valid, true);
assert.deepEqual(summary.digits, [2, 3, 6, 3]);
let rejected = false;
try {
  Core.verhoeffCheckDigit([1, 10]);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.appendVerhoeffText("12x");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
