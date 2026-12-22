import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 720400;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const extremes = [0, 1, -1, 127, -128, 300, -300, 2147483647, -2147483648];
for (const value of extremes) {
  const bytes = Core.encodeSigned(value);
  ensureTrue(bytes.length >= 1 && bytes.length <= 5, "varint length bounded");
  const decoded = Core.decodeSigned(bytes);
  assert.equal(decoded.value, value);
  assert.equal(decoded.length, bytes.length);
}
for (let trial = 0; trial < 250; trial++) {
  const value = rnd() | 0;
  const bytes = Core.encodeSigned(value);
  const decoded = Core.decodeSigned(bytes);
  assert.equal(decoded.value, value);
  assert.equal(decoded.length, bytes.length);
  const unsigned = Core.zigzagEncode(value);
  assert.equal(Core.zigzagDecode(unsigned), value);
  assert.deepEqual(Core.encodeVarint(unsigned), bytes);
  ensureTrue(bytes[bytes.length - 1] < 128, "final byte has no continuation bit");
}
