import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 690600;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const euclid = (a: number, b: number): number => {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
};
for (let trial = 0; trial < 220; trial++) {
  const modulus = 1 + (rnd() % 500);
  const value = (rnd() % (4 * modulus)) - 2 * modulus;
  const result = Core.modInverse(value, modulus);
  const normalized = ((value % modulus) + modulus) % modulus;
  assert.equal(result.gcd, euclid(normalized, modulus));
  if (result.gcd === 1) {
    assert.equal((normalized * result.inverse) % modulus, 1);
    ensureTrue(result.inverse >= 0 && result.inverse < modulus, "inverse is fully reduced");
  } else {
    assert.equal(result.inverse, 0);
  }
}
