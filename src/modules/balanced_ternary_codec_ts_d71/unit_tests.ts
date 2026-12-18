import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.encodeBalancedTernary(0), "0");
assert.equal(Core.encodeBalancedTernary(1), "1");
assert.equal(Core.encodeBalancedTernary(-1), "T");
assert.equal(Core.encodeBalancedTernary(2), "1T");
assert.equal(Core.encodeBalancedTernary(3), "10");
assert.equal(Core.encodeBalancedTernary(4), "11");
assert.equal(Core.encodeBalancedTernary(5), "1TT");
assert.equal(Core.encodeBalancedTernary(10), "101");
assert.equal(Core.encodeBalancedTernary(-5), "T11");
assert.equal(Core.decodeBalancedTernary("1TT"), 5);
assert.equal(Core.decodeBalancedTernary("T11"), -5);
assert.equal(Core.decodeBalancedTernary("101"), 10);
assert.equal(Core.decodeBalancedTernary("0"), 0);
let rejected = false;
try {
  Core.decodeBalancedTernary("12");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
