import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 720600;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}
for (let trial = 0; trial < 200; trial++) {
  const numerator = (rnd() % 4001) - 2000;
  const denominator = 1 + (rnd() % 2000);
  const coeffs = Core.toContinuedFraction(numerator, denominator);
  ensureTrue(coeffs.length >= 1, "at least one coefficient");
  const recovered = Core.fromContinuedFraction(coeffs);
  const g = gcd(numerator, denominator);
  assert.equal(recovered.numerator, numerator / g);
  assert.equal(recovered.denominator, denominator / g);
  const conv = Core.convergents(coeffs);
  assert.equal(conv.length, coeffs.length);
  const last = conv[conv.length - 1];
  assert.equal(last.numerator, recovered.numerator);
  assert.equal(last.denominator, recovered.denominator);
  for (let i = 1; i < conv.length; i++) {
    const det = conv[i].numerator * conv[i - 1].denominator - conv[i - 1].numerator * conv[i].denominator;
    ensureTrue(det === 1 || det === -1, "unimodular convergent identity");
  }
  for (const term of conv) {
    ensureTrue(term.denominator > 0, "positive convergent denominator");
  }
  const summary = Core.continuedFractionSummary(numerator, denominator);
  assert.deepEqual(summary.coefficients, coeffs);
  assert.deepEqual(summary.fraction, recovered);
}
