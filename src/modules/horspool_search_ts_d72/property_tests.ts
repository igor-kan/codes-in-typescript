import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 720200;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const alphabet = "ab";
for (let trial = 0; trial < 200; trial++) {
  const textLen = 1 + (rnd() % 40);
  let text = "";
  for (let i = 0; i < textLen; i++) text += alphabet.charAt(rnd() % alphabet.length);
  const patLen = 1 + (rnd() % 4);
  let pat = "";
  for (let i = 0; i < patLen; i++) pat += alphabet.charAt(rnd() % alphabet.length);
  const expected: number[] = [];
  for (let i = 0; i + patLen <= text.length; i++) {
    if (text.slice(i, i + patLen) === pat) expected.push(i);
  }
  assert.deepEqual(Core.horspoolFindAll(text, pat), expected);
  if (expected.length > 0) {
    assert.equal(Core.horspoolFind(text, pat), expected[0]);
  } else {
    assert.equal(Core.horspoolFind(text, pat), -1);
  }
  assert.equal(Core.horspoolSummary(text, pat).occurrences, expected.length);
}
