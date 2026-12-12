import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const popcount = (v: number): number => {
  let x = v >>> 0;
  let c = 0;
  while (x > 0) {
    c += x & 1;
    x >>>= 1;
  }
  return c;
};
for (let bits = 1; bits <= 10; bits++) {
  const result = Core.reflectedGrayCode(bits);
  assert.equal(result.codes.length, 1 << bits);
  assert.equal(result.bits, bits);
  assert.equal(result.codes[0], 0);
  const seen = new Set<number>();
  for (let i = 0; i < result.codes.length; i++) {
    seen.add(result.codes[i]);
    if (i > 0) {
      ensureTrue(popcount((result.codes[i] ^ result.codes[i - 1]) >>> 0) === 1, "adjacent codewords differ in one bit");
    }
  }
  assert.equal(seen.size, result.codes.length);
  assert.equal(result.codes[result.codes.length - 1], 1 << (bits - 1));
}
