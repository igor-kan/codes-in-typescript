import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.encodeBase64Url([]), "");
assert.deepEqual(Core.decodeBase64Url(""), []);
assert.equal(Core.encodeBase64Url([72, 101, 108, 108, 111]), "SGVsbG8");
assert.deepEqual(Core.decodeBase64Url("SGVsbG8"), [72, 101, 108, 108, 111]);
assert.equal(Core.encodeBase64Url([251, 255]), "-_8");
assert.deepEqual(Core.decodeBase64Url("-_8"), [251, 255]);
assert.equal(Core.encodeBase64Url([1]), "AQ");
assert.deepEqual(Core.decodeBase64Url("AQ"), [1]);
assert.equal(Core.base64UrlInfo().padding, false);
let rejected = false;
try {
  Core.decodeBase64Url("A");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.decodeBase64Url("SGVsbG8=");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.decodeBase64Url("AB");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.encodeBase64Url([256]);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
