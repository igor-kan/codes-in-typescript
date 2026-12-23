import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.toRoman(1), "I");
assert.equal(Core.toRoman(4), "IV");
assert.equal(Core.toRoman(9), "IX");
assert.equal(Core.toRoman(14), "XIV");
assert.equal(Core.toRoman(1994), "MCMXCIV");
assert.equal(Core.toRoman(3999), "MMMCMXCIX");
assert.equal(Core.fromRoman("MCMXCIV"), 1994);
assert.equal(Core.fromRoman("MMMCMXCIX"), 3999);
assert.deepEqual(Core.convertRoman(2024), { value: 2024, numeral: "MMXXIV" });
let rejected = false;
try {
  Core.toRoman(0);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.toRoman(4000);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.fromRoman("IIII");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.fromRoman("abc");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.fromRoman("");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
