import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 710300;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 200; trial++) {
  const hi = rnd() % 1000000;
  const lo = rnd() % 1000;
  const value = (hi * 1000 + lo) * (trial % 2 === 0 ? 1 : -1);
  const enc = Core.encodeBase36(value);
  assert.equal(Core.decodeBase36(enc), value);
  assert.equal(Core.decodeBase36(enc.toUpperCase()), value);
  const result: CoreResult = { encoded: enc, value };
  ensureTrue(result.encoded.length > 0, "encoded text non-empty");
  ensureTrue(result.value === value, "value preserved");
}
interface CoreResult {
  readonly encoded: string;
  readonly value: number;
}
