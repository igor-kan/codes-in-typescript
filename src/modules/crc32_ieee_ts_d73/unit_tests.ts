import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.crc32Text(""), 0);
assert.equal(Core.crc32Text("123456789"), 0xcbf43926);
assert.equal(Core.crc32Text("a"), 0xe8b7be43);
assert.equal(Core.crc32([0, 1, 2, 3]), Core.crc32([0, 1, 2, 3]));
assert.equal(Core.crc32Digest("123456789").hex, "cbf43926");
assert.equal(Core.crc32Digest("").hex, "00000000");
assert.equal(Core.crc32([2], Core.crc32([1])), Core.crc32([1, 2]));
assert.equal(Core.crc32Text("abc") !== Core.crc32Text("abd"), true);
let rejected = false;
try {
  Core.crc32([1, 256]);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.crc32([1], -1);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.crc32([1], 4294967296);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
