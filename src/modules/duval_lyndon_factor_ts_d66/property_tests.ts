import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 660001;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const ALPHABET = "abc";
for (let trial = 0; trial < 60; trial++) {
  const length = rnd() % 24;
  let text = "";
  for (let i = 0; i < length; i++) text += ALPHABET.charAt(rnd() % ALPHABET.length);
  const report = Core.lyndonFactor(text);
  assert.equal(report.count, report.factors.length);
  assert.equal(report.factors.join(""), text);
  for (const factor of report.factors) {
    ensureTrue(factor.length > 0, "every emitted factor is non-empty");
    ensureTrue(Core.isLyndon(factor), "every emitted factor is a Lyndon word");
  }
  ensureTrue(report.count <= Math.max(1, text.length), "factor count bounded by input length");
}
