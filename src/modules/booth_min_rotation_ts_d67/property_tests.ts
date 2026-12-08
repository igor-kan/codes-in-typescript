import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 670004;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const ALPHABET = "abc";
const brute = (text: string): string => {
  if (text.length === 0) return "";
  let best = text;
  for (let i = 1; i < text.length; i++) {
    const candidate = text.slice(i) + text.slice(0, i);
    if (candidate < best) best = candidate;
  }
  return best;
};
for (let trial = 0; trial < 80; trial++) {
  const length = rnd() % 28;
  let text = "";
  for (let i = 0; i < length; i++) {
    text += ALPHABET.charAt(rnd() % ALPHABET.length);
  }
  const result = Core.boothMinRotation(text);
  const expected = brute(text);
  assert.equal(result.rotation, expected);
  ensureTrue(result.index >= 0 && result.index <= text.length, "rotation index in range");
  const rebuilt = text.slice(result.index) + text.slice(0, result.index);
  assert.equal(rebuilt, result.rotation);
  ensureTrue(result.rotation.length === text.length, "rotation preserves length");
  ensureTrue(result.rotation <= text, "minimal rotation is no larger than the original");
}
