import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const t = new Core.CritbitTree();
assert.equal(t.size(), 0);
assert.equal(t.insert("cat"), true);
assert.equal(t.insert("car"), true);
assert.equal(t.insert("cat"), false);
assert.equal(t.insert("cart"), true);
assert.equal(t.insert("dog"), true);
assert.equal(t.size(), 4);
assert.equal(t.contains("cat"), true);
assert.equal(t.contains("cart"), true);
assert.equal(t.contains("car"), true);
assert.equal(t.contains("dog"), true);
assert.equal(t.contains("ca"), false);
assert.equal(t.contains("do"), false);
assert.equal(t.contains("dogs"), false);
let rejected = false;
try {
  t.insert("");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
