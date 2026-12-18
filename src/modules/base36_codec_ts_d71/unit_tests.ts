import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.encodeBase36(0), "0");
assert.equal(Core.encodeBase36(35), "z");
assert.equal(Core.encodeBase36(36), "10");
assert.equal(Core.encodeBase36(1296), "100");
assert.equal(Core.encodeBase36(-36), "-10");
assert.equal(Core.decodeBase36("z"), 35);
assert.equal(Core.decodeBase36("Z"), 35);
assert.equal(Core.decodeBase36("-10"), -36);
assert.equal(Core.decodeBase36("100"), 1296);
let rejected = false;
try {
  Core.decodeBase36("a!");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.decodeBase36("");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
