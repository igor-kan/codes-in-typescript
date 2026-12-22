import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.zigzagEncode(0), 0);
assert.equal(Core.zigzagEncode(-1), 1);
assert.equal(Core.zigzagEncode(1), 2);
assert.equal(Core.zigzagEncode(-2), 3);
assert.equal(Core.zigzagDecode(0), 0);
assert.equal(Core.zigzagDecode(1), -1);
assert.equal(Core.zigzagDecode(2), 1);
assert.equal(Core.zigzagDecode(3), -2);
assert.deepEqual(Core.encodeVarint(0), [0]);
assert.deepEqual(Core.encodeVarint(127), [127]);
assert.deepEqual(Core.encodeVarint(128), [128, 1]);
assert.deepEqual(Core.encodeVarint(300), [172, 2]);
assert.deepEqual(Core.decodeVarint([172, 2]), { value: 300, length: 2 });
assert.deepEqual(Core.encodeSigned(300), [216, 4]);
assert.deepEqual(Core.decodeSigned([216, 4]), { value: 300, length: 2 });
assert.deepEqual(Core.encodeSigned(-1), [1]);
let rejected = false;
try {
  Core.decodeVarint([]);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.decodeVarint([128, 0]);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.decodeVarint([255, 255, 255, 255, 127]);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
