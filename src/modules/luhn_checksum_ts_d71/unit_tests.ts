import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.luhnCheckDigit("7992739871"), 3);
assert.equal(Core.luhnValidate("79927398713").valid, true);
assert.equal(Core.luhnValidate("79927398712").valid, false);
assert.equal(Core.luhnValidate("4539148803436467").valid, true);
assert.equal(Core.luhnValidate("4539148803436468").valid, false);
assert.equal(Core.luhnCheckDigit("0"), 0);
assert.equal(Core.luhnValidate("00").valid, true);
assert.equal(Core.luhnValidate("7992739871").length, 10);
let rejected = false;
try {
  Core.luhnValidate("12a4");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
