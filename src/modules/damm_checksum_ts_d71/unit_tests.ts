import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.dammCheckDigit("572"), 4);
assert.equal(Core.dammValidate("5724").valid, true);
assert.equal(Core.dammValidate("5723").valid, false);
assert.equal(Core.dammValidate("0").valid, true);
assert.equal(Core.dammCheckDigit("5"), 9);
assert.equal(Core.dammValidate("59").valid, true);
assert.equal(Core.dammValidate("5724").checkDigit, 0);
assert.equal(Core.dammValidate("5723").checkDigit, 3);
let rejected = false;
try {
  Core.dammCheckDigit("12x");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
