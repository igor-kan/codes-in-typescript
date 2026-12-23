import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 730500;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let value = 1; value <= 3999; value += 37) {
  const numeral = Core.toRoman(value);
  ensureTrue(numeral.length >= 1 && numeral.length <= 15, "numeral length bounded");
  assert.equal(Core.fromRoman(numeral), value);
  assert.equal(Core.convertRoman(value).numeral, numeral);
  assert.equal(Core.convertRoman(value).value, value);
}
for (let trial = 0; trial < 250; trial++) {
  const value = 1 + (rnd() % 3999);
  const numeral = Core.toRoman(value);
  assert.equal(Core.fromRoman(numeral), value);
  const invalid = [
    "IIII" + numeral,
    numeral.toLowerCase(),
    "A" + numeral,
    numeral + "Q",
  ];
  for (const bad of invalid) {
    let thrown = false;
    try {
      Core.fromRoman(bad);
    } catch {
      thrown = true;
    }
    assert.equal(thrown, true);
  }
}
