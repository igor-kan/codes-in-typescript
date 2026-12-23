import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 730600;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
for (let trial = 0; trial < 150; trial++) {
  const len = 1 + (rnd() % 12);
  const payload: number[] = [];
  for (let i = 0; i < len; i++) payload.push(rnd() % 10);
  const check = Core.verhoeffCheckDigit(payload);
  const digits = Core.appendVerhoeff(payload);
  assert.equal(digits.length, len + 1);
  assert.equal(digits[digits.length - 1], check);
  assert.equal(Core.validateVerhoeff(digits), true);
  const summary = Core.verhoeffSummary(payload);
  assert.equal(summary.checkDigit, check);
  assert.equal(summary.valid, true);
  const text = payload.join("") + String(check);
  assert.equal(Core.validateVerhoeffText(text), true);
  assert.equal(Core.appendVerhoeffText(payload.join("")), text);
  for (let pos = 0; pos < digits.length; pos++) {
    const mutated = digits.slice();
    mutated[pos] = (mutated[pos] + 1 + (rnd() % 9)) % 10;
    assert.equal(Core.validateVerhoeff(mutated), false);
  }
  for (let pos = 0; pos + 1 < digits.length; pos++) {
    if (digits[pos] !== digits[pos + 1]) {
      const swapped = digits.slice();
      const tmp = swapped[pos];
      swapped[pos] = swapped[pos + 1];
      swapped[pos + 1] = tmp;
      assert.equal(Core.validateVerhoeff(swapped), false);
    }
  }
  ensureTrue(Core.verhoeffCheckDigit([]) >= 0, "empty payload check digit defined");
}
