import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 710100;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 200; trial++) {
  const value = (rnd() % 6001) - 3000;
  const enc = Core.encodeBalancedTernary(value);
  ensureTrue(enc.length > 0, "encoding is non-empty");
  for (let i = 0; i < enc.length; i++) {
    const ch = enc.charAt(i);
    ensureTrue(ch === "T" || ch === "0" || ch === "1", "valid alphabet");
  }
  assert.equal(Core.decodeBalancedTernary(enc), value);
  assert.equal(Core.decodeBalancedTernary(Core.encodeBalancedTernary(-value)), -value);
  ensureTrue(enc.charAt(0) !== "0" || enc === "0", "no leading zero padding");
}
